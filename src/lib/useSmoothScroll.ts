import { useEffect } from "react";

/**
 * Lightweight inertial scrolling. Desktop pointers only, and never when the
 * visitor asked for reduced motion. Native scroll still wins for keyboard,
 * scrollbar drags and anchor links: the loop resyncs whenever it is idle.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let frame = 0;
    let driving = false;

    const limit = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const loop = () => {
      current += (target - current) * 0.15;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        driving = false;
      }
      window.scrollTo({ top: current, left: 0, behavior: "instant" as ScrollBehavior });
      frame = driving ? requestAnimationFrame(loop) : 0;
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;
      const node = event.target as HTMLElement | null;
      if (node && node.closest("[data-native-scroll]")) return;
      event.preventDefault();
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      target = Math.max(0, Math.min(limit(), target + delta));
      driving = true;
      start();
    };

    const resync = () => {
      if (driving) return;
      target = window.scrollY;
      current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", resync, { passive: true });
    window.addEventListener("resize", resync);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", resync);
      window.removeEventListener("resize", resync);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
