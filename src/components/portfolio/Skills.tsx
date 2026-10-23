"use client";

import { Reveal, SectionHeading } from "../ui";

const GROUPS: { label: string; accent: string; items: string[] }[] = [
  {
    label: "Analytics & BI",
    accent: "text-data",
    items: ["SQL Server", "Power BI", "Tableau", "SSRS", "Crystal Reports", "Nectari / SEI", "Excel", "R"],
  },
  {
    label: "Audit & controls",
    accent: "text-signal",
    items: ["ACL", "Arbutus Analyzer", "Workiva", "Fraud analytics", "Segregation of duties", "Access reviews"],
  },
  {
    label: "Automation & code",
    accent: "text-pass",
    items: ["Python", "pandas", "PowerShell", "Data-driven subscriptions", "pytest", "Git"],
  },
  {
    label: "Statistics & modeling",
    accent: "text-ai",
    items: ["Time-series forecasting", "Anomaly detection", "Statistical analysis", "Pricing models"],
  },
  {
    label: "Systems",
    accent: "text-ink-dim",
    items: ["Sage X3", "SAP data", "Salesforce"],
  },
  {
    label: "Web",
    accent: "text-ink-dim",
    items: ["Next.js", "React", "Tailwind CSS", "Cloudflare Pages"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading index="05" eyebrow="Skills" title="The toolchain." />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g, i) => (
            <Reveal key={g.label} delay={Math.min(i * 0.05, 0.2)} className="h-full">
              <div className="h-full bg-surface p-6 lg:p-7">
                <div className={`font-mono text-[0.64rem] tracking-[0.22em] uppercase ${g.accent}`}>
                  {g.label}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-line bg-void/50 px-2.5 py-1 font-mono text-[0.7rem] text-ink-dim transition-colors duration-300 hover:border-signal/40 hover:text-signal"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
