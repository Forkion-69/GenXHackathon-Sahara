import type { ListingCategory } from "./types";

export const CATEGORIES: { id: ListingCategory; label: string }[] = [
  { id: "stay", label: "Stay" },
  { id: "food", label: "Food" },
  { id: "transport", label: "Transport" },
];

export const CATEGORY_BADGE_STYLES: Record<ListingCategory, string> = {
  stay: "bg-primary/10 text-link",
  food: "bg-food/10 text-food",
  transport: "bg-transport/10 text-transport",
};

export function categoryLabel(id: ListingCategory): string {
  return CATEGORIES.find((category) => category.id === id)?.label ?? id;
}
