import type { ListingCategory } from "./types";

export const CATEGORIES: { id: ListingCategory; label: string }[] = [
  { id: "stay", label: "Stay" },
  { id: "food", label: "Food" },
  { id: "transport", label: "Transport" },
];

export const CATEGORY_BADGE_STYLES: Record<ListingCategory, string> = {
  stay: "bg-teal/10 text-teal",
  food: "bg-marigold/30 text-ink",
  transport: "bg-ink/10 text-ink",
};

export function categoryLabel(id: ListingCategory): string {
  return CATEGORIES.find((category) => category.id === id)?.label ?? id;
}
