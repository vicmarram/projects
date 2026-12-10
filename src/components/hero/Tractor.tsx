const LINE = "var(--line)";

/* radius of each wheel, in the SVG's own units (so each rolls at its own speed) */
const WHEEL = { backLeft: 14, backRight: 14, big: 28, front: 16 };

/** The tractor. `distance` is how far it has driven, in px; `unit` is its on-screen size ÷ 300. */
export function Tractor({ distance, unit }: { distance: number; unit: number }) {
  const spin = (radius: number) => ({
    transform: `rotate(${(distance / (radius * unit)) * (180 / Math.PI)}deg)`,
  });

  return (
    <svg viewBox="0 0 300 110" focusable="false">
      <circle className="puff" cx="247" cy="8" r="6" fill="var(--paper)" stroke={LINE} strokeWidth="1" />
      <circle className="puff" cx="247" cy="8" r="6" fill="var(--paper)" stroke={LINE} strokeWidth="1" />
      <circle className="puff" cx="247" cy="8" r="6" fill="var(--paper)" stroke={LINE} strokeWidth="1" />
      <g className="bob" stroke={LINE} strokeWidth="1.6" strokeLinejoin="round">
        {/* trailer */}
        <rect x="4" y="62" width="112" height="14" rx="2" fill="var(--roof)" />
        <rect x="4" y="62" width="112" height="14" rx="2" fill="url(#tj-hatch)" stroke="none" opacity=".55" />
        <rect x="12" y="38" width="44" height="24" rx="4" fill="var(--straw)" />
        <rect x="12" y="38" width="44" height="24" rx="4" fill="url(#tj-lines)" stroke="none" opacity=".6" />
        <rect x="60" y="38" width="44" height="24" rx="4" fill="var(--straw)" />
        <rect x="60" y="38" width="44" height="24" rx="4" fill="url(#tj-lines)" stroke="none" opacity=".6" />
        <rect x="36" y="15" width="44" height="23" rx="4" fill="var(--straw-light)" />
        <rect x="36" y="15" width="44" height="23" rx="4" fill="url(#tj-lines)" stroke="none" opacity=".4" />
        <path d="M116 70 H152" fill="none" strokeWidth="3" strokeLinecap="round" />
        {/* cab */}
        <rect x="170" y="10" width="54" height="8" rx="2" fill="var(--roof)" />
        <path d="M176 18 h44 v36 h-44Z" fill="var(--paper)" />
        <path d="M180 22 h36 v28 h-36Z M198 22 v28" fill="none" strokeWidth="1" />
        {/* body & hood */}
        <path d="M150 54 h132 a8 8 0 0 1 8 8 v12 h-140Z" fill="var(--tractor)" />
        <path d="M224 34 h44 a10 10 0 0 1 10 10 v10 h-54Z" fill="var(--tractor)" />
        <path d="M150 64 h140 v10 h-140Z M224 46 h54 v8 h-54Z" fill="url(#tj-hatch)" stroke="none" opacity=".6" />
        <path d="M236 40 v12 M244 40 v12 M252 40 v12" fill="none" strokeWidth="1" />
        <rect x="244" y="4" width="6" height="30" rx="2" fill="var(--paper)" />
        <circle cx="283" cy="60" r="3.5" fill="var(--gold)" />
      </g>
      {/* wheels */}
      <g className="wheel" stroke={LINE} style={spin(WHEEL.backLeft)}>
        <circle cx="36" cy="92" r="14" fill="var(--paper)" strokeWidth="3" strokeDasharray="3 2.5" />
        <circle cx="36" cy="92" r="9" fill="none" strokeWidth="1.2" />
        <path d="M36 83 v18 M27 92 h18" strokeWidth="1.2" />
        <circle cx="36" cy="92" r="3" fill="var(--gold)" strokeWidth="1" />
      </g>
      <g className="wheel" stroke={LINE} style={spin(WHEEL.backRight)}>
        <circle cx="86" cy="92" r="14" fill="var(--paper)" strokeWidth="3" strokeDasharray="3 2.5" />
        <circle cx="86" cy="92" r="9" fill="none" strokeWidth="1.2" />
        <path d="M86 83 v18 M77 92 h18" strokeWidth="1.2" />
        <circle cx="86" cy="92" r="3" fill="var(--gold)" strokeWidth="1" />
      </g>
      <g className="wheel" stroke={LINE} style={spin(WHEEL.big)}>
        <circle cx="186" cy="78" r="27" fill="var(--paper)" strokeWidth="4" strokeDasharray="4 3" />
        <circle cx="186" cy="78" r="20" fill="url(#tj-hatch)" strokeWidth="1.2" opacity=".9" />
        <circle cx="186" cy="78" r="20" fill="none" strokeWidth="1.2" />
        <path d="M186 58 v40 M166 78 h40 M172 64 l28 28 M200 64 l-28 28" strokeWidth="1.4" />
        <circle cx="186" cy="78" r="7" fill="var(--gold)" strokeWidth="1.2" />
      </g>
      <g className="wheel" stroke={LINE} style={spin(WHEEL.front)}>
        <circle cx="266" cy="90" r="15" fill="var(--paper)" strokeWidth="3" strokeDasharray="3 2.5" />
        <circle cx="266" cy="90" r="10" fill="none" strokeWidth="1.2" />
        <path d="M266 80 v20 M256 90 h20" strokeWidth="1.2" />
        <circle cx="266" cy="90" r="3.5" fill="var(--gold)" strokeWidth="1" />
      </g>
    </svg>
  );
}
