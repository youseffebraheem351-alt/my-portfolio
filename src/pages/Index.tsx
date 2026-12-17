import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import { useSmoothScroll } from "@/lib/useSmoothScroll";

const Index = () => {
  useSmoothScroll();

  return (
    <div className="grain relative min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
      <Cursor />
      <ScrollProgress />

      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="blob left-[-12%] top-[-14%] h-[560px] w-[560px] bg-[var(--violet)] opacity-[0.13]" />
        <div className="blob right-[-10%] top-[26%] h-[460px] w-[460px] bg-[var(--cyan)] opacity-[0.06]" />
        <div className="blob bottom-[-12%] left-[22%] h-[520px] w-[520px] bg-[var(--violet)] opacity-[0.07]" />
      </div>

      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[var(--violet)] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-[var(--bg)] via-[var(--bg)]/75 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Work />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
