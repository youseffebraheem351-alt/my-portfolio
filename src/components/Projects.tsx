import ecommerce from "@/assets/work-ec-tall.webp";
import shopping from "@/assets/work-os-tall.webp";
import playgrid from "@/assets/work-pg-tall.webp";
import freshcart from "@/assets/work-fc-tall.webp";
import cinevault from "@/assets/work-cv-tall.webp";
import Reveal from "./Reveal";
import SectionRail from "./SectionRail";

type Project = {
  title: string;
  blurb: string;
  tags: string[];
  image: string;
  live: string;
  github: string;
  pan?: string;
};

const projects: Project[] = [
  {
    title: "E-Commerce App",
    blurb:
      "Full-featured e-commerce platform with product listings, cart functionality, and user authentication.",
    tags: ["Angular", "TypeScript", "Bootstrap"],
    image: ecommerce,
    pan: "-66.6%",
    live: "https://ecommerce-app-azure-rho.vercel.app/home",
    github: "https://github.com/youseffebraheem351-alt/ecommerce-app",
  },
  {
    title: "Online Shopping",
    blurb:
      "Modern shopping platform with a sleek UI, product categories, and a seamless checkout experience.",
    tags: ["Angular", "TypeScript", "Tailwind CSS"],
    image: shopping,
    pan: "-66.6%",
    live: "https://online-shopping-two-lilac.vercel.app/all",
    github: "https://github.com/youseffebraheem351-alt/Online-Shopping",
  },
  {
    title: "Games Portal",
    blurb:
      "Gaming platform featuring an MMORPG games catalog with category filtering and game details.",
    tags: ["Angular", "TypeScript", "Tailwind CSS"],
    image: playgrid,
    live: "https://games-app-kappa.vercel.app/games",
    github: "https://github.com/youseffebraheem351-alt/games-app",
    pan: "-66.6%",
  },
  {
    title: "FreshCart E-Commerce",
    blurb:
      "Modern e-commerce application built with Angular: authentication, product browsing, cart, wishlist, checkout, and a responsive UI.",
    tags: ["Angular", "TypeScript", "Bootstrap", "REST API"],
    image: freshcart,
    live: "https://freshcart-rouge-chi.vercel.app/home",
    github: "https://github.com/youseffebraheem351-alt/fresh_cart",
    pan: "-66.6%",
  },
  {
    title: "DCineVault",
    blurb:
      "Cinema-style hub for movies and TV: trending picks, fast search, and a clean watchlist experience.",
    tags: ["Angular", "TypeScript", "Tailwind CSS", "Dark/Light Mode"],
    image: cinevault,
    live: "https://my-stream-list.vercel.app/Home",
    github: "https://github.com/youseffebraheem351-alt/MyStreamList",
    pan: "-62.9%",
  },
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function GithubMark({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

const spans = [
  "col-span-12 lg:col-span-7",
  "col-span-12 lg:col-span-5",
  "col-span-12 lg:col-span-4",
  "col-span-12 lg:col-span-4",
  "col-span-12 lg:col-span-4",
];

export default function Projects() {
  return (
    <SectionRail id="projects" index="02" label="Projects">
      <Reveal>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 sm:mb-16">
          <h2 className="text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[0.95]">
            Featured <span className="grad-text">projects</span>
          </h2>
          <span className="label pb-1.5">05 projects · 2025—2026</span>
        </div>
      </Reveal>

      <Reveal delay={40}>
        <p className="mb-10 max-w-[52ch] text-[15px] leading-[1.7] text-[var(--muted)] sm:text-[16px]">
          A collection of projects showcasing my work in front-end development. Every one of them is live.
        </p>
      </Reveal>

      <div className="grid grid-cols-12 gap-3 sm:gap-4">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 60} className={spans[index]}>
            <article className="card lift group flex h-full flex-col overflow-hidden">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}, open the live site`}
                className="relative block overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-soft)]">
                  {project.pan ? (
                    <img
                      src={project.image}
                      alt={`${project.title} interface`}
                      loading="lazy"
                      decoding="async"
                      className="shot"
                      style={{ ["--pan" as string]: project.pan }}
                    />
                  ) : (
                    <img
                      src={project.image}
                      alt={`${project.title} interface`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
                    />
                  )}
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="glass mono absolute left-3 top-3 rounded-full px-2.5 py-1 text-[9.5px] tracking-[0.18em] text-[var(--text)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="glass mono absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[9.5px] uppercase tracking-[0.16em] text-white opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 sm:translate-x-3">
                  View live
                  <Arrow className="h-3 w-3" />
                </span>
              </a>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[19px] font-bold tracking-[-0.02em] transition-colors duration-300 hover:text-[var(--text)]"
                  >
                    {project.title}
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source on GitHub`}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--faint)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                  >
                    <GithubMark />
                  </a>
                </div>
                <p className="mt-2.5 max-w-[46ch] text-[13.5px] leading-[1.65] text-[var(--muted)]">
                  {project.blurb}
                </p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--faint)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal delay={340} className="col-span-12">
          <a
            href="https://github.com/youseffebraheem351-alt"
            target="_blank"
            rel="noopener noreferrer"
            className="card lift group flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9"
          >
            <div>
              <p className="label">More</p>
              <p className="mt-3 text-[17px] font-medium">View all on GitHub</p>
              <p className="mt-1.5 max-w-[42ch] text-[13.5px] leading-relaxed text-[var(--muted)]">
                Smaller builds, experiments and the source behind every project above.
              </p>
            </div>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--faint)] transition-all duration-300 group-hover:border-[var(--border-strong)] group-hover:text-[var(--text)]">
              <Arrow />
            </span>
          </a>
        </Reveal>
      </div>
    </SectionRail>
  );
}
