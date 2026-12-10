"use client";

import { useEffect, useState, type RefObject } from "react";

/*
 * The hero is an SVG scene (900 units tall, "xMidYMax slice") with HTML on top.
 * This works out how the HTML has to be sized and placed so both line up on every
 * screen shape: the viewBox, the tractor, its headlight, the horizon, the size of
 * the intro text and where the sun / moon sits.
 */

export interface StageLayout {
  viewBox: string;
  viewportWidth: number;
  tractorWidth: number;
  tractorBottom: number;
  beamWidth: number;
  beamHeight: number;
  beamBottom: number;
  horizon: number;
  copyFit: number;
  orb: { x: number; y: number; scale: number };
}

interface Measurements {
  stageWidth: number;
  stageHeight: number;
  viewportWidth: number;
  copyTop: number;
  copyHeight: number;
}

export function computeStageLayout({ stageWidth: W, stageHeight: H, viewportWidth, copyTop, copyHeight }: Measurements): StageLayout {
  // on wide screens show more of the (wider) scene instead of scaling it up,
  // so the village never climbs over the intro text
  const vw = Math.min(Math.max(W / (H / 900), 1440), 2640);
  const viewBox = `${(720 - vw / 2).toFixed(1)} 0 ${vw.toFixed(1)} 900`;
  // scale of the SVG on screen (matches "xMidYMax slice")
  const s = Math.max(W / vw, H / 900);

  const tractorWidth = Math.min(Math.max(220, 340 * s), W * 0.62);
  const tractorBottom = (900 - 852) * s - tractorWidth * (4 / 300);
  const u = tractorWidth / 300;

  // keep the intro text above the village skyline: on wide screens the
  // landscape scales up, so shrink the text block to fit
  const skyline = H - (900 - 440) * s; // top of the rooftops, in px
  const room = skyline - 24 - copyTop;
  const copyFit = copyHeight > 0 ? Math.max(0.7, Math.min(1, room / copyHeight)) : 1;

  // keep the sun / moon inside the visible part of the sky
  const right = 720 + W / s / 2;
  const small = W < 1000;

  return {
    viewBox,
    viewportWidth,
    tractorWidth,
    tractorBottom,
    beamWidth: 170 * u,
    beamHeight: 70 * u,
    beamBottom: tractorBottom + 15 * u,
    // where the horizon sits on screen (for the moonlight tint)
    horizon: H - (900 - 470) * s,
    copyFit,
    orb: {
      x: Math.min(1180, right - (small ? 60 : 130)),
      // on phones: small, tucked into the top-right corner above the title
      y: small ? 900 - (H - 70) / s : 190,
      scale: small ? 0.5 : 1,
    },
  };
}

/** What the server renders, and what the browser shows until it has measured. */
export const DEFAULT_LAYOUT = computeStageLayout({
  stageWidth: 1440,
  stageHeight: 900,
  viewportWidth: 1440,
  copyTop: 0,
  copyHeight: 0,
});

function same(a: StageLayout, b: StageLayout) {
  return (
    a.viewBox === b.viewBox &&
    a.viewportWidth === b.viewportWidth &&
    a.tractorWidth === b.tractorWidth &&
    a.tractorBottom === b.tractorBottom &&
    a.horizon === b.horizon &&
    a.copyFit === b.copyFit &&
    a.orb.x === b.orb.x &&
    a.orb.y === b.orb.y &&
    a.orb.scale === b.orb.scale
  );
}

export function useStageLayout(
  stageRef: RefObject<HTMLElement | null>,
  copyRef: RefObject<HTMLElement | null>,
): StageLayout {
  const [layout, setLayout] = useState(DEFAULT_LAYOUT);

  useEffect(() => {
    const stage = stageRef.current;
    const copy = copyRef.current;
    if (!stage || !copy) return;

    const measure = () => {
      const next = computeStageLayout({
        stageWidth: stage.clientWidth,
        stageHeight: stage.clientHeight,
        viewportWidth: window.innerWidth,
        copyTop: copy.offsetTop,
        copyHeight: copy.offsetHeight,
      });
      setLayout((prev) => (same(prev, next) ? prev : next));
    };

    // the observer also fires once as soon as it starts watching
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    // the intro text changes height when the web fonts arrive
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [stageRef, copyRef]);

  return layout;
}
