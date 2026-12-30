"use client";
import { useEffect, useRef } from "react";

/** Muted looping face clip for the hero tile. Stays on the poster frame with reduced motion or data saver. */
export function AvatarVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    v.play().catch(() => {});
  }, []);
  // Skip ImageKit's on-the-fly transcode (slow on first request); the clip is already compressed.
  const url = src.startsWith("https://ik.imagekit.io/") ? `${src}?tr=orig-true` : src;
  return <video ref={ref} className="node-tile__photo" src={url} poster={poster} muted loop playsInline preload="metadata" width={92} height={92} />;
}
