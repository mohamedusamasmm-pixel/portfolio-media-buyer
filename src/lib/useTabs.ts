"use client";
import { useRef } from "react";

/** Roving-tabindex keyboard handling for an ARIA tablist (arrows, Home, End). */
export function useTabKeys(count: number, select: (i: number) => void, orientation: "horizontal" | "vertical" | "both" = "both") {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const prev = orientation === "horizontal" ? ["ArrowLeft"] : orientation === "vertical" ? ["ArrowUp"] : ["ArrowLeft", "ArrowUp"];
    const next = orientation === "horizontal" ? ["ArrowRight"] : orientation === "vertical" ? ["ArrowDown"] : ["ArrowRight", "ArrowDown"];
    let n = -1;
    if (next.includes(e.key)) n = (i + 1) % count;
    else if (prev.includes(e.key)) n = (i - 1 + count) % count;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = count - 1;
    if (n < 0) return;
    e.preventDefault();
    select(n);
    refs.current[n]?.focus();
  };
  return { refs, onKeyDown };
}
