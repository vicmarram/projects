import { createRng } from "./rng";

/*
 * The footer's underground: strata, hanging roots, pebbles, a worm and a fossil.
 * Plain data, generated once from a seeded generator (same order as the original page).
 */

export interface Stratum {
  d: string;
  fill: string;
  pattern: string;
  opacity: number;
}

export interface Root {
  d: string;
  width: string;
}

export interface Pebble {
  x: string;
  y: string;
  rx: number;
  ry: number;
  rotation: string;
  fill: string;
}

export interface Subsoil {
  strata: Stratum[];
  roots: Root[];
  pebbles: Pebble[];
  fossilSpiral: string;
}

export function buildSubsoil(): Subsoil {
  const R = createRng(23);

  const band = (y: number, amp: number) => {
    let d = `M-20 ${y}`;
    for (let x = 0; x <= 1460; x += 120) {
      d += ` Q${x + 60} ${y + (R() - 0.5) * amp * 2} ${x + 120} ${y + (R() - 0.5) * amp}`;
    }
    return d + " V1320 H-20Z";
  };

  const strata: Stratum[] = (
    [
      [430, "var(--soil-band-1)", "tj-lines", 0.22],
      [720, "var(--soil-band-2)", "tj-hatch", 0.14],
      [1000, "var(--soil-band-3)", "tj-dots", 0.2],
    ] as const
  ).map(([y, fill, pattern, opacity]) => ({ d: band(y, 18), fill, pattern, opacity }));

  // roots hanging from the surface
  const roots: Root[] = [];
  for (let i = 0; i < 14; i++) {
    let x = R() * 1440;
    let y = 205;
    let d = `M${x.toFixed(0)} ${y}`;
    const len = 3 + Math.floor(R() * 4);
    for (let k = 0; k < len; k++) {
      const nx = x + (R() - 0.5) * 40;
      const ny = y + 22 + R() * 26;
      d += ` Q${(x + nx) / 2 + (R() - 0.5) * 20} ${(y + ny) / 2} ${nx.toFixed(0)} ${ny.toFixed(0)}`;
      x = nx;
      y = ny;
    }
    roots.push({ d, width: (0.6 + R() * 0.7).toFixed(1) });
  }

  // pebbles, mostly toward the edges so text stays readable
  const pebbles: Pebble[] = [];
  for (let i = 0; i < 70; i++) {
    const edge = R() < 0.75;
    const x = edge ? (R() < 0.5 ? R() * 260 : 1180 + R() * 260) : R() * 1440;
    const y = 240 + R() * 1040;
    const rx = 5 + R() * 16;
    const ry = rx * (0.55 + R() * 0.3);
    const rotation = (R() * 60 - 30).toFixed(0);
    pebbles.push({
      x: x.toFixed(0),
      y: y.toFixed(0),
      rx,
      ry,
      rotation,
      fill: R() < 0.5 ? "var(--pebble-light)" : "var(--pebble-dark)",
    });
  }

  // fossil spiral
  let fossilSpiral = "M0 0";
  for (let a = 0; a < Math.PI * 6; a += 0.25) {
    const r = 1.6 * a;
    fossilSpiral += ` L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }

  return { strata, roots, pebbles, fossilSpiral };
}

export const subsoil = buildSubsoil();
