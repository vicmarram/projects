import { createRng } from "./rng";

/*
 * The hero's Toile de Jouy landscape, generated once from a seeded generator.
 * Everything here is plain data; the components in src/components/hero/ draw it.
 * The generator is called in the same order as the original page, so the
 * engraving comes out exactly the same.
 */

export interface Star {
  x: number;
  y: number;
  big: boolean;
  size: number;
  delay: number;
  duration: number;
}

export interface Cloud {
  id: string;
  d: string;
  x0: number;
  stripeY: number;
  width: number;
  stripeHeight: number;
}

export type Roof = { kind: "pitched"; apexX: number; peak: number } | { kind: "flat" };

export interface House {
  x: number;
  base: number;
  w: number;
  h: number;
  roof: Roof;
  windows: { x: number; y: number }[];
  door: boolean;
}

export interface Tree {
  x: number;
  y: number;
  r: number;
  cypress: boolean;
}

export interface Light {
  x: number;
  y: number;
  w: number;
  h: number;
  radius: number;
  delay: number;
}

export interface FieldFlower {
  x: number;
  y: number;
  size: number;
}

export interface Scene {
  stars: Star[];
  clouds: Cloud[];
  hill: string;
  /** houses drawn before the church (the two back rows) */
  backHouses: House[];
  /** houses drawn after the church (the two front rows) */
  frontHouses: House[];
  /** y of the church's base and of the small tower's ground */
  churchBase: number;
  towerGround: number;
  trees: Tree[];
  lights: Light[];
  churchLightY: number;
  /** far rows are simple dots, near rows are engraved sunflowers */
  fieldDots: FieldFlower[];
  fieldFlowers: FieldFlower[];
  frontFlowers: FieldFlower[];
  grass: { x: number; height: number; lean: number }[];
}

// Cross-engine safety: trig and pow can differ in the last bit between JS engines.
const round3 = (v: number) => Math.round(v * 1000) / 1000;

export function hillY(x: number) {
  const t = Math.min(1, Math.max(0, (x - 150) / 1230));
  return round3(590 - 82 * Math.pow(Math.sin(Math.PI * t), 0.8));
}

interface Blocker { x: number; y: number; w: number; h: number; idx: number }
interface WindowSpot { x: number; y: number; w?: number; h?: number; idx: number; keep?: boolean }

