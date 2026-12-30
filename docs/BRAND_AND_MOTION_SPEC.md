# Mohamed Usama / Undertone design specification

Version 1.0 · 24 December 2026 · Reference homepage: https://undertone.framer.website/

## 1. Evidence and scope

O = observed visually or through a tested interaction. C = read from computed rendered styles. P = proposed implementation/customization. These labels prevent reconstruction estimates from being mistaken for original Framer settings. This is a practical recreation specification, not the source project or a frame-by-frame audit.

Desktop viewport: approximately 1308×847, page height initially approximately 10,140px. The page was scrolled down through all sections and back up. Tests: product-card Interview tab, audience Recruiters tab, comparison drag, testimonial selection, FAQ second item. Mobile: 390×844 opening area, menu open/close, demo Interview tab, stacked demo and capability grid. Lower mobile sections, inner pages, exact entrance timing, exact scroll thresholds and every hover state were not exhaustively tested.

No screenshot is required to build from this specification. The included PDF uses original schematic examples of Mohamed's design direction; it does not embed the template's private source, brand assets or browser-extension overlays.

## 2. Brand platform

Name: Mohamed Usama. Role: Performance Marketer & Lead Generation Specialist. Headline: Better leads. Measurable growth. Promise: clearer marketing decisions through strategy, creative testing and measurement. Audience: owners/founders/marketing teams in ecommerce, B2B and services. Context: Egypt, Saudi Arabia, UAE. Four years of experience is user-supplied; no other performance number is approved by this pack.

Voice: specific, direct, calm, commercially useful. Explain the business problem, action and evidence. Say “Connect campaign signals to the next test.” Avoid “guaranteed sales”, unexplained acronyms or fictional proof. This is a personal expert brand; first-person singular voice, not a fictional large agency.

## 3. Color system

| Token | Value | Usage | Evidence |
|---|---|---|---|
| midnight | #030A1F | Hero upper atmosphere | C |
| navy | #0A1F4D | Dark scenes | C |
| blue | #2459C9 | Primary signal, links and buttons on light | C |
| sky | #7DB8FF | Light bloom and accents on dark | C |
| ice | #D8F4FF | Horizon and highlighted serif word | C |
| cyan | #5AD1FF | Tiny signals, highlights and connector dots | C |
| page | #F6F9FC | Main canvas | C |
| white | #FFFFFF | Panels and hero text | C |
| ink | #0A2540 | Headings on light | C |
| body | #425466 | Paragraphs on light | C |
| muted | #5C6B80 | Secondary annotations | C |
| line | #E3E8EE | Rails and panel dividers | C |
| lightPanel | #EEF2F7 | Nested UI examples | C |
| onDark | #CFE8FF | Supporting hero/nav text | C |
| coral | #FF8A6B | Optional tiny status dot only | C color; P usage |

Do not use pale cyan for body text on white. Use ink/body on light and white/onDark on dark; test actual rendered combinations. Keep blue decoration subordinate to the hierarchy. Rounded white UI panels provide relief between dark hero and footer.

### Exact measured hero background

```css
background: linear-gradient(180deg,
  #030A1F 0%, #0A1F4D 42%, #2459C9 78%,
  #7DB8FF 94%, #D8F4FF 100%);
/* separate overlay, not a replacement */
background: radial-gradient(55% 100% at 50% 100%,
  rgba(216,244,255,.85) 0%,
  rgba(125,184,255,.40) 38%,
  rgba(125,184,255,0) 100%);
```

