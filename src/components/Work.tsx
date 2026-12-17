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
  pan: string;
};

const projects: Project[] = [
  {
    title: "PlayGrid",
    blurb:
      "A catalogue of free-to-play PC games. Search hundreds of titles, filter by genre and platform, and keep the ones worth your evening in a library.",
    tags: ["Angular", "TypeScript", "REST API", "Tailwind CSS"],
    image: playgrid,
    live: "https://games-app-kappa.vercel.app",
    pan: "-66.6%",
  },
  {
    title: "FreshCart",
    blurb:
      "A storefront end to end: departments, product browsing, cart, wishlist and checkout, with the session handled so guests can look before they sign up.",
    tags: ["Angular", "TypeScript", "REST API", "Bootstrap"],
    image: freshcart,
    live: "https://freshcart-rouge-chi.vercel.app",
    pan: "-66.6%",
  },
  {
    title: "CineVault",
    blurb:
      "A movies and TV hub: trending picks, quick search and a watchlist that survives a refresh. Dark by default, because that is how people watch films.",
    tags: ["Angular", "TypeScript", "REST API", "Tailwind CSS"],
    image: cinevault,
    live: "https://my-stream-list.vercel.app/Home",
    pan: "-62.9%",
  },
];

const featured = {
  title: "PlayGrid",
  live: "https://games-app-kappa.vercel.app",
  problem:
    "Free-to-play libraries are spread across storefronts, and the pages that list them are slow, ad-heavy and vague about what is actually free.",
  built:
    "A catalogue over a games API: debounced search, genre and platform filters, a detail view and a library that survives a reload. Every result is normalised before it renders, so filtering stays instant as the list grows.",
  stack: ["Angular", "TypeScript", "RxJS", "REST API", "Tailwind CSS"],
};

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

export default function Work() {
  return (
    <SectionRail id="work" index="01" label="Work">
      <Reveal>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 sm:mb-16">
          <h2 className="text-[clamp(2.1rem,4.4vw,3.5rem)] leading-[0.95]">Selected work</h2>
          <span className="label pb-1.5">03 projects · 2025—2026</span>
        </div>
      </Reveal>

      <Reveal delay={60}>
        <article className="card grad-ring mb-4 overflow-hidden p-7 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="label">Featured</p>
              <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.1rem)] leading-none">{featured.title}</h3>
            </div>
            <a
              href={featured.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-[12.5px] font-medium text-[var(--text)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
            >
              Open the live site
              <Arrow className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-9 grid gap-8 sm:mt-10 lg:grid-cols-3 lg:gap-10">
            <div>
              <p className="label">The problem</p>
              <p className="mt-3 text-[14px] leading-[1.7] text-[var(--muted)]">{featured.problem}</p>
            </div>
            <div>
              <p className="label">What I built</p>
              <p className="mt-3 text-[14px] leading-[1.7] text-[var(--muted)]">{featured.built}</p>
            </div>
            <div>
              <p className="label">Stack</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {featured.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11.5px] text-[var(--text)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </Reveal>

      <div className="grid grid-cols-12 gap-3 sm:gap-4">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 80}
            className={index === 0 ? "col-span-12 lg:col-span-7" : "col-span-12 lg:col-span-5"}
          >
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title}, open the live site`}
              className="card lift group flex h-full flex-col overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-soft)]">
                  <img
                    src={project.image}
                    alt={`${project.title} interface`}
                    loading="lazy"
                    decoding="async"
                    className="shot"
                    style={{ ["--pan" as string]: project.pan }}
                  />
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
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[19px] font-bold tracking-[-0.02em]">{project.title}</h3>
                  <Arrow className="text-[var(--faint)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--text)]" />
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
            </a>
          </Reveal>
        ))}

        <Reveal delay={240} className="col-span-12 lg:col-span-7">
          <a
            href="https://github.com/youseffebraheem351-alt"
            target="_blank"
            rel="noopener noreferrer"
            className="card lift group flex h-full items-center justify-between gap-6 p-7 sm:p-9"
          >
            <div>
              <p className="label">More</p>
              <p className="mt-3 text-[17px] font-medium">The rest lives on GitHub</p>
              <p className="mt-1.5 max-w-[38ch] text-[13.5px] leading-relaxed text-[var(--muted)]">
                Smaller builds and the work behind these three.
              </p>
            </div>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--faint)] transition-all duration-300 group-hover:border-[var(--border-strong)] group-hover:text-[var(--text)]">
              <Arrow />
            </span>
          </a>
        </Reveal>

        <Reveal delay={300} className="col-span-12 lg:col-span-5">
          <div className="card grad-ring relative h-full overflow-hidden p-7 sm:p-9">
            <div className="blob -right-16 -top-20 h-44 w-44 bg-[var(--violet)] opacity-25" aria-hidden="true" />
            <p className="label">Currently</p>
            <p className="mt-3 max-w-[24ch] text-[17px] font-medium leading-snug">
              Looking for a remote front-end team to build with.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--violet)]"
            >
              Say hello
            </a>
          </div>
        </Reveal>
      </div>
    </SectionRail>
  );
}
