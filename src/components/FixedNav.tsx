"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { track } from "@/lib/analytics";

type Link = { label: string; href: string };

export function FixedNav({ name, links, avatar }: { name: string; links: Link[]; avatar?: string }) {
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Glass over the hero, light surface once the hero has scrolled past the nav.
  // A hero threshold (not per-section inversion), as in the reference.
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setLight(!e.isIntersecting), {
      rootMargin: "-88px 0px 0px 0px",
      threshold: 0,
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !toggleRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  return (
    <header className={`nav ${light ? "nav--light" : "nav--glass"} ${open ? "nav--open" : ""}`}>
      <nav className="nav__bar" aria-label="Primary">
        <a href="#top" className="nav__brand" aria-label={`${name} — back to top`}>
          <span className={avatar ? "nav__mark nav__mark--photo" : "nav__mark"} aria-hidden="true">
            {avatar ? <Image src={avatar} alt="" width={32} height={32} sizes="32px" /> : "MU"}
          </span>
          <span className="nav__name">{name}</span>
        </a>
        <ul className="nav__links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="btn btn--sm nav__cta"
          onClick={() => track("contact_cta_click", { location: "nav" })}
        >
          Let&apos;s Talk
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </nav>
      <div id="mobile-menu" ref={menuRef} className="nav__menu" hidden={!open}>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="btn btn--primary btn--block"
          onClick={() => {
            setOpen(false);
            track("contact_cta_click", { location: "mobile_menu" });
          }}
        >
          Let&apos;s Talk
        </a>
      </div>
    </header>
  );
}
