/**
 * next/image loader. ImageKit URLs are resized/format-negotiated on the CDN via `tr=`;
 * local paths (when media.baseUrl is null) are returned as-is.
 */
export default function imagekitLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://ik.imagekit.io/")) {
    const sep = src.includes("?") ? "&" : "?";
    return `${src}${sep}tr=w-${width},q-${quality ?? 75}`;
  }
  return src;
}
