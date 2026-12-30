import Image from "next/image";
import type { Content } from "@/lib/content";
import { whatsappHref } from "@/lib/content";
import { Accent } from "./Accent";
import { ContactForm } from "./ContactForm";
import { SignalField } from "./SignalField";
import { TrackedLink } from "./TrackedLink";

export function Contact({ c }: { c: Content }) {
  const wa = whatsappHref(c);
  const { links, profile, contact, nav } = c;
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__bg" aria-hidden="true" />
      <SignalField variant="footer" seed={19} />
      <div className="container contact__inner">
        <div className="contact__copy" data-reveal>
          <p className="eyebrow eyebrow--dark">
            <span className="eyebrow__dot" aria-hidden="true" />
            Let&apos;s talk
          </p>
          <h2 id="contact-title">
            <Accent text={contact.heading} accent={contact.serifAccent} />
          </h2>
          <p className="contact__body">{contact.body}</p>
          <ul className="contact__direct">
            {wa ? (
              <li>
                <TrackedLink href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp" event="contact_cta_click" params={{ location: "contact_whatsapp" }}>
                  <WhatsAppIcon /> Chat on WhatsApp
                </TrackedLink>
              </li>
            ) : null}
            {links.email ? (
              <li>
                <a href={`mailto:${links.email}`} className="contact__link">
                  <span className="mono-label mono-label--dark">Email</span>
                  {links.email}
                </a>
              </li>
            ) : null}
            {links.linkedin ? (
              <li>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="contact__link">
                  <span className="mono-label mono-label--dark">LinkedIn</span>
                  /in/mohamed-usama-mediabuying
                </a>
              </li>
            ) : null}
            {profile.cvUrl ? (
              <li>
                <a href={profile.cvUrl} download className="contact__link">
                  <span className="mono-label mono-label--dark">CV</span>
                  Download PDF
                </a>
              </li>
            ) : null}
          </ul>
        </div>
        <div data-reveal style={{ ["--d" as string]: 1 }}>
          <ContactForm
            endpoint={links.contactEndpoint}
            services={contact.services}
            button={contact.button}
            whatsapp={wa}
            email={links.email}
          />
        </div>
      </div>

      <footer className="footer container">
        <div className="footer__id">
          <span className={c.hero.avatar ? "nav__mark nav__mark--photo" : "nav__mark"} aria-hidden="true">
            {c.hero.avatar ? <Image src={c.hero.avatar} alt="" width={32} height={32} sizes="32px" /> : "MU"}
          </span>
          <span>
            <strong>{profile.name}</strong>
            <span className="footer__role">{profile.role}</span>
          </span>
        </div>
        <nav aria-label="Footer">
          <ul className="footer__links">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
            {links.linkedin ? (
              <li>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </li>
            ) : null}
          </ul>
        </nav>
        <p className="footer__copy">© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </section>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}
