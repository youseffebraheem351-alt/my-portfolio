import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SectionRail from "./SectionRail";

const skills = [
  { name: "HTML5", level: 95 },
  { name: "CSS3", level: 90 },
  { name: "JavaScript", level: 88 },
  { name: "TypeScript", level: 85 },
  { name: "Angular", level: 90 },
  { name: "React", level: 80 },
  { name: "Tailwind CSS", level: 92 },
  { name: "Bootstrap", level: 88 },
  { name: "jQuery", level: 75 },
  { name: "Angular Material", level: 85 },
  { name: "Material UI", level: 78 },
  { name: "Sass", level: 88 },
  { name: "RxJS", level: 82 },
  { name: "Git", level: 85 },
  { name: "GitHub", level: 88 },
];

const stats = [
  { value: "1+", label: "Years experience" },
  { value: "5+", label: "Projects completed" },
  { value: "15+", label: "Technologies" },
  { value: "100%", label: "Passion" },
];

function useEntered<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return { ref, entered };
}

export default function Skills() {
  const { ref, entered } = useEntered<HTMLDivElement>();

  return (
    <SectionRail id="skills" index="01" label="Skills">
      <Reveal>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 sm:mb-16">
          <h2 className="text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[0.95]">
            My <span className="grad-text">tech stack</span>
          </h2>
          <span className="label pb-1.5">15 technologies · 2025—2026</span>
        </div>
      </Reveal>

      <Reveal delay={40}>
        <p className="mb-10 max-w-[52ch] text-[15px] leading-[1.7] text-[var(--muted)] sm:text-[16px]">
          Technologies I've worked with throughout my journey as a front-end developer, and how far I've
          taken each one.
        </p>
      </Reveal>

      <div ref={ref} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <Reveal key={skill.name} delay={index * 30}>
            <div className="card lift h-full p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[15px] font-medium tracking-[-0.01em]">{skill.name}</h3>
                <span className="mono text-[11px] tracking-[0.06em] text-[var(--faint)]">
                  {skill.level}%
                </span>
              </div>
              <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-[var(--surface)]">
                <div
                  className="h-full rounded-full grad-bg"
                  style={{
                    width: entered ? `${skill.level}%` : "0%",
                    transition: `width 1.1s cubic-bezier(0.16,1,0.3,1) ${index * 45}ms`,
                  }}
                />
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 60}>
            <div className="card grad-ring h-full p-6 sm:p-7">
              <p className="display grad-text text-[clamp(1.9rem,3.2vw,2.6rem)] leading-none">
                {stat.value}
              </p>
              <p className="mt-3 text-[12.5px] leading-snug text-[var(--muted)]">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionRail>
  );
}
