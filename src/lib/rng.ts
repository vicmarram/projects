/** Small seeded generator, so the engraving is the same on the server and in the browser. */
export type Rng = () => number;

export function createRng(seed: number): Rng {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** 0 → 1 as `g` runs from `a` to `b`. */
export const segment = (g: number, a: number, b: number) => clamp01((g - a) / (b - a));
