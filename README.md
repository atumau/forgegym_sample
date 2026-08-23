# FORGE Athletic Club

Cinematic marketing site for **FORGE** — a premium training floor in Mahoba, Uttar Pradesh. Static front desk: build trust, show the work, convert via consultation, trainer applications, and WhatsApp.

Dark / orange. Directed, not templated.

## Stack

- Next.js 16 (App Router, TypeScript)
- CSS Modules + `:root` design tokens (no Tailwind, no CSS-in-JS)
- Three.js via `@react-three/fiber` + `@react-three/drei`
- Lenis smooth scroll
- Motion (Framer Motion) for UI state
- GSAP + ScrollTrigger for cinematic scroll
- EmailJS (`@emailjs/browser`) for both forms
- `lucide-react`, `next/font` (Bebas Neue / DM Sans / Oswald)

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Do **not** run `npm start` until you have built:

```bash
npm run build
npm start
```

`npm start` without a prior `npm run build` is the usual cause of a blank 500.

Vercel: import the repo, add the env vars below, deploy. No server, no database, no payments.

## Environment variables

Copy `.env.example` → `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (sitemap, OG) |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_CONSULTATION` | Consultation bookings template |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_TRAINER` | Trainer applications template |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, country code, e.g. `9198XXXXXXXX` |
| `NEXT_PUBLIC_PHONE_DISPLAY` | Printed phone |
| `NEXT_PUBLIC_PHONE_TEL` | `tel:` href |
| `NEXT_PUBLIC_EMAIL` | Desk email |
| `NEXT_PUBLIC_HR_EMAIL` | Coach applications |
| `NEXT_PUBLIC_MAPS_EMBED` | Full Google Maps embed `src` |
| `NEXT_PUBLIC_INSTAGRAM` / `NEXT_PUBLIC_YOUTUBE` | Footer socials |

If EmailJS keys are empty, both forms still validate and show the success state so you can demo the UI. Wire the keys before launch.

### EmailJS templates

Create two templates. Suggested fields:

**Consultation** — `name`, `phone`, `goal`, `date`, `time`, `message`, `form_type`

**Trainer** — `name`, `area`, `phone`, `email`, `years`, `specialization`, `certification`, `availability`, `message`, `form_type`

## Replace these assets

| Path | What |
| --- | --- |
| `public/video/hero-loop.mp4` (+ `.webm`) | Full-bleed hero loop, muted, ~15–20s |
| `public/images/hero-poster.jpg` | Video poster / LCP fallback |
| `public/images/trainers/*.jpg` | Coach portraits, 3:4 |
| `public/images/services/*.jpg` | Program stills |
| `public/images/gallery/*.jpg` | Floor, sessions, events |
| `public/images/results/before-0X.jpg` + `after-0X.jpg` | Member transformations |
| `public/images/og.jpg` | Open Graph 1200×630 |
| `app/icon.svg` | Favicon mark |

Copy, names, address, hours, plans and timetable live in `lib/site.ts` and `lib/data.ts`.

## Routes

Five pages. Every section still lives on the site.

| Page | URL | What it holds |
| --- | --- | --- |
| Home | `/` | Hero, why us, services, trainers, membership, classes, results, reviews, gallery, consult CTA |
| About | `/about` | Story, stats, coaches (`#trainers`) |
| Programs | `/programs` | Full services, membership + FAQ (`#membership`), timetable (`#classes`) |
| Gallery | `/gallery` | Floor photos, transformations (`#results`), reviews (`#reviews`) |
| Contact | `/contact` | Address / map, consultation form (`#consult`), trainer application (`#join`) |

Old URLs (`/services`, `/membership`, `/classes`, `/trainers`, `/consultation`, `/register-trainer`) redirect to the page above.

## Forms

- **Consultation** — name, phone, goal, message, calendar (no past dates, Sundays closed), hourly slots 06:00–21:00 (past hours disabled today) → EmailJS
- **Trainer registration** — profile + multi-select specialization → EmailJS
- **WhatsApp** — `wa.me` with pre-filled copy from hero, services, membership, trainers, footer, floating button, mobile CTA bar

## Notes

- Three.js hero is dynamically imported with `ssr: false`.
- `prefers-reduced-motion` kills Lenis, the preloader, GSAP scrubs, and the marquee.
- No login, no database, no payment gateway, no attendance — out of scope.

Hero loop sourced from [Pexels](https://www.pexels.com) (free license). Swap it for your own floor footage before launch.
