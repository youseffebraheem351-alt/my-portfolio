import portrait from "@/assets/profile-portrait.webp";
import Reveal from "./Reveal";

const toolkit = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS & Sass"] },
  { group: "Framework", items: ["Angular", "RxJS", "Signals", "Tailwind CSS", "Bootstrap"] },
  { group: "Data", items: ["REST APIs", "JSON", "Token auth"] },
  { group: "Tools", items: ["Git", "GitHub", "Vite", "VS Code"] },
];

export default function About() {
  return (
    <section id="about" className="border-t border-line py-20 md:py-28">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <p className="eyebrow">02 — About</p>
          <Reveal>
            <div className="thumb mt-6 aspect-[4/5] w-full max-w-[300px]">
              <img
                src={portrait}
                alt="Youssef Ebraheem Ahmed"
                loading="lazy"
                decoding="async"
                className="grayscale transition-[filter] duration-700 hover:grayscale-0"
              />
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <Reveal>
            <h2 className="display-xl">Interfaces, built with care.</h2>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-7 max-w-measure space-y-5 text-[15px] leading-relaxed text-ink-soft sm:text-base">
              <p>
                I&apos;m a front-end developer in Damietta, Egypt. I studied Information Systems at the
                faculty of Computers and Information, then went through Route Academy&apos;s front-end
                program. For the past year I&apos;ve been building Angular applications: components,
                signals, RxJS data flow, and the small details that make a screen feel finished.
              </p>
              <p>
                I care about how a page feels — the spacing, the motion, the load time — and about code the
                next person can read. Right now I&apos;m looking for a remote front-end role where I can
                keep building and keep learning.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-11 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {toolkit.map((group) => (
                <div key={group.group}>
                  <h3 className="eyebrow border-b border-line pb-2">{group.group}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-ink">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
