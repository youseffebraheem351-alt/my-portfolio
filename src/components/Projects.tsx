import ecommerce from "@/assets/work-ec-tall.webp";
import shopping from "@/assets/work-os-tall.webp";
import playgrid from "@/assets/work-pg-tall.webp";
import freshcart from "@/assets/work-fc-tall.webp";
import cinevault from "@/assets/work-cv-tall.webp";
import { ArrowRight, Bag, Film, Gamepad, Github } from "./Icons";
import Reveal from "./Reveal";

type Project = {
  title: string;
  blurb: string;
  tags: string[];
  image: string;
  live: string;
  github: string;
  icon: "bag" | "gamepad" | "film";
};

const projects: Project[] = [
  {
    title: "FreshCart",
    blurb:
      "E-commerce app with authentication, product browsing, cart, wishlist and checkout.",
    tags: ["Angular", "TypeScript", "Bootstrap", "REST API"],
    image: freshcart,
    live: "https://freshcart-rouge-chi.vercel.app/home",
    github: "https://github.com/youseffebraheem351-alt/fresh_cart",
    icon: "bag",
  },
  {
    title: "E-Commerce App",
    blurb: "Shop with product listings, cart functionality and user authentication.",
    tags: ["Angular", "TypeScript", "Bootstrap"],
    image: ecommerce,
    live: "https://ecommerce-app-azure-rho.vercel.app/home",
    github: "https://github.com/youseffebraheem351-alt/ecommerce-app",
    icon: "bag",
  },
  {
    title: "Online Shopping",
    blurb: "Shopping platform with product categories and a checkout flow.",
    tags: ["Angular", "TypeScript", "Tailwind CSS"],
    image: shopping,
    live: "https://online-shopping-two-lilac.vercel.app/all",
    github: "https://github.com/youseffebraheem351-alt/Online-Shopping",
    icon: "bag",
  },
  {
    title: "PlayGrid",
    blurb: "Games catalogue with category filtering, search and a page for every game.",
    tags: ["Angular", "TypeScript", "Tailwind CSS"],
    image: playgrid,
    live: "https://games-app-kappa.vercel.app/games",
    github: "https://github.com/youseffebraheem351-alt/games-app",
    icon: "gamepad",
  },
  {
    title: "DCineVault",
    blurb: "Movies and TV hub with trending picks, search and a watchlist.",
    tags: ["Angular", "TypeScript", "Tailwind CSS"],
    image: cinevault,
    live: "https://my-stream-list.vercel.app/Home",
    github: "https://github.com/youseffebraheem351-alt/MyStreamList",
    icon: "film",
  },
];

const glyph = {
  bag: <Bag />,
  gamepad: <Gamepad />,
  film: <Film />,
};

export default function Projects() {
  return (
    <section id="projects" className="shell scroll-mt-24 pt-6 sm:scroll-mt-28">
      <Reveal>
        <div className="flex flex-col items-center gap-5 pb-10 pt-16 text-center sm:pb-14 sm:pt-20">
          <h2 className="serif text-[2.5rem] leading-[1.05] sm:text-[3.25rem]">My projects</h2>
          <p className="max-w-[48ch] text-[17px] leading-[1.5] tracking-[-0.01em] text-[var(--muted)] sm:text-[19px]">
            Angular builds I have shipped and still keep running. Every one of them is live.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 60}>
            <article className="card card-lift group flex h-full flex-col p-3.5">
              <div className="flex items-center gap-2.5 pb-3 pl-1 pr-1">
                <span className="icon-tile">{glyph[project.icon]}</span>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-medium tracking-[-0.01em] transition-opacity duration-300 hover:opacity-70"
                >
                  {project.title}
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source on GitHub`}
                  className="ml-auto grid h-8 w-8 place-items-center rounded-[10px] border border-[var(--line)] text-[var(--faint)] transition-colors duration-300 hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
                >
                  <Github />
                </a>
              </div>

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}, open the live site`}
                className="block overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--chip)]"
              >
                <img
                  src={project.image}
                  alt={`${project.title} interface`}
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={1687}
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </a>

              <div className="flex flex-1 flex-col px-1.5 pb-1 pt-5">
                <p className="text-[19px] font-medium leading-[1.22] tracking-[-0.025em] sm:text-[21px]">
                  {project.blurb}
                </p>
                <p className="mt-auto pt-4 text-[12px] tracking-[-0.01em] text-[var(--faint)]">
                  {project.tags.join(" · ")}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="flex justify-center pt-10 sm:pt-12">
          <a
            href="https://github.com/youseffebraheem351-alt"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline group"
          >
            View all on GitHub
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
