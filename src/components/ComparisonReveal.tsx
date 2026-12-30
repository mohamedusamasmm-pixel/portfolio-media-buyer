"use client";
import { useRef, useState } from "react";
import type { Content } from "@/lib/content";
import { Accent } from "./Accent";

function Scattered() {
  const chips = [
    ["CTR", 8, 14], ["Reach", 58, 8], ["CPM", 30, 34], ["Sessions", 72, 30], ["Leads?", 14, 58],
    ["ROAS", 48, 52], ["Bounce", 80, 60], ["Clicks", 22, 82], ["Add to cart", 60, 80], ["Calls", 40, 72],
  ] as const;
  return (
    <div className="cmp-layer cmp-layer--scattered">
      {chips.map(([t, x, y], i) => (
        <span key={i} className="cmp-chip" style={{ left: `${x}%`, top: `${y}%`, rotate: `${((i % 3) - 1) * 4}deg` }}>
          {t}
        </span>
      ))}
    </div>
  );
}

function Connected() {
  const steps = ["Ad click", "Landing view", "Key action", "Lead / purchase", "Feedback"];
  return (
    <div className="cmp-layer cmp-layer--connected">
      <ol className="journey">
        {steps.map((s, i) => (
          <li key={s} style={{ ["--d" as string]: i }}>
            <span className="journey__dot" />
            <span>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ComparisonReveal({ comparison }: { comparison: Content["comparison"] }) {
  const [p, setP] = useState(comparison.initialPercent);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromPointer = (clientX: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    setP(Math.round(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100))));
  };

  return (
    <section className="section" aria-labelledby="cmp-title">
      <span className="streak" aria-hidden="true" />
      <div className="container">
        <header className="section-head section-head--center" data-reveal>
          <p className="eyebrow eyebrow--light">Measurement view</p>
          <h2 id="cmp-title">
            <Accent text={comparison.title} accent="connected journey." />
          </h2>
        </header>
        <div className="cmp" data-reveal>
          <div
            ref={frame}
            className="cmp__frame"
            onPointerDown={(e) => {
              dragging.current = true;
              (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              fromPointer(e.clientX);
            }}
            onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
            aria-hidden="true"
          >
            <Connected />
            <div className="cmp__clip" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}>
              <Scattered />
            </div>
            <span className="cmp__label cmp__label--left">{comparison.left}</span>
            <span className="cmp__label cmp__label--right">{comparison.right}</span>
            <span className="cmp__handle" style={{ left: `${p}%` }}>
              <span className="cmp__knob">
                <svg viewBox="0 0 20 20"><path d="M7 5l-4 5 4 5M13 5l4 5-4 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </span>
            </span>
          </div>
          <label className="sr-only" htmlFor="cmp-range">
            Reveal amount: {comparison.left} versus {comparison.right}
          </label>
          <input
            id="cmp-range"
            className="cmp__range"
            type="range"
            min={0}
            max={100}
            step={5}
            value={p}
            onChange={(e) => setP(Number(e.target.value))}
            aria-valuetext={`${p}% ${comparison.left}, ${100 - p}% ${comparison.right}`}
          />
          <p className="fine-print fine-print--center">{comparison.caption}</p>
        </div>
      </div>
    </section>
  );
}
