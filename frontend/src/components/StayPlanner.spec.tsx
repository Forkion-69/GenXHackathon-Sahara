import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as api from "@/lib/api";
import type { Listing } from "@/lib/types";
import StayPlanner from "./StayPlanner";

const LISTINGS: Listing[] = [
  {
    slug: "sassoon-dorm",
    name: "Sassoon Family Dormitory",
    category: "stay",
    providerType: "dharamshala",
    hospitals: ["sassoon"],
    summary: "Affordable stay",
    description: "Details",
    cost: "₹150 / night",
    costPerNight: 150,
    source: { label: "Sample" },
    lastCheckedAt: "2026-12-06T00:00:00.000Z",
    reviews: [],
    isSample: true,
  },
  {
    slug: "sassoon-canteen",
    name: "Sassoon Canteen",
    category: "food",
    providerType: "canteen",
    hospitals: ["sassoon"],
    summary: "Warm meals",
    description: "Details",
    whoFor: "Patients and relatives",
    cost: "₹30 / meal",
    costPerMeal: 30,
    source: { label: "Sample" },
    lastCheckedAt: "2026-12-06T00:00:00.000Z",
    reviews: [],
    isSample: true,
  },
  {
    slug: "station-shuttle",
    name: "Pune Station Shuttle",
    category: "transport",
    providerType: "shuttle",
    hospitals: ["sassoon"],
    summary: "Shared shuttle",
    description: "Details",
    cost: "₹50 / trip",
    costPerTrip: 50,
    source: { label: "Sample" },
    lastCheckedAt: "2026-12-06T00:00:00.000Z",
    reviews: [],
    isSample: true,
  },
];

describe("StayPlanner", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, "", "/plan");
  });

  it("shows an accessible alert on invalid trip values", () => {
    render(<StayPlanner listings={LISTINGS} initialHospital="sassoon" />);

    fireEvent.change(screen.getByLabelText("Nights"), {
      target: { value: "0" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Estimate my stay" }));

    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent(
      "Nights must be a whole number between 1 and 60.",
    );
  });

  it("submits valid estimate request and displays breakdown", async () => {
    const spy = vi.spyOn(api, "estimateStay").mockResolvedValue({
      hospital: "sassoon",
      nights: 3,
      people: 2,
      mealsPerDay: 3,
      trips: 2,
      currency: "INR",
      total: 1090,
      pricedLineCount: 3,
      unpricedLineCount: 0,
      notes: ["This is an estimate, not a quote."],
      lines: [
        {
          category: "stay",
          listing: {
            slug: "sassoon-dorm",
            name: "Sassoon Family Dormitory",
            providerType: "dharamshala",
            isSample: true,
          },
          rate: 150,
          rateUnit: "night",
          quantity: 3,
          total: 450,
          priced: true,
        },
      ],
    });

    render(<StayPlanner listings={LISTINGS} initialHospital="sassoon" />);
    fireEvent.click(screen.getByRole("button", { name: "Estimate my stay" }));

    await waitFor(() => {
      expect(screen.getByText("₹1,090")).toBeInTheDocument();
    });
    expect(spy).toHaveBeenCalledTimes(1);
  });
});
