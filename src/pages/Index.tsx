import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="grain relative min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="blob drift-a left-[-10%] top-[-12%] h-[520px] w-[520px] bg-[var(--violet)] opacity-30" />
        <div className="blob drift-b right-[-8%] top-[18%] h-[420px] w-[420px] bg-[var(--cyan)] opacity-15" />
        <div className="blob drift-a bottom-[-10%] left-[25%] h-[460px] w-[460px] bg-[var(--violet)] opacity-15" />
      </div>

      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[var(--violet)] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-[var(--bg)] via-[var(--bg)]/75 to-transparent" aria-hidden="true" />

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
