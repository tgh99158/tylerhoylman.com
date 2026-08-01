"use client";

import { Reveal, SectionHeading } from "./ui";

type Status = "live" | "building" | "planned";

type Project = {
  n: string;
  title: string;
  status: Status;
  problem: string;
  approach: string;
  stack: string[];
  href?: string;
};

const STATUS_META: Record<Status, { label: string; className: string }> = {
  live: { label: "Live", className: "border-pass/40 text-pass" },
  building: { label: "In build", className: "border-signal/40 text-signal" },
  planned: { label: "Planned", className: "border-line-bright text-ink-faint" },
};

const PROJECTS: Project[] = [
  {
    n: "01",
    title: "User Access Review Engine",
    status: "building",
    problem:
      "Quarterly access reviews arrive as inconsistent exports from a dozen systems. The format fights the reviewer, so the reviewer rubber-stamps — and the control becomes theatre.",
    approach:
      "Normalise heterogeneous exports into one schema, reconcile against the HR roster, and emit a reviewer-ready exception report: terminated users with live accounts, orphaned credentials, privilege creep, and dormant admin access. The reviewer sees only what actually needs a decision.",
    stack: ["Python", "pandas", "SQL", "Pydantic"],
  },
  {
    n: "02",
    title: "Segregation-of-Duties Conflict Engine",
    status: "building",
    problem:
      "ERP role assignments accumulate quietly until one person can create a vendor, approve it, and pay it. Nobody granted that combination — it assembled itself over four years of job changes.",
    approach:
      "A conflict matrix evaluated over synthetic ERP role and permission data, resolving transitive access through nested roles and inherited groups. Conflicts are ranked by whether a mitigating control already covers them, so the output is a work queue rather than a wall of noise.",
    stack: ["Python", "NetworkX", "SQL"],
  },
  {
    n: "03",
    title: "Benford & Anomaly Suite",
    status: "planned",
    problem:
      "Fraud hides in populations far too large to sample by hand, and manual sampling finds what it happens to land on rather than what is actually wrong.",
    approach:
      "Leading-digit conformity testing, duplicate detection, approval-threshold split detection, and round-number bias — run against a public procurement dataset so the whole thing is reproducible by anyone who wants to check the maths.",
    stack: ["Python", "scipy", "Plotly"],
  },
  {
    n: "04",
    title: "Document OCR & Signature Verification",
    status: "planned",
    problem:
      "Signed evidence arrives as scans. Verifying that the right person signed the right document is manual, slow, and the first thing dropped when a deadline compresses.",
    approach:
      "OCR extraction with signature-region detection, writing structured results and confidence scores to SQL. Anything below threshold routes to a human rather than being silently accepted — the AI is a filter, not the decision-maker.",
    stack: ["Python", "OpenCV", "Tesseract"],
  },
  {
    n: "05",
    title: "cash-trader",
    status: "live",
    problem:
      "An autonomous system that moves money needs to be structurally unable to malfunction, not merely unlikely to. This is here as engineering evidence, not as a trading pitch.",
    approach:
      "Strategy code is architecturally forbidden from importing the broker or the ledger; a risk gate is the sole path to execution. Settled-cash accounting, idempotent order IDs that survive restarts, latching breakers, a stale-data guard, and every rule outcome for every proposed order written to an audit table. Backtests run the identical live stack.",
    stack: ["Python", "SQLite", "pytest", "Alpaca API"],
  },
];

export default function Work() {
  return (
    <section id="work" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading
          index="03"
          eyebrow="Work"
          title={
            <>
              Built on synthetic data, so you can{" "}
              <span className="text-signal">actually see it</span>.
            </>
          }
          lede="My strongest production work sits behind client NDAs and will not appear on a public site. So these are reconstructions: same techniques, same architecture, fabricated or public data. Status is marked honestly — some are running, some are not built yet."
        />

        <div className="mt-14 space-y-px overflow-hidden rounded-2xl border border-line bg-line">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.n} delay={Math.min(i * 0.05, 0.2)}>
              <article className="group relative overflow-hidden bg-surface p-7 transition-colors duration-500 hover:bg-surface-2 lg:p-10">
                {/* Oversized index watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 right-4 font-display text-[7rem] leading-none font-bold text-ink/[0.025] transition-all duration-700 group-hover:text-signal/[0.06] lg:text-[9rem]"
                >
                  {p.n}
                </span>

                <div className="relative grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[0.7rem] tracking-[0.25em] text-ink-faint">
                        {p.n}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.62rem] tracking-[0.16em] uppercase ${STATUS_META[p.status].className}`}
                      >
                        {STATUS_META[p.status].label}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] text-ink transition-colors duration-500 group-hover:text-signal lg:text-[1.9rem]">
                      {p.title}
                    </h3>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded border border-line bg-void/50 px-2 py-1 font-mono text-[0.65rem] text-ink-faint"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-5">
                    <Block label="Problem" body={p.problem} />
                    <Block label="Approach" body={p.approach} />
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-0 w-px bg-signal transition-all duration-700 group-hover:h-full"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <div className="font-mono text-[0.64rem] tracking-[0.22em] text-ink-faint uppercase">
        {label}
      </div>
      <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-dim">{body}</p>
    </div>
  );
}
