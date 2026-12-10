"use client";

import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { useReveal } from "@/hooks/useReveal";
import { uxCases, type UxCase } from "@/data/cases";

/** One case in the accordion: closed by default, opened with its title button. */
function CaseItem({ item }: { item: UxCase }) {
  const reduceMotion = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [opening, setOpening] = useState(false);

  const id = `case-${Number(item.number)}`;
  const buttonId = `${id}-btn`;
  const panelId = `${id}-panel`;

  const onToggle = () => {
    const next = !open;
    setOpen(next);
    setOpening(next && !reduceMotion);
  };

  return (
    <article className={`case${open ? " open" : ""}`}>
      <div className="case-head">
        <p className="case-meta">
          <span>
            {item.number} / {item.company}
          </span>
          <span className="case-nda">Full case study under NDA</span>
        </p>
        <h3>
          <button
            type="button"
            className="case-toggle"
            id={buttonId}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
          >
            <span className="case-title">{item.title}</span>
            <span className="case-icon" aria-hidden="true" />
          </button>
        </h3>
        <p className="case-summary">{item.summary}</p>
      </div>
      <div
        className={`case-panel${open && opening ? " opening" : ""}`}
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
      >
        <div className="case-tldr">
          <h4>TL;DR</h4>
          <p>{item.tldr}</p>
        </div>
        <div className="case-intro">
          <p className="lead">{item.lead}</p>
          {item.intro.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <div className="case-outcomes">
          <h4>Main outcomes</h4>
          <ol role="list">
            {item.outcomes.map((outcome, i) => (
              <li key={i}>{outcome}</li>
            ))}
          </ol>
        </div>
        {item.note && (
          <div className="case-note">
            <p>{item.note}</p>
          </div>
        )}
      </div>
    </article>
  );
}

/* Public phase-1 summary only (NDA): TL;DR, first page and main outcomes of each case. */
export function UxCases() {
  const [introRef, introShown] = useReveal<HTMLDivElement>();
  const [listRef, listShown] = useReveal<HTMLDivElement>();

  return (
    <section className="ux-cases" id="ux-cases" aria-labelledby="ux-cases-title">
      <div ref={introRef} className={`cases-intro${introShown ? " in" : ""}`}>
        <p className="cases-kicker">Victoria Martínez / Selected Work</p>
        <h2 id="ux-cases-title">
          Complexity,
          <br />
          made clearer.
        </h2>
        <p className="cases-lede">Four case studies in product design.</p>
      </div>

      <div ref={listRef} className={`cases-list${listShown ? " in" : ""}`}>
        {uxCases.map((item) => (
          <CaseItem key={item.number} item={item} />
        ))}
      </div>
    </section>
  );
}
