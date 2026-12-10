"use client";

import { useRef } from "react";
import type { CSSVars } from "@/lib/css";
import { useHeroScroll } from "@/hooks/useHeroScroll";
import { useStageLayout } from "@/hooks/useStageLayout";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { Celestial } from "./hero/Celestial";
import { Foreground, Landscape, NightLights } from "./hero/Landscape";
import { Tractor } from "./hero/Tractor";
import { useTheme } from "./ThemeProvider";

export function Hero() {
  const { dark, toggle } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const layout = useStageLayout(stageRef, copyRef);
  const { progress, moving } = useHeroScroll(heroRef, reduceMotion);

  // drive from fully off-screen left to fully off-screen right
  const tractorX = -layout.tractorWidth + progress * (layout.viewportWidth + layout.tractorWidth);
  const unit = layout.tractorWidth / 300;

  const stageStyle: CSSVars = { "--p": progress.toFixed(4), "--horizon": `${layout.horizon}px` };
  const copyStyle: CSSVars = { "--fit": layout.copyFit.toFixed(3) };
  const tractorStyle: CSSVars = {
    width: layout.tractorWidth,
    bottom: layout.tractorBottom,
    "--tx": `${tractorX}px`,
    "--moving": moving ? "running" : "paused",
  };
  const beamStyle: CSSVars = {
    width: layout.beamWidth,
    height: layout.beamHeight,
    bottom: layout.beamBottom,
    "--bx": `${tractorX + 285 * unit}px`,
  };

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-stage" ref={stageRef} style={stageStyle}>
        <div className="night-sky" />

        <Landscape viewBox={layout.viewBox} />

        <div className="hero-copy" ref={copyRef} style={copyStyle}>
          <button
            className="eyebrow mode-toggle"
            type="button"
            aria-label={dark ? "Good night, switch to day mode" : "Good morning, switch to night mode"}
            onClick={toggle}
          >
            <span className="day-label">
              Good morning <span aria-hidden="true">☀︎</span>
            </span>
            <span className="night-label">
              Good night <span aria-hidden="true">☾</span>
            </span>
          </button>
          <h1>
            Victoria <em>Martínez</em>
          </h1>
          <p>
            Product designer &amp; UX Strategist turning messy problems into calm, human interfaces — working remotely
            from the village I grew up in, where slower days leave room to understand complex products in depth.
          </p>
        </div>

        {/* The tractor (a div) — driven across the screen by scroll */}
        <div className="tractor" aria-hidden="true" style={tractorStyle}>
          <Tractor distance={tractorX + layout.tractorWidth} unit={unit} />
        </div>

        <Foreground viewBox={layout.viewBox} />

        {/* night layers: moonlight tint, lit windows, headlight, sun/moon & stars */}
        <div className="night-tint" />
        <NightLights viewBox={layout.viewBox} />
        <div className="beam" style={beamStyle} />
        <Celestial viewBox={layout.viewBox} orb={layout.orb} />

        <div className="scroll-hint" aria-hidden="true">
          Scroll ↓
        </div>
      </div>
    </section>
  );
}
