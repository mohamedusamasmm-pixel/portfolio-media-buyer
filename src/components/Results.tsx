"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Content } from "@/lib/content";
import { track } from "@/lib/analytics";
import { Lightbox } from "./Lightbox";
import { Accent } from "./Accent";

type Results = Content["results"];
type ResultSet = Results["sets"][number];

export function Results({ results, set }: { results: Results; set: ResultSet }) {
  const items = useMemo(() => results.items.filter((r) => r.group === set.group), [results.items, set.group]);
  const platforms = useMemo(() => ["All", ...Array.from(new Set(items.map((r) => r.platform)))], [items]);
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = filter === "All" ? items : items.filter((r) => r.platform === filter);
  const idx = list.findIndex((r) => r.id === openId);
  const current = idx >= 0 ? list[idx] : null;
  const close = useCallback(() => setOpenId(null), []);

  // Horizontal slider: native swipe/scroll-snap on touch, arrow buttons + keys on desktop.
  const track_ = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ i: 0, atStart: true, atEnd: false });
  const update = useCallback(() => {
    const el = track_.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    const count = el.children.length;
    setPos({ i: atEnd ? count - 1 : Math.round(el.scrollLeft / step), atStart: el.scrollLeft <= 2, atEnd });
  }, []);
  const go = (dir: -1 | 1) => {
    const el = track_.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };
  useEffect(() => {
    const el = track_.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [filter, update]);

  return (
    <section id={set.id} className="section" aria-labelledby={`${set.id}-title`}>
      <span className="streak" aria-hidden="true" />
      <div className="container">
        <header className="section-head section-head--center" data-reveal>
          <p className="eyebrow eyebrow--light">{set.eyebrow}</p>
          <h2 id={`${set.id}-title`}>
            <Accent text={set.heading} accent={set.accent} />
          </h2>
          <p className="section-intro">{set.intro}</p>
        </header>

        <div className="filters" role="group" aria-label="Filter results by platform" data-reveal>
          {platforms.map((p) => (
            <button key={p} type="button" className="filter" aria-pressed={filter === p} onClick={() => setFilter(p)}>
              {p}
              <span className="filter__count">{p === "All" ? items.length : items.filter((r) => r.platform === p).length}</span>
            </button>
          ))}
        </div>

        <div
          className="slider"
          role="region"
          aria-roledescription="carousel"
          aria-label={set.heading}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
            else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
          }}
        >
        <ul className="result-grid slider__track" ref={track_} onScroll={update}>
          {list.map((r) => (
            <li key={r.id} className="result-card">
              <button
                type="button"
                className="result-card__btn"
                onClick={() => {
                  setOpenId(r.id);
                  track("case_study_open", { id: r.id, platform: r.platform });
                }}
                aria-label={`Open screenshot: ${r.title}`}
              >
                <span className="result-card__shot">
                  <Image src={r.image} alt="" width={r.width} height={r.height} sizes="(max-width: 760px) 92vw, 560px" />
                  <span className="result-card__zoom" aria-hidden="true">View</span>
                </span>
              </button>
              <div className="result-card__body">
                <p className="result-card__tags">
                  <span className={`ptag ptag--${r.platform.toLowerCase()}`}>{r.platform}</span>
                  <span>{r.market}</span>
                  <span>{r.sector}</span>
                </p>
                <h3>{r.title}</h3>
                <p className="mono-label">{r.period}</p>
                <dl className="metrics">
                  {r.metrics.map((m) => (
                    <div key={m.label} className={m.highlight ? "metrics__hl" : undefined}>
                      <dt>{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ul>
        <div className="slider__controls">
          <span className="mono-label" aria-live="polite">
            {Math.min(pos.i + 1, list.length)} / {list.length}
          </span>
          <span className="slider__dots" aria-hidden="true">
            {list.map((r, i) => (
              <i key={r.id} className={i === pos.i ? "is-on" : undefined} />
            ))}
          </span>
          <span className="slider__btns">
            <button type="button" className="icon-btn" onClick={() => go(-1)} disabled={pos.atStart} aria-label="Previous result">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
            <button type="button" className="icon-btn" onClick={() => go(1)} disabled={pos.atEnd} aria-label="Next result">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </button>
          </span>
        </div>
        </div>
        <p className="fine-print fine-print--center">{results.disclaimer}</p>
      </div>

      <Lightbox
        open={!!current}
        onClose={close}
        label={current ? current.title : "Result"}
        counter={current ? `${idx + 1} / ${list.length}` : undefined}
        onPrev={list.length > 1 ? () => setOpenId(list[(idx - 1 + list.length) % list.length].id) : undefined}
        onNext={list.length > 1 ? () => setOpenId(list[(idx + 1) % list.length].id) : undefined}
      >
        {current ? (
          <div className="lb-result">
            <div className="lb-result__media">
              <div
                className="lb-result__img"
                tabIndex={0}
                aria-label="Screenshot, drag to explore"
                style={{ "--shot-w": `${current.width}px` } as React.CSSProperties}
              >
                <Image src={current.image} alt={`Screenshot: ${current.title}, ${current.platform}, ${current.period}`} width={current.width} height={current.height} sizes="(max-width: 640px) 200vw, 90vw" />
              </div>
              <p className="lb-result__hint" aria-hidden="true">
                <svg viewBox="0 0 20 20"><path d="M6 6l-4 4 4 4M14 6l4 4-4 4M2 10h16" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                Drag with your finger to explore
              </p>
            </div>
            <div className="lb-result__info">
              <p className="result-card__tags result-card__tags--dark">
                <span className={`ptag ptag--${current.platform.toLowerCase()}`}>{current.platform}</span>
                <span>{current.market}</span>
                <span>{current.sector}</span>
                <span>{current.period}</span>
              </p>
              <h3>{current.title}</h3>
              <dl className="metrics metrics--dark">
                {current.metrics.map((m) => (
                  <div key={m.label} className={m.highlight ? "metrics__hl" : undefined}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="fine-print fine-print--dark">Client name hidden. Platform-reported figures for the period shown.</p>
            </div>
          </div>
        ) : null}
      </Lightbox>
    </section>
  );
}