The central bottom light is a radial bloom; the luminous horizon and small badge/node connect the dark hero to the pale demo. A nested dark panel style also appeared as linear-gradient(160deg,#0B2255 0%,#071231 55%,#050B1F 100%). A footer uses the same blue family in a reversed visual composition, bright near its upper boundary and dark at the bottom (O); exact proposed footer stops are in JSON (P).

## 4. Typography and layout

Hanken Grotesk is the observed primary family. Instrument Serif Italic is used for “quietly” in the source; use it for “growth” in Mohamed's English hero. Do not set entire paragraphs in the display serif. Small technical labels have a monospace treatment; use ui-monospace/SFMono-Regular/Consolas as a proposed portable choice. Arabic: IBM Plex Sans Arabic proposal; do not stretch Arabic letters or imitate Latin italic.

| Element | Desktop | Proposed mobile | Evidence |
|---|---:|---:|---|
| Hero title | 76px | 40px | C desktop, P mobile |
| Section heading | 44px | 32px | C desktop, P mobile |
| Large numeric cell | 56px | 40px | C desktop, P mobile |
| Paragraph | 18px | 16px | C desktop, P mobile |
| Navigation | 15px | 16px | C desktop, P mobile |
| Eyebrow capsule | 13px | 12px | C desktop, P mobile |
| Card title | 22–24px | 20–22px | P |

P values: H1 line-height 1.02–1.08; H2 1.12; body 1.65; restrained heading tracking -0.035em, none for Arabic. Main container 1180px max, 24px mobile gutters and 48–64px wide-screen gutters. Main rails continue vertically along the content; most sections use 96–120px vertical space. Mobile 56–72px. Reference sidebar overlays are not part of the site.

P radii: nav/button pill 999px; major panel 28px; card 24px; nested panel 16px; small icon tile 12px. Border 1px, shadow subtle and blue-tinted. Grid: capabilities 3×2 desktop → 1 column mobile; services proposed 2×2 → 1; content panes 2 columns → stacked.

## 5. Identity mark and imagery

Primary identity is the wordmark “Mohamed Usama”. Optional compact MU mark in a dark rounded-square node; three abstract signal strokes can be an accompanying motif, not the Undertone waveform logo. This is a proposed logo direction, not a final vector logo package. Safe space = one M cap-height. Proposed minimum wordmark width 140px and icon size 24px. Use light-on-dark and dark-on-light forms, no stretching or elaborate 3D extrusion.

Use Mohamed's real portrait in About, not a fabricated person. Keep hero typographic as in this reference. Use real approved creative work/screenshots in case studies. Mask private customer/account data. Examples of funnels or dashboards must be labeled illustrative when they are not real client evidence. Prefer precise DOM/SVG diagrams to generated imagery for tracking flows or data charts.

## 6. Reference-to-portfolio mapping

| Undertone reference | Mohamed's adaptation |
|---|---|
| Product hero / Start free | Personal positioning / Discuss Your Project |
| Wave logo node | MU data-signal node |
| Transcript + summary demo | Marketing scenario + recommended next tests |
| Team trust marquee | Clearly labeled tools/capabilities strip |
| Six capture methods | Six marketing capabilities |
| 100+ / 0 / 5 min | 4 years / Ecommerce + B2B / GA4 + GTM |
| Voices converge to a note | Channel signals converge to a next-action card |
| Product feature demos | Four service illustrations |
| Install / Join / Notes / Send | Discover / Measure / Test / Optimize |
| Shared memory feature | Analytics & tracking feature |
| Team-role tabs | Ecommerce / B2B / Services |
| Bot/no-bot reveal | Scattered metrics / Connected journey illustration |
| Four fictional client quotes | Genuine approved quotes only, or hide |
| Meeting FAQ | Marketing collaboration FAQ |
| App CTA/footer | Project inquiry and verified links |

Add a compact About section and genuine Selected Work section because the goal is a personal portfolio. Keep visual treatment consistent with the reference. Do not preserve irrelevant SaaS features merely for literal similarity.

## 7. Motion inventory and build contract

| Component | What was established | Down / up / interaction behavior | Build specification |
|---|---|---|---|
| Fixed nav | O+C fixed; glass at top, white after scroll | Remains visible both directions; restores dark glass at top; stays white over lower dark panels | P switch when hero exit sentinel reaches nav; 220ms color/border transition |
| Hero dash matrix | O positions/brightness vary across captures; regular vertical strokes with calm center | Ambient motion independent of scroll direction | P SVG/Canvas seeded wave, 4–7s broad wave, mobile half-density; pause offscreen |
| Horizon node | O dark rounded tile overlapping boundary, connector to demo | Moves in normal document flow | P animate small connector dot on path, 2.8s, no vertical page pinning |
| Demo | O typed rows, caret, staged summary and destination chips; tabs changed scenario | Selected tab resets demo; scroll up must not reverse the string | C md-up .45s, md-caret .8s when present; P typing 24ms/character with pause and instant full text for reduced-motion |
| Signal bars | C varied CSS loop durations | Continuous time-based movement | C ln-bar/rd-bar .70/.88/1.06/1.24s; pulse 1.4s; pause hidden |
| Tool/brand strip | O repeated horizontal strip moves between captures and fades at edges | Ambient loop, not scroll-controlled | P 32s translate loop, duplicate visual row aria-hidden, pause hover/focus |
| Section rails | O moving short cyan/blue highlight on fine borders | Ambient short streak, no content movement | P 6s sweep, phase offsets, disable reduced-motion |
| Convergence scene | O nodes/routes, glow and particles into an output panel | Ambient illustrative scene | P SVG paths, 3–5s staggered traveling dots; stable static fallback |
| Service demo tabs | O Interview changed the middle product panel | User-selected contents update together | P fade + y8px, 240ms; no auto-replacement during interaction |
| Four-step process | O horizontal numbered progression; first highlighted and later steps subdued in an early view | Exact linkage to scroll vs timer was not established | P viewport-triggered sequential emphasis, 500ms stagger; text readable throughout; replay optional |
| Audience tabs | O Recruiters selected; title/list/example changed; active row indicator | Keeps selected tab independent of scroll | P manual tabs, 240ms transition, roving keyboard focus |
| Comparison | O drag changed reveal boundary | Pointer drag clips one full-frame scene over the other | P 50% initial value, clamp 0–100%, keyboard ±5%; label both states |
| Testimonials | O active selection and quote changed; automatic cycling seen; manual Elena selection worked | Click selects; timing unknown | P manual default; optional 7s autoplay with pause and stable focus |
| FAQ | O first stayed open while second opened | Independent rows; plus/minus circles | P height/opacity 240ms; multi-open, first optionally open |
| Footer | O blue-to-navy composition with edge dash motif | Normal flow; no special upward reset | P reuse SignalField with reversed palette/fade |
| General entrance | Some local CSS rt-in values .45/.5/.6s seen; all sections not timed | Do not claim a global exact source reveal | P opacity+y18, 550ms, once per session; no scroll-direction flashing |
| Hover | Exhaustive original hover behavior not inspected | Must have pointer/focus equivalents | P button y-2/glow 180ms; card border emphasis, no excessive bounce |

Do not confuse measured local CSS timings with complete animation source code. Pure viewport screenshots cannot establish every timing, easing, delay, trigger or every canvas update. Proposed values are intentionally implementable approximations.

## 8. Accessibility, performance and responsive rules

Respect prefers-reduced-motion: static signal field, immediate demo text, no auto-advance, no rail sweep or particle loop. Tabs, slider, menu and FAQ remain functional. Animated typed content has one stable screen-reader representation; decorative duplicates aria-hidden. Use accessible buttons/tabs/range input and visible focus. Semantic H1 only once, skip link, nav offset on anchor scrolling, touch targets at least 44px.

Hero is decorative and silent. Never add speech/music/sound. Use one Canvas or lightweight SVG, requestAnimationFrame only when needed, pause animations when offscreen/document hidden, cap DPR to a reasonable value, reduce detail on mobile. Avoid large repeated backdrop filters. Static content should render even with JS delayed. Do not require motion to understand services.

Mobile observed: hamburger panel, centered mixed-font hero, two CTAs, stacked demo with tabs, single-column capability grid. Remaining adaptations P: stacked About/services, horizontal audience tab strip, vertical process, full-width comparison, top testimonial selector and FAQ heading above answers. Test at 390px; prevent body overflow. Never compress a desktop dashboard into unreadable tiny text.

## 9. Proof, asset and launch rules

Use 4 years as supplied. Dates/currency/attribution window/source are required for any future campaign metric. ROAS is a ratio only when verified; do not infer it from legacy percent values. Separate scope, results and the user's contribution. No copied template quotes/logos or “trusted by” count. Empty optional sections do not appear in production. Source profile facts are conversational, not a fresh CV audit.

Contact fields, CV, portrait and case studies are pending. Valid LinkedIn URL is supplied in JSON from prior user context. Analytics must not collect form text or personal information in event parameters. Build locally/in preview; publication requires a later user instruction. A visual demo is not authorization to connect advertising accounts, scrape leads or send outreach.

## 10. Completion checklist

- Correct Undertone palette and mixed type, no Portfon remnants.
- Hero layered gradient + dash matrix, horizon node and connector, fixed nav both states.
- Functional demo tabs, audience tabs, comparison slider, multi-open FAQ and mobile menu.
- Case studies/testimonials conditional on real content.
- Actual contact submission behavior or explicit preview-only state.
- Down/up scroll, resize, keyboard, focus, touch and reduced-motion tested.
- No horizontal overflow at 390/768/1024/1440px; no layout shifts from portrait or fonts.
- Provide runnable project, editable tokens/content, preview and truthful test report.
