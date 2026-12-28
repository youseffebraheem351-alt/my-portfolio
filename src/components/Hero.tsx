import portrait from "@/assets/profile-portrait.webp";
import { ArrowRight, Whatsapp } from "./Icons";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" className="relative scroll-mt-24 overflow-hidden sm:scroll-mt-28">
      <div className="wash" aria-hidden="true" />

      <div className="shell relative pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pt-44">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <Reveal>
            <p className="text-[19px] font-medium tracking-[-0.02em] sm:text-[21px]">
              Hey, I&apos;m Youssef Ebraheem Ahmed
            </p>

            <h1 className="mt-4 text-[clamp(1.95rem,8vw,3.2rem)] font-medium leading-[1.06] tracking-[-0.03em]">
              Front-end developer
              <br />
              Angular &amp; React
            </h1>
            <p className="mt-6 max-w-[34ch] text-[19px] leading-[1.4] tracking-[-0.02em] text-[var(--muted)] sm:text-[21px]">
              Computers and Information graduate, Information Systems department, Assiut University. Route Academy graduate with one year of hands-on Angular and TypeScript.
            </p>

            <div className="mt-8 flex flex-nowrap items-center gap-3">
              <a href="https://wa.me/201029363208" className="btn btn-primary shrink-0 whitespace-nowrap">
                <Whatsapp className="shrink-0" />
                Contact
              </a>
              <a href="#projects" className="btn btn-outline group shrink-0 whitespace-nowrap">
                View my work
                <ArrowRight className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="mx-auto w-full max-w-[400px] lg:mx-0 lg:max-w-none lg:relative lg:left-6">
            <div className="card p-2">
              <img
                src={portrait}
                alt="Youssef Ebraheem Ahmed"
                width={960}
                height={1200}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full rounded-[18px] object-cover object-[50%_22%]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
