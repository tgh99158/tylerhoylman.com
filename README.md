# hoylman-site

Portfolio and client-landing site. Positioned around **Audit · Analytics ·
Automation · AI** — the four-A framing — with *Analytics* as the core and
*Audit* as the differentiator that makes the rest credible.

Built for a broad audience: small and mid-sized businesses are included, not
the whole market. The "Sound familiar?" strip mixes small-business and
finance/compliance pain points, each capability card carries items for both,
and websites sit beneath the four A's as a small-business add-on.

Main pages:

- **`/`** — the client-facing homepage. Hero → Capabilities → live bill-check
  demo → Work (client work, then "In the lab") → How it works → About (a
  single link card to `/portfolio`) → Contact.
- **`/portfolio`** — the background page, linked from the resume and from the
  homepage About card. Hero with quick facts → About → Experience timeline →
  the same demo and Work sections → Skills → Education & certifications →
  Contact. Written neutrally (an open invitation to talk) because both employers
  and clients land on it.

- **`/projects`** — personal projects directory. Add a project by giving it a
  page under `src/app/projects/` and an entry in `src/app/projects/page.tsx`.
- **`/projects/college-football-rankings`** — live FBS rankings. The deploy
  workflow runs `scripts/cfb_rankings.py` before each build (daily, August
  through January), which writes `src/data/cfb-rankings.json`.

- **`/games/golf/`** — Mulligan Bay, a standalone 3D golf game in
  `public/games/golf/`. Each game gets its own folder under `public/games/`. It is
  prebuilt static files, separate from the Next.js app, and installs to a phone's
  home screen. `sw.js` caches every file for offline play; its cache name must
  change whenever any file in the folder does, or installed copies won't update.
  Nothing links to it and it is marked `noindex`.
  Its leaderboard and live matches run on a small Cloudflare Worker in `server/golf/`
  (one Durable Object, free plan). The deploy workflow publishes it and writes its
  address to `games/golf/net.json`; without that file the game hides those features.
  Test it with `npm run dev` and `npm test` in `server/golf/`.

Experience on `/portfolio` mirrors the resume (titles, dates, bullets) —
update `src/components/portfolio/Experience.tsx` when the resume changes.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, static export) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `globals.css`) |
| Animation | Motion 12 |
| Type | Space Grotesk (display) · Inter (body) · JetBrains Mono (labels) |

## Run

```bash
npm run dev
```

```bash
npm run build
```

`build` emits a fully static `out/` directory.

## Deploy (Cloudflare Pages, ~$0)

The Pages project is a **Direct Upload** project (not Git-connected), so
publishing runs through GitHub Actions: `.github/workflows/deploy.yml` builds
the static export and runs `wrangler pages deploy out` on every push to `main`
(or manually from the Actions tab via "Run workflow").

One-time setup in GitHub → Settings → Secrets and variables → Actions:

- Secret `CLOUDFLARE_API_TOKEN` — custom token with Account › Cloudflare Pages › Edit
  and Account › Workers Scripts › Edit (the second is for the golf game's server)
- Secret `CLOUDFLARE_ACCOUNT_ID`
- Secret `CFBD_API_KEY` — collegefootballdata.com key; without it the rankings
  page shows the data committed in the repo
- Variable `CLOUDFLARE_PROJECT_NAME` — the Pages project that serves tylerhoylman.com

Until those exist the workflow skips the deploy rather than failing. For a
manual deploy, drag the contents of `out/` into the project in the Cloudflare
dashboard.

Cloudflare Pages allows commercial use on the free tier with unlimited
bandwidth. Vercel's Hobby tier does not permit commercial use, which matters
here since this is a business site. Only recurring cost is the domain
(~$10–15/yr at Cloudflare Registrar or Porkbun).

## Design notes

**Palette is audit-native.** Amber is the colour an auditor already reads as
*look here*, so the exception/flag colour doubles as the brand accent. Cyan
carries data, green carries clean/passed, red carries findings. Tokens live in
`src/app/globals.css`.

**The compass** (`CompassMark.tsx`) is the four-A concept made literal — a
radar sweep scanning for exceptions, with the disciplines at N/E/S/W. Labels
are HTML rather than SVG text so the leading "A" can carry the accent and the
kerning is real. Coordinates are rounded via `q()` because raw trig differs in
the last float digit between server and client and trips hydration.

**Reveals fail open** (`ui.tsx`). Scroll animations are an enhancement, never a
gate on content being readable. Some embedded webviews expose
`IntersectionObserver` but never dispatch it; the probe detects that and shows
everything rather than leaving the page blank below the fold.

## Swapping the framing

The contact headline is a prop on `<Contact>` in each page file
(`src/app/page.tsx`, `src/app/portfolio/page.tsx`). Change it there to pivot
either page's pitch without touching anything else.

## Content honesty

Main project cards are real work (`Live` / `In daily use` / `Delivered`),
described without naming the client. "In the lab" holds reconstructions and
side projects on synthetic or public data, marked `In build` / `Planned` /
`Live` honestly. All demo data is synthetic.

## Verification status

Verified: production build passes TypeScript and prerenders statically; all six
sections render with content; the exception-finder logic was executed in-browser
and correctly flagged the planted exceptions; mobile at 375px has zero
horizontal overflow.

Not verified: the animations themselves. The preview pane used during the build
was a hidden document, which suspends `requestAnimationFrame` and
`IntersectionObserver`. Open `localhost:3000` in a real browser to check motion,
the compass parallax, and the cursor-reactive grid.
