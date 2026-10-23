"use client";

import { Reveal, SectionHeading } from "../ui";

const SCHOOLS = [
  {
    school: "University of Georgia",
    sub: "Terry College of Business",
    degree: "MS, Business Analytics",
    dates: "2021 – 2022",
    note: "3.8 GPA. UGA Baseball project with fellow MSBA students: built a SQL database, analyzed TrackMan data for performance, built Tableau dashboards, and presented findings to the coaches.",
  },
  {
    school: "Reinhardt University",
    sub: "Waleska, GA",
    degree: "BA, Business Administration — cum laude",
    dates: "2016 – 2020",
    note: "HOPE Scholarship and President's List. Scholarship athlete on the university golf team.",
  },
];

const CERTS = [
  { name: "Certified Arbutus Analytics Professional", by: "Arbutus Software" },
  { name: "PCAP — Certified Associate in Python Programming", by: "Python Institute" },
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading index="06" eyebrow="Education" title="Education & certifications." />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {SCHOOLS.map((s, i) => (
              <Reveal key={s.school} delay={i * 0.06}>
                <article className="bg-surface p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-[1.3rem] font-semibold tracking-tight text-ink">
                      {s.school}
                    </h3>
                    <span className="font-mono text-[0.66rem] tracking-[0.14em] text-ink-faint uppercase">
                      {s.dates}
                    </span>
                  </div>
                  <p className="mt-1 text-[0.84rem] text-ink-faint">{s.sub}</p>
                  <p className="mt-3 font-medium text-ink-dim">{s.degree}</p>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-faint">{s.note}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-line bg-surface p-7">
              <div className="font-mono text-[0.64rem] tracking-[0.22em] text-ink-faint uppercase">
                Certifications
              </div>
              <dl className="mt-5 space-y-5">
                {CERTS.map((c) => (
                  <div key={c.name} className="border-l border-signal/50 pl-4">
                    <dt className="font-display text-[1rem] font-medium text-ink">{c.name}</dt>
                    <dd className="mt-0.5 text-[0.82rem] text-ink-faint">{c.by}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
