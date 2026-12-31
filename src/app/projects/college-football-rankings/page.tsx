import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RankingsTable from "@/components/projects/RankingsTable";
// Written by scripts/cfb_rankings.py, which the deploy workflow runs before each build.
import data from "@/data/cfb-rankings.json";

const TITLE = "College Football Rankings — Tyler Hoylman";
const DESCRIPTION =
  "Every FBS team ranked on what it has earned this season: results, margin, and strength of schedule. Updated through the season.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/projects/college-football-rankings" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/projects/college-football-rankings",
    siteName: "Tyler Hoylman",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "#method", label: "Method" },
];

const METHOD = [
  {
    title: "Margin and schedule",
    body: "Each team starts with its average scoring margin, adjusted for home field and for how good its opponents were. Margins stop counting past 28 points, so running up the score earns nothing.",
  },
  {
    title: "Winning",
    body: "That number is scaled by win percentage. Losing late in the season costs a little more than losing early.",
  },
  {
    title: "Big wins",
    body: "Beating a top-25 team adds a point to the rating, a top-10 team two, and a top-5 team three.",
  },
  {
    title: "Head to head",
    body: "If a team sits directly below one it beat, the two trade places, unless they split their meetings.",
  },
];

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export default function CollegeFootballRankings() {
  return (
    <>
      <Nav links={LINKS} logoHref="/" />
      <main id="main" className="relative z-[2]">
        <section className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
          <h1 className="font-display text-[clamp(2rem,5vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-ink">
            {data.season} {data.label} Rankings
          </h1>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-ink-dim">
            All {data.teams.length}{" "}
            FBS college football teams, ranked by what they&apos;ve earned on the field. Includes games through {longDate(data.through)}. Change is measured from{" "}
            {data.changeSince}.
          </p>
          <div className="mt-10">
            <RankingsTable teams={data.teams} />
          </div>
        </section>

        <div className="rule-fade mx-auto h-px max-w-6xl" />

        <section id="method" className="mx-auto max-w-6xl px-6 py-24 lg:px-10">
          <h2 className="font-display text-[clamp(1.7rem,3.6vw,2.5rem)] leading-tight font-semibold tracking-[-0.02em] text-ink">
            How the rating works
          </h2>
          <dl className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {METHOD.map((m) => (
              <div key={m.title}>
                <dt className="font-display text-[1.15rem] font-semibold text-ink">{m.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-dim">{m.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-3xl leading-relaxed text-ink-dim">
            The model only knows this season&apos;s scores: no preseason polls, recruiting, or last
            year&apos;s results. That makes the first few weeks rough, and it settles down as teams
            play more games. Built in Python with data from{" "}
            <a
              href="https://collegefootballdata.com"
              className="text-ink underline decoration-line-bright underline-offset-4 transition-colors hover:text-signal"
            >
              CollegeFootballData.com
            </a>
            .
          </p>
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
