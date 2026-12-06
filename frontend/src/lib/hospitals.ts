import type { ListingHospital } from "./types";

export type Hospital = {
  id: ListingHospital;
  name: string;
  area: string;
  address: string;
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
];

export function getHospital(id: string): Hospital | undefined {
  return HOSPITALS.find((hospital) => hospital.id === id);
}
