import type {
  ListingCategory,
  ListingHospital,
  ListingProviderType,
} from './listing.schema.js';

export type SeedReview = {
  authorRole: string;
  rating: number;
  text: string;
  date: Date;
  source?: string;
  isSample: boolean;
};

export type SeedListing = {
  slug: string;
  name: string;
  category: ListingCategory;
  providerType: ListingProviderType;
  hospitals: ListingHospital[];
  summary: string;
  description: string;
  address?: string;
  area?: string;
  phone?: string;
  contactNote?: string;
  email?: string;
  website?: string;
  whoFor?: string;
  timings?: string;
  cost?: string;
  costPerNight?: number;
  costPerMeal?: number;
  costPerTrip?: number;
  source: { label: string; url?: string };
  lastCheckedAt: Date;
  isSample: boolean;
  reviews: SeedReview[];
};

const checkedToday = new Date('2026-12-06T00:00:00.000Z');
const sampleReviewDate = new Date('2026-11-20T00:00:00.000Z');
const sampleReviewSource = 'Sample feedback for the Sahaara demo';

function sampleReview(
  authorRole: string,
  rating: number,
  text: string,
): SeedReview {
  return {
    authorRole,
    rating,
    text,
    date: sampleReviewDate,
    source: sampleReviewSource,
    isSample: true,
  };
}

/**
 * Real services gathered from public sources, plus a small set of clearly
 * marked sample listings for the demo. Where the only source is a news report,
 * lastCheckedAt is the report date, not today: the date should show how old the
 * underlying information is.
 */
