# Sahaara

Patient-support discovery platform for families travelling to Pune for treatment.
Pilot hospitals: Sassoon General Hospital and KEM Hospital.

## Why this exists
Families often have to travel to another city for treatment, far from the support they know. Sahaara is a small attempt to make that arrival easier by putting the existing, affordable help in one place.

The project is inspired by Technoblade's empathy for people facing serious illness — the idea of doing something kind for people going through something you would not wish on anyone.

```
frontend/   Next.js (App Router) + React + TypeScript + Tailwind CSS  -> http://localhost:3000
backend/    NestJS + TypeScript + Mongoose (MongoDB Atlas)             -> http://localhost:4000
```

## Prerequisites
- Node.js 20+ (built and tested on Node 22) and npm
- A MongoDB Atlas cluster (optional at first, see below)

## Setup
```bash
npm run install:all                      
cp frontend/.env.example frontend/.env.local
```
Put your Atlas connection string in `backend/.env` as `MONGODB_URI`. Never commit `.env` files.
If `MONGODB_URI` is empty the API still starts, and `/health` reports `"database": "not configured"`.

## Run (two terminals)
```bash
npm run dev:frontend     # site on :3000
```

## Check it works
- Open http://localhost:3000 for the homepage, then choose Sassoon or KEM.

## Troubleshooting
- Atlas connection fails: in Atlas, add your IP under Network Access and check the database user's password.
- `npm install` fails with `edgesOut` in backend: `backend/.npmrc` already sets `legacy-peer-deps`. Update npm if it still fails.
