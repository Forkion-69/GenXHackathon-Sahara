import Link from "next/link";
import { HOSPITALS } from "@/lib/hospitals";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6 py-12 sm:py-20">
      <header>
        <p className="text-xl font-medium">
          <span lang="hi">नमस्कार</span>, welcome to
        </p>
        <h1 className="mt-2 text-6xl font-black tracking-tight text-teal sm:text-8xl">
          Sahaara
        </h1>
        <p lang="hi" className="mt-1 text-2xl font-semibold text-ink/70">
          सहारा
        </p>
        <p className="mt-8 text-2xl font-semibold leading-snug sm:text-3xl">
          Coming to Pune for treatment? You don&apos;t have to work everything
          out alone.
        </p>
        <p className="mt-4 max-w-prose text-lg leading-relaxed">
          We bring together the help that already exists around your hospital,
          so you can spend your time and energy on your family&apos;s care.
        </p>
      </header>

      <section
        className="mt-10 rounded-3xl bg-marigold/20 p-6 sm:p-8"
        aria-labelledby="choose-hospital"
      >
        <h2 id="choose-hospital" className="text-xl font-semibold">
          Which hospital are you going to?
        </h2>
        <p className="mt-1 text-base text-ink/80">
          Choose a hospital to see places to stay, food and transport nearby.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {HOSPITALS.map((hospital) => (
            <Link
              key={hospital.id}
              href={`/hospitals/${hospital.id}`}
              className="group flex flex-col rounded-2xl bg-white p-5 transition-shadow hover:shadow-md focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              <span className="text-sm font-semibold uppercase tracking-wide text-teal">
                {hospital.area}
              </span>
              <span className="mt-1 flex flex-wrap items-center gap-2 text-xl font-bold leading-tight">
                {hospital.name}
                {hospital.isSample && (
                  <span className="rounded-full bg-marigold/30 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-ink/70">
                    Demo
                  </span>
                )}
              </span>
              <span className="mt-1 text-sm text-ink/70">
                {hospital.address}
              </span>
              <span className="mt-auto pt-4 text-sm font-semibold text-teal">
                See support nearby <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="mt-auto max-w-prose pt-12 text-sm leading-relaxed text-ink/70">
        Sahaara only shares information. We don&apos;t run these services
        ourselves, so please call or visit each place to confirm before you go.
      </footer>
    </main>
  );
}
