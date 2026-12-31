"use client";

import { Reveal, SectionHeading } from "../ui";

export default function Bio() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading index="01" eyebrow="About" title="Who you'd actually be working with." />

        <div className="mt-12 max-w-3xl space-y-6 text-[1.04rem] leading-relaxed text-ink-dim">
          <Reveal>
            <p>
              I spent three years at a data analytics and IT audit consultancy
              building analytics and automation for organisations where mistakes
              are expensive — end-to-end accounting automation for a{" "}
              <span className="text-ink">billion-dollar insurer</span>, fraud
              analytics for a <span className="text-ink">Fortune 1000</span>{" "}
              restaurant chain, and pricing models for a global one. I scoped the
              engagements, wrote the statements of work, managed the client
              relationships, and wrote the code.
            </p>
          </Reveal>
          <Reveal delay={0.07}>
            <p>
              From there I became the ERP systems and reporting specialist at
              Vincit Group in Chattanooga, where I built and maintained the
              reports, SQL views, and automated report delivery that finance,
              production, and supply chain teams ran on, along with the
              requirements gathering, upgrade testing, and end-user training that
              come with owning a system. Today I&apos;m a data analyst at
              HomeServe, and I take on the occasional analytics or automation
              project through this site.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <p>
              The audit background shapes how I build:{" "}
              <span className="text-ink">everything checks its own work</span>.
              Anyone can write a query that produces a number. I care about the
              part most reporting skips — being able to show where the number came
              from, and flagging it when something doesn&apos;t tie out instead of
              letting it quietly be wrong.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
