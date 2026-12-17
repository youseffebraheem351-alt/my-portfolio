import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

const details = [
  { label: "Email", value: "youseffebraheem351@gmail.com", href: "mailto:youseffebraheem351@gmail.com" },
  { label: "Phone", value: "010 2936 3208", href: "tel:+201029363208" },
  { label: "GitHub", value: "youseffebraheem351-alt", href: "https://github.com/youseffebraheem351-alt" },
  {
    label: "LinkedIn",
    value: "youssef-ebraheem",
    href: "https://www.linkedin.com/in/youssef-ebraheem-4bb30038b",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-10 sm:py-14">
      <div className="shell">
        <Reveal>
          <div className="card grad-ring relative overflow-hidden p-6 sm:p-10">
            <div className="blob drift-a -right-24 -top-24 h-72 w-72 bg-[var(--violet)] opacity-40" aria-hidden="true" />
            <div className="blob drift-b -bottom-28 left-1/3 h-64 w-64 bg-[var(--cyan)] opacity-25" aria-hidden="true" />

            <div className="relative">
              <p className="mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">03 — Contact</p>
              <h2 className="mt-3 max-w-[24ch] text-[clamp(1.9rem,4.4vw,3.2rem)] font-bold leading-[1.02]">
                Let&apos;s build something <span className="grad-text">worth keeping</span>.
              </h2>
              <p className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
                Open to remote front-end roles and freelance work. Email is the fastest way to reach me;
                the links below all work.
              </p>

              <Magnetic
                href="mailto:youseffebraheem351@gmail.com"
                className="mt-8 inline-flex items-center gap-3 rounded-full grad-bg px-6 py-3.5 text-sm font-semibold text-[#07080b] shadow-[0_18px_45px_-18px_rgba(124,92,255,0.9)]"
              >
                youseffebraheem351@gmail.com
              </Magnetic>

              <dl className="mt-10 grid gap-6 border-t border-[var(--border)] pt-7 sm:grid-cols-2 lg:grid-cols-4">
                {details.map((item) => (
                  <div key={item.label}>
                    <dt className="mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                      {item.label}
                    </dt>
                    <dd className="mt-2 text-sm">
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
      </div>
    </section>
  );
}
