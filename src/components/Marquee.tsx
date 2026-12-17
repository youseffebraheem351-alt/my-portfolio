const words = ["Angular", "TypeScript", "RxJS", "Signals", "Tailwind CSS", "REST APIs", "Bootstrap", "Git"];

function Run({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {words.map((word) => (
        <span key={word} className="flex items-center">
          <span className="px-6 text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
            {word}
          </span>
          <span className="h-1 w-1 rounded-full grad-bg" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="my-4 border-y border-[var(--border)] bg-[var(--surface)] py-3.5 sm:my-6">
      <div className="marquee">
        <div className="marquee-track">
          <Run />
          <Run ariaHidden />
        </div>
      </div>
    </div>
  );
}
