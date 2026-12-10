import { Fragment, memo } from "react";
import type { CSSVars } from "@/lib/css";
import { scene, type FieldFlower, type House } from "@/lib/scene";

const LINE = "var(--line)";
const depth = (n: number): CSSVars => ({ "--depth": n });

function HouseShape({ house }: { house: House }) {
  const { x, base, w, h, roof, windows, door } = house;
  return (
    <>
      <rect x={x} y={base - h} width={w} height={h} fill="var(--wall)" stroke={LINE} strokeWidth="1.2" />
      <rect x={x + w * 0.68} y={base - h} width={w * 0.32} height={h} fill="url(#tj-hatch)" opacity=".45" />
      {roof.kind === "pitched" ? (
        <path
          d={`M${x - 2} ${base - h} L${roof.apexX} ${base - h - roof.peak} L${x + w + 2} ${base - h}Z`}
          fill="url(#tj-roof)"
          stroke={LINE}
          strokeWidth="1.1"
        />
      ) : (
        <rect x={x - 1} y={base - h - 3} width={w + 2} height="3" fill="var(--wall)" stroke={LINE} strokeWidth="1" />
      )}
      {windows.map((win) => (
        <rect key={win.x} x={win.x} y={win.y} width="4" height="5" fill={LINE} opacity=".75" />
      ))}
      {door && (
        <path d={`M${x + w * 0.3} ${base} v-9 a3 3 0 0 1 6 0 v9Z`} fill="var(--roof)" stroke={LINE} strokeWidth="1" />
      )}
    </>
  );
}

function Church({ cb, towerGround }: { cb: number; towerGround: number }) {
  return (
    <g stroke={LINE} strokeWidth="1.3">
      <rect x="955" y={cb - 42} width="80" height="42" fill="var(--wall)" />
      <path d={`M951 ${cb - 42} L995 ${cb - 62} L1039 ${cb - 42}Z`} fill="url(#tj-roof)" />
      <rect x="1035" y={cb - 118} width="28" height="118" fill="var(--wall)" />
      <rect x="1052" y={cb - 118} width="11" height="118" fill="url(#tj-hatch)" opacity=".45" stroke="none" />
      <path d={`M1041 ${cb - 96} v-10 a3 3 0 0 1 6 0 v10Z M1051 ${cb - 96} v-10 a3 3 0 0 1 6 0 v10Z`} fill={LINE} opacity=".8" />
      <rect x="1032" y={cb - 122} width="34" height="5" fill="var(--wall)" />
      <path d={`M1036 ${cb - 122} Q1049 ${cb - 160} 1062 ${cb - 122}Z`} fill="var(--roof)" />
      <path d={`M1036 ${cb - 122} Q1049 ${cb - 160} 1062 ${cb - 122}Z`} fill="url(#tj-lines)" stroke="none" />
      <path d={`M1049 ${cb - 150} v-16 M1044 ${cb - 160} h10`} fill="none" strokeWidth="1.6" />
      <circle cx="1049" cy={cb - 72} r="5" fill="var(--gold)" />
      <path d={`M985 ${cb} v-16 a7 7 0 0 1 14 0 v16Z`} fill="var(--roof)" />
      {/* second small tower */}
      <rect x="868" y={towerGround - 50} width="14" height="70" fill="var(--wall)" />
      <path d={`M866 ${towerGround - 50} L875 ${towerGround - 76} L884 ${towerGround - 50}Z`} fill="url(#tj-roof)" />
    </g>
  );
}

const RIDGE = "M-700 540 L0 548 Q200 520 420 538 T840 530 T1240 526 T1440 540 L2140 534 V640 H-700Z";

const flowerUse = ({ x, y, size }: FieldFlower, key: number) => (
  <use
    key={key}
    href="#sunflower"
    x={(x - size / 2).toFixed(1)}
    y={(y - size * 0.45).toFixed(1)}
    width={size.toFixed(1)}
    height={(size * 1.3).toFixed(1)}
  />
);