export function buildScene(): Scene {
  const R = createRng(11);

  // stars
  const stars: Star[] = [];
  for (let i = 0; i < 260; i++) {
    const x = -600 + R() * 2640;
    const y = 15 + Math.pow(R(), 1.3) * 420;
    const big = R() < 0.18;
    const size = big ? 4 + R() * 3 : 0.8 + R() * 1.4;
    const delay = 0.6 + R() * 1.6;
    const duration = 1.2 + R() * 1.2;
    stars.push({ x, y, big, size, delay, duration });
  }

  // remember what can hide a window, so only visible windows light up at night
  const blockers: Blocker[] = [];
  const windows: WindowSpot[] = [];
  let houseIndex = 0;

  // clouds with hatched undersides
  const cloud = (cx: number, cy: number, w: number, id: string): Cloud => {
    const n = 4 + Math.round(R() * 2);
    const x0 = cx - w / 2;
    const ws = [...Array(n)].map((_, i) => 0.5 + (1 - Math.abs((i + 0.5) / n - 0.5) * 2) * 1.1 + R() * 0.25);
    const sum = ws.reduce((a, b) => a + b, 0);
    let d = `M${x0} ${cy}`;
    let x = x0;
    ws.forEach((wi) => {
      // overlapping puffs, bigger in the middle
      const seg = (w * wi) / sum;
      const r = seg * 0.6;
      x += seg;
      d += ` A${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${x.toFixed(1)} ${cy}`;
    });
    d += "Z";
    return { id, d, x0, stripeY: cy - w * 0.13, width: w, stripeHeight: w * 0.14 };
  };
  const clouds = [cloud(1300, 370, 230, "c1"), cloud(1370, 92, 150, "c2"), cloud(1050, 450, 150, "c3")];

  // village hill
  let hill = "M80 640";
  for (let x = 80; x <= 1440; x += 20) hill += ` L${x} ${hillY(x).toFixed(1)}`;
  hill += " L1700 600 L1760 640Z";

  const house = (x: number, base: number, w: number, h: number): House => {
    const idx = houseIndex++;
    let peak = 3;
    let roof: Roof;
    if (R() < 0.72) {
      peak = 6 + R() * 6;
      roof = { kind: "pitched", apexX: x + w * (0.35 + R() * 0.3), peak };
    } else {
      roof = { kind: "flat" };
    }
    const wins = Math.max(1, Math.floor(w / 15));
    const houseWindows: { x: number; y: number }[] = [];
    for (let i = 0; i < wins; i++) {
      if (R() < 0.75) {
        const wx = x + 5 + (i * (w - 10)) / wins;
        const wy = base - h + 5;
        houseWindows.push({ x: wx, y: wy });
        windows.push({ x: wx, y: wy, idx });
      }
    }
    blockers.push({ x: x - 2, y: base - h - peak, w: w + 4, h: h + peak, idx });
    const door = h > 22 && R() < 0.4;
    return { x, base, w, h, roof, windows: houseWindows, door };
  };

  const rowOfHouses = (r: number): House[] => {
    const out: House[] = [];
    let x = 190 + r * 18 + R() * 20;
    const end = 1350 - r * 20;
    while (x < end) {
      const w = 24 + R() * 34;
      const h = 15 + R() * 15;
      const base = hillY(x + w / 2) + 16 + r * 19 + R() * 4;
      const inChurch = r < 2 && x > 955 && x < 1080;
      if (base < 632 && !inChurch && R() < 0.9) out.push(house(x, base, w, h));
      x += w - 2 + R() * 6;
    }
    return out;
  };

  const churchBase = hillY(1010) + 22;
  const towerGround = hillY(880);
  const registerChurch = () => {
    const idx = houseIndex++;
    blockers.push(
      { x: 951, y: churchBase - 62, w: 88, h: 62, idx },
      { x: 1032, y: churchBase - 160, w: 34, h: 160, idx },
      { x: 866, y: towerGround - 76, w: 18, h: 96, idx },
    );
    windows.push(
      { x: 1041, y: churchBase - 106, w: 6, h: 10, idx, keep: true },
      { x: 1051, y: churchBase - 106, w: 6, h: 10, idx, keep: true },
      { x: 985, y: churchBase - 16, w: 14, h: 16, idx, keep: true },
    );
  };

  const backHouses = [...rowOfHouses(0), ...rowOfHouses(1)];
  registerChurch();
  const frontHouses = [...rowOfHouses(2), ...rowOfHouses(3)];

  // tree line
  const trees: Tree[] = [];
  for (let x = -630; x < 2080; x += 26 + R() * 22) {
    const r = 14 + R() * 16;
    const y = 626 - R() * 8;
    trees.push({ x, y, r, cypress: R() < 0.12 });
  }

  // night: light up the windows nobody can see past
  const treeTops = trees.map((t) => [t.x, t.y - 12, t.r * 1.2, t.r] as const);
  const lights: Light[] = [];
  windows.forEach((win) => {
    const ww = win.w || 4;
    const wh = win.h || 5;
    const cx = win.x + ww / 2;
    const cy = win.y + wh / 2;
    const hidden =
      blockers.some((b) => b.idx > win.idx && cx > b.x && cx < b.x + b.w && cy > b.y && cy < b.y + b.h) ||
      treeTops.some(([tx, ty, rx, ry]) => ((cx - tx) / rx) ** 2 + ((cy - ty) / ry) ** 2 < 1.15);
    if (hidden || (!win.keep && R() < 0.25)) return;
    lights.push({ x: win.x, y: win.y, w: ww, h: wh, radius: Math.min(ww * 2.6, 12), delay: 0.9 + R() * 1.8 });
  });

  // sunflower rows, far → near
  const fieldDots: FieldFlower[] = [];
  const fieldFlowers: FieldFlower[] = [];
  const N = 11;
  for (let j = 0; j < N; j++) {
    const t = j / (N - 1);
    const e = t * t;
    const y = 646 + e * 130;
    const s = 7 + e * 48;
    const step = s * (s < 16 ? 1.35 : 1.05);
    for (let x = -620 - R() * step; x < 2060; x += step) {
      const fx = x + R() * step * 0.3;
      const fy = y + R() * s * 0.12;
      (s < 16 ? fieldDots : fieldFlowers).push({ x: fx, y: fy, size: s });
    }
  }

  // front row: big sunflowers & grass that the tractor passes behind
  const frontFlowers: FieldFlower[] = [];
  for (let x = -560 + R() * 60; x < 2040; x += 150 + R() * 120) {
    const size = 70 + R() * 30;
    frontFlowers.push({ x, y: 868 + R() * 14, size });
  }
  const grass: Scene["grass"] = [];
  for (let x = -600; x < 2040; x += 9 + R() * 10) {
    const height = 14 + R() * 22;
    const lean = (R() - 0.5) * 14;
    grass.push({ x, height, lean });
  }

  return {
    stars, clouds, hill, backHouses, frontHouses, churchBase, towerGround, trees, lights,
    churchLightY: churchBase - 72,
    fieldDots, fieldFlowers, frontFlowers, grass,
  };
}

/** Built once per JS runtime (server and browser both get the same result). */
export const scene = buildScene();
