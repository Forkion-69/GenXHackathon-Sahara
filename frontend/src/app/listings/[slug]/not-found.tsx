import Link from "next/link";

export default function ListingNotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-8 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-link">
        Listing not found
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        We couldn&apos;t find that place.
      </h1>
      <p className="mt-3 max-w-prose text-lg leading-relaxed text-muted">
        It may have been removed, or the link may be wrong. Go back to the
        hospital pages to see what is listed.
      </p>
      <Link href="/" className="btn-primary mt-6 w-full sm:w-auto">
        Back to all hospitals
      </Link>
    </main>
  );
}
