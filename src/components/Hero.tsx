import Image from "next/image";
import type { Content } from "@/lib/content";
import { Accent } from "./Accent";
import { SignalField } from "./SignalField";
import { TrackedLink } from "./TrackedLink";
import { AvatarVideo } from "./AvatarVideo";

/** Primary CTA opens WhatsApp (the site's main action); falls back to the content href if no number is set. */
export function Hero({ hero, whatsapp }: { hero: Content["hero"]; whatsapp?: string | null }) {
  const primaryHref = whatsapp ?? hero.primaryCta.href;
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__bloom" aria-hidden="true" />
      <SignalField variant="hero" />
      <div className="hero__inner">
        <p className="eyebrow eyebrow--dark hero__fade" style={{ ["--d" as string]: 0 }}>
          <span className="eyebrow__dot" aria-hidden="true" />
          {hero.eyebrow}
        </p>
        <h1 id="hero-title" className="hero__title hero__fade" style={{ ["--d" as string]: 1 }}>
          <Accent text={hero.heading} accent={hero.serifAccent} />
        </h1>
        <p className="hero__body hero__fade" style={{ ["--d" as string]: 2 }}>
          {hero.body}
        </p>
        <div className="hero__ctas hero__fade" style={{ ["--d" as string]: 3 }}>
          <TrackedLink
            href={primaryHref}
            {...(whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="btn btn--white"
            event="contact_cta_click"
            params={{ location: whatsapp ? "hero_whatsapp" : "hero" }}
          >
            {hero.primaryCta.label}
          </TrackedLink>
          <a href={hero.secondaryCta.href} className="btn btn--ghost-dark">
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>
      {/* MU signal node straddling the hero/light horizon */}
      <div className="hero__node" aria-hidden="true">
        <span className={hero.avatarVideo ? "node-tile node-tile--photo node-tile--video" : hero.avatar ? "node-tile node-tile--photo" : "node-tile"}>
          {hero.avatarVideo ? (
            <AvatarVideo src={hero.avatarVideo} poster={hero.avatarPoster} />
          ) : hero.avatar ? (
            <Image className="node-tile__photo" src={hero.avatar} alt="" width={92} height={92} sizes="92px" priority />
          ) : (
            <span className="node-tile__mu">MU</span>
          )}
          <span className="node-tile__bars">
            <i style={{ animationDuration: "0.7s" }} />
            <i style={{ animationDuration: "0.88s" }} />
            <i style={{ animationDuration: "1.06s" }} />
            <i style={{ animationDuration: "1.24s" }} />
          </span>
        </span>
      </div>
    </section>
  );
}
