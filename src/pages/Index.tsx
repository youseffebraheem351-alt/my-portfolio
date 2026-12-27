import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Toolkit from "@/components/Toolkit";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#toolkit"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-[var(--inverse-bg)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--inverse-ink)]"
      >
        Skip to content
      </a>

      <Nav />

      <main>
        <Hero />
        <Toolkit />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
