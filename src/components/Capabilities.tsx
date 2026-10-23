"use client";

import { Reveal, SectionHeading } from "./ui";

/* Pain points a small-business owner recognises before they know what to
   call the fix. Each one maps to a service below. */
const SYMPTOMS = [
  "Someone rebuilds the same spreadsheet report every Monday",
  "The numbers in two systems never quite match",
  "Orders or invoices get retyped from email into your software",
  "Your website is out of date — or you don't have one",
];

type Service = {
  id: string;
  n: string;
  title: string;
  summary: string;
  accent: string;
  glow: string;
  items: string[];
};

const SERVICES: Service[] = [
  {
    id: "reporting",
    n: "01",
    title: "Reporting",
    summary: "Know where the business stands without digging for it.",
    accent: "text-data",
    glow: "group-hover:border-data/50",
    items: [
      "Dashboards for sales, cash, inventory, and jobs — on your phone or desk",
      "Reports that build and email themselves on a schedule, to the right people",
      "Pulls from the systems you already use: accounting, ERP, POS, CRM, Excel",
      "Data cleaned up once, so everyone works from the same numbers",
    ],
  },
  {
    id: "automation",
    n: "02",
    title: "Process automation",
    summary: "Hand the repetitive work to something that doesn't get tired.",
    accent: "text-pass",
    glow: "group-hover:border-pass/50",
    items: [
      "Stop copying data between systems by hand",
      "Invoices, orders, and forms read automatically — PDFs and email included",
      "Checks that catch duplicate bills and mistakes before money goes out",
      "Documented and handed over, so you're never stuck depending on me",
    ],
  },
  {
    id: "websites",
    n: "03",
    title: "Websites",
    summary: "A fast, professional site that brings customers to you.",
    accent: "text-signal",
    glow: "group-hover:border-signal/50",
    items: [
      "Modern, fast sites that look right on every phone",
      "Built to be found on Google, local search basics included",
      "Clear calls to action — calls, quote requests, bookings",
      "Low-cost hosting, and you own the domain and the code",
    ],
  },
];

export default function Capabilities() {
  return (
    <section id="services" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading
          index="01"
          eyebrow="Services"
          title={
            <>
              The tools big companies use,{" "}
              <span className="text-signal">sized for yours</span>.
            </>
          }
          lede="Large companies have whole teams for reporting, automation, and their web presence. Small businesses usually have one busy person and a spreadsheet. I fill that gap on a project basis — you get the result without hiring for it."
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

        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          {SERVICES.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.07}>
              <article
                className={`group relative h-full border border-transparent bg-surface p-7 transition-all duration-500 hover:bg-surface-2 lg:p-9 ${c.glow}`}
              >
                <div className="flex items-baseline gap-4">
                  <span className={`font-mono text-[0.7rem] tracking-[0.25em] ${c.accent}`}>
                    {c.n}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink lg:text-[1.55rem]">
                    {c.title}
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
