# Sahaara

Patient-support discovery platform for families travelling to Pune for treatment.
Pilot hospitals: Sassoon General Hospital and KEM Hospital.

## Why this exists
Families often have to travel to another city for treatment, far from the support they know. Sahaara is a small attempt to make that arrival easier by putting the existing, affordable help in one place.

The project is inspired by Technoblade's empathy for people facing serious illness — the idea of doing something kind for people going through something you would not wish on anyone. We keep that inspiration quiet in the product itself: no gimmicks, just calm, human information.

```
frontend/   Next.js (App Router) + React + TypeScript + Tailwind CSS  -> http://localhost:3000
backend/    NestJS + TypeScript + Mongoose (MongoDB Atlas)             -> http://localhost:4000
```

## Prerequisites
- Node.js 20+ (built and tested on Node 22) and npm
- A MongoDB Atlas cluster (optional at first, see below)

## Setup
```bash
npm run install:all                      # installs backend and frontend dependencies
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```
Put your Atlas connection string in `backend/.env` as `MONGODB_URI`. Never commit `.env` files.
If `MONGODB_URI` is empty the API still starts, and `/health` reports `"database": "not configured"`.

## Run (two terminals)
```bash
npm run dev:backend      # API on :4000
npm run dev:frontend     # site on :3000
```

## Check it works
- Open http://localhost:3000 for the homepage, then choose Sassoon or KEM.
- Hospital pages: http://localhost:3000/hospitals/sassoon and http://localhost:3000/hospitals/kem. The category buttons filter the cards instantly, without reloading the page.
- Open http://localhost:4000/health. Expect `{"status":"ok", ...}`. With a valid `MONGODB_URI` it also shows `"database": "connected"`.
- If the API is not running, the hospital page shows a friendly "We couldn't load the listings" message with a retry link.

## Listings API
```
GET /listings                          all listings
GET /listings?hospital=sassoon         sassoon or kem
GET /listings?category=food            stay, food or transport
GET /listings?hospital=kem&category=stay
GET /listings/:slug                    one listing
```

When `MONGODB_URI` is set, the API seeds the listings collection on first start and serves from MongoDB. Without it, the API serves the same seed data from memory, so the site still works. Seed entries record their source and the date the information was last checked; some are from news reports and show an older date on purpose.

The demo has 13 listings: 7 real and 6 clearly marked samples. `DATA_LOG.md` tracks which is which, the provider type, cost and source. Sample reviews are demo feedback, not verified reviews. If you use MongoDB and change the seed data, drop the `listings` collection once so it reseeds.

## Troubleshooting
- Atlas connection fails: in Atlas, add your IP under Network Access and check the database user's password.
- `npm install` fails with `edgesOut` in backend: `backend/.npmrc` already sets `legacy-peer-deps`. Update npm if it still fails.
