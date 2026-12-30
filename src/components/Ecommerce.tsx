import Image from "next/image";
import type { Content } from "@/lib/content";
import { SectionHead } from "./SectionHead";

type E = Content["ecommerce"];

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Illustrative GA4 funnel: bars grow to their share once the card is in view. */
function FunnelDemo({ funnel }: { funnel: E["funnel"] }) {
  const max = Math.max(...funnel.steps.map((s) => s.value));
  return (
    <div className="enrich ecom-funnel dark-scene" data-reveal>
      <div className="enrich__head">
        <p className="eyebrow eyebrow--dark">
          <span className="eyebrow__dot" aria-hidden="true" />
          {funnel.label}
        </p>
        <span className="illustrative">Illustrative</span>
      </div>
      <ol className="ecom-funnel__steps">
        {funnel.steps.map((s, i) => {
          const prev = funnel.steps[i - 1];
          const drop = prev ? Math.round((1 - s.value / prev.value) * 100) : null;
          return (
            <li key={s.event} className="ecom-funnel__step" style={{ ["--i" as string]: i, ["--w" as string]: `${(s.value / max) * 100}%` }}>
              <span className="ecom-funnel__meta">
                <code>{s.event}</code>
                <span>{s.label}</span>
              </span>
              <span className="ecom-funnel__track" aria-hidden="true">
                <span className="ecom-funnel__bar" />
              </span>
              <span className="ecom-funnel__value">
                {s.value}%{drop !== null ? <small>−{drop}%</small> : null}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="ecom-funnel__insight">
        <span className="mono-label mono-label--dark">{funnel.insightLabel}</span>
        {funnel.insight}
      </p>
      <p className="fine-print fine-print--dark">{funnel.note}</p>
    </div>
  );
}

export function Ecommerce({ ecommerce }: { ecommerce: E }) {
  return (
    <section id="ecommerce" className="section" aria-labelledby="ecom-title">
      <span className="streak streak--late" aria-hidden="true" />
      <div className="container">
        <SectionHead id="ecom-title" eyebrow={ecommerce.eyebrow} title={ecommerce.heading} accent={ecommerce.accent} intro={ecommerce.intro} />

        <div className="gtm-intro">
          <div className="gtm-def" data-reveal>
            {ecommerce.blocks.map((b) => (
              <div key={b.title} className="gtm-def__block">
                <p className="mono-label">{b.label}</p>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
                <ul className="gtm-points">
                  {b.points.map((p) => (
                    <li key={p}>
                      <span className="gtm-points__tick" aria-hidden="true"><Check /></span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <FunnelDemo funnel={ecommerce.funnel} />
        </div>

        <div className="ecom-reach">
          {ecommerce.reach.map((r, i) => (
            <div key={r.label} className="ecom-reach__card" data-reveal style={{ ["--d" as string]: i }}>
              <p className="mono-label">{r.label}</p>
              <ul className="ecom-reach__chips">
                {r.items.map((x) => (
                  <li key={x} className="chip">{x}</li>
                ))}
              </ul>
              <p className="ecom-reach__note">{r.note}</p>
            </div>
          ))}
        </div>

        <div className="ecom-platforms" data-reveal>
          <p className="tools__label">
            <span className="mono-label">{ecommerce.platformsHeading}</span>
            <span className="tools__note">{ecommerce.platformsNote}</span>
          </p>
          <div className="ecom-platforms__groups">
            {ecommerce.platforms.map((g) => (
              <div key={g.label} className="ecom-platforms__group">
                <p className="ecom-platforms__label">{g.label}</p>
                <ul className="gtm-stack__list">
                  {g.items.map((x) => (
                    <li key={x.name}>
                      {x.logo ? (
                        <Image className="gtm-logo" src={x.logo} alt="" width={40} height={40} />
                      ) : (
                        <span className="gtm-logo ecom-logo-text" aria-hidden="true">{x.name.charAt(0)}</span>
                      )}
                      <span>
                        <strong>{x.name}</strong>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
