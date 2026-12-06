"use client";

import Link from "next/link";
import { Suspense } from "react";
import BrandMark from "./BrandMark";
import { Icon } from "./icons";
import { useLocale } from "./LocaleProvider";
import { SiteNav, SiteNavFallback } from "./SiteNav";
import ThemeToggle from "./ThemeToggle";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/lib/i18n";

export default function SiteHeader() {
  const { locale, setLocale, t } = useLocale();

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas">
      <div className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 py-2.5 sm:px-8">
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-2.5 rounded-xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary"
          aria-label="Sahaara home"
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.65rem] font-semibold tracking-tight text-primary">
              Sahaara
            </span>
            <span className="mt-1 hidden text-[0.68rem] font-medium leading-tight text-muted xl:block">
              {t("brand.tagline")}
            </span>
          </span>
        </Link>

        <Suspense fallback={<SiteNavFallback variant="desktop" />}>
          <SiteNav variant="desktop" />
        </Suspense>

        <div className="flex items-center gap-2">
          <label className="relative inline-flex items-center">
            <span className="sr-only">{t("nav.language")}</span>
            <Icon
              name="globe"
              className="pointer-events-none absolute left-3 h-4 w-4 text-muted"
            />
            <select
              value={locale}
              onChange={(event) => setLocale(event.target.value as Locale)}
              className="h-11 w-[6.6rem] appearance-none rounded-full border border-line bg-surface pl-9 pr-7 text-sm font-semibold text-ink transition-colors hover:border-primary/50 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-[7.4rem]"
            >
              {LOCALES.map((code) => (
                <option key={code} value={code}>
                  {LOCALE_LABELS[code]}
                </option>
              ))}
            </select>
            <Icon
              name="chevron-down"
              className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-muted"
            />
          </label>
          <ThemeToggle />
        </div>
      </div>

      <div className="lg:hidden">
        <Suspense fallback={<SiteNavFallback variant="mobile" />}>
          <SiteNav variant="mobile" />
        </Suspense>
      </div>
    </header>
  );
}
