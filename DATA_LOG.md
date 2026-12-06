# Sahaara data log

Last updated: 6 Dec 2026

This file tracks every listing in the demo: whether it is real or sample, where it came from, and what still needs checking. Sample listings are marked `isSample: true` in the seed data and must never be presented as verified.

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

## Rules

- Do not call a sample listing or sample review "verified".
- Real listings keep their source and last-checked date.
- Sample listings show a quiet "Demo listing" note on the detail page.
- Update this file whenever a listing or review is added, removed or re-checked.
