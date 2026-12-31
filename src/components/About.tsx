"use client";

import { Reveal, SectionHeading } from "./ui";

/** Homepage About is deliberately just a doorway: the full bio, experience,
 *  skills, and credentials live on /portfolio so there's one place to keep
 *  them current. */
export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading index="05" eyebrow="About" title="Who you'd actually be working with." />

        <Reveal delay={0.1}>
          <a
            href="/portfolio"
            className="group relative mt-12 flex flex-col gap-6 overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-colors duration-500 hover:border-signal/40 hover:bg-surface-2 lg:flex-row lg:items-center lg:justify-between lg:p-10"
          >
            <div className="max-w-2xl">
              <div className="font-display text-2xl font-semibold tracking-tight text-ink lg:text-[1.7rem]">
                Tyler Hoylman
              </div>
              <p className="mt-3 text-[1rem] leading-relaxed text-ink-dim">
                Data analyst at HomeServe with a background in ERP reporting, IT
                audit, and analytics consulting, and an MS in Business Analytics
                from UGA.
                Based in Chattanooga, TN.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-signal px-6 py-3 font-mono text-[0.78rem] font-medium tracking-[0.14em] text-void uppercase transition-colors duration-300 group-hover:bg-[#ffc352] lg:self-center">
              Full background
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </span>
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-0 w-px bg-signal transition-all duration-700 group-hover:h-full"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
