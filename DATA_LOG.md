# Sahaara data log

Last updated: 6 Dec 2026

This file tracks every listing in the demo: whether it is real or sample, where it came from, and what still needs checking. Sample listings are marked `isSample: true` in the seed data and must never be presented as verified.

## Hospitals

| ID | Name | Status | Notes |
| --- | --- | --- | --- |
| `sassoon` | Sassoon General Hospital | Real pilot | Primary pilot hospital. |
| `kem` | KEM Hospital | Real pilot | Primary pilot hospital. |
| `deccan` | Deccan Community Hospital | Demo | Fictional demo hospital; all listings are samples. |
| `hadapsar` | Hadapsar Community Hospital | Demo | Fictional demo hospital; all listings are samples. |

## Listings

| Slug | Name | Category | Provider type | Hospital | Status | Cost | Source | Last checked | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `dagdusheth-annadan-sassoon` | Dagdusheth Annadan at Sassoon | Food | Annadan | Sassoon | Real | Free | Shreemant Dagdusheth Halwai Ganpati Trust | 6 Dec 2026 | Free vegetarian meals at Sassoon. |
| `dagdusheth-waiting-room-sassoon` | Dagdusheth waiting room for relatives | Stay | Trust | Sassoon | Real | Free | Shreemant Dagdusheth Halwai Ganpati Trust | 6 Dec 2026 | Day waiting room, not overnight accommodation. |
| `sassoon-hospital-dharamshala` | Sassoon Hospital Dharamshala | Stay | Dharamshala | Sassoon | Real, older source | Ask at hospital | Times of India, 7 Dec 2021 | 7 Dec 2021 | Re-check before the demo; source is from 2021. |
| `kem-aishwarya-canteen` | Aishwarya Canteen at KEM | Food | Canteen | KEM | Real | Paid | KEM patient and visitor guide | 6 Dec 2026 | On-campus canteen. |
| `hotel-karishma-kem` | Hotel Karishma | Stay | Hotel | KEM | Real | Paid | KEM workshop page (nearby hotels list) | 6 Dec 2026 | Commercial hotel; keep as a paid option. |
| `mems-108-ambulance` | 108 emergency ambulance | Transport | Ambulance | Both | Real | Free | National Health Mission Maharashtra | 6 Dec 2026 | State-wide emergency service. |
| `kem-hospital-ambulance` | KEM Hospital ambulance | Transport | Ambulance | KEM | Real | Ask hospital | KEM Hospital | 6 Dec 2026 | Hospital ambulance numbers. |
| `sassoon-family-dormitory` | Sassoon Family Dormitory | Stay | Government hospital | Sassoon | Sample | ₹150/night | Sample listing for the Sahaara demo | 6 Dec 2026 | Fills the Sassoon cheap overnight gap. |
| `kem-dharamshala` | KEM Dharamshala | Stay | Dharamshala | KEM | Sample | Free | Sample listing for the Sahaara demo | 6 Dec 2026 | Fills the KEM free stay gap. |
| `kem-family-room` | KEM Family Room | Stay | Private hospital | KEM | Sample | ₹300/night | Sample listing for the Sahaara demo | 6 Dec 2026 | Mid-priced family room. |
| `kem-annadan` | KEM Annadan | Food | Annadan | KEM | Sample | Free | Sample listing for the Sahaara demo | 6 Dec 2026 | Fills the KEM free food gap. |
| `sassoon-subsidised-canteen` | Sassoon Subsidised Canteen | Food | Canteen | Sassoon | Sample | ₹30/meal | Sample listing for the Sahaara demo | 6 Dec 2026 | Fills the Sassoon cheap food gap. |
| `pune-station-hospital-shuttle` | Pune Station Hospital Shuttle | Transport | Shuttle | Both | Sample | ₹50/trip | Sample listing for the Sahaara demo | 6 Dec 2026 | Cheap non-emergency transport. |
| `deccan-family-dharamshala` | Deccan Family Dharamshala | Stay | Dharamshala | Deccan (demo) | Sample | Free | Sample listing for the Sahaara demo | 6 Dec 2026 | Demo hospital stay. |
| `deccan-annadan` | Deccan Community Annadan | Food | Annadan | Deccan (demo) | Sample | Free | Sample listing for the Sahaara demo | 6 Dec 2026 | Demo hospital food. |
| `deccan-hospital-shuttle` | Deccan Hospital Shuttle | Transport | Shuttle | Deccan (demo) | Sample | ₹40/trip | Sample listing for the Sahaara demo | 6 Dec 2026 | Swargate to demo hospital. |
| `hadapsar-family-room` | Hadapsar Family Room | Stay | Private hospital | Hadapsar (demo) | Sample | ₹250/night | Sample listing for the Sahaara demo | 6 Dec 2026 | Demo hospital stay. |
| `hadapsar-subsidised-canteen` | Hadapsar Subsidised Canteen | Food | Canteen | Hadapsar (demo) | Sample | ₹25/meal | Sample listing for the Sahaara demo | 6 Dec 2026 | Demo hospital food. |
| `hadapsar-hospital-shuttle` | Hadapsar Hospital Shuttle | Transport | Shuttle | Hadapsar (demo) | Sample | ₹30/trip | Sample listing for the Sahaara demo | 6 Dec 2026 | Hadapsar bus stop to demo hospital. |

## Removed from the MVP

Financial-support listings are out of scope now that the expense tracker replaces that section:

- `sassoon-mjpjay-desk`
- `sassoon-social-services`
- `kem-medical-social-work`
- `kem-tpa-counter`

## Reviews

All current reviews are sample feedback for the demo, one per listing, dated 20 Nov 2026. They are marked `isSample: true` and must be shown as sample feedback, not as verified reviews.

| Author role | Used for | Ratings |
| --- | --- | --- |
| Hospital social worker | Stay, food and ambulance listings | 4-5 |
| Verified volunteer | Stay, food and transport listings | 4-5 |
| Family caregiver | Food and family-room listings | 4 |

We are not copying Google Maps reviews. Scraping them breaks Google's terms, and the reviews can be stale or about a different place. If real ratings are needed later, use the Google Places API with attribution, or collect feedback with consent.

## Database and tracker

- When `MONGODB_URI` is set, the API syncs this file's listings into Atlas on every start: it upserts each seed listing by slug, marks it `isSeed: true`, and removes the four retired financial slugs plus stale seed documents. No manual collection drop is needed.
- The seed data remains the source of truth for the demo. A listing added directly in Atlas without `isSeed: true` is left alone by the sync.
- The stay expense tracker uses only numeric `costPerNight`, `costPerMeal` and `costPerTrip` values. Listings with "ask" or "paid" but no number are shown as unpriced and are not included in the total; the API says so in its notes.
- Sample listings provide the numeric rates used in the demo estimate. Do not present those rates as verified.

## Rules

- Do not call a sample listing or sample review "verified".
- Real listings keep their source and last-checked date.
- Sample listings show a quiet "Demo listing" note on the detail page.
- Update this file whenever a listing or review is added, removed or re-checked.
