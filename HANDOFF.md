# Sahaara: handoff notes

## What it is
Hackathon project with a 12-hour MVP limit. A patient-support discovery and information platform for patients and families who travel to Pune for treatment. Pilot hospitals: Sassoon General Hospital and KEM Hospital. It only shares information. It does not provide accommodation, food, financial aid, treatment or bookings; providers handle all of that.

## Decisions confirmed by the user
- Stack: Next.js (App Router) + React + TypeScript + Tailwind; NestJS + TypeScript; MongoDB Atlas via Mongoose. Monorepo with `frontend/` and `backend/`. Developed in VS Code.
- Work is done in numbered tasks, one at a time, with approval before the next.
- Keep files small and brief (time crunch). No features outside a 12-hour MVP.
- No invented statistics. Keep assumptions separate from verified facts.

## Problem and vision (Task 1.1, condensed)
- Problem: families travelling to Pune for treatment struggle to find reliable information about the accommodation, food, transport, financial help and other support that already exists near their hospital, because it is scattered across many sources. The gap is discovery, not supply.
- Vision: a dependable first stop for anyone arriving at a partnered hospital who wants to know what support is nearby.
- Approach: consolidate existing services, organise them by hospital and need, show source and last-checked date, then point users to the provider to take the next step.
- Positioning: "Sahaara helps families find the support that already exists around the hospital, so they can focus on care."

## Users (Task 1.2; all assumptions, none validated)
1. Primary caregivers (most important user)
2. Patients
3. Other accompanying family members
4. Intermediaries such as helpdesk staff, volunteers, NGO workers (secondary, a distribution channel)

## Five needs the MVP must address
1. Find a place to stay near each hospital
2. Find affordable food nearby
3. Learn what financial help exists and who to approach
4. Get practical details to act on: location, contact, who it is for, timings
5. Trust what they see: source, last-checked date, plain language, works on a phone

## Status
- Done: Tasks 1.1 and 1.2, project setup, humanised homepage, Task 2.1 (listing data model, seed data, read-only API), Task 2.2 (hospital pages, client-side category filters, listing cards).
- Task 2.1 details: 11 seed listings across stay, food, transport and financial for Sassoon and KEM, each with a source and last-checked date. `GET /listings` filters by `hospital` and `category`; `GET /listings/:slug` returns one. Without `MONGODB_URI` the API serves the seed data from memory; with it, the first start seeds the collection.
- Task 2.2 details: homepage has direct links to `/hospitals/sassoon` and `/hospitals/kem`. Each hospital page shows the hospital name and address, a "call before you go" note, category filter buttons with counts, and responsive listing cards showing summary, area, cost, source and last-checked date. Filtering is client-side, so it does not reload or change the URL. An API error shows a friendly retry state.
- Not tested: the real MongoDB Atlas connection (no access from the build sandbox). Add `MONGODB_URI` to `backend/.env`, check `/health` shows `"database": "connected"`, then check `/listings`.
- Scope changed after Task 2.2. The financial-support listings are out of scope; the product now focuses on stay, food and transport, plus a total stay expense tracker.
- Task 2.3 done: financial category/listings removed; 13 listings (7 real, 6 clearly marked samples) across stay, food and transport; each has a provider type, optional per-night/per-meal/per-trip cost, and sample reviews. The API orders by need (stay, food, transport) then name. The frontend filters now show only the three needs, and the top trust banner is gone. `DATA_LOG.md` tracks every listing and review.
- Next task: Task 2.4, listing detail page with full details, sample reviews and quiet verification. Then the expense tracker and the UI redesign.

