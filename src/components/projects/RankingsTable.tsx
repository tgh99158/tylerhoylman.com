"use client";

import { useMemo, useState } from "react";

export type Team = {
  rank: number;
  school: string;
  record: string;
  rating: number;
  winPct: number;
  adjWinPct: number;
  sos: number;
  off: number;
  def: number;
  margin: number;
  adjMargin: number;
  logo: string | null;
  ap: number | null;
  change: number | null;
};

type Key = Exclude<keyof Team, "school" | "record" | "logo">;

type Column = {
  key: Key;
  label: string;
  title: string;
  digits?: number;
  /** Which end of the column is good. Set on heat-mapped columns only. */
  heat?: "high" | "low";
  /** Sort direction on first click. */
  first: "asc" | "desc";
};

const COLUMNS: Column[] = [
  { key: "rating", label: "Rating", title: "Overall rating", digits: 2, first: "desc" },
  { key: "winPct", label: "Win %", title: "Win percentage", heat: "high", first: "desc" },
  { key: "adjWinPct", label: "Adj Win %", title: "Win percentage, adjusted for when losses happened", heat: "high", first: "desc" },
  { key: "sos", label: "SOS", title: "Strength of schedule, ranked", heat: "low", first: "asc" },
  { key: "off", label: "Off", title: "Points scored per game, ranked", heat: "low", first: "asc" },
  { key: "def", label: "Def", title: "Points allowed per game, ranked", heat: "low", first: "asc" },
  { key: "margin", label: "+/-", title: "Average scoring margin", digits: 1, heat: "high", first: "desc" },
  { key: "adjMargin", label: "Adj +/-", title: "Scoring margin adjusted for opponents and home field", digits: 1, heat: "high", first: "desc" },
  { key: "ap", label: "AP", title: "AP Top 25 rank", first: "asc" },
  { key: "change", label: "Change", title: "Places moved", first: "desc" },
];

/** The original spreadsheet's colour scale: red → yellow → green, pivoting on
 *  the column's median. Every step is light enough for dark text. */
function heatColor(value: number, [min, mid, max]: number[], good: "high" | "low") {
  const t =
    value <= mid
      ? 0.5 * (mid === min ? 1 : (value - min) / (mid - min))
      : 0.5 + 0.5 * ((value - mid) / (max - mid));
  const score = good === "high" ? t : 1 - t; // 0 = worst, 1 = best
  const [from, to, amount] =
    score < 0.5
      ? ["#f8696b", "#ffeb84", score * 2]
      : ["#ffeb84", "#63be7b", (score - 0.5) * 2];
  return `color-mix(in srgb, ${to} ${Math.round(amount * 100)}%, ${from})`;
}

function Change({ value }: { value: number | null }) {
  if (value === null) return <span className="text-ink-faint">–</span>;
  const [arrow, color, word] =
    value > 0
      ? ["▲", "text-pass", "Up"]
      : value < 0
        ? ["▼", "text-flag", "Down"]
        : ["–", "text-ink-faint", "No change"];
  return (
    <span className={`inline-flex items-center gap-1.5 ${color}`}>
      <span className="sr-only">{word}</span>
      {value !== 0 && Math.abs(value)}
      <span aria-hidden="true" className="text-[0.6rem]">
        {arrow}
      </span>
    </span>
  );
}

export function TeamLogo({ team }: { team: Pick<Team, "school" | "logo"> }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#eef1f6]">
      {team.logo ? (
        // eslint-disable-next-line @next/next/no-img-element -- static export, already sized
        <img src={team.logo} alt="" width={26} height={26} loading="lazy" className="h-[26px] w-[26px] object-contain" />
      ) : (
        <span aria-hidden="true" className="font-mono text-[0.62rem] font-bold text-void">
          {team.school
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 3)}
        </span>
      )}
    </span>
  );
}

