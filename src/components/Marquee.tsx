const words = ["Angular", "TypeScript", "RxJS", "Signals", "Tailwind CSS", "REST APIs", "Bootstrap", "Git"];

function Run({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {words.map((word) => (
        <span key={word} className="flex items-center">
          <span className="px-6 font-display text-[11px] font-medium uppercase tracking-[0.18em] on-accent sm:text-xs">
            {word}
          </span>
          <span className="on-accent opacity-40" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="border-b border-line bg-accent py-3.5">
      <div className="marquee">
        <div className="marquee-track">
          <Run />
          <Run ariaHidden />
        </div>
      </div>
    </div>
  );
}
