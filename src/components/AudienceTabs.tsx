"use client";
import { useState } from "react";
import type { Content } from "@/lib/content";
import { useTabKeys } from "@/lib/useTabs";
import { SectionHead } from "./SectionHead";

export function AudienceTabs({ audiences }: { audiences: Content["audiences"] }) {
  const [active, setActive] = useState(0);
  const { refs, onKeyDown } = useTabKeys(audiences.length, setActive, "both");
  const a = audiences[active];

  return (
    <section className="section" aria-labelledby="aud-title">
      <span className="streak streak--late" aria-hidden="true" />
      <div className="container">
        <SectionHead id="aud-title" eyebrow="Who I work with" title="Built for the way your business sells." accent="your business sells." />
        <div className="audience" data-reveal>
          <div className="audience__list" role="tablist" aria-label="Business type" aria-orientation="vertical">
            {audiences.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`aud-tab-${x.id}`}
                aria-selected={i === active}
                aria-controls={`aud-panel-${x.id}`}
                tabIndex={i === active ? 0 : -1}
                className="audience__tab"
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="audience__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {x.label}
              </button>
            ))}
          </div>
          <div className="audience__panel" role="tabpanel" id={`aud-panel-${a.id}`} aria-labelledby={`aud-tab-${a.id}`} key={a.id} tabIndex={0}>
            <div className="audience__copy">
              <h3>{a.heading}</h3>
              <ul className="check-list">
                {a.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <dl className="example-panel">
              <p className="mono-label">{a.example.type}</p>
              <div><dt>Focus</dt><dd>{a.example.focus}</dd></div>
              <div><dt>Review</dt><dd>{a.example.review}</dd></div>
              <div><dt>Output</dt><dd>{a.example.output}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
