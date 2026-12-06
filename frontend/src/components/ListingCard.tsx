import { categoryLabel } from "@/lib/categories";
import type { Listing, ListingCategory } from "@/lib/types";

const badgeStyles: Record<ListingCategory, string> = {
  stay: "bg-teal/10 text-teal",
  food: "bg-marigold/30 text-ink",
  transport: "bg-ink/10 text-ink",
};

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(value: string): string {
  return dateFormatter.format(new Date(value));
}

export default function ListingCard({ listing }: { listing: Listing }) {
  const meta = [listing.area, listing.cost].filter(Boolean).join(" · ");

  return (
    <article className="flex h-full flex-col rounded-2xl border border-mist bg-white p-5">
      <span
        className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${badgeStyles[listing.category]}`}
      >
        {categoryLabel(listing.category)}
      </span>
      <h3 className="mt-3 text-xl font-bold leading-tight">{listing.name}</h3>
      <p className="mt-2 text-base leading-relaxed text-ink/80">
        {listing.summary}
      </p>
      {meta && (
        <p className="mt-3 text-sm font-medium text-ink/70">{meta}</p>
      )}
      <p className="mt-auto pt-4 text-xs leading-relaxed text-ink/70">
        Source: {listing.source.label}
        <br />
        Last checked {formatDate(listing.lastCheckedAt)}
      </p>
    </article>
  );
}
