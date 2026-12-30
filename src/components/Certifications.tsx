"use client";
import Image from "next/image";
import { useCallback, useState } from "react";
import type { Content } from "@/lib/content";
import { Lightbox } from "./Lightbox";
import { Accent } from "./Accent";

const INITIAL = 8;

export function Certifications({ certifications }: { certifications: Content["certifications"] }) {
  const { items } = certifications;
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(-1);
  const shown = all ? items : items.slice(0, INITIAL);
  const close = useCallback(() => setOpen(-1), []);
  const cur = open >= 0 ? items[open] : null;

  return (
    <section id="certifications" className="section" aria-labelledby="cert-title">
      <span className="streak" aria-hidden="true" />
      <div className="container">
        <header className="section-head section-head--center" data-reveal>
          <p className="eyebrow eyebrow--light">Learning</p>
          <h2 id="cert-title">
            <Accent text={certifications.heading} accent="training." />
          </h2>
        </header>
        <ul className="cert-grid" id="cert-list">
          {shown.map((c, i) => (
            <li key={c.id}>
              <button type="button" className="cert-card" onClick={() => setOpen(i)} aria-label={`View certificate: ${c.title}`}>
                <span className="cert-card__img">
                  <Image src={c.image} alt="" width={c.width} height={c.height} sizes="(max-width: 640px) 90vw, 280px" />
                </span>
                <span className="cert-card__title">{c.title}</span>
                <span className="cert-card__meta">
                  {c.issuer}
                  {c.date ? ` · ${c.date}` : ""}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {items.length > INITIAL ? (
          <div className="center-row">
            <button type="button" className="btn btn--outline" aria-expanded={all} aria-controls="cert-list" onClick={() => setAll((a) => !a)}>
              {all ? "Show fewer" : `Show all ${items.length} certificates`}
            </button>
          </div>
        ) : null}
        {certifications.additional.length ? (
          <div className="extra-training" data-reveal>
            <p className="mono-label">Additional training</p>
            <ul>
              {certifications.additional.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      <Lightbox
        open={!!cur}
        onClose={close}
        label={cur ? cur.title : "Certificate"}
        counter={cur ? `${open + 1} / ${items.length}` : undefined}
        onPrev={() => setOpen((o) => (o - 1 + items.length) % items.length)}
        onNext={() => setOpen((o) => (o + 1) % items.length)}
      >
        {cur ? (
          <figure className="lb-creative lb-creative--light">
            <Image src={cur.image} alt={`Certificate: ${cur.title}, ${cur.issuer}`} width={cur.width} height={cur.height} sizes="90vw" />
            <figcaption>
              <span>{cur.title}</span>
              <span className="mono-label mono-label--dark">
                {cur.issuer}
                {cur.date ? ` · ${cur.date}` : ""}
              </span>
            </figcaption>
          </figure>
        ) : null}
      </Lightbox>
    </section>
  );
}
