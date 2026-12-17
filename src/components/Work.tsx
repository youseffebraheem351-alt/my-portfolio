import playgrid from "@/assets/work-playgrid.webp";
import freshcart from "@/assets/work-freshcart.webp";
import cinevault from "@/assets/work-cinevault.webp";
import Reveal from "./Reveal";

type Project = {
  index: string;
  title: string;
  blurb: string;
  tags: string[];
  image: string;
  live: string;
};

const projects: Project[] = [
  {
    index: "01",
    title: "PlayGrid",
    blurb:
      "A catalogue of free-to-play PC games. Search across hundreds of titles, filter by genre and platform, and keep the ones worth your evening in a library.",
    tags: ["Angular", "TypeScript", "REST API", "Tailwind CSS"],
    image: playgrid,
    live: "https://games-app-kappa.vercel.app",
  },
  {
    index: "02",
    title: "FreshCart",
    blurb:
      "A storefront built end to end: departments, product browsing, cart, wishlist and checkout, with the session handled so guests can look before they sign up.",
    tags: ["Angular", "TypeScript", "REST API", "Bootstrap"],
    image: freshcart,
    live: "https://freshcart-rouge-chi.vercel.app",
  },
  {
    index: "03",
    title: "CineVault",
    blurb:
      "A movies and TV hub: trending picks, quick search and a watchlist that survives a refresh. Dark by default, because that is how people watch films.",
    tags: ["Angular", "TypeScript", "REST API", "Tailwind CSS"],
    image: cinevault,
    live: "https://my-stream-list.vercel.app/Home",
  },
];

function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export default function Work() {
  return (
    <section id="work" className="py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-line pb-6">
            <div>
              <p className="eyebrow">01 — Work</p>
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3.1rem)] font-medium leading-none">
                Selected work
              </h2>
            </div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-soft">(03)</p>
          </div>
        </Reveal>

        <div>
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 60}>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}, open the live site`}
                className="group grid gap-6 border-b border-line py-8 md:grid-cols-12 md:items-center md:gap-8 md:py-10"
              >
                <span className="font-mono text-[11px] tracking-[0.1em] text-ink-soft md:col-span-1">
                  {project.index}
                </span>

                <div className="md:col-span-5">
                  <h3 className="display flex items-baseline gap-2 text-2xl font-medium transition-colors duration-300 group-hover:text-accent md:text-[2.1rem]">
                    {project.title}
                    <Arrow />
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">{project.blurb}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                    {project.tags.map((tag, index) => (
                      <span key={tag} className="flex items-center gap-2.5">
                        {tag}
                        {index < project.tags.length - 1 ? (
                          <span className="text-accent" aria-hidden="true">
                            ·
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-6 md:col-start-7">
                  <div className="thumb aspect-[16/10]">
                    <img src={project.image} alt={`${project.title} interface`} loading="lazy" decoding="async" />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 max-w-[34rem] text-sm leading-relaxed text-ink-soft">
            More builds, including the smaller practice ones, on{" "}
            <a
              href="https://github.com/youseffebraheem351-alt"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-ink"
            >
              GitHub
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
