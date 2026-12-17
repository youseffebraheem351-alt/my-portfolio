import { useRef, useState, type CSSProperties, type ReactNode } from "react";

type MagneticProps = {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
  external?: boolean;
  ariaLabel?: string;
};

export default function Magnetic({
  href,
  children,
  className = "",
  strength = 10,
  external = false,
  ariaLabel,
}: MagneticProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState<CSSProperties>({ transform: "translate3d(0,0,0)" });

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setOffset({ transform: `translate3d(${x * strength}px, ${y * strength * 0.6}px, 0)` });
  };

  const reset = () => setOffset({ transform: "translate3d(0,0,0)" });

  return (
    <a
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{ ...offset, transition: "transform 0.3s cubic-bezier(0.22,0.7,0.24,1)" }}
      className={className}
    >
      {children}
    </a>
  );
}