/** Sky, ridge, village, trees and the sunflower field (everything behind the tractor). */
export const Landscape = memo(function Landscape({ viewBox }: { viewBox: string }) {
  return (
    <svg className="landscape" viewBox={viewBox} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {/* sky: clouds, birds, engraved horizon lines */}
      <g className="layer" style={depth(110)} id="sky">
        <rect x="-700" y="330" width="2840" height="240" fill="url(#tj-lines)" opacity=".28" mask="url(#tj-skymask)" />
        <g id="clouds">
          {scene.clouds.map((c) => (
            <g key={c.id}>
              <clipPath id={c.id}>
                <path d={c.d} />
              </clipPath>
              <path d={c.d} fill="var(--cloud)" stroke={LINE} strokeWidth="1.3" />
              <rect
                x={c.x0}
                y={c.stripeY}
                width={c.width}
                height={c.stripeHeight}
                fill="url(#tj-lines)"
                clipPath={`url(#${c.id})`}
                opacity=".8"
              />
            </g>
          ))}
        </g>
        <g id="birds" fill="none" stroke={LINE} strokeWidth="1.3" strokeLinecap="round">
          <path d="M880 150 q7 -7 14 0 q7 -7 14 0" />
          <path d="M920 122 q5 -5 10 0 q5 -5 10 0" />
          <path d="M960 168 q6 -6 12 0 q6 -6 12 0" />
          <path d="M420 120 q5 -5 10 0 q5 -5 10 0" />
        </g>
      </g>

      {/* distant ridge */}
      <g className="layer" style={depth(60)}>
        <path d={RIDGE} fill="var(--ridge)" stroke={LINE} strokeWidth="1.2" />
        <path d={RIDGE} fill="url(#tj-hatch)" opacity=".28" />
      </g>

      {/* village on its hill */}
      <g className="layer" style={depth(35)} id="village">
        <path d={scene.hill} fill="var(--hill)" stroke={LINE} strokeWidth="1.3" />
        <path d={scene.hill} fill="url(#tj-dots)" opacity=".25" />
        {scene.backHouses.map((h, i) => (
          <HouseShape key={`b${i}`} house={h} />
        ))}
        <Church cb={scene.churchBase} towerGround={scene.towerGround} />
        {scene.frontHouses.map((h, i) => (
          <HouseShape key={`f${i}`} house={h} />
        ))}
      </g>

      {/* tree line */}
      <g className="layer" style={depth(20)} id="trees">
        {scene.trees.map((t, i) => (
          <Fragment key={i}>
            <ellipse cx={t.x} cy={t.y} rx={t.r * 1.2} ry={t.r} fill="var(--leaf)" stroke={LINE} strokeWidth="1.1" />
            <ellipse cx={t.x + 3} cy={t.y + 3} rx={t.r} ry={t.r * 0.8} fill="url(#tj-dots)" opacity=".55" />
            {t.cypress && (
              <path
                d={`M${t.x + 10} 628 C${t.x + 2} 600 ${t.x + 8} 570 ${t.x + 14} 562 C${t.x + 20} 570 ${t.x + 26} 600 ${t.x + 18} 628Z`}
                fill="var(--cypress)"
                stroke={LINE}
                strokeWidth="1.1"
              />
            )}
          </Fragment>
        ))}
      </g>

      {/* sunflower field + tractor track */}
      <g id="field">
        <path d="M-700 628 L0 630 Q360 618 720 626 T1440 622 L2140 626 V900 H-700Z" fill="var(--field)" stroke={LINE} strokeWidth="1.2" />
        <path
          d="M-700 812 L0 812 Q360 804 720 810 T1440 806 L2140 808 V868 L1440 866 Q1080 874 720 868 T0 870 L-700 870Z"
          fill="var(--track)"
          stroke={LINE}
          strokeWidth="1.2"
        />
        <path
          d="M-700 830 L0 830 Q360 822 720 828 T1440 824 L2140 826 M-700 850 L0 850 Q360 842 720 848 T1440 844 L2140 846"
          fill="none"
          stroke={LINE}
          strokeWidth="1"
          strokeDasharray="10 7"
          opacity=".7"
        />
        <g id="rows">
          {scene.fieldDots.map((d, i) => (
            <Fragment key={`d${i}`}>
              <circle cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={(d.size * 0.42).toFixed(1)} fill="var(--gold)" stroke={LINE} strokeWidth=".8" />
              <circle cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={(d.size * 0.16).toFixed(1)} fill={LINE} opacity=".7" />
            </Fragment>
          ))}
          {scene.fieldFlowers.map(flowerUse)}
        </g>
      </g>
    </svg>
  );
});

/** The front row of sunflowers and grass, in front of the tractor. */
export const Foreground = memo(function Foreground({ viewBox }: { viewBox: string }) {
  return (
    <svg className="foreground" viewBox={viewBox} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g id="front">
        {scene.frontFlowers.map(flowerUse)}
        {scene.grass.map((g, i) => (
          <path
            key={i}
            d={`M${g.x} 905 Q${g.x + g.lean * 0.4} ${900 - g.height * 0.6} ${g.x + g.lean} ${900 - g.height}`}
            fill="none"
            stroke={LINE}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        ))}
      </g>
    </svg>
  );
});

/** Windows that switch on at night. */
export const NightLights = memo(function NightLights({ viewBox }: { viewBox: string }) {
  const churchY = scene.churchLightY;
  return (
    <svg className="lights" viewBox={viewBox} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g className="layer" style={depth(35)} id="lights">
        {scene.lights.map((l, i) => (
          <g key={i} className="lit" style={{ "--d": `${l.delay.toFixed(2)}s` } as CSSVars}>
            <circle cx={l.x + l.w / 2} cy={l.y + l.h / 2} r={l.radius} fill="var(--gold)" opacity=".22" />
            <rect x={l.x} y={l.y} width={l.w} height={l.h} fill="var(--gold-soft)" />
          </g>
        ))}
        <g className="lit" style={{ "--d": "1.2s" } as CSSVars}>
          <circle cx="1049" cy={churchY} r="14" fill="var(--gold)" opacity=".3" />
          <circle cx="1049" cy={churchY} r="5" fill="var(--gold-soft)" />
        </g>
      </g>
    </svg>
  );
});
