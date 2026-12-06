import Link from "next/link";
import {
  CATEGORY_BADGE_STYLES,
  categoryLabel,
} from "@/lib/categories";
import { formatDate } from "@/lib/dates";
import type { Listing } from "@/lib/types";
import { Icon } from "./icons";

export default function ListingCard({ listing }: { listing: Listing }) {
  const meta = [listing.area, listing.cost].filter(Boolean).join(" · ");

  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${CATEGORY_BADGE_STYLES[listing.category]}`}
        >
          {categoryLabel(listing.category)}
        </span>
        {listing.isSample && (
          <span className="rounded-full bg-chip px-2.5 py-0.5 text-[0.7rem] font-semibold text-muted">
            Demo
          </span>
        )}
      </div>

      <h3 className="mt-3 text-xl font-bold leading-tight text-ink">
        {listing.name}
      </h3>
      <p className="mt-2 text-base leading-relaxed text-ink">
        {listing.summary}
      </p>
      {meta && <p className="mt-3 text-sm font-medium text-muted">{meta}</p>}

      <div className="mt-auto pt-4">
        <p className="text-xs leading-relaxed text-muted">
          Source: {listing.source.label}
          <br />
          Last checked {formatDate(listing.lastCheckedAt)}
        </p>
        <Link
          href={`/listings/${listing.slug}`}
          aria-label={`View details for ${listing.name}`}
          className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-link hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          View details
          <Icon name="arrow-right" className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
