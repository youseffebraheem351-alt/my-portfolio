import type { ReactNode } from "react";

type RailProps = {
  index: string;
  label: string;
  children: ReactNode;
  id?: string;
  className?: string;
};

/** Numbered section rail that stays put while its section scrolls past. */
export default function SectionRail({ index, label, children, id, className = "" }: RailProps) {
  return (
    <section id={id} className={`section relative ${className}`}>
      <div className="shell">
        <div className="lg:grid lg:grid-cols-[104px_minmax(0,1fr)] lg:gap-10">
          <div className="mb-10 lg:mb-0">
            <div className="lg:sticky lg:top-28">
              <span className="block text-[13px] font-medium tracking-[0.08em] text-[var(--text)]">
                {index}
              </span>
              <span className="label mt-2 block">{label}</span>
              <span className="mt-4 block h-px w-8 bg-[var(--border-strong)]" />
            </div>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}
