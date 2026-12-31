"use client";

import { Reveal, SectionHeading } from "../ui";

type Discipline = "Audit" | "Analytics" | "Automation" | "Systems";

type Role = { title: string; dates?: string; bullets: string[] };

type Job = {
  company: string;
  descriptor?: string;
  location?: string;
  dates: string;
  disciplines: Discipline[];
  roles: Role[];
};

const DISCIPLINE_COLOR: Record<Discipline, string> = {
  Audit: "text-signal",
  Analytics: "text-data",
  Automation: "text-pass",
  Systems: "text-ink-dim",
};

const JOBS: Job[] = [
  {
    company: "HomeServe",
    dates: "January 2027 – Present",
    disciplines: ["Analytics"],
    roles: [{ title: "Data Analyst", bullets: [] }],
  },
  {
    company: "Vincit Group",
    location: "Chattanooga, TN",
    dates: "April 2025 – December 2026",
    disciplines: ["Analytics", "Automation", "Systems"],
    roles: [
      {
        title: "ERP Systems and Reporting Specialist",
        bullets: [
          "Reverse-engineered, troubleshot, and optimized SQL views, SSRS reports, and Crystal Reports on Sage X3 and the Nectari/SEI reporting layer, tracing report logic back to source tables for finance, production, and supply chain teams.",
          "Built and maintained automated data pipelines and SSRS data-driven subscriptions that delivered reporting across multiple business units.",
          "Integrated and modeled data from newly acquired entities so it aligned with the ERP framework.",
          "Gathered requirements, wrote functional specs, built test plans for system upgrades, and trained end users.",
        ],
      },
    ],
  },
  {
    company: "Fastrics",
    descriptor: "Data Analytics, IT Audit & Cybersecurity",
    location: "Tampa, FL · Remote",
    dates: "February 2022 – March 2025",
    disciplines: ["Analytics", "Audit", "Automation"],
    roles: [
      {
        title: "Sr. Analytics Consultant",
        dates: "Feb 2024 – Mar 2025",
        bullets: [
          "Led accounting automation projects for a billion-dollar insurance company that outperformed the prior process on accuracy and efficiency — owning scoping, statements of work, the client relationship, and the code.",
          "Built and maintained interactive Tableau and Power BI dashboards supporting pricing decisions across hundreds of locations.",
          "Led data-driven pricing model development for a global restaurant chain: competitor analysis, customer traffic modeling, and forecasting in Python and SQL.",
        ],
      },
      {
        title: "Data Analytics Consultant",
        dates: "Feb 2022 – Feb 2024",
        bullets: [
          "Data profiling, anomaly detection, and statistical analysis for fraud investigations at a Fortune 1000 restaurant chain — SQL against client systems, Python for analysis, Power BI for senior leadership.",
          "Developed audit automations in ACL against SAP data, improving the precision of audit testing.",
          "Designed and deployed automated analytical workflows that unified disparate data sources into clear guidance.",
        ],
      },
    ],
  },
  {
    company: "Cocounselor",
    location: "Atlanta, GA",
    dates: "September 2020 – March 2021",
    disciplines: ["Systems"],
    roles: [
      {
        title: "Salesforce Administrator",
        bullets: [
          "Administered Salesforce CRM users, permissions, and data; built reports, dashboards, and workflow automations.",
        ],
      },
    ],
  },
  {
    company: "Skyline Forming",
    location: "Mableton, GA",
    dates: "June 2020 – August 2020",
    disciplines: ["Analytics"],
    roles: [
      {
        title: "Data Analytics Intern",
        bullets: [
          "Created a plan to optimize Statement of Work forecasting using financial data from prior projects.",
        ],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading index="02" eyebrow="Experience" title="Where the work has been." />

        <ol className="relative mt-14 border-l border-line">
          {JOBS.map((j, i) => (
            <li key={j.company} className="relative pb-12 pl-8 last:pb-0 lg:pl-12">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className={`absolute top-[0.55rem] -left-[5px] h-[9px] w-[9px] rounded-full border ${
                  i === 0 ? "border-signal bg-signal" : "border-line-bright bg-void"
                }`}
              />
              <Reveal delay={Math.min(i * 0.05, 0.15)}>
                <div className="grid gap-4 lg:grid-cols-[0.8fr_1.6fr] lg:gap-12">
                  <div className="lg:sticky lg:top-28 lg:self-start">
                    <h3 className="font-display text-[1.5rem] leading-tight font-semibold tracking-tight text-ink">
                      {j.company}
                    </h3>
                    {j.descriptor && (
                      <p className="mt-1 text-[0.86rem] text-ink-dim">{j.descriptor}</p>
                    )}
                    <p className="mt-2 font-mono text-[0.68rem] tracking-[0.14em] text-ink-faint uppercase">
                      {j.dates}
                    </p>
                    {j.location && (
                      <p className="mt-1 font-mono text-[0.68rem] tracking-[0.14em] text-ink-faint uppercase">
                        {j.location}
                      </p>
                    )}
                    <p className="mt-3 font-mono text-[0.64rem] tracking-[0.16em] uppercase">
                      {j.disciplines.map((d, di) => (
                        <span key={d} className={DISCIPLINE_COLOR[d]}>
                          {di > 0 && <span className="text-ink-faint"> · </span>}
                          {d}
                        </span>
                      ))}
                    </p>
                  </div>

                  <div className="space-y-7">
                    {j.roles.map((r) => (
                      <div key={r.title}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h4 className="font-display text-[1.12rem] font-semibold tracking-tight text-ink">
                            {r.title}
                          </h4>
                          {r.dates && (
                            <span className="font-mono text-[0.66rem] tracking-[0.14em] text-ink-faint uppercase">
                              {r.dates}
                            </span>
                          )}
                        </div>
                        {r.bullets.length > 0 && (
                          <ul className="mt-3 space-y-2.5">
                            {r.bullets.map((b) => (
                              <li key={b} className="flex gap-3 text-[0.92rem] leading-relaxed text-ink-dim">
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.7em] h-px w-3 shrink-0 bg-line-bright"
                                />
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
