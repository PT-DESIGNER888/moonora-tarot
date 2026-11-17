# MOONORA — ไพ่บอกใจ

Static, mobile-first Thai tarot MVP. Node.js 22+, no runtime packages, database, paid API, account system, or payment service.

## Run

```sh
npm run build
npm test
npm run dev
```

Open http://127.0.0.1:4287. Deploy `dist/` to any static host. For Vercel, import this repository; `vercel.json` configures the build and output.

## Production configuration

Set `SITE_URL` to the final HTTPS origin (no trailing path) and rebuild. The generator writes absolute canonical URLs, Open Graph URLs and all 87 sitemap entries. Without an origin it deliberately emits no invented canonical domain; sitemap is empty. Configure the real public contact in `build.mjs` before commercial launch. No contact address was supplied, so Contact honestly states that messages are not accepted yet.

Vercel connection currently lacks permission for team `kt-c7a4`. No deployment is confirmed. The connected account reports Hobby; confirm hosting terms before commercial use. Do not assume Hobby permits advertising or revenue. No upgrade was requested or purchased.

## Features

78 unique cards, crypto-backed Fisher–Yates draw without replacement, 1/3-card spreads, flips, 3 Thai reading categories, copy reading, searchable library and 78 static detail pages, journal, About/Privacy/Terms/Contact, simulated LIVE FIFO queue (50 maximum) and 10 recent readings. All queue data is memory-only and cleared on reload. Daily is a category, not a persistent daily result.

Analytics-ready: listen for `moonora:analytics` browser events (`reading_started`, `card_revealed`, `simulation_reading`). Payloads contain only category/count. No provider, cookie, request or persistent queue is enabled. Add an appropriate consent flow and revise the privacy policy before installing a provider. Google Fonts is currently the only external page resource; system fonts work as fallback.

## Content and assets

Card meanings are original Thai editorial text based on common tarot symbolism, not personalized AI output. Upright cards only. Card faces are CSS/SVG celestial motifs, not 78 licensed illustrative paintings. The hero scene (`terrace.webp`), its looping cat video (`cat-loop.mp4`, first and last frame identical) and the card back (`card-back.jpg`) are AI-generated for this project. The referenced chat returned no image attachments, so the implementation follows its written purple/black/pale-gold brief. MOONORA is a provisional brand; trademark/domain clearance has not been performed.

## Accessibility

Semantic headings, labeled native controls, visible focus rings, skip link, status announcements, keyboard operation, reduced-motion handling and responsive layouts. Concealed card faces are hidden from assistive technology until revealed. No formal WCAG certification is claimed.

## Files

- `src/deck.mjs`: cards, meanings and draw logic
- `build.mjs`: static routes, editorial content and metadata
- `public/app.mjs`: reading, search and simulation interactions
- `public/style.css`: responsive visual system
- `tests/`: deck and generated-site integrity tests

Privacy and Terms describe this MVP's behavior; review them with actual operator/contact details before launch. No automatic TikTok integration, ads, payments or Google indexing are promised.
