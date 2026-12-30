# Build Mohamed Usama's portfolio — Undertone direction

You are a senior product designer, motion designer and front-end engineer. Build a complete, responsive personal portfolio for Mohamed Usama using the attached files as the implementation contract. Do the implementation and produce a working preview; do not stop at a plan. Do not publish automatically.

## Inputs and priorities

Read BRAND_AND_MOTION_SPEC.md, design-tokens.json and portfolio-content.json first. The PDF is the visual guide. Primary reference: https://undertone.framer.website/. Its homepage was inspected on desktop and its opening/mobile demo at 390px. If live browser access is available, inspect the reference to refine visuals; if not, proceed using the documented observations and say live comparison was unavailable. Do not pretend you inspected it.

Use ONLY this Undertone direction. Do not import the old Portfon portrait arch, giant background GROWTH word, traveling metric cards, separate arrow-circle CTA or its bright royal-blue palette. The new design is a centered typographic hero with atmospheric blue signal graphics, mixed sans/italic-serif type, a fixed glass pill navigation, fine technical grid borders, white interactive panels and dark navy feature scenes.

The website sells Mohamed's professional services, not a SaaS product. Replace meeting transcripts, bots, login, pricing subscriptions, app downloads and team-memory claims with real portfolio content. The visitor should understand who Mohamed is, what he does, how he works, and how to contact him.

## Identity and content

Name: Mohamed Usama. Role: Performance Marketer & Lead Generation Specialist. Experience: 4 years, supplied by the user. Services: paid media, B2B/service-business lead generation, GA4/GTM tracking and analytics, heatmap/funnel analysis, AI-assisted creative concepts and testing. Market context: Egypt, Saudi Arabia, UAE. Support ecommerce as well as B2B and services.

Core headline: “Better leads. Measurable growth.” Set only “growth.” in Instrument Serif Italic with an icy-blue accent. Hanken Grotesk for the rest. Use the actual copy in portfolio-content.json. Do not invent client identities, certifications, awards, reviews, budgets, revenue or ROAS. Never turn an ambiguous historical ROAS percentage into a ratio.

Keep assets and content editable. Null contact fields are unavailable, not an invitation to invent an email, number or booking link. A missing portrait should be a labeled preview placeholder. The caseStudies and testimonials arrays start empty: show an honest setup placeholder in development if useful, but omit empty proof sections from production. Illustrative demos must always say “Illustrative workflow — not live client data”.

## Visual fidelity priorities

1. Hero atmosphere and proportions: deep navy at top, saturated middle blue and an icy lower horizon; a radial bottom-center light bloom; vertical dash matrices concentrated near the edges, quieter behind text.
2. Fixed rounded navigation with translucent dark glass over the hero and a light surface after leaving the hero. It remains visible while scrolling in either direction. On returning to the top it restores the dark glass state. The observed reference stayed light over later dark sections: use a hero threshold rather than automatic inversion per section.
3. Centered headline, one italic-serif accent word, wide breathing room, a small capsule eyebrow and two conventional pill CTAs. No detached arrow circle.
4. A dark MU signal-node tile straddles the hero/light-section horizon. A thin blue vertical connector leads into a large interactive workflow panel below.
5. Main page in #F6F9FC, with a centered approximately 1180px container, thin #E3E8EE vertical side rails, hairline horizontal section boundaries and tiny square intersections. Decorative short cyan-to-blue streaks travel along selected separators.
6. White panels with 24–28px corners, subtle borders, very restrained shadows. Dark illustrative scenes use navy gradients, glass panels, soft cyan nodes and fine connecting paths. Avoid heavy neon everywhere, generic stock illustrations and full-page black backgrounds.

