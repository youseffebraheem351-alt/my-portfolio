import portrait from "@/assets/profile-portrait.webp";

const socials = [
  { label: "GitHub", href: "https://github.com/youseffebraheem351-alt" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/youssef-ebraheem-4bb30038b" },
];

export default function Hero() {
  return (
    <section id="top" className="relative border-b border-line pt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative order-1 h-[46vh] min-h-[300px] w-full overflow-hidden lg:order-2 lg:col-span-5 lg:h-[calc(100vh-8rem)]">
          <img
            src={portrait}
            alt="Youssef Ebraheem Ahmed"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_26%] grayscale contrast-[1.05]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-paper via-paper/15 to-transparent lg:bg-gradient-to-r lg:from-paper lg:via-paper/25 lg:to-transparent" />
          <div className="absolute left-0 top-0 hidden h-full w-[3px] bg-accent lg:block" />
          <p className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70 lg:bottom-8 lg:left-8">
            Damietta, Egypt — 2026
          </p>
        </div>

        <div className="order-2 flex flex-col justify-center px-5 pb-14 pt-10 sm:px-8 lg:order-1 lg:col-span-7 lg:py-24 lg:pl-[max(2rem,calc((100vw-1200px)/2))] lg:pr-14">
          <div className="animate-rise flex items-center gap-3" style={{ animationDelay: "40ms" }}>
            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
            <p className="eyebrow">Front-end developer<span className="hidden sm:inline"> · Angular &amp; TypeScript</span></p>
          </div>

          <h1
            className="display animate-rise mt-7 text-[clamp(2.7rem,5.6vw,4.7rem)] font-medium leading-[0.92]"
            style={{ animationDelay: "120ms" }}
          >
            <span className="outline-text block">Youssef</span>
            <span className="block">Ebraheem Ahmed</span>
          </h1>

          <div
            className="animate-rise mt-8 max-w-[34rem] space-y-2 text-[15px] leading-relaxed text-ink-soft sm:text-base"
            style={{ animationDelay: "220ms" }}
          >
            <p>
              Computers and Information graduate, Information Systems department, and a Route Academy
              graduate.
            </p>
            <p>One year of hands-on Angular and TypeScript.</p>
          </div>

          <div className="animate-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "300ms" }}>
            <a
              href="#work"
              className="group inline-flex items-center gap-3 bg-accent px-6 py-3.5 text-sm font-medium on-accent transition-transform duration-300 hover:-translate-y-0.5"
            >
              View the work
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              >
                <path d="M12 4v15M6 13l6 6 6-6" />
              </svg>
            </a>
            <a
              href="mailto:youseffebraheem351@gmail.com"
              className="inline-flex items-center gap-2 border border-ink/25 px-6 py-3.5 text-sm font-medium transition-colors duration-300 hover:border-ink"
            >
              Email me
            </a>
          </div>

          <div
            className="animate-rise mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5"
            style={{ animationDelay: "380ms" }}
          >
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-ink"
              >
                {social.label} ↗
              </a>
            ))}
            <a
              href="tel:+201029363208"
              className="link-underline font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-ink"
            >
              010 2936 3208
            </a>
            <span className="ml-auto hidden font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft sm:inline">
              Open to remote roles
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
