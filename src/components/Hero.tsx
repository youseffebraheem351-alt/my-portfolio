import avatar from "@/assets/profile-avatar.webp";
import Reveal from "./Reveal";

const specs = [
  { label: "Now", value: "Open to remote front-end roles" },
  { label: "Focus", value: "Angular · TypeScript · RxJS" },
  { label: "Base", value: "Damietta, Egypt" },
  { label: "Latest", value: "PlayGrid, a games catalogue" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="shell">
        <div className="grid gap-y-12 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-12">
            <div className="animate-rise flex items-center gap-3" style={{ animationDelay: "60ms" }}>
              <img
                src={avatar}
                alt="Youssef Ebraheem Ahmed"
                width={44}
                height={44}
                fetchPriority="high"
                decoding="async"
                className="h-11 w-11 rounded-full border border-line object-cover grayscale"
              />
              <p className="eyebrow">Front-end developer<span className="hidden sm:inline"> · Angular &amp; TypeScript</span></p>
            </div>

            <h1 className="hero-name animate-rise mt-7" style={{ animationDelay: "140ms" }}>
              Youssef Ebraheem
              <br />
              <em className="text-accent">Ahmed</em>
            </h1>
          </div>

          <div className="md:col-span-6 md:pt-2">
            <div className="animate-rise max-w-measure space-y-1.5" style={{ animationDelay: "240ms" }}>
              <p className="text-[15px] leading-relaxed text-ink-soft sm:text-base">
                Computers and Information graduate, Information Systems department, and a Route Academy
                graduate.
              </p>
              <p className="text-[15px] leading-relaxed text-ink-soft sm:text-base">
                One year of hands-on Angular and TypeScript.
              </p>
            </div>

            <div className="animate-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "340ms" }}>
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm text-paper transition-transform duration-300 hover:-translate-y-0.5"
              >
                See selected work
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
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
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm text-ink transition-colors duration-300 hover:border-ink"
              >
                Email me
              </a>
            </div>

            <p className="animate-rise mt-8 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft" style={{ animationDelay: "420ms" }}>
              Damietta, Egypt · UTC+2 · English B1–B2
            </p>
          </div>

          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <Reveal delay={260}>
              <div className="border border-line bg-surface/70 p-5">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="eyebrow">Right now</span>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    available
                  </span>
                </div>
                <dl className="mt-4 space-y-3.5">
                  {specs.map((spec) => (
                    <div key={spec.label} className="flex items-baseline justify-between gap-4">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                        {spec.label}
                      </dt>
                      <dd className="text-right text-[13px] leading-snug text-ink">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
