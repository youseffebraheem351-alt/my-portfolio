const words = [
  "Angular",
  "TypeScript",
  "RxJS",
  "Signals",
  "Tailwind CSS",
  "REST APIs",
  "Bootstrap",
  "HTML & CSS",
  "Git",
];

function Run({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {words.map((word) => (
        <span key={word} className="flex items-center">
          <span className="px-6 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-soft sm:text-xs">
            {word}
          </span>
          <span className="text-accent" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="mt-20 border-y border-line py-4 sm:mt-24">
      <div className="marquee">
        <div className="marquee-track">
          <Run />
          <Run ariaHidden />
        </div>
      </div>
    </div>
  );
}
