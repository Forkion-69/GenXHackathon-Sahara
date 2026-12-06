import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import HospitalBrowser from "@/components/HospitalBrowser";
import { getListings } from "@/lib/api";
import { getHospital, type Hospital } from "@/lib/hospitals";
import type { Listing } from "@/lib/types";

type PageProps = { params: Promise<{ hospital: string }> };

export default function HospitalPage({ params }: PageProps) {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        <span aria-hidden="true">←</span> Both hospitals
      </Link>

      <Suspense fallback={<HospitalSkeleton />}>
        <HospitalContent params={params} />
      </Suspense>

      <footer className="mt-12 border-t border-mist pt-6 text-sm leading-relaxed text-ink/70">
        Sahaara only shares information. We don&apos;t run these services, so
        please call or visit each place to confirm before you go.
      </footer>
    </main>
  );
}

async function HospitalContent({ params }: PageProps) {
  const { hospital: hospitalId } = await params;
  const hospital = getHospital(hospitalId);

  if (!hospital) {
    notFound();
  }

  let listings: Listing[] | null = null;
  try {
    listings = await getListings(hospital.id);
  } catch {
    listings = null;
  }

  return (
    <div className="mt-6">
      <HospitalHeader hospital={hospital} />

      <div className="mt-8">
        {listings ? (
          <HospitalBrowser listings={listings} />
        ) : (
          <ListingsError hospital={hospital} />
        )}
      </div>
    </div>
  );
}

function HospitalHeader({ hospital }: { hospital: Hospital }) {
  return (
    <header>
      <p className="text-sm font-semibold uppercase tracking-wide text-teal">
        Support near
      </p>
      <h1 className="mt-1 text-4xl font-black tracking-tight sm:text-5xl">
        {hospital.name}
      </h1>
      <p className="mt-2 text-base text-ink/70">{hospital.address}</p>
      <p className="mt-4 max-w-prose text-lg leading-relaxed">
        Places to stay, food and transport that already exist around this
        hospital.
      </p>
    </header>
  );
}

function ListingsError({ hospital }: { hospital: Hospital }) {
  return (
    <div className="rounded-2xl border border-marigold bg-white p-6">
      <h2 className="text-xl font-bold">We couldn&apos;t load the listings</h2>
      <p className="mt-2 leading-relaxed text-ink/80">
        The listings service may be offline. Please try again in a moment.
      </p>
      <Link
        href={`/hospitals/${hospital.id}`}
        className="mt-4 inline-flex rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal/90 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        Try again
      </Link>
    </div>
  );
}

function HospitalSkeleton() {
  return (
    <div role="status" className="mt-6">
      <span className="sr-only">Loading support listings…</span>
      <div className="animate-pulse" aria-hidden="true">
        <div className="h-4 w-28 rounded bg-mist" />
        <div className="mt-3 h-10 w-3/4 rounded bg-mist" />
        <div className="mt-3 h-4 w-1/2 rounded bg-mist" />
        <div className="mt-6 h-16 rounded-2xl bg-mist" />
        <div className="mt-8 h-6 w-40 rounded bg-mist" />
        <div className="mt-4 flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4].map((item) => (
            <div key={item} className="h-10 w-24 rounded-full bg-mist" />
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-52 rounded-2xl bg-mist" />
          ))}
        </div>
      </div>
    </div>
  );
}
