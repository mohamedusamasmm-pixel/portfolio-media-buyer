import type { Content } from "@/lib/content";
import { SectionHead } from "./SectionHead";

const icons = [
  // paid media — target
  <svg key="a" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></svg>,
  // lead gen — funnel
  <svg key="b" viewBox="0 0 24 24"><path d="M4 5h16l-6 7v6l-4 2v-8z" /></svg>,
  // GA4/GTM — tag
  <svg key="c" viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.4" /></svg>,
  // funnel analysis — path
  <svg key="d" viewBox="0 0 24 24"><path d="M3 18h4l3-8 4 5 3-9h4" /></svg>,
  // heatmaps — pointer + rings
  <svg key="e" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6" /><circle cx="10" cy="10" r="2.5" /><path d="M14 14l6 6" /></svg>,
  // AI creative — spark
  <svg key="f" viewBox="0 0 24 24"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" /></svg>,
];

export function Capabilities({ capabilities, tools }: { capabilities: Content["capabilities"]; tools: Content["tools"] }) {
  return (
    <section className="section" aria-labelledby="cap-title">
      <span className="streak" aria-hidden="true" />
      <div className="container">
        <div className="tools" data-reveal>
          <p className="tools__label">
            <span className="mono-label">{tools.heading}</span>
            <span className="tools__note">{tools.note}</span>
          </p>
          <div className="marquee">
            <ul className="marquee__track">
              {tools.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <ul className="marquee__track" aria-hidden="true">
              {tools.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <SectionHead id="cap-title" eyebrow="Capabilities" title={capabilities.heading} accent="one" />
        <ul className="cap-grid">
          {capabilities.items.map((c, i) => (
            <li key={c.title} className="cap-cell" data-reveal style={{ ["--d" as string]: i }}>
              <span className="icon-tile" aria-hidden="true">
                {icons[i % icons.length]}
              </span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
