import portrait from "@/assets/profile-portrait.webp";
import Magnetic from "./Magnetic";

const stack = ["Angular", "TypeScript", "RxJS", "Tailwind CSS", "REST APIs", "Git"];

export default function Hero() {
  return (
    <section id="top" className="relative pb-4 pt-28 sm:pt-32">
      <div className="shell">
        <div className="grid grid-cols-12 gap-3 sm:gap-4">
          <div className="card grad-ring animate-rise col-span-12 flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--cyan)] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--cyan)]" />
              </span>
              <p className="mono text-[10.5px] uppercase tracking-[0.22em] text-[var(--muted)]">
                Front-end developer · Angular &amp; TypeScript
              </p>
            </div>

            <h1 className="mt-8 text-[clamp(2.5rem,5.4vw,4.3rem)] font-bold leading-[0.94] tracking-[-0.045em]">
              <span className="grad-text">Youssef</span>
              <br />
              Ebraheem Ahmed
            </h1>

            <div className="mt-7 max-w-[36rem] space-y-1.5 text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
              <p>
                Computers and Information graduate, Information Systems department, and a Route Academy
                graduate.
              </p>
              <p>One year of hands-on Angular and TypeScript.</p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full grad-bg px-6 py-3.5 text-sm font-semibold text-[#07080b] shadow-[0_18px_45px_-18px_rgba(124,92,255,0.9)]"
              >
                View the work
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true">
                  <path d="M12 4v15M6 13l6 6 6-6" />
                </svg>
              </Magnetic>
              <Magnetic
                href="mailto:youseffebraheem351@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3.5 text-sm font-medium text-[var(--text)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
              >
                Email me
              </Magnetic>
            </div>
          </div>

          <div className="card animate-rise relative col-span-12 min-h-[380px] overflow-hidden p-0 lg:col-span-5 lg:min-h-0" style={{ animationDelay: "120ms" }}>
            <img
              src={portrait}
              alt="Youssef Ebraheem Ahmed"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[50%_22%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/25 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
              <span className="glass mono rounded-full px-3 py-1.5 text-[9.5px] uppercase tracking-[0.18em] text-[var(--text)]">
                Damietta, Egypt
              </span>
              <span className="glass mono flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[9.5px] uppercase tracking-[0.18em] text-[var(--text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available
              </span>
            </div>
          </div>

          <div className="card animate-rise col-span-6 p-5 sm:p-6 lg:col-span-3" style={{ animationDelay: "200ms" }}>
            <p className="mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">Focus</p>
            <p className="mt-3 text-lg font-medium leading-tight">Front-end</p>
            <p className="mt-1 text-sm text-[var(--muted)]">Angular · TypeScript</p>
          </div>

          <div className="card animate-rise col-span-6 p-5 sm:p-6 lg:col-span-5" style={{ animationDelay: "260ms" }}>
            <p className="mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--text)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card animate-rise col-span-12 flex items-center justify-between gap-4 p-5 sm:p-6 lg:col-span-4" style={{ animationDelay: "320ms" }}>
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">Status</p>
              <p className="mt-3 text-sm leading-snug">Open to remote front-end roles</p>
            </div>
            <a
              href="#contact"
              aria-label="Go to contact"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
