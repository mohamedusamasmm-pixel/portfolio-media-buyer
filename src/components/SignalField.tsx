"use client";
import { useEffect, useRef } from "react";

/**
 * Silent decorative "data signal" matrix: narrow rounded vertical dashes in a regular grid,
 * denser/brighter toward the edges, quiet behind the centered text. One canvas, seeded layout,
 * time-based travelling waves. Pauses offscreen / when the tab is hidden; static when the user
 * prefers reduced motion.
 */
export function SignalField({
  variant = "hero",
  seed = 7,
}: {
  variant?: "hero" | "footer";
  seed?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let cells: { x: number; y: number; base: number; phase: number; edge: number }[] = [];
    let raf = 0;
    let visible = true;
    let running = false;

    // mulberry32 — deterministic so the matrix doesn't reshuffle between visits
    const rng = (s: number) => () => {
      s |= 0;
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const smooth = (a: number, b: number, x: number) => {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };

    const layout = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobile = w < 700;
      const gx = mobile ? 20 : 14;
      const gy = mobile ? 30 : 24;
      const rand = rng(seed);
      cells = [];
      for (let y = gy / 2; y < h; y += gy) {
        for (let x = gx / 2; x < w; x += gx) {
          const nx = Math.abs(x / w - 0.5) * 2; // 0 center → 1 edge
          const ny = y / h;
          // quiet behind the text block, strongest at the left/right edges
          let edge = smooth(0.28, 0.95, nx);
          if (variant === "hero") edge *= 0.35 + 0.65 * smooth(0.05, 0.55, ny);
          else edge *= 1 - smooth(0.55, 1, ny);
          if (edge < 0.04) continue;
          cells.push({ x, y, base: 5 + rand() * 9, phase: rand() * Math.PI * 2, edge });
        }
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const s = t / 1000;
      for (const c of cells) {
        // two broad travelling waves (≈5.5s and ≈7s) + slight per-dash jitter
        const a = Math.sin(c.x * 0.011 + c.y * 0.006 - s * ((Math.PI * 2) / 5.5));
        const b = Math.sin(c.x * -0.007 + c.y * 0.013 - s * ((Math.PI * 2) / 7) + c.phase * 0.3);
        const wv = 0.5 + 0.32 * a + 0.18 * b; // 0..1
        const alpha = c.edge * (0.12 + 0.7 * wv * wv);
        if (alpha < 0.03) continue;
        const len = c.base * (0.55 + 0.9 * wv);
        ctx.globalAlpha = Math.min(alpha, 0.9);
        ctx.fillStyle = wv > 0.78 ? "#D8F4FF" : variant === "hero" ? "#9CCBFF" : "#BFE3FF";
        const x = c.x - 1;
        const y = c.y - len / 2;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, 2, len, 1);
        else ctx.rect(x, y, 2, len);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    layout();
    draw(reduce ? 1800 : performance.now());

    const ro = new ResizeObserver(() => {
      layout();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [variant, seed]);

  return <canvas ref={ref} className="signal-field" aria-hidden="true" />;
}
