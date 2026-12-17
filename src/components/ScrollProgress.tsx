import { useEffect, useRef } from "react";

/** Thin gradient line on the right edge that fills as the page is read. */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleY(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed right-3 top-1/2 z-40 hidden h-[38vh] w-px -translate-y-1/2 bg-[var(--border)] lg:block"
      aria-hidden="true"
    >
      <div
        ref={bar}
        className="grad-bg h-full w-px origin-top"
        style={{ transform: "scaleY(0)", transition: "transform 0.1s linear" }}
      />
    </div>
  );
}
