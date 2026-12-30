import Image from "next/image";
import type { Content } from "@/lib/content";
import { SectionHead } from "./SectionHead";
import { ExperienceItem } from "./ExperienceItem";

export function Experience({ experience, cvUrl }: { experience: Content["experience"]; cvUrl: string | null }) {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <span className="streak" aria-hidden="true" />
      <div className="container">
        <SectionHead id="exp-title" eyebrow="Experience" title={experience.heading} accent="done the work." intro={experience.intro} />
        <ol className="timeline">
          {experience.items.map((x, i) => (
            <ExperienceItem
              key={`${x.company}-${x.period}`}
              style={{ ["--d" as string]: i % 3 }}
              points={x.points}
              logo={
                x.logo ? (
                  <Image src={x.logo} alt="" width={56} height={56} />
                ) : (
                  <span className="timeline__initials" aria-hidden="true">
                    {x.company.slice(0, 2)}
                  </span>
                )
              }
              head={
                <>
                  <h3>
                    {x.role} <span className="timeline__at">· {x.company}</span>
                  </h3>
                  <span className="mono-label">{x.period}</span>
                </>
              }
            />
          ))}
        </ol>
        <div className="timeline__foot" data-reveal>
          <p>
            <span className="mono-label">Education</span> {experience.education}
          </p>
          {cvUrl ? (
            <a className="btn btn--outline" href={cvUrl} download>
              Download CV (PDF)
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
