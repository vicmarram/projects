import { memo } from "react";
import type { CSSVars } from "@/lib/css";
import { scene } from "@/lib/scene";

const LINE = "var(--line)";

// engraved sun rays (they spin away when the sun turns into the moon)
const RAYS = [...Array(28)].map((_, i) => {
  const a = (i / 28) * Math.PI * 2;
  const r2 = i % 2 ? 84 : 98;
  return {
    x1: (Math.cos(a) * 66).toFixed(2),
    y1: (Math.sin(a) * 66).toFixed(2),
    x2: (Math.cos(a) * r2).toFixed(2),
    y2: (Math.sin(a) * r2).toFixed(2),
  };
});

export interface Orb {
  x: number;
  y: number;
  scale: number;
}

/** Stars, the shooting star and the sun that turns into the moon. */
export const Celestial = memo(function Celestial({ viewBox, orb }: { viewBox: string; orb: Orb }) {
  return (
    <svg className="celestial" viewBox={viewBox} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <mask id="moonmask" maskUnits="userSpaceOnUse" x="-220" y="-220" width="440" height="440">
          <rect x="-220" y="-220" width="440" height="440" fill="white" />
          <circle className="shade" r="52" fill="black" />
        </mask>
        <clipPath id="discclip">
          <circle r="56" />
        </clipPath>
      </defs>
      <g className="layer" style={{ "--depth": 110 } as CSSVars}>
        <g id="stars">
          {scene.stars.map((s, i) => {
            const sz = s.size;
            return (
              <g
                key={i}
                className="star"
                transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`}
                style={{ "--d": `${s.delay.toFixed(2)}s`, "--t": `${s.duration.toFixed(2)}s` } as CSSVars}
              >
                {s.big ? (
                  <path
                    className="tw"
                    d={`M0 ${-sz} Q0 0 ${sz} 0 Q0 0 0 ${sz} Q0 0 ${-sz} 0 Q0 0 0 ${-sz}Z`}
                    fill="var(--star)"
                  />
                ) : (
                  <circle className="tw" r={sz.toFixed(1)} fill="var(--star)" />
                )}
              </g>
            );
          })}
        </g>
        <g transform="translate(560 70)">
          <line className="shoot" x1="0" y1="0" x2="-70" y2="-24" stroke="var(--star)" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        <g transform={`translate(${orb.x.toFixed(0)} ${orb.y.toFixed(0)}) scale(${orb.scale})`}>
          <g className="orb-motion">
            <circle className="halo" r="130" fill="var(--star)" />
            <circle className="halo h2" r="88" fill="var(--star)" />
            <g className="rays" stroke={LINE} strokeWidth="1.2" strokeLinecap="round">
              {RAYS.map((r, i) => (
                <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} />
              ))}
            </g>
            <g mask="url(#moonmask)">
              <circle className="disc" r="56" fill="var(--sun-disc)" />
              <circle r="56" fill="url(#tj-lines)" opacity=".35" />
              <g className="craters" fill="none" stroke={LINE} strokeWidth="1.1">
                <circle cx="-22" cy="-14" r="9" />
                <circle cx="-30" cy="18" r="6" />
                <circle cx="-6" cy="30" r="4" />
                <circle cx="-38" cy="-2" r="3" />
              </g>
              <circle r="56" fill="none" stroke={LINE} strokeWidth="1.4" />
            </g>
            <g clipPath="url(#discclip)">
              <circle className="shade" r="52" fill="none" stroke={LINE} strokeWidth="1.4" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
});
