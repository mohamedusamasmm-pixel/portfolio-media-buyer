"use client";
import { useState } from "react";
import type { Content } from "@/lib/content";
import { Accent } from "./Accent";

export function FAQ({ faq }: { faq: Content["faq"] }) {
  // Independent rows; several can be open at once. First starts open.
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <span className="streak streak--late" aria-hidden="true" />
      <div className="container faq">
        <div className="faq__intro" data-reveal>
          <p className="eyebrow eyebrow--light">FAQ</p>
          <h2 id="faq-title">
            <Accent text="Questions, answered." accent="answered." />
          </h2>
          <p>Something else on your mind? Ask directly — the contact form and WhatsApp are below.</p>
        </div>
        <ul className="faq__list">
          {faq.map((f, i) => {
            const isOpen = open.has(i);
            return (
              <li key={f.question} className={`faq-row ${isOpen ? "is-open" : ""}`} data-reveal style={{ ["--d" as string]: i }}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => toggle(i)}>
                    <span>{f.question}</span>
                    <span className="pm" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq-row__a" inert={!isOpen}>
                  <div>
                    <p>{f.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