export default function RankingsTable({ teams }: { teams: Team[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: Key; dir: "asc" | "desc" }>({ key: "rank", dir: "asc" });

  const ranges = useMemo(() => {
    const out: Partial<Record<Key, number[]>> = {};
    for (const c of COLUMNS) {
      if (!c.heat) continue;
      const v = teams.map((t) => t[c.key] as number).sort((a, b) => a - b);
      out[c.key] = [v[0], v[Math.floor(v.length / 2)], v[v.length - 1]];
    }
    return out;
  }, [teams]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sign = sort.dir === "asc" ? 1 : -1;
    return teams
      .filter((t) => t.school.toLowerCase().includes(q))
      .sort((a, b) => {
        const x = a[sort.key];
        const y = b[sort.key];
        if (x === null || y === null) return x === y ? a.rank - b.rank : x === null ? 1 : -1;
        return (x - y) * sign || a.rank - b.rank;
      });
  }, [teams, query, sort]);

  const header = (key: Key, label: string, title: string, first: "asc" | "desc") => {
    const active = sort.key === key;
    return (
      <button
        type="button"
        title={title}
        onClick={() =>
          setSort({ key, dir: active ? (sort.dir === "asc" ? "desc" : "asc") : first })
        }
        className={`cursor-pointer whitespace-nowrap uppercase transition-colors hover:text-ink ${active ? "text-signal" : ""}`}
      >
        {label}
        <span aria-hidden="true" className={active ? "" : "invisible"}>
          {sort.dir === "asc" ? " ↑" : " ↓"}
        </span>
      </button>
    );
  };
  const ariaSort = (key: Key) =>
    sort.key === key ? (sort.dir === "asc" ? "ascending" : "descending") : undefined;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a team"
          aria-label="Find a team"
          className="w-full rounded-full border border-line-bright bg-surface px-5 py-2.5 text-[0.95rem] text-ink placeholder:text-ink-dim sm:w-64"
        />
        <p className="text-[0.85rem] text-ink-dim">Select a column heading to sort.</p>
      </div>

      <div className="relative mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full border-separate border-spacing-0 text-[0.88rem] tabular-nums">
          <thead>
            <tr className="font-mono text-[0.68rem] tracking-[0.06em] text-ink-dim [&>th]:border-b [&>th]:border-line-bright [&>th]:bg-surface-2 [&>th]:py-3.5 [&>th]:font-medium">
              <th scope="col" aria-sort={ariaSort("rank")} className="sticky left-0 z-10 px-4 text-left">
                <span className="flex items-center gap-4">
                  {header("rank", "Rank", "Overall rank", "asc")}
                  <span className="uppercase">School</span>
                </span>
              </th>
              {COLUMNS.map((c) => (
                <th key={c.key} scope="col" aria-sort={ariaSort(c.key)} className="px-2.5 text-right">
                  {header(c.key, c.label, c.title, c.first)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => (
              <tr key={t.school} className="group [&>*]:border-b [&>*]:border-line">
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-surface px-4 py-1.5 text-left font-normal transition-colors group-hover:bg-surface-2"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-7 shrink-0 text-right font-mono text-ink-dim">{t.rank}</span>
                    <TeamLogo team={t} />
                    <span className="max-w-[7.5rem] leading-tight font-medium text-ink sm:max-w-none sm:whitespace-nowrap">
                      {t.school} <span className="font-normal whitespace-nowrap text-ink-dim">({t.record})</span>
                    </span>
                  </span>
                </th>
                {COLUMNS.map((c) => {
                  const v = t[c.key];
                  return (
                    <td
                      key={c.key}
                      className={`px-3 text-right whitespace-nowrap ${c.heat ? "font-medium text-void" : c.key === "rating" ? "font-semibold text-ink" : "text-ink"}`}
                      style={
                        c.heat && v !== null
                          ? { backgroundColor: heatColor(v, ranges[c.key]!, c.heat) }
                          : undefined
                      }
                    >
                      {c.key === "change" ? (
                        <Change value={v} />
                      ) : v === null ? (
                        <span className="text-ink-faint">NR</span>
                      ) : (
                        v.toFixed(c.digits ?? 0)
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="px-4 py-10 text-center text-ink-dim">No team matches “{query}”.</p>
        )}
      </div>
    </div>
  );
}
