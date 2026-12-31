import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { TeamLogo } from "@/components/projects/RankingsTable";
import rankings from "@/data/cfb-rankings.json";

const TITLE = "Projects — Tyler Hoylman";
const DESCRIPTION = "Personal projects by Tyler Hoylman, built on public data and running live.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/projects",
    siteName: "Tyler Hoylman",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "About" },
];

/** Add a project: give it a page under /projects and an entry here. */
const PROJECTS = [
  {
    href: "/projects/college-football-rankings",
    title: "College football rankings",
    body: "A rating model that ranks every FBS team on what it has earned: results, scoring margin, and strength of schedule. It updates itself through the season.",
    stack: ["Python", "NumPy", "GitHub Actions"],
    preview: <TopFive />,
  },
];

function TopFive() {
  return (
    <div>
      <p className="text-[0.85rem] text-ink-dim">
        Top five, {rankings.season} {rankings.label.toLowerCase()}
      </p>
      <ol className="mt-3">
        {rankings.teams.slice(0, 5).map((t) => (
          <li key={t.school} className="flex items-center gap-3 border-b border-line py-2 last:border-0">
            <span className="w-4 font-mono text-[0.85rem] text-ink-dim">{t.rank}</span>
            <TeamLogo team={t} />
            <span className="font-medium text-ink">{t.school}</span>
            <span className="ml-auto text-[0.9rem] text-ink-dim tabular-nums">{t.record}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Projects() {
  return (
    <>
      <Nav links={LINKS} logoHref="/" />
      <main id="main" className="relative z-[2]">
        <section className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
          <h1 className="font-display text-[clamp(2rem,5vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-ink">
            Personal projects
          </h1>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-ink-dim">
            Things I build for fun, on public data.
          </p>
          <div className="mt-12 space-y-6">
            {PROJECTS.map((p) => (
              <a
                key={p.href}
                href={p.href}
                className="group grid gap-10 rounded-2xl border border-line bg-surface p-7 transition-colors duration-500 hover:border-signal/40 hover:bg-surface-2 lg:grid-cols-[1.1fr_0.9fr] lg:p-10"
              >
                <div className="flex flex-col items-start">
                  <h2 className="font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] text-ink lg:text-[1.9rem]">
                    {p.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-ink-dim">{p.body}</p>
                  <p className="mt-4 text-[0.88rem] text-ink-dim">{p.stack.join(", ")}</p>
                  <span className="mt-7 font-medium text-signal lg:mt-auto lg:pt-7">
                    See the full rankings
                  </span>
                </div>
                {p.preview}
              </a>
            ))}
          </div>
        </section>
        <Contact
          headline={
            <>
              Working on something interesting?{" "}
              <span className="text-signal display-glow">Let&apos;s talk</span>.
            </>
          }
        />
      </main>
      <Footer />
    </>
  );
}
