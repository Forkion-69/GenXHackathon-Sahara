# Sahaara

Patient-support discovery platform for families travelling to Pune for treatment.
Pilot hospitals: Sassoon General Hospital and KEM Hospital, plus two clearly marked demo hospitals for the hackathon.

## Why this exists
Families often have to travel to another city for treatment, far from the support they know. Sahaara is a small attempt to make that arrival easier by putting the existing, affordable help in one place.

The project is inspired by Technoblade's empathy for people facing serious illness — the idea of doing something kind for people going through something you would not wish on anyone.

```
frontend/   Next.js (App Router) + React + TypeScript + Tailwind CSS  -> http://localhost:3000

```

## Prerequisites
- Node.js 20+ (built and tested on Node 22) and npm
- A MongoDB Atlas cluster (optional at first; the API can run from the seed data)

## Setup
```bash
npm run install:all                      # installs backend and frontend dependencies
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

### Connect MongoDB Atlas
1. Create a free cluster at https://www.mongodb.com/cloud/atlas/register.
2. In **Database Access**, create a database user with read and write access.
3. In **Network Access**, add your current IP. For a demo on changing networks, `0.0.0.0/0` works but is less safe.
4. Click **Connect → Drivers** and copy the connection string. Replace `<password>` with the database user's password. If the password has special characters, URL-encode them.
5. Put the string in `backend/.env`:
   ```dotenv
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   MONGODB_DB_NAME=sahaara
   ```
6. Restart the API. On startup it syncs the 19 seed listings into Atlas. `/health` should show `"database":"connected"`.

Never commit `.env`. The connection string is backend-only; do not put it in a `NEXT_PUBLIC_*` variable.

`FRONTEND_URL` is a comma-separated allowlist of browser origins. Add your LAN URL (for example `http://192.168.1.5:3000`) if you open the site on a phone during the demo.

If `MONGODB_URI` is empty, the API still starts and serves the same seed data from memory. `/health` reports `"database":"not configured"`.

## Run (two terminals)
```bash
npm run dev:backend      # API on :4000
npm run dev:frontend     # site on :3000
```

## Check it works
- Open http://localhost:3000 for the homepage, then choose Sassoon or KEM.
- Hospital pages: http://localhost:3000/hospitals/sassoon and http://localhost:3000/hospitals/kem. The category buttons filter the cards instantly, without reloading the page.
- Choose **View details** on any card to open its listing page, with practical details, reviews, and the source/last-checked note. Example: http://localhost:3000/listings/sassoon-family-dormitory.
- Open http://localhost:3000/plan to estimate a stay. Pick a hospital, then choose the stay, food and transport listings you expect to use. The total uses the listed rates, and you can enter your own rate where a place says "ask".
- Open http://localhost:4000/health. Expect `{"status":"ok", ...}`. With a valid `MONGODB_URI` it also shows `"database": "connected"`.
- If the API is not running, the hospital page shows a friendly "We couldn't load the listings" message with a retry link.

## API

### Listings
```
GET /listings                          all listings
GET /listings?hospital=sassoon         sassoon or kem
GET /listings?category=food            stay, food or transport
GET /listings?provider=dharamshala     filter by provider type
GET /listings?hospital=kem&category=stay
GET /listings/:slug                    one listing with reviews
```

### Stay expense estimate
`POST /planner/estimate` adds up a family's stay from the listing rates:

```json
{
  "hospital": "sassoon",
  "nights": 3,
  "people": 2,
  "mealsPerDay": 3,
  "trips": 2,
  "staySlug": "sassoon-family-dormitory",
  "foodSlug": "sassoon-subsidised-canteen",
  "transportSlug": "pune-station-hospital-shuttle"
}
```

It returns `total: 1090` with a stay / food / transport breakdown:

- Stay = nightly rate × nights (one room for the family).
- Food = per-meal rate × meals per day × people × nights.
- Transport = per-trip rate × trips (trips in total, not per day).

`mealsPerDay` defaults to 3 and `trips` defaults to 2. `customStayPerNight`, `customFoodPerMeal` and `customTransportPerTrip` can override a listing's rate when a place says "ask". If a listing has no listed price and no custom rate, its line is `null` and left out of the total, with a note saying so.

The response always carries a quiet reminder that this is an estimate, not a quote, and that rates must be confirmed with the provider. The `/plan` page uses this endpoint: it starts with a low-cost option in each area (not an emergency ambulance or patient-only food by default), lets you leave an area out, and accepts your own rate when a place says "ask".

## Data and trust
When `MONGODB_URI` is set, the API seeds the listings collection on first start and serves from MongoDB. On every start it upserts the seed listings by slug and removes retired seed entries, so changing the seed data does not require dropping the collection. Without a database, the API serves the same data from memory.

The demo has 19 listings: 7 real and 12 clearly marked samples across four hospitals. Sassoon and KEM are real pilot hospitals; Deccan Community Hospital and Hadapsar Community Hospital are demo hospitals with sample listings. `DATA_LOG.md` tracks which is which, the provider type, cost and source. Sample reviews are demo feedback, not verified reviews. Seed entries record their source and the date the information was last checked; some are from news reports and show an older date on purpose.

## Tests
```bash
cd backend
npm test          # unit tests, no database required
npm run build
npm run lint
```

## Troubleshooting
- **Atlas connection fails:** check Network Access, the database user's password and permissions, and that the cluster is not paused. Special characters in the password must be URL-encoded.
- **Atlas is unreachable during the demo:** clear `MONGODB_URI` in `backend/.env` and restart the API. It will serve the seed data from memory.
- **`npm install` fails with `edgesOut` in backend:** `backend/.npmrc` already sets `legacy-peer-deps`. Update npm if it still fails.
