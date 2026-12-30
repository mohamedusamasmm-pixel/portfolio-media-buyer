import { Accent } from "./Accent";

export function SectionHead({
  eyebrow,
  title,
  accent,
  intro,
  id,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  intro?: string;
  id?: string;
  align?: "center" | "left";
}) {
  return (
    <header className={`section-head section-head--${align}`} data-reveal>
      {eyebrow ? <p className="eyebrow eyebrow--light">{eyebrow}</p> : null}
      <h2 id={id}>
        <Accent text={title} accent={accent} />
      </h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </header>
  );
}
