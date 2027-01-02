/* Mulligan Bay server: the leaderboard, who is online, challenges, and passing shots between two players.
   One Durable Object holds everything. Players talk to it over a WebSocket that is allowed to sleep, which keeps it inside the free plan. */
import { DurableObject } from 'cloudflare:workers';
import { RegExpMatcher, englishDataset, englishRecommendedTransformers } from 'obscenity';

const ORIGINS = [/^https:\/\/(www\.)?tylerhoylman\.com$/, /^https:\/\/([a-z0-9-]+\.)?tylerhoylman-com\.pages\.dev$/];
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const rude = new RegExpMatcher({ ...englishDataset.build(), ...englishRecommendedTransformers });

const MAX = 32768;              // largest message, in characters. A long shot is about 12,000
const ASK = 45e3;               // how long a challenge stands
const IDLE = 60e3;              // after this long without a move the other player may take the win
const LOST = 40e3;              // the same, when the connection is gone
const STALE = 80e3;             // no heartbeat for this long means the phone has gone quiet
const SLOTS = ['hat', 'shirt', 'pants', 'shoes', 'glove', 'wood', 'iron', 'putter', 'ball'], ATTR = ['pw', 'ct', 'im', 'sp', 'rc', 'pt'];

export default {
  async fetch(req, env) {
    const url = new URL(req.url), from = req.headers.get('Origin') || '';
    if (url.pathname !== '/ws') return Response.json({ ok: true, name: 'Mulligan Bay' });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('Expected a WebSocket', { status: 426 });
    if (!ORIGINS.some(r => r.test(from)) && !(env.DEV && LOCAL.test(from))) return new Response('Not from here', { status: 403 });
    return env.LOBBY.get(env.LOBBY.idFromName('main')).fetch(req);
  }
};

const int = (x, a, b) => { const n = Math.round(Number(x)); return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : a; };
const hex = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
const rid = () => [...crypto.getRandomValues(new Uint8Array(9))].map(b => (b % 36).toString(36)).join('');
const tidy = s => Array.from(String(s ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\ufeff<>]/g, '').replace(/\s+/g, ' ').trim()).slice(0, 14).join('');
/* also looks past dots and dashes between letters, and letters typed one at a time */
const isRude = n => { const t = n.replace(/[^\p{L}\p{N}\s@$!]/gu, ''), u = t.split(' '); return rude.hasMatch(n) || rude.hasMatch(t) || u.every(w => w.length < 2) && rude.hasMatch(u.join('')); };
/* keeps only what a player may say about themselves, and only in sensible amounts */
function clean(p) {
  const o = { n: tidy(p?.n) || 'Golfer', g: p?.g === 'f' ? 'f' : 'm', s: int(p?.s, 0, 7), w: {}, tr: {}, xp: int(p?.xp, 0, 1e7), rv: int(p?.rv, 0, 20), be: p?.be == null ? null : int(p.be, -40, 120) };
  for (const k of SLOTS) if (/^[a-z](x|\d{1,3})$/.test(p?.w?.[k])) o.w[k] = p.w[k]; for (const k of ATTR) o.tr[k] = int(p?.tr?.[k], 0, 20);
  o.md = [0, 1, 2].map(i => int(p?.md?.[i], 0, 60)); for (const [k, m] of [['bi', 1e6], ['ea', 1e6], ['ac', 1e5], ['dr', 999], ['pu', 400], ['ro', 1e6], ['ho', 1e7], ['ch', 1e6], ['pf', 100]]) o[k] = int(p?.[k], 0, m); return o;
}

