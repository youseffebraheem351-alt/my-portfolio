import { useEffect, useRef } from "react";
import portrait from "@/assets/profile-portrait.webp";
import Magnetic from "./Magnetic";

const stack = ["Angular", "TypeScript", "RxJS", "Tailwind CSS", "REST APIs", "Git"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        node.style.setProperty("--px", x.toFixed(3));
        node.style.setProperty("--py", y.toFixed(3));
      });
    };

    node.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      node.removeEventListener("mousemove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div className="aurora" aria-hidden="true" />

      <div className="shell relative">
        <div className="grid grid-cols-12 gap-5 sm:gap-6 lg:gap-12">
          <div
            className="card grad-ring rise col-span-12 flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12"
            style={{ ["--d" as string]: "0ms" }}
          >
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--cyan)] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" />
              </span>
              <p className="label">Front-end developer · Angular &amp; TypeScript</p>
            </div>

            <p className="mono mt-10 text-[10.5px] uppercase tracking-[0.22em] text-[var(--faint)]">
              Hi, I'm
            </p>

            <h1 className="display mt-3 text-[clamp(2.7rem,6.6vw,5.6rem)]">
              <span className="grad-text">Youssef</span>
              <br />
              Ebraheem Ahmed
            </h1>

            <div className="mt-8 max-w-[38ch] space-y-3 text-[15px] leading-[1.7] text-[var(--muted)] sm:text-[16.5px]">
              <p>
                Computers and Information graduate, Information Systems department, and a Route Academy
                graduate.
              </p>
              <p>One year of hands-on Angular and TypeScript.</p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full grad-bg px-6 py-3.5 text-[13.5px] font-semibold text-[#07080b] shadow-[0_20px_50px_-20px_rgba(124,92,255,0.95)]"
              >
                View my work
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                >
                  <path d="M12 4v15M6 13l6 6 6-6" />
                </svg>
              </Magnetic>
              <Magnetic
                href="https://wa.me/201029363208"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-3.5 text-[13.5px] font-medium text-[var(--text)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
              >
                Contact me
              </Magnetic>
            </div>

            <div className="mt-8 flex items-center gap-2.5">
              <a
                href="https://github.com/youseffebraheem351-alt"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-[var(--faint)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/youssef-ebraheem-4bb30038b"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-[var(--faint)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C20.4 8.75 22 10.7 22 14.2V21h-4v-6c0-1.6-.6-2.7-2-2.7-1.15 0-1.9.78-2.2 1.53-.1.27-.13.64-.13 1.02V21H9V9Z" />
                </svg>
              </a>
              <a
                href="mailto:youseffebraheem351@gmail.com"
                aria-label="Send an email"
                className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] text-[var(--faint)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </a>
            </div>
          </div>

          <div
            className="rise relative col-span-12 min-h-[420px] overflow-hidden rounded-[24px] p-0 shadow-[0_50px_140px_-50px_rgba(124,92,255,0.65)] lg:col-span-5 lg:mt-8 lg:min-h-0"
            style={{ ["--d" as string]: "120ms" }}
          >
            <img
              src={portrait}
              alt="Youssef Ebraheem Ahmed"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full scale-[1.09] object-cover object-[50%_20%]"
              style={{
                transform:
                  "translate3d(calc(var(--px, 0) * -12px), calc(var(--py, 0) * -12px), 0) scale(1.09)",
                transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_15%_0%,rgba(124,92,255,0.22),transparent_58%)] mix-blend-screen"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070a] via-[#06070a]/25 to-transparent" />
            <div className="absolute left-4 top-4 flex gap-2">
              <span className="glass mono rounded-full px-3 py-1.5 text-[9.5px] uppercase tracking-[0.18em] text-[var(--text)]">
                Angular
              </span>
              <span className="glass mono rounded-full px-3 py-1.5 text-[9.5px] uppercase tracking-[0.18em] text-[var(--text)]">
                React
              </span>
            </div>
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
              <span className="glass mono rounded-full px-3 py-1.5 text-[9.5px] uppercase tracking-[0.18em] text-[var(--text)]">
                Damietta, Egypt
              </span>
              <span className="glass mono flex items-center gap-2 rounded-full px-3 py-1.5 text-[9.5px] uppercase tracking-[0.18em] text-[var(--text)]">
                <span className="pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available
              </span>
            </div>
          </div>

          <div
            className="card rise col-span-6 p-6 sm:p-7 lg:col-span-3"
            style={{ ["--d" as string]: "240ms" }}
          >
            <p className="label">Focus</p>
            <p className="mt-4 text-[17px] font-medium leading-tight">Front-end</p>
            <p className="mt-1.5 text-[13px] text-[var(--faint)]">Angular · TypeScript</p>
          </div>

          <div
            className="card rise col-span-6 p-6 sm:p-7 lg:col-span-5"
            style={{ ["--d" as string]: "300ms" }}
          >
            <p className="label">Stack</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11.5px] text-[var(--text)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="card rise col-span-12 flex items-center justify-between gap-4 p-6 sm:p-7 lg:col-span-4"
            style={{ ["--d" as string]: "360ms" }}
          >
            <div>
              <p className="label">Status</p>
              <p className="mt-4 text-[13.5px] leading-snug">Open to remote front-end roles</p>
            </div>
            <a
              href="#contact"
              aria-label="Go to contact"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--faint)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
