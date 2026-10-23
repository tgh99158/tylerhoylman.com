"use client";

import { motion } from "motion/react";
import GridField from "../GridField";
import { Magnetic } from "../ui";

const FACTS = [
  { k: "Current", v: "ERP Systems & Reporting Specialist", sub: "Vincit Group · since April 2025" },
  { k: "Previously", v: "Sr. Analytics Consultant", sub: "Fastrics · data analytics & IT audit" },
  { k: "Education", v: "MS Business Analytics", sub: "University of Georgia, Terry College" },
  { k: "Based", v: "Chattanooga, TN", sub: "Working locally and remotely" },
];

export default function PortfolioHero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <GridField className="opacity-50" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, transparent 20%, var(--color-void) 78%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-16 lg:px-10 lg:pt-40 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.7rem] tracking-[0.28em] uppercase"
            >
              <span className="text-ink-faint">Portfolio</span>
              <span className="h-px w-8 bg-line-bright" aria-hidden="true" />
              <span className="text-signal max-sm:tracking-[0.16em]">Audit · Analytics · Automation · AI</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-[1] font-semibold tracking-[-0.035em] text-ink"
            >
              Tyler Hoylman
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-5 font-display text-[clamp(1.25rem,2.4vw,1.6rem)] leading-snug font-medium tracking-[-0.01em] text-ink-dim"
            >
              Analytics, reporting, and automation —{" "}
              <span className="text-signal">built with an auditor&apos;s discipline</span>.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="mt-6 max-w-xl text-[1.04rem] leading-relaxed text-ink-dim"
            >
              4+ years across ERP reporting, analytics consulting, and IT audit. I
              build the reports, dashboards, and automation that teams rely on day
              to day — and make sure each one can show its work.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnetic href="#experience">
                Experience
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Magnetic>
              <Magnetic href="#contact" variant="ghost">
                Get in touch
              </Magnetic>
            </motion.div>
          </div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-1"
          >
            {FACTS.map((f) => (
              <div
                key={f.k}
                className="group bg-surface px-6 py-5 transition-colors duration-500 hover:bg-surface-2"
              >
                <dt className="font-mono text-[0.62rem] tracking-[0.22em] text-ink-faint uppercase">
                  {f.k}
                </dt>
                <dd className="mt-1.5 font-display text-[1.08rem] font-semibold tracking-tight text-ink transition-colors duration-500 group-hover:text-signal">
                  {f.v}
                </dd>
                <dd className="mt-0.5 text-[0.82rem] text-ink-faint">{f.sub}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
