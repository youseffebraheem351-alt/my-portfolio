import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SectionRail from "./SectionRail";

const EMAIL = "youseffebraheem351@gmail.com";

const details = [
  { label: "Phone", value: "010 2936 3208", href: "tel:+201029363208" },
  { label: "GitHub", value: "youseffebraheem351-alt", href: "https://github.com/youseffebraheem351-alt" },
  {
    label: "LinkedIn",
    value: "youssef-ebraheem",
    href: "https://www.linkedin.com/in/youssef-ebraheem-4bb30038b",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, []);

  return (
    <SectionRail id="contact" index="03" label="Contact">
      <Reveal>
        <div className="card grad-ring relative overflow-hidden p-7 sm:p-10 lg:p-12">
          <div className="blob -right-28 -top-28 h-80 w-80 bg-[var(--violet)] opacity-25" aria-hidden="true" />
          <div className="blob -bottom-32 left-1/3 h-72 w-72 bg-[var(--cyan)] opacity-[0.15]" aria-hidden="true" />

          <div className="relative">
            <h2 className="max-w-[20ch] text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.0]">
              Let&apos;s build something <span className="grad-text">worth keeping</span>.
            </h2>
            <p className="mt-6 max-w-[42ch] text-[14.5px] leading-[1.7] text-[var(--muted)]">
              Open to remote front-end roles and freelance work. Email is the fastest way to reach me;
              the links below all work.
            </p>

            <button
              type="button"
              onClick={copy}
              className="group mt-9 flex w-full flex-col items-start gap-5 rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-6 text-left transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--surface-strong)] sm:flex-row sm:items-center sm:justify-between sm:p-7"
            >
              <span className="min-w-0">
                <span className="label block">Email</span>
                <span className="mt-2.5 block break-all text-[clamp(1.1rem,3.2vw,1.9rem)] font-medium tracking-[-0.025em]">
                  {EMAIL}
                </span>
              </span>
              <span
                aria-live="polite"
                className="glass mono flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[10px] uppercase tracking-[0.18em] text-[var(--text)]"
              >
                {copied ? (
                  <>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m4 12.5 5 5L20 6.5" />
                    </svg>
                    Copied
                  </>
                ) : (
                  <>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="11" height="11" rx="2.5" />
                      <path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6a2.5 2.5 0 0 0-2.5 2.5V13" />
                    </svg>
                    Copy
                  </>
                )}
              </span>
            </button>

            <a
              href={`mailto:${EMAIL}`}
              className="link-underline mt-5 inline-flex items-center gap-2 text-[13px] text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              Or open it in your mail app
            </a>

            <dl className="mt-10 grid gap-7 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="label">{item.label}</dt>
                  <dd className="mt-3 text-[13.5px]">
                    <a
                      href={item.href}
                      {...(item.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="link-underline text-[var(--text)]"
                    >
                      {item.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </SectionRail>
  );
}
