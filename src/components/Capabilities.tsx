"use client";

import { Reveal, SectionHeading } from "./ui";

type Capability = {
  id: string;
  letter: string;
  rest: string;
  summary: string;
  accent: string;
  glow: string;
  items: string[];
};

const CAPS: Capability[] = [
  {
    id: "audit",
    letter: "A",
    rest: "udit",
    summary: "Control testing that runs on a schedule instead of on a quarter.",
    accent: "text-signal",
    glow: "group-hover:border-signal/50",
    items: [
      "Segregation-of-duties conflict detection across ERP role assignments",
      "User access reviews — ingest messy exports, emit a defensible exception report",
      "SOX and HIPAA control evidence captured as the run happens",
      "Native to the Workiva, ACL, and Arbutus toolchain your team already runs",
    ],
  },
  {
    id: "analytics",
    letter: "A",
    rest: "nalytics",
    summary: "The number, and the reason the number is what it is.",
    accent: "text-data",
    glow: "group-hover:border-data/50",
    items: [
      "Transaction, expense, and vendor anomaly detection",
      "Fraud analytics — Benford's law, duplicate testing, threshold-split detection",
      "Power BI and Tableau reporting built for senior leadership, not for analysts",
      "SQL straight against source systems, including SAP and ERP extracts",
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
      "End-to-end accounting and close automation",
      "Python and PowerShell pipelines with scheduled, monitored runs",
      "Idempotent and restart-safe — a failed run resumes, it doesn't double-post",
      "Unit-tested, version-controlled, and reviewable by someone who isn't me",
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
      "Document OCR and signature verification on uploaded evidence",
      "Unstructured documents to structured, queryable tables",
      "LLM agents with hard guardrails, evals, and a log of every decision",
      "Human review gates on anything with consequences — by design, not by default",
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
          lede="Analytics without audit context finds the wrong things. Automation without engineering discipline breaks quietly. AI without a gate is a liability. The combination is the offer."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {CAPS.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.07}>
              <article
                className={`group relative h-full border border-transparent bg-surface p-7 transition-all duration-500 hover:bg-surface-2 lg:p-9 ${c.glow}`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[0.7rem] tracking-[0.25em] text-ink-faint">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight lg:text-[1.7rem]">
                    <span className={c.accent}>{c.letter}</span>
                    <span className="text-ink">{c.rest}</span>
                  </h3>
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
      </div>
    </section>
  );
}
