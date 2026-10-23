"use client";

import { Reveal, SectionHeading } from "./ui";

type Status = "live" | "production" | "delivered" | "building" | "planned";
type Discipline = "Audit" | "Analytics" | "Automation" | "AI" | "Web";

type Project = {
  n: string;
  title: string;
  status: Status;
  context: string;
  disciplines: Discipline[];
  problem: string;
  approach: string;
  stack: string[];
};

type LabProject = {
  title: string;
  status: Status;
  discipline: Discipline;
  body: string;
};

const STATUS_META: Record<Status, { label: string; className: string }> = {
  live: { label: "Live", className: "border-pass/40 text-pass" },
  production: { label: "In daily use", className: "border-data/40 text-data" },
  delivered: { label: "Delivered", className: "border-signal/40 text-signal" },
  building: { label: "In build", className: "border-signal/40 text-signal" },
  planned: { label: "Planned", className: "border-line-bright text-ink-faint" },
};

const DISCIPLINE_COLOR: Record<Discipline, string> = {
  Audit: "text-signal",
  Analytics: "text-data",
  Automation: "text-pass",
  AI: "text-ai",
  Web: "text-ink-dim",
};

const PROJECTS: Project[] = [
  {
    n: "01",
    title: "Fraud analytics investigation",
    status: "delivered",
    context: "Fortune 1000 company",
    disciplines: ["Analytics", "Audit"],
    problem:
      "Suspected losses buried in far more transactions than anyone could review by hand.",
    approach:
      "Pulled the data together with SQL, used Python to find the patterns, and presented the findings in Power BI so leadership could see exactly where the money went.",
    stack: ["SQL", "Python", "Power BI"],
  },
  {
    n: "02",
    title: "Pricing analytics",
    status: "delivered",
    context: "Global restaurant chain",
    disciplines: ["Analytics"],
    problem:
      "Pricing decisions across hundreds of locations, each facing different competitors and different customer traffic.",
    approach:
      "Data-driven pricing models built from competitor analysis, customer traffic modeling, and forecasting in Python and SQL, with Tableau and Power BI dashboards to support the pricing calls.",
    stack: ["Python", "SQL", "Tableau", "Power BI"],
  },
  {
    n: "03",
    title: "Automated report delivery",
    status: "production",
    context: "Current ERP & reporting role",
    disciplines: ["Analytics", "Automation"],
    problem:
      "Recurring reports that only went out when someone remembered to run them, export them, and email them — and each manager needed a slightly different version.",
    approach:
      "Reports built directly on the ERP database and delivered by data-driven subscriptions. Each person gets their own filtered version on schedule, with nobody pressing a button.",
    stack: ["Sage X3", "SQL Server", "SSRS", "Crystal Reports"],
  },
  {
    n: "04",
    title: "Accounting process automation",
    status: "delivered",
    context: "$1B+ insurance company",
    disciplines: ["Automation", "Audit"],
    problem:
      "Recurring accounting work held together by manual steps and spreadsheets — slow, and easy to get wrong under a deadline.",
    approach:
      "An end-to-end automated process that pulls the data, applies the business rules, and produces what the team used to assemble by hand, with checks along the way so errors surface instead of slipping through.",
    stack: ["Python", "SQL Server"],
  },
  {
    n: "05",
    title: "This website",
    status: "live",
    context: "My own business site",
    disciplines: ["Web"],
    problem:
      "A lot of small businesses pay a monthly site-builder fee for a site that loads slowly and looks like everyone else's — or put off having one at all.",
    approach:
      "Custom-designed and prerendered to static pages, so it loads almost instantly on any phone. Hosted on Cloudflare's free tier — the only running cost is the domain name. The bill check above runs entirely in your browser.",
    stack: ["Next.js", "React", "Tailwind CSS", "Cloudflare Pages"],
  },
];

/* Reconstructions and side projects — synthetic or public data, status marked
   honestly. Kept compact so they read as range, not as the headline. */
const LAB: LabProject[] = [
  {
    title: "User Access Review Engine",
    status: "building",
    discipline: "Audit",
    body: "Normalises access exports from many systems against the HR roster and emits a reviewer-ready exception report — terminated users, orphaned accounts, privilege creep.",
  },
  {
    title: "Segregation-of-Duties Conflict Engine",
    status: "building",
    discipline: "Audit",
    body: "Resolves nested ERP roles into effective access and ranks conflicts by whether a mitigating control already covers them, so the output is a work queue.",
  },
  {
    title: "Benford & Anomaly Suite",
    status: "planned",
    discipline: "Analytics",
    body: "Leading-digit conformity, duplicate detection, threshold splits, and round-number bias on a public procurement dataset, reproducible end to end.",
  },
  {
    title: "Document OCR & Signature Verification",
    status: "planned",
    discipline: "AI",
    body: "Extracts scanned evidence into SQL with confidence scores; anything below threshold routes to a person instead of being silently accepted.",
  },
  {
    title: "cash-trader",
    status: "live",
    discipline: "Automation",
    body: "An autonomous system that moves money, built to be structurally unable to misbehave — a single risk gate, idempotent orders, and every decision logged to an audit table.",
  },
];

export default function Work({ index = "03" }: { index?: string }) {
  return (
    <section id="work" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading
          index={index}
          eyebrow="Work"
          title={
            <>
              Real projects,{" "}
              <span className="text-signal">described plainly</span>.
            </>
          }
          lede="Client work stays confidential, so these describe what was built without naming who it was for. Below them are reconstructions and side projects on synthetic or public data, with status marked honestly."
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

                    <p className="mt-4 font-mono text-[0.7rem] tracking-[0.14em] text-ink-faint uppercase">
                      {p.context}
                      <span className="mx-2 text-line-bright">/</span>
                      {p.disciplines.map((d, di) => (
                        <span key={d} className={DISCIPLINE_COLOR[d]}>
                          {di > 0 && <span className="text-ink-faint"> · </span>}
                          {d}
                        </span>
                      ))}
                    </p>

                    <h3 className="mt-2 font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] text-ink transition-colors duration-500 group-hover:text-signal lg:text-[1.9rem]">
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
                    <Block label="The problem" body={p.problem} />
                    <Block label="What I built" body={p.approach} />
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

        {/* ---- In the lab ---------------------------------------------- */}
        <Reveal delay={0.1}>
          <div className="mt-14">
            <div className="font-mono text-[0.64rem] tracking-[0.22em] text-ink-faint uppercase">
              In the lab
            </div>
            <div className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
              {LAB.map((l) => (
                <article
                  key={l.title}
                  className="bg-surface p-6 transition-colors duration-500 hover:bg-surface-2"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[0.58rem] tracking-[0.16em] uppercase ${STATUS_META[l.status].className}`}
                    >
                      {STATUS_META[l.status].label}
                    </span>
                    <span
                      className={`font-mono text-[0.62rem] tracking-[0.14em] uppercase ${DISCIPLINE_COLOR[l.discipline]}`}
                    >
                      {l.discipline}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[1.1rem] font-semibold tracking-tight text-ink">
                    {l.title}
                  </h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-faint">{l.body}</p>
                </article>
              ))}
              <a
                href="https://github.com/tgh99158"
                className="group flex flex-col justify-between bg-surface p-6 transition-colors duration-500 hover:bg-surface-2"
              >
                <span className="font-mono text-[0.62rem] tracking-[0.14em] text-ink-faint uppercase">
                  Code
                </span>
                <span className="mt-3 font-display text-[1.1rem] font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-signal">
                  More on GitHub{" "}
                  <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>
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
