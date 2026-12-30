import { z } from "zod";
import raw from "@content/portfolio-content.json";
import tokensRaw from "@content/design-tokens.json";

const cta = z.object({ label: z.string(), href: z.string() });
const metric = z.object({ label: z.string(), value: z.string(), highlight: z.boolean().optional() });

const schema = z.object({
  media: z.object({ baseUrl: z.string().url().nullable() }).default({ baseUrl: null }),
  profile: z.object({
    name: z.string(),
    nameAr: z.string().optional(),
    role: z.string(),
    yearsExperience: z.number(),
    location: z.string().optional(),
    markets: z.array(z.string()),
    portrait: z.string().nullable(),
    cvUrl: z.string().nullable(),
  }),
  links: z.object({
    linkedin: z.string().url().nullable(),
    email: z.string().email().nullable(),
    whatsapp: z.string().regex(/^\d{8,15}$/, "international digits only").nullable(),
    whatsappMessage: z.string().optional(),
    bookingUrl: z.string().url().nullable(),
    contactEndpoint: z.string().nullable(),
  }),
  nav: z.array(cta),
  hero: z.object({
    eyebrow: z.string(),
    avatar: z.string().optional(),
    avatarVideo: z.string().optional(),
    avatarPoster: z.string().optional(),
    heading: z.string(),
    serifAccent: z.string(),
    body: z.string(),
    primaryCta: cta,
    secondaryCta: cta,
  }),
  workflow: z.object({
    label: z.string(),
    eyebrow: z.string().optional(),
    heading: z.string().optional(),
    accent: z.string().optional(),
    intro: z.string().optional(),
    tabs: z
      .array(
        z.object({
          id: z.string(),
          label: z.string(),
          scenario: z.string(),
          actions: z.array(z.string()).length(3),
          outputs: z.array(z.string()),
        }),
      )
      .min(1),
  }),
  capabilities: z.object({
    heading: z.string(),
    items: z.array(z.object({ title: z.string(), body: z.string() })),
  }),
  tools: z.object({ heading: z.string(), note: z.string(), items: z.array(z.string()) }),
  about: z.object({
    heading: z.string(),
    body: z.string(),
    facts: z.array(z.object({ value: z.string(), label: z.string() })),
  }),
  experience: z.object({
    heading: z.string(),
    intro: z.string(),
    items: z.array(
      z.object({
        role: z.string(),
        company: z.string(),
        logo: z.string().nullable(),
        period: z.string(),
        points: z.array(z.string()),
      }),
    ),
    education: z.string(),
  }),
  services: z.array(z.object({ id: z.string(), title: z.string(), body: z.string() })),
  hiddenSections: z.array(z.enum(["capabilities", "services", "audiences", "comparison", "measurement", "process", "aboutDiagram"])).default([]),
  parts: z.record(
    z.string(),
    z.object({
      id: z.string(),
      number: z.string(),
      label: z.string(),
      title: z.string(),
      body: z.string(),
      links: z.array(z.object({ label: z.string(), href: z.string() })),
    }),
  ),
  ecommerce: z.object({
    eyebrow: z.string(),
    heading: z.string(),
    accent: z.string().optional(),
    intro: z.string(),
    blocks: z.array(z.object({ label: z.string(), title: z.string(), body: z.string(), points: z.array(z.string()) })),
    funnel: z.object({
      label: z.string(),
      steps: z.array(z.object({ event: z.string(), label: z.string(), value: z.number() })),
      insightLabel: z.string(),
      insight: z.string(),
      note: z.string(),
    }),
    reach: z.array(z.object({ label: z.string(), items: z.array(z.string()), note: z.string() })),
    platformsHeading: z.string(),
    platformsNote: z.string(),
    platforms: z.array(
      z.object({ label: z.string(), items: z.array(z.object({ name: z.string(), logo: z.string().nullable() })) }),
    ),
  }),
  gtm: z.object({
    eyebrow: z.string(),
    heading: z.string(),
    accent: z.string().optional(),
    intro: z.string(),
    definition: z.object({ label: z.string(), title: z.string(), body: z.string() }),
    approach: z.object({ label: z.string(), title: z.string(), body: z.string(), points: z.array(z.string()) }),
    demo: z.object({
      label: z.string(),
      lead: z.string(),
      fields: z.array(
        z.object({ key: z.string(), value: z.string(), tool: z.string(), logo: z.string(), ok: z.boolean().optional() }),
      ),
      note: z.string(),
    }),
    lanesHeading: z.string(),
    lanesAccent: z.string().optional(),
    lanesBody: z.string(),
    lanes: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        title: z.string(),
        steps: z.array(
          z.object({
            title: z.string(),
            body: z.string(),
            logos: z.array(z.object({ id: z.string(), name: z.string(), logo: z.string() })),
          }),
        ),
      }),
    ),
    merge: z.object({ title: z.string(), body: z.string() }),
    system: z.object({
      heading: z.string(),
      accent: z.string().optional(),
      visible: z.number().int().positive().optional(),
      items: z.array(z.object({ title: z.string(), body: z.string() })),
    }),
    stackHeading: z.string(),
    stackNote: z.string(),
    stack: z.array(z.object({ id: z.string(), name: z.string(), role: z.string(), logo: z.string() })),
  }),
  results: z.object({
    heading: z.string(),
    intro: z.string(),
    disclaimer: z.string(),
    sets: z.array(
      z.object({
        id: z.string(),
        group: z.enum(["ecommerce", "leadgen"]),
        eyebrow: z.string(),
        heading: z.string(),
        accent: z.string().optional(),
        intro: z.string(),
      }),
    ),
    items: z.array(
      z.object({
        id: z.string(),
        group: z.enum(["ecommerce", "leadgen"]),
        image: z.string(),
        width: z.number(),
        height: z.number(),
        platform: z.enum(["Meta", "Google", "TikTok", "Snapchat", "Store"]),
        sector: z.string(),
        market: z.string(),
        period: z.string(),
        title: z.string(),
        metrics: z.array(metric),
      }),
    ),
  }),
  creative: z.object({
    heading: z.string(),
    intro: z.string(),
    visible: z.number().int().positive().optional(),
    items: z.array(
      z.object({
        id: z.string(),
        type: z.enum(["image", "video"]),
        src: z.string(),
        poster: z.string().optional(),
        width: z.number(),
        height: z.number(),
        title: z.string(),
        category: z.string(),
      }),
    ),
  }),
  process: z.array(z.object({ step: z.number(), title: z.string(), body: z.string() })),
  values: z.array(z.object({ title: z.string(), body: z.string() })),
  measurement: z.object({
    heading: z.string(),
    body: z.string(),
    cards: z.array(z.object({ title: z.string(), label: z.string(), body: z.string() })),
  }),
  audiences: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      heading: z.string(),
      points: z.array(z.string()),
      example: z.object({ type: z.string(), focus: z.string(), review: z.string(), output: z.string() }),
    }),
  ),
  comparison: z.object({
    title: z.string(),
    left: z.string(),
    right: z.string(),
    caption: z.string(),
    initialPercent: z.number().min(0).max(100),
  }),
  certifications: z.object({
    heading: z.string(),
    items: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        issuer: z.string(),
        date: z.string(),
        image: z.string(),
        width: z.number(),
        height: z.number(),
      }),
    ),
    additional: z.array(z.string()),
  }),
  caseStudies: z.array(
    z.object({
      title: z.string(),
      clientName: z.string(),
      market: z.string(),
      period: z.string(),
      challenge: z.string(),
      role: z.string(),
      actions: z.array(z.string()),
      results: z.array(z.object({ metric: z.string(), value: z.string(), source: z.string() })),
      limitations: z.string(),
      permissionToPublish: z.literal(true),
    }),
  ),
  testimonials: z.array(
    z.object({ name: z.string(), role: z.string(), quote: z.string(), approved: z.literal(true) }),
  ),
  faq: z.array(z.object({ question: z.string(), answer: z.string() })),
  contact: z.object({
    heading: z.string(),
    serifAccent: z.string(),
    body: z.string(),
    button: z.string(),
    services: z.array(z.string()),
    budgets: z.array(z.string()),
  }),
});

