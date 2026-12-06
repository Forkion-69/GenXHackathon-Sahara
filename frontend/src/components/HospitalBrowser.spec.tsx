import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import HospitalBrowser from "./HospitalBrowser";
import type { Listing } from "@/lib/types";

let mockNeed: string | null = null;

vi.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: (key: string) => (key === "need" ? mockNeed : null),
  }),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const SAMPLE_LISTINGS: Listing[] = [
  {
    slug: "sassoon-dorm",
    name: "Sassoon Family Dormitory",
    category: "stay",
    providerType: "dharamshala",
    hospitals: ["sassoon"],
    summary: "Affordable stay",
    description: "Details",
    area: "Agarkar Nagar",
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
    area: "Campus",
    cost: "₹30 / meal",
    costPerMeal: 30,
    source: { label: "Sample" },
    lastCheckedAt: "2026-12-06T00:00:00.000Z",
    reviews: [],
    isSample: true,
  },
];

describe("HospitalBrowser", () => {
  beforeEach(() => {
    mockNeed = null;
    window.history.replaceState(null, "", "/hospitals/sassoon");
  });

  it("filters listings by category and updates aria-pressed and URL", () => {
    render(<HospitalBrowser listings={SAMPLE_LISTINGS} />);

    expect(screen.getByText("2 listings")).toBeInTheDocument();

    const transportButton = screen.getByRole("button", {
      name: /Transport/i,
    });
    expect(transportButton).toBeDisabled();

    const foodButton = screen.getByRole("button", { name: /Food/i });
    fireEvent.click(foodButton);

    expect(foodButton).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("1 listing")).toBeInTheDocument();
    expect(screen.getByText("Sassoon Canteen")).toBeInTheDocument();
    expect(
      screen.queryByText("Sassoon Family Dormitory"),
    ).not.toBeInTheDocument();
    expect(window.location.search).toBe("?need=food");
  });

  it("renders empty state gracefully", () => {
    render(<HospitalBrowser listings={[]} />);
    expect(screen.getByText("No listings yet")).toBeInTheDocument();
  });
});
