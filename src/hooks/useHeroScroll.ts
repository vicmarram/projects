"use client";

import { useEffect, useState, type RefObject } from "react";
import { clamp01 } from "@/lib/rng";

/**
 * How far through the hero's scroll runway the page is (0 → 1), and whether the
 * page is scrolling right now (the tractor only bobs and puffs while it is).
 */
export function useHeroScroll(heroRef: RefObject<HTMLElement | null>, reduceMotion: boolean) {
  const [progress, setProgress] = useState(0);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    let frame = 0;
    let stopTimer = 0;

    const update = () => {
      frame = 0;
      const hero = heroRef.current;
      if (!hero) return;
      const runway = hero.offsetHeight - window.innerHeight;
      const p = runway > 0 ? clamp01(-hero.getBoundingClientRect().top / runway) : 0;
      setProgress(Number(p.toFixed(4)));

      if (!reduceMotion) {
        setMoving(true);
        window.clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => setMoving(false), 150);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      window.clearTimeout(stopTimer);
    };
  }, [heroRef, reduceMotion]);

  return { progress, moving };
}
