import Reveal from "./Reveal";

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
    <section id="contact" className="py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">03 — Contact</p>
          <h2 className="display mt-4 text-[clamp(2.2rem,5vw,3.9rem)] font-medium leading-[0.98]">
            Let&apos;s work together<span className="text-accent">.</span>
          </h2>
          <p className="mt-6 max-w-[34rem] text-[15px] leading-relaxed text-ink-soft sm:text-base">
            Open to remote front-end roles and freelance work. Email is the fastest way to reach me; the
            links below all work.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <a
            href="mailto:youseffebraheem351@gmail.com"
            className="link-underline display mt-9 inline-block text-[1.35rem] font-medium tracking-[-0.02em] sm:text-[2rem]"
          >
            youseffebraheem351@gmail.com
          </a>
        </Reveal>

        <Reveal delay={140}>
          <dl className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {details.map((item) => (
              <div key={item.label}>
                <dt className="eyebrow">{item.label}</dt>
                <dd className="mt-2 text-sm">
                  <a
                    href={item.href}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="link-underline text-ink"
                  >
                    {item.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
