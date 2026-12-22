import { Code, Layers, Palette, Wrench } from "./Icons";
import Reveal from "./Reveal";

const groups = [
  {
    title: "Languages",
    icon: <Code />,
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
  },
  {
    title: "Frameworks & libraries",
    icon: <Layers />,
    items: ["Angular", "RxJS", "React", "jQuery"],
  },
  {
    title: "Styling",
    icon: <Palette />,
    items: ["Tailwind CSS", "Bootstrap", "Sass", "Angular Material", "Material UI"],
  },
  {
    title: "Tools",
    icon: <Wrench />,
    items: ["Git", "GitHub", "REST APIs", "VS Code"],
  },
];

export default function Toolkit() {
  return (
    <section id="toolkit" className="shell scroll-mt-24 pb-6 sm:scroll-mt-28">
      <Reveal>
        <div className="flex flex-col items-center gap-5 pb-10 pt-16 text-center sm:pb-14 sm:pt-20">
          <h2 className="serif text-[2.5rem] leading-[1.05] sm:text-[3.25rem]">My toolkit</h2>
          <p className="max-w-[46ch] text-[17px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)] sm:text-[19px]">
            What I use to build and ship interfaces, from the markup up to the Angular stack.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((group, index) => (
          <Reveal key={group.title} delay={index * 60}>
            <div className="card card-lift h-full p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="icon-tile">{group.icon}</span>
                <h3 className="text-[15px] font-medium tracking-[-0.01em]">{group.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
