import type { Content } from "@/lib/content";

type Part = Content["parts"][string];

/** Chapter band that opens each half of the portfolio (E-commerce, B2B) with jump links to its sections. */
export function PartIntro({ part }: { part: Part }) {
  return (
    <section id={part.id} className="section section--tight part" aria-labelledby={`${part.id}-title`}>
      <div className="container">
        <div className="part__band dark-scene" data-reveal>
          <span className="part__number" aria-hidden="true">{part.number}</span>
          <div className="part__text">
            <p className="eyebrow eyebrow--dark">
              <span className="eyebrow__dot" aria-hidden="true" />
              {part.label}
            </p>
            <h2 id={`${part.id}-title`}>{part.title}</h2>
            <p>{part.body}</p>
          </div>
          <nav className="part__links" aria-label={`${part.title} sections`}>
            {part.links.map((l, i) => (
              <a key={l.href} href={l.href} className="part__link">
                <span className="mono-label mono-label--dark">{String(i + 1).padStart(2, "0")}</span>
                {l.label}
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