export class Lobby extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.pace = new Map(); this.joins = new Map(); this.act = new Map();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('p', 'q'));
    ctx.blockConcurrencyWhile(async () => {
      this.sql.exec(`CREATE TABLE IF NOT EXISTS players (id TEXT PRIMARY KEY, hash TEXT NOT NULL, data TEXT NOT NULL, xp INTEGER, tro INTEGER, bi INTEGER, ea INTEGER, wi INTEGER DEFAULT 0, lo INTEGER DEFAULT 0, ti INTEGER DEFAULT 0, made INTEGER, seen INTEGER, hide INTEGER DEFAULT 0);
        CREATE INDEX IF NOT EXISTS by_xp ON players (hide, xp DESC);
        CREATE TABLE IF NOT EXISTS matches (id TEXT PRIMARY KEY, a TEXT, b TEXT, cfg TEXT, seq INTEGER DEFAULT 0, la INTEGER, lb INTEGER, ra TEXT, rb TEXT, made INTEGER);
        CREATE TABLE IF NOT EXISTS shots (mid TEXT, seq INTEGER, seat INTEGER, n INTEGER, body TEXT, PRIMARY KEY (mid, seq));`);
    });
  }
  one(q, ...a) { return this.sql.exec(q, ...a).toArray()[0]; }
  async fetch(req) {
    const [client, server] = Object.values(new WebSocketPair()); this.ctx.acceptWebSocket(server); server.serializeAttachment({ ip: req.headers.get('CF-Connecting-IP') || '', t0: Date.now() });
    if (await this.ctx.storage.getAlarm() == null) await this.ctx.storage.setAlarm(Date.now() + 6e4); return new Response(null, { status: 101, webSocket: client });
  }

  /* ---- sockets ---- */
  att(ws) { return ws.deserializeAttachment() || {}; }
  set(ws, v) { ws.serializeAttachment({ ...this.att(ws), ...v }); }
  send(ws, m) { try { ws.send(JSON.stringify(m)); } catch { /* already gone */ } }
  all() { return this.ctx.getWebSockets().filter(w => w.readyState === 1 && !this.att(w).dead); }
  of(id) { return id ? this.all().filter(w => this.att(w).id === id) : []; }
  tell(id, m) { for (const w of this.of(id)) this.send(w, m); }
  /* 0 offline, 1 online, 2 in a match */
  state(id) { let s = 0; for (const w of this.of(id)) { const a = this.att(w); if (a.hid || a.off) continue; s = Math.max(s, a.m ? 2 : 1); } return s; }
  count() { return new Set(this.all().map(w => this.att(w)).filter(a => a.id && !a.hid && !a.off).map(a => a.id)).size; }
  /* lets everyone know that somebody came, went or got busy */
  news(id) { const m = { t: 'on', id, s: this.state(id), n: this.count() }; for (const w of this.all()) if (!this.att(w).hid) this.send(w, m); }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > MAX) return ws.close(1009, 'too big');
    const now = Date.now(), q = this.pace.get(ws) || { t: now, n: 0 }; if (now - q.t > 1e4) { q.t = now; q.n = 0; } q.n++; this.pace.set(ws, q); if (q.n > 240) return ws.close(1008, 'slow down');
    let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m !== 'object') return; const a = this.att(ws);
    if (m.t === 'hello') return this.hello(ws, m, a); if (m.t === 'board') return this.board(ws, a); if (m.t === 'who') return this.who(ws, m.id);
    if (!a.id) return; const f = { me: 'me', st: 'st', ch: 'challenge', unch: 'uncall', ans: 'answer', aim: 'aim', shot: 'shot', quit: 'quit', void: 'nil', claim: 'claim', end: 'end' }[m.t]; if (f) return this[f](ws, m, a);
  }
  async webSocketClose(ws) { this.gone(ws); try { ws.close(1000); } catch { /* closed */ } }
  async webSocketError(ws) { this.gone(ws); }
  gone(ws) {
    const a = this.att(ws); if (a.dead) return; this.set(ws, { dead: 1 }); this.pace.delete(ws); if (!a.id) return; if (a.ch) this.tell(a.ch.to, { t: 'chx', id: a.ch.id });
    this.sql.exec('UPDATE players SET seen = ? WHERE id = ?', Date.now(), a.id); if (a.m) { const g = this.match(a.m); if (g) { this.active(g, a.id, Date.now()); this.tell(this.other(g, a.id), { t: 'foe', m: g.id, up: this.linked(g, a.id) ? 1 : 0 }); } } this.news(a.id);
  }

  /* ---- who a player is ---- */
  async hello(ws, m, a) {
    const v = String(m.v || '').slice(0, 24); if (!m.id) { this.set(ws, { v, id: '' }); return this.send(ws, { t: 'hi', n: this.count() }); }
    if (!/^[a-z0-9]{12,24}$/.test(m.id) || !/^[a-f0-9]{32,64}$/.test(m.key)) return this.send(ws, { t: 'no', why: 'id' });
    const hash = await hex(m.key), now = Date.now(); let r = this.one('SELECT * FROM players WHERE id = ?', m.id); if (r && r.hash !== hash) return this.send(ws, { t: 'no', why: 'key' });
    if (!r) { const j = (this.joins.get(a.ip) || []).filter(t => now - t < 36e5); if (a.ip && j.length >= 12) return this.send(ws, { t: 'no', why: 'busy' }); j.push(now); this.joins.set(a.ip, j); }
    this.set(ws, { v, id: m.id, hid: 0, off: m.off ? 1 : 0, m: '' }); const ok = this.save(m.id, hash, m.me, m.off ? 1 : 0); r = this.one('SELECT * FROM players WHERE id = ?', m.id);
    this.send(ws, { t: 'hi', n: this.count(), ok, me: this.row(r), rank: this.rank(r) }); this.back(ws, m); this.news(m.id);
  }
  save(id, hash, p, off) {
    const o = clean(p), now = Date.now(), ok = !isRude(o.n); if (!ok) o.n = 'Golfer'; const tro = o.md[0] + o.md[1] + o.md[2];
    this.sql.exec(`INSERT INTO players (id, hash, data, xp, tro, bi, ea, made, seen, hide) VALUES (?,?,?,?,?,?,?,?,?,?) ON CONFLICT (id) DO UPDATE SET data = excluded.data, xp = excluded.xp, tro = excluded.tro, bi = excluded.bi, ea = excluded.ea, seen = excluded.seen, hide = excluded.hide`, id, hash, JSON.stringify(o), o.xp, tro, o.bi, o.ea, now, now, off); return ok;
  }
  me(ws, m, a) { const r = this.one('SELECT hash FROM players WHERE id = ?', a.id); if (!r) return; const was = a.off; this.set(ws, { off: m.off ? 1 : 0 }); const ok = this.save(a.id, r.hash, m.me, m.off ? 1 : 0); this.send(ws, { t: 'ok', ok }); if (was !== (m.off ? 1 : 0)) this.news(a.id); }
  st(ws, m, a) { const hid = m.hid ? 1 : 0; if (hid === (a.hid || 0)) return; this.set(ws, { hid }); if (hid) this.sql.exec('UPDATE players SET seen = ? WHERE id = ?', Date.now(), a.id); if (a.m) { const g = this.match(a.m); if (g) this.tell(this.other(g, a.id), { t: 'foe', m: g.id, up: this.linked(g, a.id) ? 1 : 0 }); } this.news(a.id); }

  /* ---- the board ---- */
  row(r) { const d = JSON.parse(r.data); return { id: r.id, ...d, wi: r.wi, lo: r.lo, ti: r.ti, made: r.made, seen: r.seen, on: this.state(r.id) }; }
  rank(r) { return r.hide ? 0 : this.one('SELECT COUNT(*) AS c FROM players WHERE hide = 0 AND (xp > ? OR (xp = ? AND made < ?))', r.xp, r.xp, r.made).c + 1; }
  board(ws, a) {
    const got = new Map(); for (const [by, n] of [['xp', 120], ['tro', 40], ['bi', 40], ['ea', 40], ['wi', 40]]) for (const r of this.sql.exec(`SELECT * FROM players WHERE hide = 0 ORDER BY ${by} DESC, made LIMIT ${n}`)) got.set(r.id, r);
    for (const w of this.all()) { const q = this.att(w); if (q.id && !q.off && !q.hid && !got.has(q.id) && got.size < 400) { const r = this.one('SELECT * FROM players WHERE id = ? AND hide = 0', q.id); if (r) got.set(r.id, r); } }
    const r = a.id && this.one('SELECT * FROM players WHERE id = ?', a.id); this.send(ws, { t: 'board', now: Date.now(), n: this.count(), all: this.one('SELECT COUNT(*) AS c FROM players WHERE hide = 0').c, rank: r ? this.rank(r) : 0, rows: [...got.values()].map(q => this.row(q)) });
  }
  who(ws, id) { const r = typeof id === 'string' && this.one('SELECT * FROM players WHERE id = ? AND hide = 0', id); this.send(ws, r ? { t: 'who', now: Date.now(), p: this.row(r), rank: this.rank(r) } : { t: 'who', id: String(id).slice(0, 24) }); }

  /* ---- challenges ---- */
  challenge(ws, m, a) {
    const no = why => this.send(ws, { t: 'chno', why }); if (a.off) return no('off'); if (a.m) return no('busy'); const to = String(m.to || ''); if (to === a.id) return; const c = int(m.c, 0, 20), h = [3, 5, 9].includes(m.h) ? m.h : 5;
    const s = this.state(to); if (!s) return no('away'); if (s === 2) return no('match'); const them = this.of(to).filter(w => !this.att(w).hid && !this.att(w).off); if (!them.some(w => this.att(w).v === a.v)) return no('version');
    if (a.ch) this.tell(a.ch.to, { t: 'chx', id: a.ch.id }); const ch = { id: rid(), to, c, h, x: Date.now() + ASK }; this.set(ws, { ch }); const r = this.one('SELECT * FROM players WHERE id = ?', a.id); this.send(ws, { t: 'chok', id: ch.id, left: ASK });
    for (const w of them) this.send(w, { t: 'ch', id: ch.id, from: this.row(r), c, h, left: ASK });
  }
  uncall(ws, m, a) { if (!a.ch) return; this.tell(a.ch.to, { t: 'chx', id: a.ch.id }); this.set(ws, { ch: null }); }
  answer(ws, m, a) {
    const w = this.of(String(m.from || '')).find(w => this.att(w).ch?.id === m.id), q = w && this.att(w); if (!q || q.ch.to !== a.id || q.ch.x < Date.now() || q.m || a.m) return this.send(ws, { t: 'chx', id: m.id, late: 1 });
    const ch = q.ch; this.set(w, { ch: null }); for (const o of this.of(a.id)) if (o !== ws) this.send(o, { t: 'chx', id: ch.id }); if (!m.yes) return this.send(w, { t: 'chno', why: 'no' }); if (q.v !== a.v) { this.send(w, { t: 'chno', why: 'version' }); return this.send(ws, { t: 'chno', why: 'version' }); }
    /* a coin toss for the honour */
    const flip = crypto.getRandomValues(new Uint8Array(1))[0] & 1, ids = flip ? [q.id, a.id] : [a.id, q.id], id = rid(), now = Date.now(), cfg = { c: ch.c, h: ch.h, seed: crypto.getRandomValues(new Uint32Array(1))[0] % 1e9 };
    this.sql.exec('INSERT INTO matches (id, a, b, cfg, la, lb, made) VALUES (?,?,?,?,?,?,?)', id, ids[0], ids[1], JSON.stringify(cfg), now, now, now); const rows = ids.map(i => this.row(this.one('SELECT * FROM players WHERE id = ?', i)));
    for (const s of [w, ws]) { if (this.att(s).ch) this.uncall(s, null, this.att(s)); this.set(s, { m: id, ch: null }); const seat = ids.indexOf(this.att(s).id); this.send(s, { t: 'go', m: id, seat, ...cfg, foe: rows[1 - seat] }); } for (const i of ids) this.news(i);
  }

  /* ---- matches ---- */
  match(id) { return id ? this.one('SELECT * FROM matches WHERE id = ?', id) : null; }
  other(g, id) { return g.a === id ? g.b : g.a; }
  linked(g, id) { return this.of(id).some(w => this.att(w).m === g.id && !this.att(w).hid); }
  active(g, id, t, keep) { this.act.set(g.id + id, t); if (keep) this.sql.exec(`UPDATE matches SET ${g.a === id ? 'la' : 'lb'} = ? WHERE id = ?`, t, g.id); }
  last(g, id) { return Math.max(this.act.get(g.id + id) || 0, g.a === id ? g.la : g.lb); }
  relay(g, id, m) { for (const w of this.of(this.other(g, id))) if (this.att(w).m === g.id) this.send(w, m); }
  aim(ws, m, a) { const g = this.match(a.m); if (!g) return; this.active(g, a.id, Date.now()); this.relay(g, a.id, { t: 'aim', c: int(m.c, 0, 20), h: Math.abs(m.h) < 20 ? Number(m.h) : 0 }); }
  shot(ws, m, a) {
    const g = this.match(a.m); if (!g || !m.b || typeof m.b !== 'object') return; const seat = g.a === a.id ? 0 : 1, n = int(m.n, 1, 400); if (this.one('SELECT 1 AS x FROM shots WHERE mid = ? AND seat = ? AND n = ?', g.id, seat, n)) return this.send(ws, { t: 'ack', n });
    const seq = g.seq + 1, b = JSON.stringify(m.b); this.sql.exec('UPDATE matches SET seq = ? WHERE id = ?', seq, g.id); this.sql.exec('INSERT INTO shots (mid, seq, seat, n, body) VALUES (?,?,?,?,?)', g.id, seq, seat, n, b); this.active(g, a.id, Date.now(), 1); this.send(ws, { t: 'ack', n }); this.relay(g, a.id, { t: 'shot', n, b: m.b });
  }
  /* somebody reconnected: catch them up, or end the match if they came back without it */
  back(ws, m) {
    const a = this.att(ws), g = this.one('SELECT * FROM matches WHERE (a = ? OR b = ?) AND (ra IS NULL OR rb IS NULL) ORDER BY made DESC LIMIT 1', a.id, a.id);
    if (m.m && (!g || g.id !== m.m)) { this.send(ws, { t: 'over', m: m.m, why: 'old' }); if (!g) return; } if (!g) return; if (m.m !== g.id) { if (!this.linked(g, a.id) && !(g.a === a.id ? g.ra : g.rb)) this.finish(g, this.other(g, a.id), 'left'); return; }
    this.set(ws, { m: g.id }); const seat = g.a === a.id ? 0 : 1; this.active(g, a.id, Date.now()); this.send(ws, { t: 'back', m: g.id, mine: this.one('SELECT MAX(n) AS n FROM shots WHERE mid = ? AND seat = ?', g.id, seat).n || 0, up: this.linked(g, this.other(g, a.id)) ? 1 : 0 });
    for (const r of this.sql.exec('SELECT n, body FROM shots WHERE mid = ? AND seat = ? AND n > ? ORDER BY seq', g.id, 1 - seat, int(m.seen, 0, 400))) this.send(ws, { t: 'shot', n: r.n, b: JSON.parse(r.body) }); this.tell(this.other(g, a.id), { t: 'foe', m: g.id, up: 1 });
  }
  quit(ws, m, a) { const g = this.match(a.m); if (g) this.finish(g, this.other(g, a.id), 'quit'); }
  /* the two phones disagree about where things are: stop, and count nothing */
  nil(ws, m, a) { const g = this.match(a.m); if (!g) return; this.drop(g); for (const i of [g.a, g.b]) for (const w of this.of(i)) if (this.att(w).m === g.id) { this.send(w, { t: 'over', m: g.id, why: 'void' }); this.set(w, { m: '' }); } for (const i of [g.a, g.b]) this.news(i); }
  claim(ws, m, a) { const g = this.match(a.m); if (!g) return; const o = this.other(g, a.id), t = Date.now() - this.last(g, o); if (t >= (this.linked(g, o) ? IDLE : LOST)) this.finish(g, a.id, 'claim'); else this.send(ws, { t: 'wait', left: (this.linked(g, o) ? IDLE : LOST) - t }); }
  /* both phones report the score. It counts when they agree */
  end(ws, m, a) {
    const g = this.match(a.m); if (!g) return; const seat = g.a === a.id ? 0 : 1, r = JSON.stringify([int(m.w?.[0], 0, 9), int(m.w?.[1], 0, 9)]); this.sql.exec(`UPDATE matches SET ${seat ? 'rb' : 'ra'} = ? WHERE id = ?`, r, g.id); this.set(ws, { m: '' }); const q = this.match(g.id); this.news(a.id);
    if (q.ra && q.rb) { if (q.ra === q.rb) { const [x, y] = JSON.parse(q.ra); this.score(q, x > y ? q.a : y > x ? q.b : null); } this.drop(q); }
  }
  score(g, win) { if (win) { this.sql.exec('UPDATE players SET wi = wi + 1 WHERE id = ?', win); this.sql.exec('UPDATE players SET lo = lo + 1 WHERE id = ?', this.other(g, win)); } else this.sql.exec('UPDATE players SET ti = ti + 1 WHERE id IN (?, ?)', g.a, g.b); }
  drop(g) { this.sql.exec('DELETE FROM shots WHERE mid = ?', g.id); this.sql.exec('DELETE FROM matches WHERE id = ?', g.id); for (const i of [g.a, g.b]) this.act.delete(g.id + i); }
  /* ended early */
  finish(g, win, why) { this.score(g, win); this.drop(g); for (const i of [g.a, g.b]) { for (const w of this.of(i)) if (this.att(w).m === g.id) { this.send(w, { t: 'over', m: g.id, why, win: i === win ? 1 : 0 }); this.set(w, { m: '' }); } } for (const i of [g.a, g.b]) this.news(i); }

  /* once a minute while anyone is here: drop phones that went quiet and tidy old matches */
  async alarm() {
    const now = Date.now(); for (const w of this.all()) { const t = this.ctx.getWebSocketAutoResponseTimestamp(w)?.getTime() || this.att(w).t0 || 0; if (now - t > STALE) { this.gone(w); try { w.close(1001, 'quiet'); } catch { /* closed */ } } }
    for (const g of this.sql.exec('SELECT * FROM matches').toArray()) { const t = Math.max(this.last(g, g.a), this.last(g, g.b)); if (now - t < 9e4) continue; const r = g.ra || g.rb; if (r) { const [x, y] = JSON.parse(r); this.score(g, x > y ? g.a : y > x ? g.b : null); this.drop(g); } else if (now - t > 9e5) this.drop(g); }
    if (this.all().length || this.one('SELECT 1 AS x FROM matches LIMIT 1')) await this.ctx.storage.setAlarm(now + 6e4);
  }
}
