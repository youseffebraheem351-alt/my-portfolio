import Reveal from "./Reveal";

const role = {
  title: "Front-End Developer (Angular)",
  company: "Outwin",
  period: "October 2026 – Present",
  points: [
    "Building Next.js pages and dashboards on Supabase.",
    "Working in React and Next.js alongside Angular.",
  ],
};

export default function Experience() {
  return (
    <section id="experience" className="shell scroll-mt-24 pt-6 sm:scroll-mt-28">
      <Reveal>
        <div className="flex flex-col items-center gap-5 pb-10 pt-16 text-center sm:pb-14 sm:pt-20">
          <h2 className="serif text-[2.5rem] leading-[1.05] sm:text-[3.25rem]">Experience</h2>
          <p className="max-w-[46ch] text-[17px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)] sm:text-[19px]">
            Where I work now, alongside the projects below.
          </p>
        </div>
      </Reveal>

      <Reveal delay={60}>
        <article className="card card-lift p-6 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-[19px] font-medium leading-[1.22] tracking-[-0.025em] sm:text-[21px]">
              {role.title}
            </h3>
            <p className="text-[12px] tracking-[-0.01em] text-[var(--faint)]">{role.period}</p>
          </div>
          <p className="mt-1 text-[15px] font-medium tracking-[-0.01em] text-[var(--muted)]">
            {role.company}
          </p>
          <ul className="mt-4 space-y-2">
            {role.points.map((point) => (
              <li
                key={point}
                className="flex gap-2.5 text-[15px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)] sm:text-[16px]"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-[var(--faint)]"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </section>
  );
}