export const SEED_LISTINGS: SeedListing[] = [
  {
    slug: 'dagdusheth-annadan-sassoon',
    name: 'Dagdusheth Annadan at Sassoon',
    category: 'food',
    providerType: 'annadan',
    hospitals: ['sassoon'],
    summary: 'Free vegetarian meals for patients admitted at Sassoon.',
    description:
      'Shreemant Dagdusheth Halwai Ganpati Trust has served free vegetarian meals, snacks, tea and biscuits at Sassoon General Hospital since 2013. The trust says it serves around 1,200 patients every day. Ask hospital staff for the current serving point.',
    address:
      'Sassoon General Hospital, Jai Prakash Narayan Road, Pune 411001',
    area: 'Agarkar Nagar',
    whoFor: 'Patients admitted at Sassoon General Hospital',
    timings: 'Daily; ask hospital staff for current meal times',
    cost: 'Free',
    costPerMeal: 0,
    source: {
      label: 'Shreemant Dagdusheth Halwai Ganpati Trust',
      url: 'https://seva.dagdushethganpati.com/donation',
    },
    lastCheckedAt: checkedToday,
    isSample: false,
    reviews: [
      sampleReview(
        'Hospital social worker',
        5,
        'A reliable option for patients who have no one to bring food. Ask the ward staff for the current serving point.',
      ),
    ],
  },
  {
    slug: 'dagdusheth-waiting-room-sassoon',
    name: 'Dagdusheth waiting room for relatives',
    category: 'stay',
    providerType: 'trust',
    hospitals: ['sassoon'],
    summary: 'A waiting room for relatives of patients admitted at Sassoon.',
    description:
      'The trust has made a waiting room for relatives of patients admitted at Sassoon General Hospital. This is a place to wait during the day, not overnight accommodation. Ask hospital staff for the current location and rules.',
    address:
      'Sassoon General Hospital, Jai Prakash Narayan Road, Pune 411001',
    area: 'Agarkar Nagar',
    whoFor: 'Relatives of patients admitted at Sassoon',
    cost: 'Free',
    source: {
      label: 'Shreemant Dagdusheth Halwai Ganpati Trust',
      url: 'https://seva.dagdushethganpati.com/donation',
    },
    lastCheckedAt: checkedToday,
    isSample: false,
    reviews: [
      sampleReview(
        'Verified volunteer',
        4,
        'Useful during the day, but it is not overnight accommodation. Families still need a place to sleep.',
      ),
    ],
  },
  {
    slug: 'sassoon-hospital-dharamshala',
    name: 'Sassoon Hospital Dharamshala',
    category: 'stay',
    providerType: 'dharamshala',
    hospitals: ['sassoon'],
    summary: 'A dharamshala for relatives on the Sassoon hospital campus.',
    description:
      'Sassoon General Hospital has a dharamshala for relatives of patients. In 2021, hospital authorities said a new building was planned on the existing dharamshala. Ask at the hospital help desk for the current rooms, rules and availability.',
    address:
      'Sassoon General Hospital campus, Jai Prakash Narayan Road, Pune 411001',
    area: 'Agarkar Nagar',
    whoFor: 'Relatives of patients being treated at Sassoon',
    cost: 'Ask at the hospital',
    source: {
      label: 'Times of India, 7 Dec 2021',
      url: 'https://timesofindia.indiatimes.com/city/pune/bjmc-unveils-plans-for-ramping-up-services-on-75th-foundation-day/articleshow/83790442.cms',
    },
    lastCheckedAt: new Date('2021-12-07T00:00:00.000Z'),
    isSample: false,
    reviews: [
      sampleReview(
        'Hospital social worker',
        4,
        'The hospital dharamshala is the first place to ask about. Availability changes, so check at the help desk.',
      ),
    ],
  },
  {
    slug: 'kem-aishwarya-canteen',
    name: 'Aishwarya Canteen at KEM',
    category: 'food',
    providerType: 'canteen',
    hospitals: ['kem'],
    summary: 'Canteen on the KEM campus, next to the Nursing Home.',
    description:
      'Aishwarya Canteen serves food and drinks on the KEM Hospital campus. It is paid food, open to patients and relatives. Room service is available; allow at least 30 minutes.',
    address:
      'KEM Hospital, 489 Rasta Peth, Sardar Moodliar Road, Pune 411011',
    area: 'Rasta Peth',
    phone: '+91 20 6603 7374 / +91 20 2621 7374',
    whoFor: 'Patients and relatives at KEM Hospital',
    timings: 'Mon-Sat 8:00 am-10:00 pm; Sun 9:00 am-5:00 pm',
    cost: 'Paid',
    source: {
      label: 'KEM Hospital patient and visitor guide',
      url: 'https://www.kemhospitalpune.org/patient-visitor-guide/',
    },
    lastCheckedAt: checkedToday,
    isSample: false,
    reviews: [
      sampleReview(
        'Family caregiver',
        4,
        'Convenient when you are on campus all day. It is paid food, not free, but the portions are filling.',
      ),
    ],
  },
  {
    slug: 'hotel-karishma-kem',
    name: 'Hotel Karishma',
    category: 'stay',
    providerType: 'hotel',
    hospitals: ['kem'],
    summary: 'Budget hotel directly opposite KEM Hospital.',
    description:
      'A budget hotel opposite KEM Hospital, useful for families who can pay for a room. Call first to confirm current rates and availability. This is a commercial hotel, not a free shelter.',
    address: '318 Rasta Peth, opposite KEM Hospital, Pune 411011',
    area: 'Rasta Peth',
    phone: '+91 20 2605 5294 / +91 97643 80866 / +91 70309 99929',
    whoFor: 'Families who can pay for a hotel room near KEM',
    cost: 'Paid; call for current rates',
    source: {
      label: 'KEM Hospital workshop page (nearby hotels list)',
      url: 'https://kemhospitalpune.org/news-and-events/16th-workshop-on-developmental-assessment-scales-for-indian-infants-dasii',
    },
    lastCheckedAt: checkedToday,
    isSample: false,
    reviews: [
      sampleReview(
        'Verified volunteer',
        4,
        'A practical paid option directly opposite KEM. Call first for rates; it is a commercial hotel, not a free shelter.',
      ),
    ],
  },
  {
    slug: 'mems-108-ambulance',
    name: '108 emergency ambulance',
    category: 'transport',
    providerType: 'ambulance',
    hospitals: ['sassoon', 'kem'],
    summary: 'Free 24x7 ambulance service across Maharashtra.',
    description:
      'Maharashtra Emergency Medical Services (MEMS) runs a free ambulance service. Call 108 from any network in Maharashtra for an emergency. The service is free and works 24 hours a day.',
    phone: '108',
    whoFor: 'Anyone in a medical emergency in Maharashtra',
    timings: '24 hours, every day',
    cost: 'Free',
    costPerTrip: 0,
    source: {
      label: 'National Health Mission Maharashtra',
      url: 'https://nhm.maharashtra.gov.in/en/scheme/maharashtra-emergency-medical-services-mems-emergency-medical-service-on-call',
    },
    lastCheckedAt: checkedToday,
    isSample: false,
    reviews: [
      sampleReview(
        'Hospital social worker',
        5,
        'The number to call in an emergency. It is free and works across Maharashtra.',
      ),
    ],
  },
  {
    slug: 'kem-hospital-ambulance',
    name: 'KEM Hospital ambulance',
    category: 'transport',
    providerType: 'ambulance',
    hospitals: ['kem'],
    summary: "KEM's own ambulance numbers for urgent transport.",
    description:
      'KEM Hospital lists two ambulance numbers. Call the hospital main line if you are not sure which number to use. For a state-wide free ambulance, call 108.',
    phone: '+91 94210 18970 / +91 98509 18420',
    contactNote: 'KEM Hospital ambulance numbers',
    whoFor: 'Patients who need an ambulance to or from KEM',
    timings: 'Ask the hospital; emergency line is 24 hours',
    cost: 'Ask the hospital',
    source: {
      label: 'KEM Hospital',
      url: 'https://www.kemhospitalpune.org/',
    },
    lastCheckedAt: checkedToday,
    isSample: false,
    reviews: [
      sampleReview(
        'Hospital social worker',
        4,
        "Useful when you need the hospital's own ambulance. Ask the main line which number to call.",
      ),
    ],
  },
  {
    slug: 'sassoon-family-dormitory',
    name: 'Sassoon Family Dormitory',
    category: 'stay',
    providerType: 'government-hospital',
    hospitals: ['sassoon'],
    summary:
      'A simple dormitory for relatives who need a cheap bed near the hospital.',
    description:
      'A sample government-hospital initiative for the demo. It offers basic dormitory beds for relatives of patients admitted at Sassoon. Facilities are shared, and families should bring their own toiletries and bedding if possible. Ask at the hospital help desk before going.',
    address:
      'Sassoon General Hospital campus, Jai Prakash Narayan Road, Pune 411001',
    area: 'Agarkar Nagar',
    contactNote: 'Ask at the Sassoon help desk for the family dormitory.',
    whoFor: 'Relatives of patients admitted at Sassoon',
    timings: 'Check-in in the evening; ask at the help desk',
    cost: 'About ₹150 per night',
    costPerNight: 150,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Hospital social worker',
        4,
        'A simple dormitory for relatives who need a cheap bed close to the ward. Basic facilities, but clean.',
      ),
    ],
  },
  {
    slug: 'kem-dharamshala',
    name: 'KEM Dharamshala',
    category: 'stay',
    providerType: 'dharamshala',
    hospitals: ['kem'],
    summary:
      'A free dharamshala for families who need a place to sleep near KEM.',
    description:
      'A sample trust-run dharamshala for the demo. It offers free shared accommodation for a limited number of families, with basic beds and washing areas. Spaces are limited, so arrive early and confirm availability by phone or at the hospital help desk.',
    address: 'Near KEM Hospital, Rasta Peth, Pune 411011',
    area: 'Rasta Peth',
    contactNote: 'Ask at the KEM help desk for the dharamshala desk.',
    whoFor: 'Families of patients being treated at KEM',
    timings: 'Open in the evening; spaces are limited',
    cost: 'Free',
    costPerNight: 0,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Verified volunteer',
        4,
        'A free place to sleep for families who arrive with very little. Spaces go quickly in the evening.',
      ),
    ],
  },
  {
    slug: 'kem-family-room',
    name: 'KEM Family Room',
    category: 'stay',
    providerType: 'private-hospital',
    hospitals: ['kem'],
    summary:
      'A cheap family room run as a hospital initiative near KEM.',
    description:
      'A sample private-hospital initiative for the demo. It offers a small family room at a subsidised rate for relatives of patients at KEM. Rooms are basic and limited; confirm availability before travelling.',
    address: 'KEM Hospital campus, 489 Rasta Peth, Pune 411011',
    area: 'Rasta Peth',
    contactNote: 'Ask at the KEM help desk for the family room.',
    whoFor: 'Small families of patients at KEM',
    timings: 'Check-in after 2 pm; ask for current availability',
    cost: 'About ₹300 per night',
    costPerNight: 300,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Family caregiver',
        4,
        'A quiet room for a small family, cheaper than a hotel. Book early if you are coming for a planned admission.',
      ),
    ],
  },
  {
    slug: 'kem-annadan',
    name: 'KEM Annadan',
    category: 'food',
    providerType: 'annadan',
    hospitals: ['kem'],
    summary: 'Free meals for patients and relatives at KEM.',
    description:
      'A sample community annadan for the demo. It serves free vegetarian meals for patients and relatives at KEM. The queue moves quickly around lunchtime; ask at the hospital help desk for the current serving point.',
    address: 'KEM Hospital campus, 489 Rasta Peth, Pune 411011',
    area: 'Rasta Peth',
    whoFor: 'Patients and relatives at KEM',
    timings: 'Lunch and dinner; ask for current times',
    cost: 'Free',
    costPerMeal: 0,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Verified volunteer',
        5,
        'Free meals for patients and relatives. The queue moves quickly around lunchtime.',
      ),
    ],
  },
  {
    slug: 'sassoon-subsidised-canteen',
    name: 'Sassoon Subsidised Canteen',
    category: 'food',
    providerType: 'canteen',
    hospitals: ['sassoon'],
    summary: 'Cheap, hot meals on the Sassoon campus.',
    description:
      'A sample government-hospital canteen for the demo. It serves simple vegetarian meals at a subsidised rate for patients and relatives. It is paid food, not free, but cheaper than eating outside.',
    address:
      'Sassoon General Hospital campus, Jai Prakash Narayan Road, Pune 411001',
    area: 'Agarkar Nagar',
    whoFor: 'Patients and relatives at Sassoon',
    timings: 'Breakfast, lunch and dinner; ask for current times',
    cost: 'About ₹30 per meal',
    costPerMeal: 30,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Family caregiver',
        4,
        'Cheap, hot food on campus. Good when you do not want to leave the hospital for a meal.',
      ),
    ],
  },
  {
    slug: 'pune-station-hospital-shuttle',
    name: 'Pune Station Hospital Shuttle',
    category: 'transport',
    providerType: 'shuttle',
    hospitals: ['sassoon', 'kem'],
    summary: 'A cheap shared shuttle from Pune station to the hospitals.',
    description:
      'A sample shared shuttle for the demo. It runs between Pune railway station and the Sassoon and KEM hospital areas, with space for a small amount of luggage. It is not an ambulance; for emergencies, call 108. Confirm the pickup point and timing before you arrive.',
    area: 'Pune Station',
    contactNote: 'Ask at the station help desk for the hospital shuttle.',
    whoFor: 'Families arriving at Pune station with light luggage',
    timings: 'Morning and evening; confirm the current schedule',
    cost: 'About ₹50 per trip',
    costPerTrip: 50,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Verified volunteer',
        4,
        'A cheap shared ride from the station to the hospital. Confirm the pickup point before you arrive.',
      ),
    ],
  },
  {
    slug: 'deccan-family-dharamshala',
    name: 'Deccan Family Dharamshala',
    category: 'stay',
    providerType: 'dharamshala',
    hospitals: ['deccan'],
    summary:
      'A free dharamshala for families staying near Deccan Community Hospital.',
    description:
      'A sample dharamshala for the demo. It offers free shared accommodation for a limited number of families, with basic beds and washing areas. Spaces are limited, so arrive early and confirm availability at the hospital help desk.',
    address:
      'Deccan Community Hospital campus, Deccan Gymkhana, Pune 411004',
    area: 'Deccan Gymkhana',
    contactNote:
      'Ask at the Deccan Community Hospital help desk for the dharamshala.',
    whoFor: 'Families of patients at Deccan Community Hospital',
    timings: 'Open in the evening; spaces are limited',
    cost: 'Free',
    costPerNight: 0,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Hospital social worker',
        4,
        'A free place to sleep close to the hospital. Spaces are limited, so ask early.',
      ),
    ],
  },
  {
    slug: 'deccan-annadan',
    name: 'Deccan Community Annadan',
    category: 'food',
    providerType: 'annadan',
    hospitals: ['deccan'],
    summary:
      'Free meals for patients and relatives at Deccan Community Hospital.',
    description:
      'A sample community annadan for the demo. It serves free vegetarian meals for patients and relatives. Ask at the hospital help desk for the current serving point.',
    address:
      'Deccan Community Hospital campus, Deccan Gymkhana, Pune 411004',
    area: 'Deccan Gymkhana',
    whoFor: 'Patients and relatives at Deccan Community Hospital',
    timings: 'Lunch and dinner; ask for current times',
    cost: 'Free',
    costPerMeal: 0,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Verified volunteer',
        5,
        'Free meals for patients and relatives. Ask for the current serving point.',
      ),
    ],
  },
  {
    slug: 'deccan-hospital-shuttle',
    name: 'Deccan Hospital Shuttle',
    category: 'transport',
    providerType: 'shuttle',
    hospitals: ['deccan'],
    summary:
      'A cheap shared shuttle from Swargate to Deccan Community Hospital.',
    description:
      'A sample shared shuttle for the demo. It runs between Swargate bus station and Deccan Community Hospital, with space for a small amount of luggage. It is not an ambulance; for emergencies, call 108. Confirm the pickup point and timing before you arrive.',
    area: 'Swargate',
    contactNote: 'Ask at the Swargate help desk for the hospital shuttle.',
    whoFor: 'Families arriving at Swargate bus station with light luggage',
    timings: 'Morning and evening; confirm the current schedule',
    cost: 'About ₹40 per trip',
    costPerTrip: 40,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Verified volunteer',
        4,
        'A cheap shared ride from Swargate. Confirm the pickup point before you arrive.',
      ),
    ],
  },
  {
    slug: 'hadapsar-family-room',
    name: 'Hadapsar Family Room',
    category: 'stay',
    providerType: 'private-hospital',
    hospitals: ['hadapsar'],
    summary: 'A cheap family room at a hospital initiative in Hadapsar.',
    description:
      'A sample private-hospital initiative for the demo. It offers a small family room at a subsidised rate for relatives of patients at Hadapsar Community Hospital. Rooms are basic and limited; confirm availability before travelling.',
    address:
      'Hadapsar Community Hospital campus, Hadapsar, Pune 411028',
    area: 'Hadapsar',
    contactNote:
      'Ask at the Hadapsar Community Hospital help desk for the family room.',
    whoFor: 'Small families of patients at Hadapsar Community Hospital',
    timings: 'Check-in after 2 pm; ask for current availability',
    cost: 'About ₹250 per night',
    costPerNight: 250,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Family caregiver',
        4,
        'A quiet room for a small family, cheaper than a hotel. Confirm availability before you travel.',
      ),
    ],
  },
  {
    slug: 'hadapsar-subsidised-canteen',
    name: 'Hadapsar Subsidised Canteen',
    category: 'food',
    providerType: 'canteen',
    hospitals: ['hadapsar'],
    summary: 'Cheap, hot meals at Hadapsar Community Hospital.',
    description:
      'A sample hospital canteen for the demo. It serves simple vegetarian meals at a subsidised rate for patients and relatives. It is paid food, not free, but cheaper than eating outside.',
    address:
      'Hadapsar Community Hospital campus, Hadapsar, Pune 411028',
    area: 'Hadapsar',
    whoFor: 'Patients and relatives at Hadapsar Community Hospital',
    timings: 'Breakfast, lunch and dinner; ask for current times',
    cost: 'About ₹25 per meal',
    costPerMeal: 25,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Family caregiver',
        4,
        'Cheap, hot food on campus. Good when you do not want to leave the hospital.',
      ),
    ],
  },
  {
    slug: 'hadapsar-hospital-shuttle',
    name: 'Hadapsar Hospital Shuttle',
    category: 'transport',
    providerType: 'shuttle',
    hospitals: ['hadapsar'],
    summary:
      'A cheap shared shuttle from Hadapsar bus stop to the hospital.',
    description:
      'A sample shared shuttle for the demo. It runs between Hadapsar bus stop and Hadapsar Community Hospital, with space for a small amount of luggage. It is not an ambulance; for emergencies, call 108. Confirm the pickup point and timing before you arrive.',
    area: 'Hadapsar',
    contactNote:
      'Ask at the Hadapsar bus stop help desk for the hospital shuttle.',
    whoFor: 'Families arriving at Hadapsar bus stop with light luggage',
    timings: 'Morning and evening; confirm the current schedule',
    cost: 'About ₹30 per trip',
    costPerTrip: 30,
    source: { label: 'Sample listing for the Sahaara demo' },
    lastCheckedAt: checkedToday,
    isSample: true,
    reviews: [
      sampleReview(
        'Verified volunteer',
        4,
        'A cheap shared ride from the bus stop. Confirm the pickup point before you arrive.',
      ),
    ],
  },
];
