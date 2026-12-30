"use client";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/content";
import { track } from "@/lib/analytics";
import { useTabKeys } from "@/lib/useTabs";

type Workflow = Content["workflow"];

const CHAR_MS = 24;
const CARD_MS = 450;

export function WorkflowDemo({ workflow }: { workflow: Workflow }) {
  const { tabs, label } = workflow;
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [reduce, setReduce] = useState(false);
  const [chars, setChars] = useState(0);
  const [cards, setCards] = useState(0);
  const [outs, setOuts] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const tab = tabs[active];
  const full = tab.scenario.length;
  const done = chars >= full && cards >= tab.actions.length && outs;

  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(r);
    if (r) setPlaying(false);
  }, []);

  // Start the demonstration the first time it is seen.
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Reduced motion / paused-before-start: show the complete, static state.
  const showAll = reduce || (!playing && !started);

  useEffect(() => {
    if (!started || !playing || reduce) return;
    let t: ReturnType<typeof setTimeout>;
    if (chars < full) t = setTimeout(() => setChars((c) => Math.min(full, c + 1)), CHAR_MS);
    else if (cards < tab.actions.length) t = setTimeout(() => setCards((c) => c + 1), cards === 0 ? 380 : CARD_MS);
    else if (!outs) t = setTimeout(() => setOuts(true), CARD_MS);
    return () => clearTimeout(t);
  }, [started, playing, reduce, chars, cards, outs, full, tab.actions.length]);

  const reset = () => {
    setChars(0);
    setCards(0);
    setOuts(false);
  };

  const select = (i: number) => {
    if (i === active) return;
    setActive(i);
    reset();
    setStarted(true);
    if (!reduce) setPlaying(true);
    track("workflow_tab_select", { tab: tabs[i].id });
  };
  const { refs, onKeyDown } = useTabKeys(tabs.length, select, "horizontal");

  const vChars = showAll ? full : chars;
  const vCards = showAll ? tab.actions.length : cards;
  const vOuts = showAll ? true : outs;

  return (
    <div className="workflow" ref={panelRef} data-reveal>
      <div className="workflow__top">
        <p className="status">
          <span className="status__dot" aria-hidden="true" />
          {label}
        </p>
        <div className="tabs-pill" role="tablist" aria-label="Workflow scenario">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`wf-tab-${t.id}`}
              aria-selected={i === active}
              aria-controls="wf-panel"
              tabIndex={i === active ? 0 : -1}
              className="tabs-pill__tab"
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>
        {!reduce ? (
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              if (done) {
                reset();
                setPlaying(true);
                setStarted(true);
              } else setPlaying((p) => !p);
            }}
            aria-label={done ? "Replay demonstration" : playing ? "Pause demonstration" : "Play demonstration"}
          >
            {done ? (
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.5M4 3v3.5h3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            ) : playing ? (
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            ) : (
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5l8 5-8 5z" fill="currentColor" /></svg>
            )}
          </button>
        ) : null}
      </div>

      <div className="workflow__body" id="wf-panel" role="tabpanel" aria-labelledby={`wf-tab-${tab.id}`} key={tab.id}>
        {/* Stable text for assistive tech; the typed copy below is decorative. */}
        <div className="sr-only">
          <p>Scenario: {tab.scenario}</p>
          <p>Next steps:</p>
          <ul>{tab.actions.map((a) => <li key={a}>{a}</li>)}</ul>
          <p>Outputs: {tab.outputs.join(", ")}</p>
        </div>

        <div className="workflow__left" aria-hidden="true">
          <p className="mono-label">Brief diagnostic</p>
          <p className="workflow__scenario">
            {tab.scenario.slice(0, vChars)}
            {vChars < full ? <span className="caret" /> : null}
          </p>
          <div className="workflow__meta">
            <span className="mono-label">Signals reviewed</span>
            <span className="signal-bars signal-bars--light">
              <i style={{ animationDuration: "0.7s" }} />
              <i style={{ animationDuration: "0.88s" }} />
              <i style={{ animationDuration: "1.06s" }} />
              <i style={{ animationDuration: "1.24s" }} />
            </span>
          </div>
        </div>

        <div className="workflow__right" aria-hidden="true">
          <p className="mono-label">Recommended next steps</p>
          <ol className="steps-list">
            {tab.actions.map((a, i) => (
              <li key={a} className={i < vCards ? "is-shown" : ""}>
                <span className="steps-list__n">{String(i + 1).padStart(2, "0")}</span>
                <span>{a}</span>
              </li>
            ))}
          </ol>
          <div className={`chips ${vOuts ? "is-shown" : ""}`}>
            {tab.outputs.map((o) => (
              <span key={o} className="chip">
                {o}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