Use the supplied exact hero gradient: linear-gradient(180deg,#030A1F 0%,#0A1F4D 42%,#2459C9 78%,#7DB8FF 94%,#D8F4FF 100%). Layer radial-gradient(55% 100% at 50% 100%,rgba(216,244,255,.85) 0%,rgba(125,184,255,.4) 38%,rgba(125,184,255,0) 100%). These were read from the reference's rendered CSS. Preserve the color-stop geometry.

## Page order

1. Fixed navigation: Mohamed Usama wordmark, Work, Services, Process, About, Contact; “Let's Talk” CTA. Mobile menu uses a light rounded dropdown beneath the capsule. Open/close with a real button, Escape and restored focus. Do not include Log in or Start free.

2. Hero: eyebrow “Performance marketing, connected.”; H1 from content JSON; concise supporting copy; primary “Discuss Your Project”, secondary “Explore My Approach”. Primary scrolls to contact; secondary scrolls to workflow. The reference's waveform motif becomes a neutral data-signal motif; it must not imply an audio product. Keep all graphics silent.

3. Interactive workflow demonstration: white rounded panel, small status indicator, tabs “Ecommerce”, “Lead Generation”, “Tracking”. Left side types a brief diagnostic scenario. Right side reveals three corresponding next-step cards, followed by output tags. Switch both columns together and reset the animated demonstration on user selection. It is a teaching illustration, not a live account dashboard. No fake live timestamp, revenue counter, connected CRM status or numerical uplift. Include a compact replay/pause control and a static reduced-motion state. Data and panel text come from JSON.

4. Capabilities: replace the template's fake trust-logo marquee with a clearly labeled tools/services strip. Suggested labels: Meta Ads, Google Ads, GA4, GTM, Heatmaps, AI Creative. Tool names indicate workflow tools, not partnerships. Use a 3×2 desktop bordered capability grid, one column on mobile. Avoid presenting third-party marks as client endorsements.

5. About + credibility: a concise statement, Mohamed's real portrait when supplied, and three information cells: 4 years, Ecommerce + B2B, GA4 + GTM. Only the first is a numeric claim. Add an animated dark diagram: traffic/creative/landing-page/measurement signals converge on a central MU node, then become a “Next test” action card. Use DOM/SVG rather than a screenshot or video. Label it illustrative. No traveling Hero/About cards.

6. Service cards: Paid Media, Lead Generation, Analytics & Tracking, AI Creative. Each includes a small functional illustration: test variants, lead qualification stages, event sequence, creative-test notes. A 2×2 arrangement is a deliberate adaptation of the original three-column product section. Use the original card language and alignment. Do not drop the fourth service to mimic the source more literally.

7. Process: four steps across a fine line: Discover → Measure → Test → Optimize. Numbered circles and a glowing progress segment. Each step explains actual proposed collaboration, not guaranteed deadlines. Animation is explanatory and should not imply progress on a real project. Make all text readable even before an animation activates. Below, a bordered 2×2 value grid: Clear scope, Measurable decisions, Creative + analysis, Actionable reporting.

8. Measurement scene: dark navy rounded feature panel, headline “From scattered signals to clearer decisions.” Three translucent cards for GA4, GTM and Heatmaps. Explain funnel visibility, event accuracy and user-behavior diagnosis. Do not claim direct connected account access.

9. Audience tabs: Ecommerce / B2B / Services. Use the source's left vertical tab selector and right large white content card with a compact example panel. Selecting a tab changes the heading, points and example. Active row has white fill and a thin blue active indicator. Accessible tablist with arrows, Home/End and linked tabpanel. On small screens use horizontally scrollable tabs above the panel, a proposed adaptation not verified across the original lower mobile page.

10. Selected work: portfolio-specific addition in the same visual language. Use real supplied case studies as 2-column cards with sector, challenge, role and verified result. Open a real detail page or accessible detail view. Empty arrays hide this section in production; do not rebrand Undertone's fictional clients as Mohamed's. Case details need dates, market, baseline, scope, actions, data sources, attribution context and limitations.

11. Comparison: retain the draggable reveal interaction but relabel it “From scattered metrics to a connected journey.” Left shows a schematic scattered view; right shows an organized funnel/event map. Keep both states in the same frame and use a clipped overlay plus an accessible slider. Caption both as illustrative views, NOT measured before/after results. No invented uplift values. Provide keyboard controls, touch support and visible side labels.

12. Testimonials: if genuine approved content exists, use the reference's left person list/right navy quote panel. Selection changes quote and identity; a subtle signal meter marks the active row. Hide the entire section when empty. Default to manual selection; optional autoplay needs a pause control, hover/focus pause and reduced-motion support. Never use the original quotes or people.

13. FAQ: title/intro left, independently expandable white rounded rows right. Allow multiple open answers, matching the tested reference. First item may start open. Plus/minus circles change state. Use native button semantics, aria-expanded and aria-controls, not clickable divs. Use provided marketing-specific answers.

14. Contact CTA and footer: large reverse blue-to-navy atmosphere with subtle edge signals; mixed-font heading “Ready for your next growth move?”; CTA leads to a simple inquiry form or supplied booking link. Footer includes name, role, section links and verified LinkedIn. Email/WhatsApp/CV only when supplied. Form has name, email, business, service, message; optional budget. Never pretend it submitted successfully without a configured endpoint. Show disabled submission/setup notice in preview if needed; production launch is blocked until contact works. No automatic messages or automatic publication.

## Motion implementation

Read the detailed behavior table in BRAND_AND_MOTION_SPEC.md. Split animation into ambient loops, viewport reveals, interactive changes and scroll-state transitions. Ambient motion does NOT reverse when scrolling up. The layout is normal document flow except the fixed nav; do not add pinned sections, scroll hijacking, horizontal scroll narratives or stacked sticky cards.

- Hero dash field: SVG or a single Canvas layer, deterministic seeded distribution, narrow rounded vertical strokes in a regular matrix. Vary height/opacity in quiet traveling waves. Keep the center masked for text. Pause offscreen and when the page is hidden; lower density on mobile. No audio output.
- Node connector and section streaks: animate a short bright dot/segment along a thin path. Avoid hundreds of animated DOM nodes and giant full-screen blur filters.
- Status pulse: 1.4s and mini signal-bar variations 0.70/0.88/1.06/1.24s are observed computed CSS timings. Do not assume these apply to the whole hero background.
- A 450ms entrance and an 800ms blinking caret appeared in the demo styles. Other transition values in tokens are proposed approximations; do not describe them as extracted source settings.
- Suggested general reveal: opacity 0→1 and y 18→0, 550ms, 60ms stagger, once per page session. Do not hide content without JS.
- Proposed nav transition: 220ms; proposed hover: y -2px and restrained glow over 180ms; proposed tabs: fade/y 8px over 240ms; proposed FAQ: 240ms height transition. Keep focus effects equivalent to hover.
- Comparison drag should track the pointer directly; reduced-motion does not disable the user's slider control.
- Upward scroll: nav stays fixed, the hero nav style returns at the top, content remains readable, ambient loops continue according to time. Do not reverse text typing character-by-character or reset user-selected tabs merely because scroll direction changed.

## Responsive and accessibility

Proposed breakpoints: 1200 / 768 / 390px testing targets, not extracted source breakpoints. Desktop hero H1 76px and section H2 44px were observed. Use clamp() down to roughly 40/32px on mobile. Headline width approx 720px; body width 600px; hero should maintain its visual horizon with generous room under buttons. Use Hanken Grotesk, Instrument Serif Italic and a mono fallback for tiny UI annotations. Arabic alternative: IBM Plex Sans Arabic, normal Arabic styling without forcing Latin italic forms or negative letter spacing.

The observed mobile header uses a hamburger; hero remains centered with two pill buttons; workflow becomes one stacked card; capability grid becomes one column. For remaining sections, use a thoughtful stacked adaptation, reduce graphic detail and eliminate horizontal page overflow. Minimum 44px targets, contrast checks, semantic landmarks, visible focus, functional links, image dimensions and reduced-motion/static visuals are required. Decorative SVG is aria-hidden and pointer-events:none. Do not announce every typed letter to assistive technology; expose a stable accessible text version.

## Engineering and handoff

Reuse the repository's stack if present. If starting from scratch, React/Next.js + TypeScript + CSS variables is an acceptable default. Use one motion library only if needed; CSS/SVG is enough for most effects. Framer implementation should use reusable components and code components for signal fields/demos, not flattened screenshots. Create components such as FixedNav, SignalField, WorkflowDemo, CapabilityGrid, About, SignalConvergence, ServiceCard, ProcessSteps, AudienceTabs, CaseStudyCard, ComparisonReveal, TestimonialSelector, FAQ and Contact.

Keep tokens and content separate from layout. Use JSON as editable input with validation. Fonts must have reliable fallbacks; no broken external asset dependence. Use native scrolling and hash navigation with scroll-margin for the fixed header. Configure analytics only with supplied IDs and consent requirements; never send names, emails or inquiry text into analytics. Suggested events: contact_cta_click, workflow_tab_select, case_study_open, contact_start, contact_success. No ads/account integrations are authorized by this visual build.

Validate a real preview at 1440, 1024, 768 and 390px. Check nav style in both scroll directions, mobile menu/Escape, changing workflow tabs, tab keyboard navigation, draggable/keyboard comparison, multi-open FAQ, reduced-motion, empty proof data and contact errors. Capture visual evidence if the environment permits. Do not claim tests passed unless they ran. Report changed files, setup command, missing assets and known limitations. A static screenshot is not a finished website.
