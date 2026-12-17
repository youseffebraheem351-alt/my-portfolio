import { useState } from "react";
import Reveal from "./Reveal";
import SectionRail from "./SectionRail";

const EMAIL = "youseffebraheem351@gmail.com";

function CopyIcon({ copied }: { copied: boolean }) {
  return copied ? (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5L20 7" />
    </svg>
  ) : (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h8" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <SectionRail id="contact" index="03" label="Contact">
      <Reveal>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 sm:mb-16">
          <h2 className="text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[0.95]">
            Let's <span className="grad-text">connect</span>
          </h2>
          <span className="label pb-1.5">Open to work</span>
        </div>
      </Reveal>

      <Reveal delay={40}>
        <p className="mb-10 max-w-[52ch] text-[15px] leading-[1.7] text-[var(--muted)] sm:text-[16px]">
          Have a project in mind? Let's work together to bring your ideas to life.
        </p>
      </Reveal>

      <div className="grid grid-cols-12 gap-3 sm:gap-4">
        <Reveal className="col-span-12 lg:col-span-5">
          <div className="card grad-ring flex h-full flex-col p-7 sm:p-9">
            <div className="blob -right-20 -top-24 h-48 w-48 bg-[var(--violet)] opacity-25" aria-hidden="true" />
            <p className="label relative">Get in touch</p>

            <div className="relative mt-7 space-y-2.5">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--faint)]">Email</p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="truncate text-[14.5px] font-medium tracking-[-0.01em] text-[var(--text)] transition-colors hover:text-[var(--violet)]"
                  >
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={copy}
                    aria-label="Copy email address"
                    className="mono flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-1.5 text-[9.5px] uppercase tracking-[0.14em] text-[var(--text)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
                  >
                    <CopyIcon copied={copied} />
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--faint)]">Location</p>
                <p className="mt-2 text-[14.5px] font-medium tracking-[-0.01em]">Damietta, Egypt</p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--faint)]">
                  Availability
                </p>
                <a
                  href="tel:+201029363208"
                  className="mt-2 block text-[14.5px] font-medium tracking-[-0.01em] transition-colors hover:text-[var(--violet)]"
                >
                  010 2936 3208
                </a>
              </div>
            </div>

            <div className="relative mt-8 flex items-center gap-2.5">
              <span className="label">Follow me</span>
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
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="col-span-12 lg:col-span-7">
          <form onSubmit={submit} className="card flex h-full flex-col p-7 sm:p-9">
            <p className="label">Send a message</p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--faint)]">
                  Your name
                </span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[14px] text-[var(--text)] outline-none transition-colors placeholder:text-[var(--faint)] focus:border-[var(--border-strong)]"
                />
              </label>
              <label className="block">
                <span className="mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--faint)]">
                  Your email
                </span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[14px] text-[var(--text)] outline-none transition-colors placeholder:text-[var(--faint)] focus:border-[var(--border-strong)]"
                />
              </label>
            </div>

            <label className="mt-4 block flex-1">
              <span className="mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--faint)]">
                Your message
              </span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the project, the role, or the idea."
                className="mt-2 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[14px] leading-relaxed text-[var(--text)] outline-none transition-colors placeholder:text-[var(--faint)] focus:border-[var(--border-strong)]"
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="group inline-flex items-center gap-2.5 rounded-full grad-bg px-6 py-3.5 text-[13.5px] font-semibold text-[#07080b] shadow-[0_20px_50px_-20px_rgba(124,92,255,0.95)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Send message
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              <p className="text-[12px] text-[var(--faint)]">Opens in your mail app.</p>
            </div>
          </form>
        </Reveal>
      </div>
    </SectionRail>
  );
}
