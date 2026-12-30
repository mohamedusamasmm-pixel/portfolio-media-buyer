import Image from "next/image";
import type { Content } from "@/lib/content";
import { SectionHead } from "./SectionHead";
import { Accent } from "./Accent";

type G = Content["gtm"];

/** Icon order matches these titles, so reordering the JSON keeps each card with its own icon. */
const systemIconOrder = ["B2B growth foundation","Account-based marketing","AI personalisation at scale","Landing pages + lead magnets","CRO + behavioural psychology","Automated workflows (Zapier)","Converting booked calls","LinkedIn lead generation","Lead lists + enrichment"];

const systemIcons = [
  // foundation — layers
  <svg key="a" viewBox="0 0 24 24"><path d="M12 4l8 4-8 4-8-4z" /><path d="M4 12l8 4 8-4" /><path d="M4 16l8 4 8-4" /></svg>,
  // ABM — target accounts
  <svg key="b" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><circle cx="16.5" cy="16.5" r="3.5" /><circle cx="16.5" cy="16.5" r="1" /></svg>,
  // AI personalisation — spark + line
  <svg key="c" viewBox="0 0 24 24"><path d="M9 3l1.6 4.4L15 9l-4.4 1.6L9 15l-1.6-4.4L3 9l4.4-1.6z" /><path d="M14 18h7M17 15h4" /></svg>,
  // landing page + magnet
  <svg key="d" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8h18" /><path d="M8 12h8M9 15h6" /></svg>,
  // CRO — rising bars
  <svg key="e" viewBox="0 0 24 24"><path d="M4 20h16" /><path d="M6 16v-3M10 16V9M14 16v-5M18 16V5" /></svg>,
  // automation — linked nodes
  <svg key="f" viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="12" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8.3 7.2l7.4 3.6M8.3 16.8l7.4-3.6" /></svg>,
  // booked calls — calendar check
  <svg key="g" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M9 3v4M15 3v4" /><path d="M9.5 15l2 2 3.5-4" /></svg>,
  // LinkedIn — chat bubbles
  <svg key="h" viewBox="0 0 24 24"><path d="M4 5h11v8H8l-4 3z" /><path d="M15 9h5v8l-3-2h-6v-2" /></svg>,
  // lists + enrichment — table
  <svg key="i" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M3 14h18M9 4v16" /></svg>,
];

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 10.5l3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Logo({ src, name, size = 28 }: { src: string; name: string; size?: number }) {
  return <Image className="gtm-logo" src={src} alt={name} title={name} width={size} height={size} />;
}

/** Illustrative enrichment run: rows "arrive" one after another once the card scrolls into view. */
function EnrichDemo({ demo }: { demo: G["demo"] }) {
  return (
    <div className="enrich dark-scene" data-reveal>
      <div className="enrich__head">
        <p className="eyebrow eyebrow--dark">
          <span className="eyebrow__dot" aria-hidden="true" />
          {demo.label}
        </p>
        <span className="illustrative">Illustrative</span>
      </div>
      <div className="enrich__lead">
        <span className="enrich__avatar" aria-hidden="true">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.6" /><path d="M5 19.5c1.4-3.3 4-5 7-5s5.6 1.7 7 5" /></svg>
        </span>
        <span>
          <span className="enrich__lead-title">{demo.lead}</span>
          <span className="mono-label mono-label--dark">name + email only</span>
        </span>
      </div>
      <ul className="enrich__rows">
        {demo.fields.map((f, i) => (
          <li key={f.key} className="enrich__row" style={{ ["--i" as string]: i }}>
            <span className="mono-label mono-label--dark">{f.key}</span>
            <span className={`enrich__value${f.ok ? " enrich__value--ok" : ""}`}>
              {f.ok ? <Check /> : null}
              {f.value}
            </span>
            <Logo src={f.logo} name={f.tool} size={24} />
          </li>
        ))}
      </ul>
      <p className="fine-print fine-print--dark">{demo.note}</p>
    </div>
  );
}

export function GTM({ gtm }: { gtm: G }) {
  return (
    <section id="gtm" className="section" aria-labelledby="gtm-title">
      <span className="streak" aria-hidden="true" />
      <div className="container">
        <SectionHead id="gtm-title" eyebrow={gtm.eyebrow} title={gtm.heading} accent={gtm.accent} intro={gtm.intro} />

        <div className="gtm-intro">
          <div className="gtm-def" data-reveal>
            <div className="gtm-def__block">
              <p className="mono-label">{gtm.definition.label}</p>
              <h3>{gtm.definition.title}</h3>
              <p>{gtm.definition.body}</p>
            </div>
            <div className="gtm-def__block">
              <p className="mono-label">{gtm.approach.label}</p>
              <h3>{gtm.approach.title}</h3>
              <p>{gtm.approach.body}</p>
              <ul className="gtm-points">
                {gtm.approach.points.map((p) => (
                  <li key={p}>
                    <span className="gtm-points__tick" aria-hidden="true"><Check /></span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <EnrichDemo demo={gtm.demo} />
        </div>

        <div className="gtm-lanes dark-scene" data-reveal>
          <div className="gtm-lanes__head">
            <h3>
              <Accent text={gtm.lanesHeading} accent={gtm.lanesAccent} />
            </h3>
            <p>{gtm.lanesBody}</p>
          </div>
          <div className="gtm-lanes__grid">
            {gtm.lanes.map((lane) => (
              <div key={lane.id} className="gtm-lane" aria-labelledby={`lane-${lane.id}`}>
                <p className="gtm-lane__label">{lane.label}</p>
                <h4 id={`lane-${lane.id}`}>{lane.title}</h4>
                <ol className="gtm-steps">
                  {lane.steps.map((s, i) => (
                    <li key={s.title} className="gtm-step">
                      <span className="gtm-step__num" aria-hidden="true">{i + 1}</span>
                      <span className="gtm-step__text">
                        <strong>{s.title}</strong>
                        <span>{s.body}</span>
                      </span>
                      <span className="gtm-step__logos">
                        {s.logos.map((l) => (
                          <Logo key={l.id} src={l.logo} name={l.name} size={26} />
                        ))}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <div className="gtm-merge">
            <span className="gtm-merge__lines" aria-hidden="true" />
            <div className="gtm-merge__node">
              <span className="gtm-merge__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M9 3v4M15 3v4" /><path d="M9.5 15l2 2 3.5-4" /></svg>
              </span>
              <span>
                <strong>{gtm.merge.title}</strong>
                <span>{gtm.merge.body}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="gtm-system">
          <h3 className="gtm-system__title" data-reveal>
            <Accent text={gtm.system.heading} accent={gtm.system.accent} />
          </h3>
          <ul className="cap-grid">
            {gtm.system.items.slice(0, gtm.system.visible ?? gtm.system.items.length).map((s, i) => (
              <li key={s.title} className="cap-cell" data-reveal style={{ ["--d" as string]: i % 3 }}>
                <span className="icon-tile" aria-hidden="true">
                  {systemIcons[systemIconOrder.indexOf(s.title)] ?? systemIcons[i % systemIcons.length]}
                </span>
                <h4 className="gtm-system__item">{s.title}</h4>
                <p>{s.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="gtm-stack" data-reveal>
          <p className="tools__label">
            <span className="mono-label">{gtm.stackHeading}</span>
            <span className="tools__note">{gtm.stackNote}</span>
          </p>
          <ul className="gtm-stack__row">
            {gtm.stack.map((s) => (
              <li key={s.id} title={s.role}>
                <Logo src={s.logo} name={s.name} size={28} />
                <span>{s.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
