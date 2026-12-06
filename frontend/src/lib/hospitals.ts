import type { ListingHospital } from "./types";

export type Hospital = {
  id: ListingHospital;
  name: string;
  area: string;
  address: string;
  isSample?: boolean;
};

export const HOSPITALS: Hospital[] = [
  {
    id: "sassoon",
    name: "Sassoon General Hospital",
    area: "Agarkar Nagar",
    address: "Jai Prakash Narayan Road, Pune 411001",
  },
  {
    id: "kem",
    name: "KEM Hospital",
    area: "Rasta Peth",
    address: "489 Rasta Peth, Sardar Moodliar Road, Pune 411011",
  },
  {
    id: "deccan",
    name: "Deccan Community Hospital",
    area: "Deccan Gymkhana",
    address: "Deccan Gymkhana, Pune 411004",
    isSample: true,
  },
  {
    id: "hadapsar",
    name: "Hadapsar Community Hospital",
    area: "Hadapsar",
    address: "Hadapsar, Pune 411028",
    isSample: true,
  },
];

export function getHospital(id: string): Hospital | undefined {
  return HOSPITALS.find((hospital) => hospital.id === id);
}
