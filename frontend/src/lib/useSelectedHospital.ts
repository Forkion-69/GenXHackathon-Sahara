"use client";

import { useCallback } from "react";
import { HOSPITALS, type Hospital } from "@/lib/hospitals";
import { useStoredValue } from "@/lib/useStoredValue";

const HOSPITAL_KEY = "sahaara-hospital";

export function resolveHospitalId(value: string | null | undefined): Hospital["id"] {
  return HOSPITALS.some((item) => item.id === value)
    ? (value as Hospital["id"])
    : "sassoon";
}

export function useSelectedHospital() {
  const [savedHospital, setSavedHospital] = useStoredValue(
    HOSPITAL_KEY,
    "sassoon",
  );

  const hospitalId = resolveHospitalId(savedHospital);
  const hospital =
    HOSPITALS.find((item) => item.id === hospitalId) ?? HOSPITALS[0];

  const selectHospital = useCallback(
    (id: Hospital["id"]) => {
      setSavedHospital(id);
    },
    [setSavedHospital],
  );

  return { hospitalId, hospital, selectHospital };
}
