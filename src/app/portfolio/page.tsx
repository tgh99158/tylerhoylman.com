import type { Metadata } from "next";
import Nav from "@/components/Nav";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import Bio from "@/components/portfolio/Bio";
import Experience from "@/components/portfolio/Experience";
import ExceptionFinder from "@/components/ExceptionFinder";
import Work from "@/components/Work";
import Skills from "@/components/portfolio/Skills";
import Education from "@/components/portfolio/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const TITLE = "Tyler Hoylman — Portfolio";
const DESCRIPTION =
  "Data analyst at HomeServe. Background, experience, and selected work: ERP reporting at Vincit Group, analytics and IT audit consulting at Fastrics, and an MS in Business Analytics from UGA. Chattanooga, TN.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/portfolio",
    siteName: "Tyler Hoylman",
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const LINKS = [
  { href: "/", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
];

const Rule = () => <div className="rule-fade mx-auto h-px max-w-6xl" />;

export default function Portfolio() {
  return (
    <>
      <Nav links={LINKS} logoHref="/" />
      <main id="main" className="relative z-[2]">
        <PortfolioHero />
        <Rule />
        <Bio />
        <Rule />
        <Experience />
        <Rule />
        <ExceptionFinder index="03" />
        <Rule />
        <Work index="04" />
        <Rule />
        <Skills />
        <Rule />
        <Education />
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
