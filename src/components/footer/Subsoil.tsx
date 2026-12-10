import { memo } from "react";
import { subsoil } from "@/lib/subsoil";

const LINE = "var(--line)";

/** The underground illustration behind the footer: strata, roots, pebbles, a worm and a fossil. */
export const Subsoil = memo(function Subsoil() {
  return (
    <svg className="subsoil" viewBox="0 0 1440 1300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <rect x="-20" y="0" width="1480" height="1320" fill="var(--topsoil)" />
      <rect x="-20" y="0" width="1480" height="1320" fill="url(#tj-dots)" opacity=".22" />
      {subsoil.strata.map((s) => (
        <g key={s.pattern}>
          <path d={s.d} fill={s.fill} stroke={LINE} strokeWidth="1.2" />
          <path d={s.d} fill={`url(#${s.pattern})`} opacity={s.opacity} />
        </g>
      ))}
      {subsoil.roots.map((r, i) => (
        <path key={i} d={r.d} fill="none" stroke={LINE} strokeWidth={r.width} strokeLinecap="round" opacity=".35" />
      ))}
      {subsoil.pebbles.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.rotation})`}>
          <ellipse rx={p.rx.toFixed(1)} ry={p.ry.toFixed(1)} fill={p.fill} stroke={LINE} strokeWidth="1.1" />
          <ellipse
            cx={(p.rx * 0.25).toFixed(1)}
            cy={(p.ry * 0.25).toFixed(1)}
            rx={(p.rx * 0.7).toFixed(1)}
            ry={(p.ry * 0.6).toFixed(1)}
            fill="url(#tj-hatch)"
            opacity=".5"
          />
        </g>
      ))}
      {/* worm */}
      <path d="M1250 980 q14 -16 28 0 t28 0 t28 0 t22 -4" fill="none" stroke={LINE} strokeWidth="9" strokeLinecap="round" />
      <path d="M1250 980 q14 -16 28 0 t28 0 t28 0 t22 -4" fill="none" stroke="var(--worm)" strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="1354" cy="976" r="1.4" fill={LINE} />
      {/* fossil spiral */}
      <g transform="translate(1330 960)">
        <circle r="34" fill="var(--pebble-light)" stroke={LINE} strokeWidth="1.2" />
        <path d={subsoil.fossilSpiral} fill="none" stroke={LINE} strokeWidth="1.1" />
      </g>
    </svg>
  );
});
