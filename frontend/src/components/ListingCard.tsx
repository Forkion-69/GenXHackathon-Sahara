import Link from "next/link";
import {
  CATEGORY_BADGE_STYLES,
  categoryLabel,
} from "@/lib/categories";
import { formatDate } from "@/lib/dates";
import type { Listing } from "@/lib/types";

export default function ListingCard({ listing }: { listing: Listing }) {
  const meta = [listing.area, listing.cost].filter(Boolean).join(" · ");

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5">
      <span
        className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${CATEGORY_BADGE_STYLES[listing.category]}`}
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
      <div className="mt-auto pt-4">
        <p className="text-xs leading-relaxed text-ink/70">
          Source: {listing.source.label}
          <br />
          Last checked {formatDate(listing.lastCheckedAt)}
        </p>
        <Link
          href={`/listings/${listing.slug}`}
          aria-label={`View details for ${listing.name}`}
          className="mt-3 inline-flex text-sm font-semibold text-link hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          View details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
