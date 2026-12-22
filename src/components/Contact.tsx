import { useState } from "react";
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, Whatsapp } from "./Icons";
import Reveal from "./Reveal";

const EMAIL = "youseffebraheem351@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="shell my-16 scroll-mt-24 sm:my-24 sm:scroll-mt-28">
      <Reveal>
        <div className="card relative overflow-hidden p-6 sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full bg-[var(--wash)] blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>
              <h2 className="serif text-[2.5rem] leading-[1.05] sm:text-[3.25rem]">Let&apos;s connect</h2>
              <p className="mt-5 max-w-[36ch] text-[17px] leading-[1.55] tracking-[-0.01em] text-[var(--muted)] sm:text-[19px]">
                I&apos;m open to front-end roles and freelance work. Tell me about the project or the
                role and I&apos;ll get back to you.
              </p>

              <div className="mt-8 flex flex-nowrap items-center gap-3">
                <a href={`mailto:${EMAIL}`} className="btn btn-primary shrink-0 whitespace-nowrap">
                  <Mail className="shrink-0" />
                  Email me
                </a>
                <a href="#projects" className="btn btn-outline group shrink-0 whitespace-nowrap">
                  See projects
                  <ArrowRight className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            <div className="rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-5 sm:p-8">
              <div className="border-b border-[var(--line)] pb-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[12px] tracking-[-0.01em] text-[var(--faint)]">Email</p>
                  <button
                    type="button"
                    onClick={copy}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="icon-btn shrink-0"
                  >
                    {copied ? <Check /> : <Copy />}
                  </button>
                </div>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-1 block text-[14px] font-medium tracking-[-0.01em] transition-opacity duration-300 hover:opacity-70 sm:text-[15px]"
                >
                  {EMAIL}
                </a>
              </div>

              <div className="border-b border-[var(--line)] py-5">
                <p className="text-[12px] tracking-[-0.01em] text-[var(--faint)]">Based in</p>
                <p className="mt-1 text-[15px] font-medium tracking-[-0.01em]">Damietta, Egypt</p>
              </div>

              <div className="flex items-center gap-2 pt-5">
                <a
                  href="https://github.com/youseffebraheem351-alt"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="icon-btn"
                >
                  <Github />
                </a>
                <a
                  href="https://www.linkedin.com/in/youssef-ebraheem-4bb30038b"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="icon-btn"
                >
                  <Linkedin />
                </a>
                <a
                  href="https://wa.me/201029363208"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="icon-btn"
                >
                  <Whatsapp />
                </a>
              </div>

              <p className="pt-6 text-[12px] tracking-[-0.01em] text-[var(--faint)]">
                © {new Date().getFullYear()} Youssef Ebraheem Ahmed
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
