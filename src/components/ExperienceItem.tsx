"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";

/**
 * One timeline row. On desktop the points are always shown (the toggle is hidden by CSS);
 * on phones the row shows role, company and period, and the points open on tap.
 */
export function ExperienceItem({ head, logo, points, style }: { head: ReactNode; logo: ReactNode; points: string[]; style?: CSSProperties }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className={`timeline__item${open ? " is-open" : ""}`} data-reveal style={style}>
      <span className="timeline__logo">{logo}</span>
      <div className="timeline__main">
        <div className="timeline__head">{head}</div>
        {points.length ? (
          <>
            <button type="button" className="timeline__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
              {open ? "Hide details" : "Details"}
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <ul id={id} className="timeline__points">
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </li>
  );
}
