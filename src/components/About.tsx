"use client";

import { Reveal, SectionHeading, Magnetic } from "./ui";

const CREDENTIALS = [
  { k: "MS Business Analytics", v: "University of Georgia, Terry College" },
  { k: "BA Business Administration", v: "Reinhardt University, cum laude" },
  { k: "PCAP", v: "Certified Associate in Python Programming" },
  { k: "Arbutus", v: "Certified Arbutus Analytics Professional" },
];

const TOOLS = [
  "SQL Server",
  "Python",
  "Power BI",
  "Tableau",
  "Excel",
  "SSRS",
  "Crystal Reports",
  "Sage X3",
  "SAP data",
  "ACL",
  "Arbutus",
  "Workiva",
  "R",
  "PowerShell",
  "Next.js",
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading index="05" eyebrow="About" title="Who you'd actually be working with." />

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="space-y-6 text-[1.02rem] leading-relaxed text-ink-dim">
            <Reveal>
              <p>
                I spent three years at a data analytics and IT audit consultancy
                building analytics and automation for organisations where
                mistakes are expensive — end-to-end accounting automation for a{" "}
                <span className="text-ink">billion-dollar insurer</span>, a
                data-driven fraud investigation for a{" "}
                <span className="text-ink">Fortune 1000</span> company, and
                segregation-of-duties and access-review work across multiple
                clients. I scoped the engagements, managed the client
                relationships, and wrote the code.
              </p>
            </Reveal>
            <Reveal delay={0.07}>
              <p>
                Today I work full time in ERP systems and reporting, and take on
                contract projects alongside it — for finance and compliance teams,
                and for{" "}
                <span className="text-ink">small and mid-sized businesses</span>{" "}
                that have the same problems as the big ones but not a department
                to throw at them.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p>
                My audit background shapes how I build:{" "}
                <span className="text-ink">everything checks its own work</span>.
                If a report doesn&apos;t tie out or an automation hits something
                unexpected, it tells you instead of quietly getting it wrong. And
                you deal with me directly — no account managers, no handoffs.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-mono text-[0.8rem] text-ink-faint">
                Based in Chattanooga, TN. Glad to meet in person locally, and
                working remotely with businesses anywhere.
              </p>
            </Reveal>
          </div>

          <div className="space-y-10">
            <Reveal delay={0.1}>
              <div>
                <div className="font-mono text-[0.64rem] tracking-[0.22em] text-ink-faint uppercase">
                  Credentials
                </div>
                <dl className="mt-4 space-y-4">
                  {CREDENTIALS.map((c) => (
                    <div key={c.k} className="border-l border-line pl-4">
                      <dt className="font-display text-[0.98rem] font-medium text-ink">
                        {c.k}
                      </dt>
                      <dd className="mt-0.5 text-[0.82rem] text-ink-faint">{c.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div>
                <div className="font-mono text-[0.64rem] tracking-[0.22em] text-ink-faint uppercase">
                  Toolchain
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {TOOLS.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-line bg-surface px-2.5 py-1 font-mono text-[0.7rem] text-ink-dim transition-colors duration-300 hover:border-signal/40 hover:text-signal"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ---- Contact ------------------------------------------------- */}
        <div id="contact" className="mt-28 scroll-mt-28 lg:mt-36">
          <div className="rule-fade mb-16 h-px w-full" />
          <Reveal>
            <p className="font-mono text-[0.7rem] tracking-[0.28em] text-signal uppercase">
              Contact
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            {/* Swappable framing block — change this headline and the CTA
                below to pivot between client-facing and role-facing. */}
            <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-ink">
              If your reporting, controls, or busywork still run on{" "}
              <span className="text-signal display-glow">spreadsheets and hope</span>
              , let&apos;s talk.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic href="mailto:tyler@tylerhoylman.com">
                tyler@tylerhoylman.com
              </Magnetic>
              <Magnetic href="tel:+16783736033" variant="ghost">
                678.373.6033
              </Magnetic>
              <Magnetic
                href="https://www.linkedin.com/in/tylerhoylman"
                variant="ghost"
              >
                LinkedIn
              </Magnetic>
              <Magnetic href="https://github.com/tgh99158" variant="ghost">
                GitHub
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
