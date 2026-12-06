import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import {
  BackToHospitalsLink,
  ServiceErrorCard,
} from "@/components/PageFeedback";
import { getListing } from "@/lib/api";
import {
  CATEGORY_BADGE_STYLES,
  categoryLabel,
} from "@/lib/categories";
import { formatDate } from "@/lib/dates";
import { getHospital, type Hospital } from "@/lib/hospitals";
import type { Listing } from "@/lib/types";

type PageProps = { params: Promise<{ slug: string }> };

export default function ListingPage({ params }: PageProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-8 sm:py-14">
      <BackToHospitalsLink />

      <Suspense fallback={<ListingSkeleton />}>
        <ListingContent params={params} />
      </Suspense>
    </main>
  );
}

async function ListingContent({ params }: PageProps) {
  const { slug } = await params;

  let listing: Listing | null = null;
  try {
    listing = await getListing(slug);
  } catch {
    return (
      <ServiceErrorCard
        title="We couldn't load this listing"
        retryHref={`/listings/${slug}`}
        headingLevel="h1"
      />
    );
  }

  if (!listing) {
    notFound();
  }

  return <ListingDetail listing={listing} />;
}

function ListingDetail({ listing }: { listing: Listing }) {
  const hospitals = listing.hospitals
    .map((id) => getHospital(id))
    .filter((hospital): hospital is Hospital => Boolean(hospital));

  const phoneNumbers = (listing.phone ?? "")
    .split("/")
    .map((number) => number.trim())
    .filter(Boolean);

  return (
    <article className="mt-6">
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${CATEGORY_BADGE_STYLES[listing.category]}`}
          >
            {categoryLabel(listing.category)}
          </span>
          {listing.isSample && (
            <span className="inline-flex rounded-full bg-saffron/15 px-3 py-1 text-xs font-semibold text-ink">
              Demo listing
            </span>
          )}
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
          {listing.name}
        </h1>
        <p className="mt-3 max-w-prose text-lg leading-relaxed text-ink">
          {listing.summary}
        </p>
        <p className="mt-4 text-lg font-bold text-link">
          {listing.cost ?? "Ask the provider for current costs"}
        </p>

        {hospitals.length > 0 && (
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Near{" "}
            {hospitals.map((hospital, index) => (
              <span key={hospital.id}>
                {index > 0 && " and "}
                <Link
                  href={`/hospitals/${hospital.id}`}
                  className="inline-flex min-h-11 items-center font-semibold text-link hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {hospital.name}
                </Link>
              </span>
            ))}
          </p>
        )}
      </header>

      <section className="mt-8" aria-labelledby="details-heading">
        <h2 id="details-heading" className="text-xl font-bold">
          Practical details
        </h2>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {listing.address && (
            <DetailItem label="Address">
              <span>{listing.address}</span>
              <br />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.address)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-link hover:underline"
              >
                Open in Maps
              </a>
            </DetailItem>
          )}
          {listing.area && (
            <DetailItem label="Area">{listing.area}</DetailItem>
          )}
          {listing.whoFor && (
            <DetailItem label="Who it's for">{listing.whoFor}</DetailItem>
          )}
          {listing.timings && (
            <DetailItem label="Timings">{listing.timings}</DetailItem>
          )}
          {phoneNumbers.length > 0 && (
            <DetailItem label="Phone">
              <span className="flex flex-col gap-1">
                {phoneNumbers.map((number) => (
                  <a
                    key={number}
                    href={`tel:${number.replace(/[^\d+]/g, "")}`}
                    className="inline-flex min-h-11 items-center font-semibold text-link hover:underline"
                  >
                    {number}
                  </a>
                ))}
              </span>
            </DetailItem>
          )}
          {listing.email && (
            <DetailItem label="Email">
              <a
                href={`mailto:${listing.email}`}
                className="inline-flex min-h-11 items-center break-all font-semibold text-link hover:underline"
              >
                {listing.email}
              </a>
            </DetailItem>
          )}
          {listing.website && (
            <DetailItem label="Website">
              <a
                href={listing.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-link hover:underline"
              >
                Visit website
              </a>
            </DetailItem>
          )}
        </dl>
        {listing.contactNote && (
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {listing.contactNote}
          </p>
        )}
      </section>

      <section className="mt-8" aria-labelledby="about-heading">
        <h2 id="about-heading" className="text-xl font-bold">
          About this place
        </h2>
        <p className="mt-2 max-w-prose text-base leading-relaxed text-ink">
          {listing.description}
        </p>
      </section>

      <section className="mt-8" aria-labelledby="reviews-heading">
        <h2 id="reviews-heading" className="text-xl font-bold">
          What people say
        </h2>
        {listing.reviews.length === 0 ? (
          <p className="mt-2 text-base text-muted">
            No feedback has been added yet.
          </p>
        ) : (
          <ul className="mt-3 grid gap-3">
            {listing.reviews.map((review, index) => {
              const rating = Math.max(0, Math.min(5, Math.round(review.rating)));

              return (
                <li
                  key={`${review.authorRole}-${review.date}-${index}`}
                  className="rounded-2xl border border-line bg-surface p-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span aria-hidden="true" className="text-saffron">
                      {"★".repeat(rating)}
                      {"☆".repeat(5 - rating)}
                    </span>
                    <span className="sr-only">{rating} out of 5</span>
                    <span className="text-sm font-semibold">
                      {review.authorRole}
                    </span>
                    {review.isSample && (
                      <span className="rounded-full bg-chip px-2.5 py-0.5 text-xs font-semibold text-muted">
                        Sample feedback
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-base leading-relaxed text-ink">
                    {review.text}
                  </p>
                  <p className="mt-2 text-xs text-muted">
                    {formatDate(review.date)}
                    {review.source ? ` · ${review.source}` : ""}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section
        className="mt-8 rounded-2xl border border-line bg-surface p-5"
        aria-labelledby="source-heading"
      >
        <h2 id="source-heading" className="text-lg font-bold">
          Where this information comes from
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink">
          Source:{" "}
          {listing.source.url ? (
            <a
              href={listing.source.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-link hover:underline"
            >
              {listing.source.label}
            </a>
          ) : (
            listing.source.label
          )}
        </p>
        <p className="mt-1 text-sm text-muted">
          Last checked {formatDate(listing.lastCheckedAt)}
        </p>
        {listing.isSample && (
          <p className="mt-3 text-sm leading-relaxed text-muted">
            This is sample data for the Sahaara demo. It is not a verified
            provider.
          </p>
        )}
      </section>
    </article>
  );
}

function DetailItem({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 break-words rounded-xl border border-line/60 bg-surface p-3.5">
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </dt>
      <dd className="mt-1 text-sm leading-relaxed text-ink">{children}</dd>
    </div>
  );
}

function ListingSkeleton() {
  return (
    <div role="status" className="mt-6">
      <span className="sr-only">Loading listing…</span>
      <div className="animate-pulse" aria-hidden="true">
        <div className="h-6 w-24 rounded bg-chip" />
        <div className="mt-3 h-12 w-3/4 rounded bg-chip" />
        <div className="mt-3 h-5 w-full rounded bg-chip" />
        <div className="mt-2 h-5 w-2/3 rounded bg-chip" />
        <div className="mt-8 h-40 rounded-2xl bg-chip" />
        <div className="mt-8 h-32 rounded-2xl bg-chip" />
      </div>
    </div>
  );
}
