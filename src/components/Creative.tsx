"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Content } from "@/lib/content";
import { Lightbox } from "./Lightbox";
import { Accent } from "./Accent";

type Item = Content["creative"]["items"][number];

/** Videos are pre-compressed with ffmpeg: ask ImageKit for the original so it never transcodes on first request (that took ~7s). */
const videoSrc = (src: string) => (src.startsWith("https://ik.imagekit.io/") ? `${src}?tr=orig-true` : src);

/** Lightbox player: starts on open (the click is the user gesture) and shows a spinner while buffering. */
function LightboxVideo({ item }: { item: Item }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.play().catch(() => {
      // Autoplay with sound refused: start muted; the user can unmute from the controls.
      v.muted = true;
      v.play().catch(() => setLoading(false));
    });
  }, []);
  return (
    <span className="lb-video">
      <video
        ref={ref}
        src={videoSrc(item.src)}
        poster={item.poster}
        controls
        playsInline
        preload="auto"
        width={item.width}
        height={item.height}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onCanPlay={(e) => e.currentTarget.paused && setLoading(false)}
        onError={() => setLoading(false)}
      />
      {loading ? <span className="lb-video__spinner" role="status" aria-label="Loading video" /> : null}
    </span>
  );
}

/** Muted inline preview that plays only while mostly on screen (and never with reduced motion / data saver). */
function VideoPreview({ item }: { item: Item }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio > 0.6) {
          v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: [0, 0.6, 1] },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={videoSrc(item.src)}
      poster={item.poster?.startsWith("https://ik.imagekit.io/") ? `${item.poster}?tr=w-480,q-70` : item.poster}
      muted
      loop
      playsInline
      preload="none"
      width={item.width}
      height={item.height}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

export function Creative({ creative }: { creative: Content["creative"] }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(creative.items.map((c) => c.category)))], [creative.items]);
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = filter === "All" ? creative.items : creative.items.filter((c) => c.category === filter);
  const [expanded, setExpanded] = useState(false);
  const limit = creative.visible ?? list.length;
  const shown = expanded ? list : list.slice(0, limit);
  const hasMore = list.length > limit;
  const idx = list.findIndex((c) => c.id === openId);
  const current = idx >= 0 ? list[idx] : null;
  const close = useCallback(() => setOpenId(null), []);

  return (
    <section id="creative" className="section" aria-labelledby="creative-title">
      <span className="streak streak--late" aria-hidden="true" />
      <div className="container">
        <header className="section-head section-head--center" data-reveal>
          <p className="eyebrow eyebrow--light">Creative</p>
          <h2 id="creative-title">
            <Accent text={creative.heading} accent="for testing." />
          </h2>
          <p className="section-intro">{creative.intro}</p>
        </header>

        <div className="filters" role="group" aria-label="Filter creative by type" data-reveal>
          {cats.map((c) => (
            <button key={c} type="button" className="filter" aria-pressed={filter === c} onClick={() => { setFilter(c); setExpanded(false); }}>
              {c}
              <span className="filter__count">{c === "All" ? creative.items.length : creative.items.filter((i) => i.category === c).length}</span>
            </button>
          ))}
        </div>

        <ul className="masonry">
          {shown.map((c) => (
            <li key={c.id} className="masonry__item">
              <button type="button" className="creative-card" onClick={() => setOpenId(c.id)} aria-label={`Open ${c.type}: ${c.title}`}>
                <span className="creative-card__media" style={{ aspectRatio: `${c.width} / ${c.height}` }}>
                  {c.type === "video" ? (
                    <VideoPreview item={c} />
                  ) : (
                    <Image src={c.src} alt="" width={c.width} height={c.height} sizes="(max-width: 640px) 46vw, (max-width: 1000px) 30vw, 380px" />
                  )}
                  {c.type === "video" ? (
                    <span className="creative-card__play" aria-hidden="true">
                      <svg viewBox="0 0 20 20"><path d="M7 5l8 5-8 5z" fill="currentColor" /></svg>
                    </span>
                  ) : null}
                </span>
                <span className="creative-card__meta">
                  <span className="creative-card__title">{c.title}</span>
                  <span className="mono-label">{c.category}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        {hasMore ? (
          <div className="show-more">
            <button
              type="button"
              className="btn btn--outline"
              aria-expanded={expanded}
              onClick={() => {
                if (expanded) document.getElementById("creative")?.scrollIntoView({ block: "start" });
                setExpanded((x) => !x);
              }}
            >
              {expanded ? "Show less" : `View all ${list.length}`}
            </button>
          </div>
        ) : null}
      </div>

      <Lightbox
        open={!!current}
        onClose={close}
        label={current ? current.title : "Creative"}
        counter={current ? `${idx + 1} / ${list.length}` : undefined}
        onPrev={list.length > 1 ? () => setOpenId(list[(idx - 1 + list.length) % list.length].id) : undefined}
        onNext={list.length > 1 ? () => setOpenId(list[(idx + 1) % list.length].id) : undefined}
      >
        {current ? (
          <figure className="lb-creative">
            {current.type === "video" ? (
              <LightboxVideo key={current.id} item={current} />
            ) : (
              <Image src={current.src} alt={current.title} width={current.width} height={current.height} sizes="90vw" />
            )}
            <figcaption>
              <span>{current.title}</span>
              <span className="mono-label mono-label--dark">{current.category}</span>
            </figcaption>
          </figure>
        ) : null}
      </Lightbox>
    </section>
  );
}