export type Content = z.infer<typeof schema>;

/**
 * Media paths in the JSON are written as "/media/<folder>/<file>" (the local copies in public/media).
 * When media.baseUrl is set (ImageKit CDN), every such path is rewritten to "<baseUrl>/<folder>/<file>".
 * Clear baseUrl (null) to serve the local copies again.
 */
function withMediaBase<T>(value: T, base: string | null): T {
  if (!base) return value;
  const b = base.replace(/\/$/, "");
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return v.startsWith("/media/") ? b + v.slice("/media".length) : v;
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(value) as T;
}

// Throws at build time with a readable path if the JSON is malformed.
const parsed = schema.parse(raw);
export const content: Content = withMediaBase(parsed, parsed.media.baseUrl);
export const tokens = tokensRaw;

export function whatsappHref(c: Content = content): string | null {
  if (!c.links.whatsapp) return null;
  const text = c.links.whatsappMessage ? `?text=${encodeURIComponent(c.links.whatsappMessage)}` : "";
  return `https://wa.me/${c.links.whatsapp}${text}`;
}

/** Turn design-tokens.json into CSS custom properties so colors live in one file. */
export function tokensToCss(): string {
  const t = tokens;
  const lines: string[] = [];
  for (const [k, v] of Object.entries(t.colors)) lines.push(`--c-${k}:${v}`);
  for (const [k, v] of Object.entries(t.gradients)) lines.push(`--g-${k}:${(v as { value: string }).value}`);
  for (const [k, v] of Object.entries(t.layout.radiusPx)) lines.push(`--r-${k}:${v}px`);
  lines.push(`--max-w:${t.layout.maxWidthPx}px`);
  lines.push(`--gutter:${t.layout.mobileGutterPx}px`);
  lines.push(`--fs-hero:${t.typography.heroResponsive}`);
  lines.push(`--fs-h2:${t.typography.sectionResponsive}`);
  const e = t.motion.proposed.easing;
  lines.push(`--ease:cubic-bezier(${e.join(",")})`);
  return `:root{${lines.join(";")}}`;
}
