import Link from "next/link";
import { Icon } from "./icons";

export function BackToHospitalsLink() {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-link hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <Icon name="arrow-left" className="h-4 w-4" />
      All hospitals
    </Link>
  );
}

export function ServiceErrorCard({
  title,
  retryHref,
  headingLevel = "h2",
}: {
  title: string;
  retryHref: string;
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;

  return (
    <div
      role="alert"
      className="mt-6 rounded-2xl border border-saffron bg-surface p-5 sm:p-6"
    >
      <Heading className="font-display text-xl font-semibold text-ink sm:text-2xl">
        {title}
      </Heading>
      <p className="mt-2 leading-relaxed text-muted">
        The listings service may be waking up or offline. Please try again in a
        moment.
      </p>
      <Link href={retryHref} className="btn-primary mt-4 w-full sm:w-auto">
        Try again
      </Link>
    </div>
  );
}
