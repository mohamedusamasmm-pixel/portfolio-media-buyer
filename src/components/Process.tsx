import type { Content } from "@/lib/content";
import { SectionHead } from "./SectionHead";

export function Process({ process, values }: { process: Content["process"]; values: Content["values"] }) {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <span className="streak" aria-hidden="true" />
      <div className="container">
        <SectionHead
          id="process-title"
          eyebrow="Process"
          title="A simple way to work together."
          accent="work together."
          intro="How a collaboration usually runs. Timing depends on scope; nothing here is a guaranteed deadline."
        />
        <ol className="process" data-reveal>
          <span className="process__line" aria-hidden="true">
            <span className="process__glow" />
          </span>
          {process.map((p, i) => (
            <li key={p.step} className="process__step" style={{ ["--d" as string]: i }}>
              <span className="process__num" aria-hidden="true">
                {String(p.step).padStart(2, "0")}
              </span>
              <h3>
                <span className="sr-only">Step {p.step}: </span>
                {p.title}
              </h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
        <ul className="value-grid">
          {values.map((v, i) => (
            <li key={v.title} data-reveal style={{ ["--d" as string]: i }}>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
