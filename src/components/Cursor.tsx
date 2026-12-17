import { useEffect, useRef, useState } from "react";

/**
 * A small pointer that trails the real cursor and opens up over anything
 * clickable. Desktop pointers only; off for touch and reduced motion.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    let visible = true;
    let frame = 0;

    const move = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }
      const node = event.target as HTMLElement | null;
      const interactive = !!node?.closest?.("a, button, [role='button'], input, textarea, label");
      ring.current?.classList.toggle("is-active", interactive);
    };

    const tick = () => {
      ringPos.x += (target.x - ringPos.x) * 0.18;
      ringPos.y += (target.y - ringPos.y) * 0.18;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    const setVisible = (next: boolean) => {
      visible = next;
      if (dot.current) dot.current.style.opacity = next ? "1" : "0";
      if (ring.current) ring.current.style.opacity = next ? "1" : "0";
    };

    // the capture script uses this so the pointer never lands in a screenshot
    (window as unknown as { __hideCursor?: (v?: boolean) => void }).__hideCursor = (v = true) =>
      setVisible(!v);

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("custom-cursor");
      if (!visible) setVisible(true);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
