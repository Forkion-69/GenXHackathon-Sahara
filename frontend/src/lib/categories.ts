import type { ListingCategory } from "./types";

export const CATEGORIES: { id: ListingCategory; label: string }[] = [
  { id: "stay", label: "Stay" },
  { id: "food", label: "Food" },
  { id: "transport", label: "Transport" },
];

export function categoryLabel(id: ListingCategory): string {
  return CATEGORIES.find((category) => category.id === id)?.label ?? id;
}
