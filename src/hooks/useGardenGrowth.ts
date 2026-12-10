"use client";

import { useEffect, useState, type RefObject } from "react";
import { clamp01 } from "@/lib/rng";

/**
 * Growth (0 → 1) of each seed in the footer. Seeds sprout one after another as the
 * footer scrolls into view, and glide toward their target so growth feels slow and
 * organic. With reduced motion everything is simply fully grown.
 */
export function useGardenGrowth(footerRef: RefObject<HTMLElement | null>, count: number, reduceMotion: boolean) {
  const [growth, setGrowth] = useState<number[]>(() => Array(count).fill(0));

  useEffect(() => {
    const current: number[] = Array(count).fill(0);
    const target: number[] = Array(count).fill(0);
    let easing = 0;
    let scheduled = 0;

    const ease = () => {
      let moving = false;
      for (let i = 0; i < count; i++) {
        const d = target[i] - current[i];
        if (Math.abs(d) > 0.001) {
          current[i] += d * 0.045;
          moving = true;
        } else {
          current[i] = target[i];
        }
      }
      setGrowth([...current]);
      easing = moving ? requestAnimationFrame(ease) : 0;
    };

    const update = () => {
      scheduled = 0;
      if (reduceMotion) {
        setGrowth((prev) => (prev.every((v) => v === 1) ? prev : Array(count).fill(1)));
        return;
      }
      const footer = footerRef.current;
      if (!footer) return;
      // progress runs over the whole footer, reaching 1 at the very bottom of the page
      const top = footer.getBoundingClientRect().top;
      const p = clamp01((window.innerHeight - top) / Math.max(footer.offsetHeight, window.innerHeight * 0.8));
      for (let i = 0; i < count; i++) target[i] = clamp01((p - (0.05 + i * 0.14)) / 0.45);
      if (!easing) easing = requestAnimationFrame(ease);
    };
    const schedule = () => {
      if (!scheduled) scheduled = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(scheduled);
      cancelAnimationFrame(easing);
    };
  }, [footerRef, count, reduceMotion]);

  return growth;
}
