import Reveal from "./Reveal";
import SectionRail from "./SectionRail";

const toolkit = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS & Sass"] },
  { group: "Framework", items: ["Angular", "RxJS", "Signals", "Tailwind CSS", "Bootstrap"] },
  { group: "Data", items: ["REST APIs", "JSON", "Token auth"] },
  { group: "Tools", items: ["Git", "GitHub", "Vite", "VS Code"] },
];

const facts = [
  { label: "Based", value: "Damietta, Egypt" },
  { label: "Education", value: "Computers & Information, Information Systems" },
  { label: "Training", value: "Route Academy, front-end" },
];

export default function About() {
  return (
    <SectionRail id="about" index="02" label="About">
      <div className="grid grid-cols-12 gap-3 sm:gap-4">
        <Reveal className="col-span-12 lg:col-span-7">
          <div className="card grad-ring relative h-full overflow-hidden p-7 sm:p-10">
            <div className="blob -left-24 bottom-0 h-60 w-60 bg-[var(--violet)] opacity-[0.18]" aria-hidden="true" />
            <h2 className="relative text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.02]">
              Interfaces that feel <span className="grad-text">finished</span>.
            </h2>
            <div className="relative mt-7 max-w-[42ch] space-y-4 text-[14.5px] leading-[1.75] text-[var(--muted)]">
              <p>
                I&apos;m a front-end developer in Damietta, Egypt. I studied Information Systems at the
                faculty of Computers and Information, then went through Route Academy&apos;s front-end
                program. For the past year I&apos;ve been building Angular applications: components,
                signals, RxJS data flow, and the small details that make a screen feel finished.
              </p>
              <p>
                I care about how a page feels — the spacing, the motion, the load time — and about code
                the next person can read. Right now I&apos;m looking for a remote front-end role where I
                can keep building and keep learning.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="col-span-12 lg:col-span-5">
          <div className="card h-full p-7 sm:p-9">
            <p className="label">Toolkit</p>
            <div className="mt-6 space-y-6">
              {toolkit.map((group) => (
                <div key={group.group}>
                  <p className="mono text-[10px] uppercase tracking-[0.18em] text-[var(--faint)]">
                    {group.group}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11.5px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {facts.map((fact, index) => (
          <Reveal key={fact.label} delay={140 + index * 60} className="col-span-12 sm:col-span-4">
            <div className="card h-full p-6 sm:p-7">
              <p className="label">{fact.label}</p>
              <p className="mt-3 text-[13.5px] leading-snug">{fact.value}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionRail>
  );
}
