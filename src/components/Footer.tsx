import { useEffect, useState } from "react";

const iconClass =
  "grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] text-[var(--faint)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text)]";

export default function Footer() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Africa/Cairo",
      }).format(new Date());

    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="pb-8 pt-2">
      <div className="shell">
        <div className="card grad-ring mb-6 flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <p className="text-[clamp(1.15rem,2vw,1.5rem)] font-medium leading-tight">
              Let's build something <span className="grad-text">clean</span>.
            </p>
            <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-[var(--muted)]">
              Available for front-end work: modern UI, smooth UX and performance-focused builds.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <a href="mailto:youseffebraheem351@gmail.com" aria-label="Email" className={iconClass}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </a>
            <a
              href="https://github.com/youseffebraheem351-alt"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className={iconClass}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/youssef-ebraheem-4bb30038b"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className={iconClass}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C20.4 8.75 22 10.7 22 14.2V21h-4v-6c0-1.6-.6-2.7-2-2.7-1.15 0-1.9.78-2.2 1.53-.1.27-.13.64-.13 1.02V21H9V9Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
            © {new Date().getFullYear()} Youssef Ebraheem Ahmed
          </p>
          <div className="mono flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
            <span>Damietta, EG · {time}</span>
            <a href="#top" className="link-underline text-[var(--text)]">
              Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
