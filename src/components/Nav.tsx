import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Home", href: "#top" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 sm:top-5">
      <div className="shell">
        <div
          className={`flex items-center justify-between gap-3 rounded-full border px-2.5 py-2 transition-all duration-500 sm:px-3 ${
            lifted
              ? "border-[var(--border)] bg-[var(--glass-nav)] shadow-[0_24px_60px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 pl-1"
            aria-label="Youssef Ebraheem Ahmed, back to top"
          >
            <span className="grid h-8 w-8 place-items-center rounded-[10px] grad-bg text-[11px] font-bold text-[#07080b]">
              YE
            </span>
            <span className="hidden text-[13.5px] font-medium tracking-[-0.01em] sm:inline">
              Youssef Ebraheem
            </span>
          </a>

          <nav className="flex items-center gap-0.5 sm:gap-1" aria-label="Sections">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-[12.5px] font-medium text-[var(--muted)] transition-colors duration-300 hover:bg-[var(--surface)] hover:text-[var(--text)]"
              >
                {link.label}
              </a>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
