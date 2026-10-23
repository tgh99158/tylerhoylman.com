"use client";

import { Reveal, SectionHeading } from "./ui";

const STEPS = [
  {
    n: "01",
    title: "Talk",
    body: "A short call about what's eating your time, what you're using today, and what a good outcome looks like. No jargon required.",
  },
  {
    n: "02",
    title: "Scope",
    body: "A written plan with what I'll build, what it costs, and when it'll be done — agreed before any work starts.",
  },
  {
    n: "03",
    title: "Build",
    body: "You see working pieces early and get plain-English updates along the way, so there are no surprises at the end.",
  },
  {
    n: "04",
    title: "Hand off",
    body: "Documentation and a walkthrough for your team. You own everything I build, and I'm around if you need changes later.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow="How it works"
          title={
            <>
              Simple process,{" "}
              <span className="text-signal">clear price</span>.
            </>
          }
          lede="Project-based contract work, scoped up front — whether it's a single dashboard or an ongoing controls program. You don't need to know what the solution is called, just what's slowing you down."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.07}>
              <article className="group relative h-full bg-surface p-7 transition-colors duration-500 hover:bg-surface-2">
                <span className="font-mono text-[0.7rem] tracking-[0.25em] text-signal">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">
                  {s.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-dim">{s.body}</p>
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-0 w-px bg-signal transition-all duration-700 group-hover:h-full"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
