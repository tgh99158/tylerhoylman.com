"use client";

import { Reveal, SectionHeading } from "./ui";

/* Problems people recognise before they know what to call the fix. Mixed on
   purpose: some read as a small business, some as a finance/compliance team. */
const SYMPTOMS = [
  "Someone rebuilds the same report every Monday",
  "Two systems never quite agree on the numbers",
  "Leadership asks a question and the answer takes a week",
  "The access review or control test is a spreadsheet marathon",
  "Orders or invoices get retyped from email into your software",
  "Nobody's sure the dashboard is actually right",
];

type Capability = {
  id: string;
  letter: string;
  rest: string;
  summary: string;
  accent: string;
  glow: string;
  core?: boolean;
  items: string[];
};

const CAPS: Capability[] = [
  {
    id: "audit",
    letter: "A",
    rest: "udit",
    summary: "Checks that run on a schedule instead of on a quarter.",
    accent: "text-signal",
    glow: "group-hover:border-signal/50",
    items: [
      "Segregation-of-duties and user access reviews from messy ERP exports",
      "Continuous transaction testing — duplicates, threshold splits, off-hours postings",
      "SOX and compliance evidence captured as the run happens",
      "For smaller teams: simple checks that catch duplicate bills before money goes out",
      "Native to the ACL, Arbutus, and Workiva toolchain",
    ],
  },
  {
    id: "analytics",
    letter: "A",
    rest: "nalytics",
    summary: "The number, and the reason the number is what it is.",
    accent: "text-data",
    glow: "group-hover:border-data/50",
    core: true,
    items: [
      "Power BI and Excel dashboards for owners, leadership, and the people doing the work",
      "Reports that build and deliver themselves — SSRS, Crystal, data-driven subscriptions",
      "SQL straight against ERP and source systems — Sage X3, SAP, SQL Server",
      "Fraud and anomaly analytics — Benford's law, duplicate testing, outliers",
      "Forecasting and trend analysis for sales, demand, and cash",
    ],
  },
  {
    id: "automation",
    letter: "A",
    rest: "utomation",
    summary: "Processes that stop needing a person to remember them.",
    accent: "text-pass",
    glow: "group-hover:border-pass/50",
    items: [
      "Data moved between systems without anyone copying and pasting",
      "End-to-end accounting and close automation",
      "Python and PowerShell pipelines with scheduled, monitored runs",
      "Restart-safe and tested — a failed run resumes, it doesn't double-post",
      "Documented and handed over, so you're never stuck depending on me",
    ],
  },
  {
    id: "ai",
    letter: "A",
    rest: "I",
    summary: "Applied where it earns its place, gated where it doesn't.",
    accent: "text-ai",
    glow: "group-hover:border-ai/50",
    items: [
      "Invoices, forms, and PDFs read into structured, queryable tables",
      "Document OCR and signature verification on uploaded evidence",
      "LLM assistants and agents with guardrails, evals, and a log of every decision",
      "Human review on anything with consequences — by design, not by default",
    ],
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading
          index="01"
          eyebrow="Capabilities"
          title={
            <>
              Four disciplines that only matter{" "}
              <span className="text-signal">together</span>.
            </>
          }
          lede="Analytics is the core: the right number, in front of the right person, when they need it. Audit makes sure it's right. Automation keeps it coming without anyone remembering to run it. AI takes on the documents that used to need a person to read them. Whether you're a ten-person shop or a compliance team, the combination is the offer."
        />

        {/* ---- Sound familiar? ---------------------------------------- */}
        <Reveal delay={0.1}>
          <div className="mt-12 rounded-2xl border border-line bg-surface/60 p-6 lg:p-8">
            <div className="font-mono text-[0.64rem] tracking-[0.22em] text-ink-faint uppercase">
              Sound familiar?
            </div>
            <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {SYMPTOMS.map((s) => (
                <li key={s} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-dim">
                  <span aria-hidden="true" className="mt-[0.1em] font-mono text-signal">
                    ▸
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {CAPS.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.07}>
              <article
                className={`group relative h-full border border-transparent bg-surface p-7 transition-all duration-500 hover:bg-surface-2 lg:p-9 ${c.glow}`}
              >
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="font-mono text-[0.7rem] tracking-[0.25em] text-ink-faint">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight lg:text-[1.7rem]">
                    <span className={c.accent}>{c.letter}</span>
                    <span className="text-ink">{c.rest}</span>
                  </h3>
                  {c.core && (
                    <span className="rounded-full border border-data/40 px-2.5 py-0.5 font-mono text-[0.62rem] tracking-[0.16em] text-data uppercase">
                      The core
                    </span>
                  )}
                </div>

                <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-dim">
                  {c.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {c.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.88rem] leading-relaxed">
                      <span
                        aria-hidden="true"
                        className={`mt-[0.55em] h-px w-3 shrink-0 bg-line-bright transition-colors duration-500 group-hover:bg-current ${c.accent}`}
                      />
                      <span className="text-ink-faint transition-colors duration-500 group-hover:text-ink-dim">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Accent rail that grows on hover */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-0 w-px bg-current transition-all duration-700 group-hover:h-full ${c.accent}`}
                />
              </article>
            </Reveal>
          ))}
        </div>

        {/* ---- Websites add-on ---------------------------------------- */}
        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-line bg-surface p-7 transition-colors duration-500 hover:bg-surface-2 lg:flex-row lg:items-center lg:justify-between lg:p-9">
            <div className="max-w-2xl">
              <div className="font-mono text-[0.64rem] tracking-[0.22em] text-ink-faint uppercase">
                Also
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
                Websites for small businesses
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-dim">
                Fast, modern sites that look right on every phone, are built to be
                found on Google, cost next to nothing to host, and are yours to own.
                You&apos;re looking at one.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 self-start rounded-full border border-line-bright px-5 py-2.5 font-mono text-[0.72rem] tracking-[0.16em] text-ink-dim uppercase transition-colors duration-300 hover:border-signal hover:text-signal lg:self-center"
            >
              Ask about a site →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
