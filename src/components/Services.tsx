import type { Content } from "@/lib/content";
import { SectionHead } from "./SectionHead";

function PaidMediaDemo() {
  const rows = [
    { v: "A", name: "Offer-led static", state: "Scale", cls: "ok", w: 78 },
    { v: "B", name: "UGC hook, 9:16", state: "Testing", cls: "run", w: 54 },
    { v: "C", name: "Carousel, bundles", state: "Pause", cls: "off", w: 26 },
  ];
  return (
    <div className="demo demo--variants">
      {rows.map((r) => (
        <div key={r.v} className="variant">
          <span className="variant__v">{r.v}</span>
          <span className="variant__name">{r.name}</span>
          <span className="variant__bar"><i style={{ width: `${r.w}%` }} /></span>
          <span className={`tag tag--${r.cls}`}>{r.state}</span>
        </div>
      ))}
    </div>
  );
}

function LeadGenDemo() {
  const stages = ["All inquiries", "Fits the ICP", "Qualified conversation"];
  return (
    <div className="demo demo--funnel">
      {stages.map((s, i) => (
        <div key={s} className="funnel-row" style={{ ["--w" as string]: `${100 - i * 22}%` }}>
          <span>{s}</span>
          <span className="mono-label">{["Capture", "Qualify", "Hand-off"][i]}</span>
        </div>
      ))}
    </div>
  );
}

function AnalyticsDemo() {
  const events = ["page_view", "view_item", "add_to_cart", "begin_checkout", "purchase"];
  return (
    <div className="demo demo--events">
      {events.map((e, i) => (
        <div key={e} className="event-row" style={{ ["--d" as string]: i }}>
          <span className="event-row__check" aria-hidden="true">✓</span>
          <code>{e}</code>
          <span className="event-row__line" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

function CreativeDemo() {
  return (
    <div className="demo demo--notes">
      <div className="note-card">
        <p className="mono-label">Creative test · note</p>
        <dl>
          <div><dt>Hook</dt><dd>Problem-first, 0–2s</dd></div>
          <div><dt>Angle</dt><dd>Old way vs. new way</dd></div>
          <div><dt>Format</dt><dd>9:16 UGC + 4:5 static</dd></div>
          <div><dt>Read</dt><dd>Hold rate, CTR, CPA</dd></div>
        </dl>
      </div>
    </div>
  );
}

const demos: Record<string, () => React.JSX.Element> = {
  "paid-media": PaidMediaDemo,
  "lead-generation": LeadGenDemo,
  analytics: AnalyticsDemo,
  "ai-creative": CreativeDemo,
};

export function Services({ services }: { services: Content["services"] }) {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <span className="streak streak--late" aria-hidden="true" />
      <div className="container">
        <SectionHead id="services-title" eyebrow="Services" title="What I can take off your plate." accent="off your plate." />
        <div className="service-grid">
          {services.map((s, i) => {
            const Demo = demos[s.id];
            return (
              <article key={s.id} className="service-card" data-reveal style={{ ["--d" as string]: i % 2 }}>
                <div className="service-card__visual" aria-hidden="true">
                  {Demo ? <Demo /> : null}
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            );
          })}
        </div>
        <p className="fine-print">Card visuals are illustrative examples of the working method, not client data.</p>
      </div>
    </section>
  );
}
