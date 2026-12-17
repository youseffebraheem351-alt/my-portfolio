import playgrid from "@/assets/work-playgrid.webp";
import freshcart from "@/assets/work-freshcart.webp";
import cinevault from "@/assets/work-cinevault.webp";
import Reveal from "./Reveal";

type Project = {
  title: string;
  blurb: string;
  tags: string[];
  image: string;
  live: string;
};

const projects: Project[] = [
  {
    title: "PlayGrid",
    blurb:
      "A catalogue of free-to-play PC games. Search hundreds of titles, filter by genre and platform, and keep the ones worth your evening in a library.",
    tags: ["Angular", "TypeScript", "REST API", "Tailwind CSS"],
    image: playgrid,
    live: "https://games-app-kappa.vercel.app",
  },
  {
    title: "FreshCart",
    blurb:
      "A storefront end to end: departments, product browsing, cart, wishlist and checkout, with the session handled so guests can look before they sign up.",
    tags: ["Angular", "TypeScript", "REST API", "Bootstrap"],
    image: freshcart,
    live: "https://freshcart-rouge-chi.vercel.app",
  },
  {
    title: "CineVault",
    blurb:
      "A movies and TV hub: trending picks, quick search and a watchlist that survives a refresh. Dark by default, because that is how people watch films.",
    tags: ["Angular", "TypeScript", "REST API", "Tailwind CSS"],
    image: cinevault,
    live: "https://my-stream-list.vercel.app/Home",
  },
];

export default function Work() {
  return (
    <section id="work" className="py-10 sm:py-14">
      <div className="shell">
        <Reveal>
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">01 — Work</p>
              <h2 className="mt-2 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-none">
                Selected work
              </h2>
            </div>
            <span className="glass mono rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
              03 projects
            </span>
          </div>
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
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} interface`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="glass mono absolute bottom-3 right-3 rounded-full px-3 py-1.5 text-[9.5px] uppercase tracking-[0.16em] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    View live ↗
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.blurb}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--muted)]"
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
              className="card lift group flex h-full items-center justify-between gap-6 p-6 sm:p-7"
            >
              <div>
                <p className="mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">More</p>
                <p className="mt-2 text-lg font-medium">The rest lives on GitHub</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Smaller builds and the work behind these three.
                </p>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-all duration-300 group-hover:border-[var(--border-strong)] group-hover:text-[var(--text)]">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </Reveal>

          <Reveal delay={300} className="col-span-12 lg:col-span-5">
            <div className="card grad-ring relative h-full overflow-hidden p-6 sm:p-7">
              <div className="blob drift-a -right-16 -top-16 h-40 w-40 bg-[var(--violet)] opacity-40" aria-hidden="true" />
              <p className="mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">Currently</p>
              <p className="mt-2 text-lg font-medium leading-snug">
                Looking for a remote front-end team to build with.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--violet)]"
              >
                Say hello
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
