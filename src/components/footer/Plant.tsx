import { segment } from "@/lib/rng";

const LINE = "var(--line)";

export type PlantKind = "daisy" | "lavender" | "poppy" | "sunflower";

/** Where each plant's head sits and where its leaves attach (y), top to bottom. */
const SHAPES: Record<PlantKind, { top: number; leaves: number[] }> = {
  daisy: { top: 100, leaves: [168, 138] },
  lavender: { top: 82, leaves: [176, 152, 128] },
  poppy: { top: 92, leaves: [166, 132] },
  sunflower: { top: 56, leaves: [172, 142, 112] },
};

function Petals({ n, ry, rx, fill, offset }: { n: number; ry: number; rx: number; fill: string; offset: number }) {
  return (
    <>
      {[...Array(n)].map((_, i) => (
        <ellipse key={i} cy={-offset} rx={rx} ry={ry} transform={`rotate(${((360 / n) * i).toFixed(1)})`} fill={fill} />
      ))}
    </>
  );
}

function Head({ kind }: { kind: PlantKind }) {
  switch (kind) {
    case "daisy":
      return (
        <g stroke={LINE} strokeWidth="1">
          <Petals n={12} ry={9} rx={3.6} fill="var(--wall)" offset={11} />
          <circle r="6" fill="var(--gold)" />
          <circle r="6" fill="url(#tj-dots)" />
        </g>
      );
    case "sunflower":
      return (
        <g stroke={LINE} strokeWidth="1">
          <Petals n={14} ry={11} rx={5} fill="var(--gold)" offset={17} />
          <circle r="12" fill="var(--seed-head)" />
          <circle r="12" fill="url(#tj-dots)" stroke="none" />
        </g>
      );
    case "poppy":
      return (
        <g stroke={LINE} strokeWidth="1.1">
          <path d="M-17 -2 C-22 -24 -6 -30 0 -19 C6 -30 22 -24 17 -2 C10 7 -10 7 -17 -2Z" fill="var(--poppy)" />
          <path
            d="M-17 -2 C-22 -24 -6 -30 0 -19 C6 -30 22 -24 17 -2 C10 7 -10 7 -17 -2Z"
            fill="url(#tj-hatch)"
            stroke="none"
            opacity=".45"
          />
          <path d="M0 -19 V2" fill="none" />
          <circle cy="-4" r="3.5" fill={LINE} />
        </g>
      );
    case "lavender":
      return (
        <g stroke={LINE} strokeWidth=".9">
          {[...Array(7)].map((_, k) => (
            <ellipse key={k} cx={k % 2 ? 3 : -3} cy={-k * 7.5} rx="4.6" ry="6" fill="var(--lavender)" />
          ))}
        </g>
      );
  }
}

const ROOTS = ["M78 250 C76 264 70 274 64 288", "M82 250 C86 262 94 270 100 282", "M80 252 C81 270 78 284 81 298"];

/**
 * One seed. `growth` runs 0 → 1: the seed is watered, roots and stem draw themselves,
 * leaves unfold one after another and the flower opens last.
 */
export function Plant({ kind, growth: g }: { kind: PlantKind; growth: number }) {
  const shape = SHAPES[kind];
  const head = segment(g, 0.74, 1);

  return (
    <svg className="plant" viewBox="0 0 160 320" aria-hidden="true">
      <ellipse
        cx="80"
        cy="236"
        rx="46"
        ry="20"
        fill="var(--wet-soil)"
        style={{ opacity: 0.35 * segment(g, 0, 0.12) * (1 - 0.5 * segment(g, 0.6, 1)) }}
      />
      <g fill="none" stroke={LINE} strokeWidth="1.3" strokeLinecap="round">
        {ROOTS.map((d) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            strokeDasharray="1"
            style={{ strokeDashoffset: 1 - segment(g, 0.06, 0.45) }}
          />
        ))}
      </g>
      <path
        pathLength={1}
        strokeDasharray="1"
        style={{ strokeDashoffset: 1 - segment(g, 0.15, 0.75) }}
        d={`M80 242 C80 226 80 210 80 200 C83 165 76 ${shape.top + 50} 80 ${shape.top}`}
        fill="none"
        stroke={LINE}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {shape.leaves.map((y, j) => (
        <g key={y} transform={`translate(80 ${y}) ${j % 2 ? "scale(-1 1)" : ""} rotate(-20)`}>
          <g style={{ transform: `scale(${segment(g, 0.38 + j * 0.09, 0.58 + j * 0.09)})` }}>
            <path d="M0 0 C10 -14 32 -16 44 -6 C30 4 12 6 0 0Z" fill="var(--leaf)" stroke={LINE} strokeWidth="1.1" />
            <path d="M5 -1 C17 -6 29 -8 40 -6" fill="none" stroke={LINE} strokeWidth=".8" />
          </g>
        </g>
      ))}
      <g transform={`translate(80 ${shape.top})`}>
        <g style={{ transform: `scale(${head}) rotate(${(1 - head) * -60}deg)` }}>
          <Head kind={kind} />
        </g>
      </g>
      <g transform="translate(80 246)">
        <g style={{ transform: `scale(${1 + 0.3 * segment(g, 0, 0.12) - 0.2 * segment(g, 0.5, 1)})` }}>
          <ellipse rx="9" ry="6" fill="var(--seed-head)" stroke={LINE} strokeWidth="1.2" />
          <path d="M-6 0 Q0 -3 6 0" fill="none" stroke={LINE} strokeWidth=".9" />
        </g>
      </g>
    </svg>
  );
}
