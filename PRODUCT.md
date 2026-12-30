# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: potential **freelance clients** looking for a performance marketer / media buyer. Three kinds of business:
- E-commerce brands and online stores (Shopify, WooCommerce, Salla, Zid)
- B2B companies that need lead generation and outbound pipeline
- Service businesses, real estate included

They are in Egypt and the GCC (Saudi Arabia, UAE, Kuwait, Qatar, Bahrain, Oman). They arrive from a link (CV, LinkedIn, WhatsApp, referrals) and skim quickly to decide whether to start a conversation.

## Product Purpose

Personal portfolio of **Mohamed Usama**, Performance Marketer and E-commerce Media Buyer with 4 years of experience. It shows real work and proof so a prospective client trusts him enough to reach out.

**Success = the visitor messages him on WhatsApp** (primary action). The contact form and the CV download are secondary.

## Positioning

What sets him apart, as confirmed by him:
- **Ads and tracking together.** He runs the campaigns and also implements GA4 and Google Tag Manager, so spend decisions come from clean data.
- **Ads and outbound on one list (GTM engineering).** The same ICP list feeds paid audiences and outbound sequences, with enrichment in Clay, Apollo and Prospeo, and outreach in Lemlist and Smartlead.
- **E-commerce and B2B in one person.** Store media buying and B2B lead generation.
- **Egypt and Gulf markets.** Hands-on across Egypt, Saudi Arabia, UAE and the wider GCC.

## Operating Context

- Ad platforms: Meta, Google Ads, TikTok Ads, Snapchat Ads.
- Tracking and reporting: GA4, Google Tag Manager, Looker Studio.
- GTM stack: Clay, Apollo, Prospeo, Apify, LinkedIn, Lemlist, Smartlead, Zapier.
- The page is split in two parts: **01 E-commerce + Tracking** (first) and **02 B2B + Lead generation**.

## Capabilities and Constraints

- Existing Next.js 15 + TypeScript site. Content lives in `content/portfolio-content.json`, validated by Zod in `src/lib/content.ts`. Sections can be hidden through `hiddenSections` without deleting content.
- Media is served from the ImageKit CDN (`https://ik.imagekit.io/coachcorner/portfolio`). Local copies are in `public/media`.
- Contact form API (`/api/contact`) uses Resend. It is **not configured yet** and honestly reports "not connected", pointing people to WhatsApp and email.
- **Client names must stay anonymous** (client data privacy). Screenshots are redacted.
- Email and phone/WhatsApp are shown publicly (approved by the owner).
- Do not publish or deploy without the owner's explicit approval.
- **Languages: English and Arabic are both required.** The site is currently English only. An Arabic version (RTL) is an open, undecided implementation task.

## Brand Commitments

- Name: Mohamed Usama (محمد أسامة). Uses his own portrait photos and a floating-face video clip as identity marks.
- The existing visual direction is defined in `docs/` and `content/design-tokens.json`. Treat it as the incumbent system.

## Evidence on Hand

- 15 real campaign screenshots: 10 e-commerce, 5 lead generation (`public/media/results`). Metrics are platform-reported.
- 28 creatives, video and static (`public/media/creative`).
- 14 certificates (`public/media/certs`), and the CV PDF (`public/mohamed-usama-cv.pdf`).
- Experience timeline of 8 roles (company logos in `public/media/logos`).
- **No testimonials and no case studies yet.** Those arrays are empty. Do not fabricate testimonials, client names, pricing or results.
- Illustrative demos (funnel, enrichment run, workflow) are labelled "Illustrative" and must stay labelled.

## Product Principles

1. **Proof over claims.** Real screenshots and creatives lead, and every number comes from a real account.
2. **Privacy first.** Clients stay anonymous, always.
3. **One clear next step.** Everything points toward a WhatsApp conversation.
4. **Skimmable in a minute.** Freelance clients decide fast, so cut repetition rather than add sections.
5. **Honest labelling.** Illustrative examples are marked as such, and nothing unconnected pretends to work.
