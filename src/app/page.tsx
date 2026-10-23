import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import ExceptionFinder from "@/components/ExceptionFinder";
import Work from "@/components/Work";
import Process from "@/components/Process";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="relative z-[2]">
        <Hero />
        <div className="rule-fade mx-auto h-px max-w-6xl" />
        <Capabilities />
        <div className="rule-fade mx-auto h-px max-w-6xl" />
        <ExceptionFinder />
        <div className="rule-fade mx-auto h-px max-w-6xl" />
        <Work />
        <div className="rule-fade mx-auto h-px max-w-6xl" />
        <Process />
        <div className="rule-fade mx-auto h-px max-w-6xl" />
        <About />
      </main>
      <Footer />
    </>
  );
}
