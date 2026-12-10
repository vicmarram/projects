"use client";

import { useRef } from "react";
import { useGardenGrowth } from "@/hooks/useGardenGrowth";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { Garden, SEED_COUNT } from "./footer/Garden";
import { Subsoil } from "./footer/Subsoil";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const phone = useMediaQuery("(max-width: 700px)");
  const growth = useGardenGrowth(footerRef, SEED_COUNT, reduceMotion);

  return (
    <footer id="contact" ref={footerRef}>
      <Subsoil />
      <div className="soil-night" />
      <svg className="soil-top" viewBox="0 0 1440 211" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 0 H1440 V198 Q1080 214 720 200 T0 202Z"
          fill="var(--cream)"
          style={{ transition: "fill 1.2s ease" }}
        />
        <path
          d="M1440 198 Q1080 214 720 200 T0 202"
          fill="none"
          stroke="var(--line)"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <Garden growth={growth} scrollable={phone} />

      <div className="contact-body">
        <h2>Contact me</h2>
        <p className="lead">
          Got a project, an idea, or just want to swap summer recommendations? I&apos;d love to hear from you.
        </p>
        <div className="links">
          <a className="btn solid" href="mailto:victoriamartinez.ram@gmail.com">
            <svg
              focusable="false"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            Send me an email
          </a>
          <a className="btn ghost" href="https://www.linkedin.com/in/martinezproductdesign" target="_blank" rel="noopener">
            <svg focusable="false" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z" />
            </svg>
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="fine">
          <span>© 2026 Victoria Martínez</span>
          <span>
            Made with sunshine &amp; a slow tractor <span aria-hidden="true">🚜</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
