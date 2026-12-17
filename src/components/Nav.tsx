import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 sm:top-4">
      <div className="shell">
        <div
          className={`flex items-center justify-between gap-3 rounded-full border border-[var(--border)] px-3 py-2 transition-all duration-300 sm:px-4 ${
            lifted ? "bg-[var(--surface-strong)] shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl" : "bg-[var(--surface)] backdrop-blur-md"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 pl-1" aria-label="Youssef Ebraheem Ahmed, back to top">
            <span className="grid h-8 w-8 place-items-center rounded-xl grad-bg text-[11px] font-bold text-[#07080b]">
              YE
            </span>
            <span className="hidden text-sm font-medium tracking-[-0.01em] sm:inline">Youssef Ebraheem</span>
          </a>

          <nav className="flex items-center gap-1 sm:gap-2" aria-label="Sections">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-[12px] font-medium text-[var(--muted)] transition-colors duration-300 hover:bg-[var(--surface)] hover:text-[var(--text)]"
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
