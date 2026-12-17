import playgrid from "@/assets/work-playgrid.webp";
import freshcart from "@/assets/work-freshcart.webp";
import cinevault from "@/assets/work-cinevault.webp";
import Reveal from "./Reveal";

type Project = {
  index: string;
  title: string;
  blurb: string;
  tags: string[];
  image?: string;
  live?: string;
  note?: string;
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
  {
    index: "04",
    title: "Gym website",
    blurb:
      "A site for a gym client: classes, trainers and a booking enquiry flow. Delivered to the client, so the code and the link stay private.",
    tags: ["Angular", "TypeScript", "Client work"],
    note: "Client work · not public",
  },
];

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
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

function Card({ project }: { project: Project }) {
  const body = (
    <div className="grid gap-5 py-9 md:grid-cols-12 md:items-start md:gap-8 md:py-11">
      <div className="md:col-span-1 md:pt-2">
        <span className="font-mono text-[11px] tracking-[0.1em] text-ink-soft">{project.index}</span>
      </div>

      <div className="md:col-span-5">
        <h3 className="flex items-baseline gap-2 font-display text-[2rem] leading-none transition-colors duration-300 group-hover:text-accent md:text-[2.9rem]">
          {project.title}
          {project.live ? <Arrow /> : null}
        </h3>
        <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-ink-soft">{project.blurb}</p>
        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
          {project.tags.map((tag) => (
            <span key={tag} className="border border-line px-2 py-1">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="md:col-span-5 md:col-start-8">
        <div className="thumb aspect-[16/10]">
          {project.image ? (
            <img src={project.image} alt={`${project.title} interface`} loading="lazy" decoding="async" />
          ) : (
            <div className="tile-lines flex h-full w-full flex-col items-center justify-center gap-2 bg-surface">
              <span className="font-display text-2xl text-ink">Gym site</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                {project.note}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (!project.live) {
    return <div className="group border-t border-line">{body}</div>;
  }

  return (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border-t border-line"
      aria-label={`${project.title}, open the live site`}
    >
      {body}
    </a>
  );
}

export default function Work() {
  return (
    <section id="work" className="py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <div className="flex items-end justify-between gap-6 pb-7">
            <div>
              <p className="eyebrow">01 — Selected work</p>
              <h2 className="display-xl mt-3">Projects</h2>
            </div>
            <p className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft sm:block">
              Four builds
            </p>
          </div>
        </Reveal>

        <div>
          {projects.map((project) => (
            <Card key={project.title} project={project} />
          ))}
          <div className="border-t border-line" />
        </div>

        <Reveal>
          <p className="mt-10 max-w-measure text-sm leading-relaxed text-ink-soft">
            More of the same on{" "}
            <a
              href="https://github.com/youseffebraheem351-alt"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-ink"
            >
              GitHub
            </a>
            , including the smaller practice builds behind these.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
