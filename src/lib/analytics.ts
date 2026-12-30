// Thin wrapper: sends an event only when GA4 is loaded (NEXT_PUBLIC_GA_ID set).
// Never pass names, emails or message text here.
type Params = Record<string, string | number | boolean>;
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
export function track(event: string, params?: Params) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, params ?? {});
  }
}
