import Image from "next/image";
import type { Content } from "@/lib/content";
import { Accent } from "./Accent";

export function About({ about, profile, first = false, diagram = true }: { about: Content["about"]; profile: Content["profile"]; first?: boolean; diagram?: boolean }) {
  return (
    <section id="about" className={first ? "section section--first" : "section"} aria-labelledby="about-title">
      {first ? (
        <span className="connector" aria-hidden="true">
          <i />
        </span>
      ) : (
        <span className="streak streak--late" aria-hidden="true" />
      )}
      <div className="container">
        <div className="about">
          <div className="about__text" data-reveal>
            <p className="eyebrow eyebrow--light">About</p>
            <h2 id="about-title">
              <Accent text={about.heading} accent="Working together." />
            </h2>
            <p className="lead">{about.body}</p>
            <p className="about__markets">
              <span className="mono-label">Markets</span> {profile.markets.join(" · ")}
              {profile.location ? <> &nbsp;/&nbsp; Based in {profile.location}</> : null}
            </p>
          </div>
          <div className="about__portrait" data-reveal style={{ ["--d" as string]: 1 }}>
            {profile.portrait ? (
              <Image
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                width={900}
                height={900}
                sizes="(max-width: 900px) 90vw, 420px"
              />
            ) : (
              <div className="portrait-placeholder">Portrait preview placeholder</div>
            )}
          </div>
        </div>

        <ul className="facts">
          {about.facts.map((f, i) => (
            <li key={f.label} data-reveal style={{ ["--d" as string]: i }}>
              <span className="facts__value">{f.value}</span>
              <span className="facts__label">{f.label}</span>
            </li>
          ))}
        </ul>

        {diagram ? <SignalConvergence /> : null}
      </div>
    </section>
  );
}

/** Traffic / creative / landing page / measurement signals converge on MU → "Next test". */
function SignalConvergence() {
  const inputs = [
    { label: "Traffic", y: 60 },
    { label: "Creative", y: 150 },
    { label: "Landing page", y: 240 },
    { label: "Measurement", y: 330 },
  ];
  const paths = inputs.map((p) => `M170 ${p.y} C 300 ${p.y}, 330 195, 470 195`);
  return (
    <figure className="converge dark-scene" data-reveal>
      <figcaption className="converge__cap">
        <span className="mono-label mono-label--dark">How decisions get made</span>
        <span className="illustrative">Illustrative diagram</span>
      </figcaption>
      <svg viewBox="0 0 900 390" className="converge__svg" role="img" aria-label="Diagram: traffic, creative, landing page and measurement signals converge into one next test.">
        <defs>
          <linearGradient id="cg-line" x1="0" x2="1">
            <stop offset="0" stopColor="#5AD1FF" stopOpacity=".15" />
            <stop offset="1" stopColor="#5AD1FF" stopOpacity=".7" />
          </linearGradient>
          <radialGradient id="cg-glow">
            <stop offset="0" stopColor="#5AD1FF" stopOpacity=".55" />
            <stop offset="1" stopColor="#5AD1FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        {paths.map((d, i) => (
          <path key={i} id={`cv-p${i}`} d={d} fill="none" stroke="url(#cg-line)" strokeWidth="1.2" />
        ))}
        <path id="cv-out" d="M530 195 L 640 195" stroke="#5AD1FF" strokeOpacity=".6" strokeWidth="1.2" />
        {inputs.map((p) => (
          <g key={p.label}>
            <rect x="20" y={p.y - 20} width="150" height="40" rx="12" className="cv-pill" />
            <circle cx="42" cy={p.y} r="4" fill="#5AD1FF" />
            <text x="56" y={p.y + 5} className="cv-text">{p.label}</text>
          </g>
        ))}
        <circle cx="500" cy="195" r="70" fill="url(#cg-glow)" />
        <rect x="465" y="160" width="70" height="70" rx="18" className="cv-node" />
        <text x="500" y="202" textAnchor="middle" className="cv-mu">MU</text>
        <g>
          <rect x="640" y="140" width="240" height="110" rx="18" className="cv-card" />
          <text x="662" y="172" className="cv-small">NEXT TEST</text>
          <text x="662" y="202" className="cv-title">Problem-first hook</text>
          <text x="662" y="226" className="cv-sub">vs. current offer angle</text>
          <circle cx="852" cy="168" r="5" fill="#5AD1FF" className="cv-blink" />
        </g>
        {paths.map((_, i) => (
          <circle key={i} r="3.5" fill="#D8F4FF" className="cv-dot">
            <animateMotion dur={`${3.2 + i * 0.45}s`} begin={`${i * 0.6}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
              <mpath href={`#cv-p${i}`} />
            </animateMotion>
          </circle>
        ))}
        <circle r="3.5" fill="#D8F4FF" className="cv-dot">
          <animateMotion dur="2.8s" repeatCount="indefinite">
            <mpath href="#cv-out" />
          </animateMotion>
        </circle>
      </svg>
    </figure>
  );
}
