"use client";

import type { ReactNode } from "react";
import { Reveal, Magnetic } from "./ui";

/** Contact block shared by every page. The headline is the swappable framing:
 *  the homepage speaks to clients, /portfolio speaks to "a role or a project". */
export default function Contact({ headline }: { headline: ReactNode }) {
  return (
    <section id="contact" className="relative scroll-mt-28 pb-24 lg:pb-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="rule-fade mb-16 h-px w-full" />
        <Reveal>
          <p className="font-mono text-[0.7rem] tracking-[0.28em] text-signal uppercase">
            Contact
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,5vw,3.6rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-ink">
            {headline}
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic href="mailto:tyler@tylerhoylman.com">tyler@tylerhoylman.com</Magnetic>
            <Magnetic href="tel:+16783736033" variant="ghost">
              678.373.6033
            </Magnetic>
            <Magnetic href="https://www.linkedin.com/in/tylerhoylman" variant="ghost">
              LinkedIn
            </Magnetic>
            <Magnetic href="https://github.com/tgh99158" variant="ghost">
              GitHub
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
