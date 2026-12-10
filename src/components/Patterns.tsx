/*
 * Shared Toile de Jouy engraving patterns, masks and the sunflower symbol.
 * Every SVG on the page refers to these by id. Colours come from globals.css.
 */
const PETALS = [...Array(16)].map((_, i) => ({
  angle: i * 22.5,
  cy: i % 2 ? 22 : 20,
  ry: i % 2 ? 14 : 16,
}));

export function Patterns() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <pattern id="tj-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="var(--line)" strokeWidth="1.1" />
        </pattern>
        <pattern id="tj-lines" width="8" height="5" patternUnits="userSpaceOnUse">
          <line x1="0" y1="2.5" x2="8" y2="2.5" stroke="var(--line)" strokeWidth=".8" />
        </pattern>
        <pattern id="tj-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--line)" />
          <circle cx="5.5" cy="5.5" r=".8" fill="var(--line)" />
        </pattern>
        <pattern id="tj-roof" width="10" height="4" patternUnits="userSpaceOnUse">
          <rect width="10" height="4" fill="var(--roof)" />
          <line x1="0" y1="3.4" x2="10" y2="3.4" stroke="var(--line)" strokeWidth=".8" />
        </pattern>
        <linearGradient id="tj-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" stopOpacity="1" />
        </linearGradient>
        <mask id="tj-skymask">
          <rect x="-700" y="330" width="2840" height="240" fill="url(#tj-fade)" />
        </mask>

        {/* engraved sunflower, drawn at 100 × 130 */}
        <symbol id="sunflower" viewBox="0 0 100 130" overflow="visible">
          <g stroke="var(--line)" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeLinejoin="round">
            <path d="M50 70 C52 95 48 110 50 130" fill="none" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
            <path d="M50 96 C64 84 82 86 90 94 C78 102 62 104 50 96Z" fill="var(--leaf)" vectorEffect="non-scaling-stroke" />
            <path d="M58 92 L84 93" fill="none" vectorEffect="non-scaling-stroke" />
            <path d="M49 108 C36 98 18 100 10 108 C22 116 38 116 49 108Z" fill="var(--leaf)" vectorEffect="non-scaling-stroke" />
            <g fill="var(--gold)">
              {PETALS.map((p) => (
                <ellipse
                  key={p.angle}
                  cx="50"
                  cy={p.cy}
                  rx="6.5"
                  ry={p.ry}
                  transform={`rotate(${p.angle} 50 45)`}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
            <circle cx="50" cy="45" r="17" fill="var(--seed-head)" vectorEffect="non-scaling-stroke" />
            <circle cx="50" cy="45" r="17" fill="url(#tj-dots)" stroke="none" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}
