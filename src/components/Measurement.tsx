import type { Content } from "@/lib/content";
import { Accent } from "./Accent";

function MiniVisual({ i }: { i: number }) {
  if (i === 0)
    return (
      <svg viewBox="0 0 220 70" aria-hidden="true">
        {[100, 74, 52, 30].map((w, k) => (
          <rect key={k} x={(220 - w * 2) / 2} y={k * 17} width={w * 2} height="12" rx="6" fill="#5AD1FF" opacity={0.85 - k * 0.17} />
        ))}
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 220 70" aria-hidden="true">
        <path d="M10 35 H210" stroke="#5AD1FF" strokeOpacity=".35" />
        {[20, 75, 130, 185].map((x, k) => (
          <g key={k}>
            <circle cx={x} cy="35" r="9" fill="#0B2255" stroke="#5AD1FF" />
            <path d={`M${x - 4} 35 l3 3 l5 -6`} stroke="#D8F4FF" fill="none" strokeWidth="1.6" />
          </g>
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 220 70" aria-hidden="true">
      <rect x="10" y="4" width="200" height="62" rx="10" fill="none" stroke="#5AD1FF" strokeOpacity=".3" />
      <circle cx="70" cy="30" r="20" fill="#5AD1FF" opacity=".18" />
      <circle cx="70" cy="30" r="9" fill="#5AD1FF" opacity=".5" />
      <circle cx="150" cy="44" r="14" fill="#7DB8FF" opacity=".18" />
      <circle cx="150" cy="44" r="5" fill="#7DB8FF" opacity=".55" />
    </svg>
  );
}

export function Measurement({ measurement }: { measurement: Content["measurement"] }) {
  return (
    <section id="measurement" className="section section--tight" aria-labelledby="measure-title">
      <div className="container">
        <div className="measure dark-scene" data-reveal>
          <div className="measure__head">
            <p className="eyebrow eyebrow--dark">Analytics &amp; tracking</p>
            <h2 id="measure-title">
              <Accent text={measurement.heading} accent="clearer decisions." />
            </h2>
            <p>{measurement.body}</p>
          </div>
          <ul className="measure__cards">
            {measurement.cards.map((c, i) => (
              <li key={c.title} className="glass-card">
                <MiniVisual i={i} />
                <p className="mono-label mono-label--dark">{c.label}</p>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
