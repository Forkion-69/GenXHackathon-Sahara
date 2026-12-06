import Link from "next/link";

export default function ListingNotFound() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal">
        Listing not found
      </p>
      <h1 className="mt-2 text-4xl font-black tracking-tight">
        We couldn&apos;t find that place.
      </h1>
      <p className="mt-3 max-w-prose text-lg leading-relaxed text-ink/80">
        It may have been removed, or the link may be wrong. Go back to the
        hospital pages to see what is listed.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal/90 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        Back to all hospitals
      </Link>
    </main>
  );
}
