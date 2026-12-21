import { useEffect, useState } from "react";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Animates from 0 to `target` once `start` is true. */
export function useCountUp(target: number, start: boolean, durationMs = 1800) {
  // Prerendered HTML (no window) shows the final number, so crawlers read the real value; browsers animate from 0.
  const [value, setValue] = useState(() => (typeof window === "undefined" ? target : 0));
  useEffect(() => {
    if (!start) return;
    if (reduceMotion()) return setValue(target);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / durationMs);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, durationMs]);
  return value;
}
