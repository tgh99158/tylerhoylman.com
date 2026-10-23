"use client";

import { motion, useReducedMotion } from "motion/react";
import CompassMark from "./CompassMark";
import GridField from "./GridField";
import { Magnetic } from "./ui";

/** Two lines: analytics + audit, then automation. */
const HEADLINE: { word: string; accent?: boolean }[][] = [
  [{ word: "Numbers" }, { word: "you" }, { word: "can" }, { word: "trust.", accent: true }],
  [{ word: "Work" }, { word: "that" }, { word: "runs" }, { word: "itself." }],
];

const PROOF = [
  { stat: "$1B+", label: "Insurer — accounting automation delivered end to end" },
  { stat: "F1000", label: "Fortune 1000 — fraud investigation led with SQL, Python, Power BI" },
  { stat: "ERP", label: "Daily reporting work in Sage X3, SQL Server, SSRS, Crystal" },
  { stat: "MSBA", label: "UGA Terry College of Business — Business Analytics" },
];

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden">
      <GridField className="opacity-70" />

      {/* Vignette keeps the grid from competing with the headline. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, transparent 20%, var(--color-void) 78%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-20 lg:px-10 lg:pt-40 lg:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* ---- Copy ------------------------------------------------- */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.7rem] tracking-[0.28em] uppercase"
            >
              <span className="text-signal">Audit</span>
              <Dot />
              <span className="text-signal">Analytics</span>
              <Dot />
              <span className="text-signal">Automation</span>
              <Dot />
              <span className="text-signal">AI</span>
            </motion.div>

            <h1 className="mt-7 font-display text-[clamp(2.3rem,4.6vw,3.4rem)] leading-[1.04] font-semibold tracking-[-0.035em]">
              {HEADLINE.map((line, li) => (
                <span key={li} className="block">
                  {line.map((w, wi) => {
                    const i = li * 4 + wi;
                    return (
                      <span key={wi} className="inline-block overflow-hidden pb-[0.08em]">
                        <motion.span
                          className={`inline-block ${
                            w.accent ? "text-signal display-glow" : "text-ink"
                          }`}
                          initial={reduced ? { opacity: 0 } : { y: "108%" }}
                          animate={reduced ? { opacity: 1 } : { y: 0 }}
                          transition={{
                            duration: 0.85,
                            delay: 0.15 + i * 0.075,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          {w.word}
                        </motion.span>
                        {wi < line.length - 1 && (
                          <span className="inline-block">&nbsp;</span>
                        )}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.72 }}
              className="mt-8 max-w-xl text-[1.06rem] leading-relaxed text-ink-dim"
            >
              Analytics, reporting, and automation built with an auditor&apos;s
              discipline — dashboards people actually use, reports that send
              themselves, controls that test themselves, and AI where it earns
              its place. For small businesses, finance and compliance teams, and
              everyone in between.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnetic href="#capabilities">
                What I do
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Magnetic>
              <Magnetic href="#contact" variant="ghost">
                Start a conversation
              </Magnetic>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.72rem] tracking-[0.14em] text-ink-faint uppercase"
            >
              <span className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-pass opacity-70 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-pass" />
                </span>
                Taking on new projects
              </span>
              <span className="h-3 w-px bg-line-bright" />
              <span>Chattanooga, TN</span>
              <span className="h-3 w-px bg-line-bright" />
              <span>Remote</span>
            </motion.div>
          </div>

          {/* ---- Mark -------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[22rem] lg:max-w-none"
          >
            <CompassMark />
          </motion.div>
        </div>

        {/* ---- Proof bar ----------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15 }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:mt-28 lg:grid-cols-4"
        >
          {PROOF.map((p) => (
            <div
              key={p.stat}
              className="group bg-surface p-5 transition-colors duration-500 hover:bg-surface-2 lg:p-6"
            >
              <div className="font-display text-2xl font-semibold tracking-tight text-ink transition-colors duration-500 group-hover:text-signal lg:text-[1.75rem]">
                {p.stat}
              </div>
              <div className="mt-2 text-[0.78rem] leading-snug text-ink-faint">
                {p.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="h-1 w-1 rounded-full bg-line-bright" aria-hidden="true" />;
}