## Revised product scope (latest user direction)
- Focus the MVP on three needs: accommodation, food and transport. Remove financial-support services and listings from the product.
- Replace financial support with a total stay expense tracker that estimates a family's stay cost using accommodation, food and transport.
- Sahaara is not a service application, booking gateway or financial-aid provider. It is a shared information space for families coming to a city for hospital treatment. It is not a discussion forum; the social layer is curated ratings and feedback from verified hospitals or experts, plus sample reviews for the demo.
- Motivation: inspired by Technoblade's empathy for people who have to travel far for treatment. Mention it as an empathy point in the README and handoff notes, and possibly one quiet footer line. Do not name it prominently in the UI or turn it into branding. Keep the tone calm, human and understated.
- Trust is quiet: the prominent "call before you go" banner at the top is removed. Verification details and the last-verified date will live on the listing detail page. Cards can stay clean.
- Dataset: 13 listings, 7 real and 6 clearly marked samples (dharamshalas, government/private hospital initiatives, budget lodges, community food, shared transport). Samples are marked in the data and will get a quiet note on the detail page. `DATA_LOG.md` tracks every listing and review. Do not scrape Google Maps reviews; use sample feedback now, or the Places API with attribution later.
- UI: still needs the user's detailed direction. The core MVP content (the three need areas and the expense tracker) should dominate; secondary information should recede.

## UI direction (pending user details)
The current UI is too generic. The user wants a distinct color scheme and palette, better placement and presentability. The page feels cluttered, especially the "All" sections/filters. The core MVP content (the listings, the tracker and the next action) should be clearly more prominent and contrasted than secondary information. A quiet empathy line in the footer is acceptable; no direct Technoblade branding. Do not make speculative redesigns until the user provides the detailed UI changes.

## Technical notes
- Project folder moved to `C:\Users\JSPMUNI-CC-71\Desktop\sahaara`.
- Frontend data layer: `frontend/src/lib/types.ts`, `hospitals.ts`, `categories.ts`, `api.ts`. `api.ts` calls the Nest API at `NEXT_PUBLIC_API_URL` with a 5-second timeout.
- Frontend pages/components: `app/page.tsx`, `app/hospitals/[hospital]/page.tsx`, `components/HospitalBrowser.tsx` (client filter state), `components/ListingCard.tsx`.
- Next.js has `cacheComponents: true` in `next.config.ts`. The hospital page fetches listings inside `<Suspense>`; the shell is prerendered and the listings stream at request time. Do not add uncached async work outside a Suspense boundary.
- Listing categories are `stay`, `food`, `transport`. The API sorts by need (stay, food, transport) then name, in both MongoDB and seed-fallback modes.
- New listing fields: `providerType`, `costPerNight`, `costPerMeal`, `costPerTrip`, `reviews` (`authorRole`, `rating`, `text`, `date`, `source`, `isSample`). All current reviews are sample feedback.
- Seed data lives in `backend/src/listings/listings.seed.ts`. Sources are real URLs. Some entries come from news reports, so their `lastCheckedAt` is the report date, not today; re-check those before the demo. Sample listings use `source.label: "Sample listing for the Sahaara demo"` and `isSample: true`.
- If MongoDB is used, drop the `listings` collection once after this change so it reseeds without the financial listings.
- `ListingsModule.register()` only registers the Mongoose model when `MONGODB_URI` is set. Otherwise `ListingsService` falls back to the seed data.
- `.env` and `.env.local` were created from the examples with an empty `MONGODB_URI`; fill it in.
- Versions: Next.js 16.5, React 19, Tailwind 4 (no postcss config; uses the turbopack plugin), NestJS 12 (ESM, so relative imports need `.js`; vitest and oxlint), Mongoose 9, Node 22.
- Ports: API 4000, frontend 3000. CORS origin comes from `FRONTEND_URL`.
- The database connects only if `MONGODB_URI` is set, so the API starts without it.
- `backend/.npmrc` sets `legacy-peer-deps` because a plain `npm install` failed on npm 10 with an `edgesOut` error.
- Removed from the Nest scaffold: the `@nestjs/observe` telemetry module and its agent skill folders. `AGENTS.md` and `CLAUDE.md` remain in both apps.
- System fonts only; no Google Fonts. Never commit `.env` files.
- Git: the user got a 403 pushing to `Forkion-69/GenXHacakthon` (no write access). Fix is collaborator access or pushing to their own fork via `git remote set-url origin <url>`.

## Open questions
- Expense tracker inputs: nights, number of people, and a stay/food/transport tier per category? Should it use the listings' costs or preset cheap/budget tiers?
- Should real ratings/feedback be collected later? If so, use the Google Places API with attribution, or collect feedback with consent. Do not scrape Google Maps.
- Preferred language for families, how many verified listings can be gathered for both hospitals in time, and whether families mainly search on phones.
