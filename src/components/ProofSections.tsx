"use client";
import { useState } from "react";
import type { Content } from "@/lib/content";
import { useTabKeys } from "@/lib/useTabs";
import { SectionHead } from "./SectionHead";

/** Rendered only when approved case studies exist (array is empty today → section hidden). */
export function CaseStudies({ items }: { items: Content["caseStudies"] }) {
  if (!items.length) return null;
  return (
    <section id="case-studies" className="section" aria-labelledby="cs-title">
      <div className="container">
        <SectionHead id="cs-title" eyebrow="Case studies" title="Case studies." />
        <ul className="case-grid">
          {items.map((c) => (
            <li key={c.title} className="service-card">
              <p className="mono-label">{c.market} · {c.period}</p>
              <h3>{c.title}</h3>
              <p>{c.challenge}</p>
              <details>
                <summary>Read the details</summary>
                <p><strong>Role:</strong> {c.role}</p>
                <ul>{c.actions.map((a) => <li key={a}>{a}</li>)}</ul>
                <ul>{c.results.map((r) => <li key={r.metric}>{r.metric}: {r.value} <em>({r.source})</em></li>)}</ul>
                <p><strong>Limitations:</strong> {c.limitations}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Rendered only when genuine, approved testimonials exist. Manual selection, no autoplay. */
export function Testimonials({ items }: { items: Content["testimonials"] }) {
  const [active, setActive] = useState(0);
  const { refs, onKeyDown } = useTabKeys(items.length, setActive, "vertical");
  if (!items.length) return null;
  const t = items[active];
  return (
    <section className="section" aria-labelledby="t-title">
      <div className="container">
        <SectionHead id="t-title" eyebrow="Testimonials" title="What clients say." />
        <div className="audience">
          <div className="audience__list" role="tablist" aria-orientation="vertical" aria-label="Testimonials">
            {items.map((x, i) => (
              <button key={x.name} ref={(el) => { refs.current[i] = el; }} role="tab" aria-selected={i === active} tabIndex={i === active ? 0 : -1} className="audience__tab" onClick={() => setActive(i)} onKeyDown={(e) => onKeyDown(e, i)} aria-controls="t-panel">
                {x.name}
                <span className="mono-label">{x.role}</span>
              </button>
            ))}
          </div>
          <blockquote id="t-panel" role="tabpanel" className="measure dark-scene">
            <p>“{t.quote}”</p>
            <footer>— {t.name}, {t.role}</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
