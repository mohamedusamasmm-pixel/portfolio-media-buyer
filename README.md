# Mohamed Usama — Portfolio

Next.js 15 (App Router) + TypeScript + plain CSS. Undertone design direction (see `docs/`).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
# production preview
npm run build && npm start
```

## Edit content (no code needed)

| What | File |
|---|---|
| All text, links, results, creative list, experience, certificates, FAQ | `content/portfolio-content.json` |
| Colors, gradients, radii, font sizes | `content/design-tokens.json` |
| Images / videos | `public/media/...` (then reference the path in the JSON) |
| CV | `public/mohamed-usama-cv.pdf` |

### Media on ImageKit

All media is served from the ImageKit CDN: `media.baseUrl` in the content JSON is
`https://ik.imagekit.io/coachcorner/portfolio`. Paths in the JSON stay written as `/media/<folder>/<file>`
and are rewritten to the CDN at build time. Images are resized per screen via `?tr=w-…` (`src/lib/imagekit-loader.ts`).

- **New file:** upload it to the matching ImageKit folder (`/portfolio/creative`, `/portfolio/results`, `/portfolio/certs`, `/portfolio/logos`, `/portfolio/portrait`) with the same file name, then add it to the JSON as `/media/<folder>/<file>`.
- **Go back to local files:** set `media.baseUrl` to `null`. The copies in `public/media/` are then used.

The JSON is validated at build time (`src/lib/content.ts`). A typo fails the build with the exact field path.

- **Add a result:** drop the screenshot in `public/media/results/`, add an item to `results.items` with its `width`/`height`. Hide client names before adding.
- **Add a creative:** put the `.mp4` + a poster `.webp` (or just an image) in `public/media/creative/`, add an item to `creative.items`.
- `caseStudies` and `testimonials` are empty, so those sections are hidden. They appear automatically when real, approved entries are added.

## Contact form

The form posts to `/api/contact`, which sends email through [Resend](https://resend.com).
Copy `.env.example` → `.env.local` and set:

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=mohamedusama.smm@gmail.com
CONTACT_FROM_EMAIL=Portfolio <hello@your-verified-domain.com>
```

Until these are set, the form never pretends to send. It shows "not connected" and points to WhatsApp and email.

## Analytics (optional)

Set `NEXT_PUBLIC_GA_ID=G-XXXXXXX`. Events: `contact_cta_click`, `workflow_tab_select`, `case_study_open`, `contact_start`, `contact_success`. No names, emails or message text are sent.

## Deploy

Vercel: import the `website` folder as the project root, add the env vars above, deploy. Set `NEXT_PUBLIC_SITE_URL` to the final domain for correct social previews.
