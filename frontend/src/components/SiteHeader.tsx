"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import BrandMark from "./BrandMark";
import { Icon } from "./icons";
import { useLocale } from "./LocaleProvider";
import { SiteNav, SiteNavFallback } from "./SiteNav";
import ThemeToggle from "./ThemeToggle";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/lib/i18n";

const TOP_REVEAL_Y = 48;
const HIDE_AFTER_Y = 72;
const SCROLL_DELTA_THRESHOLD = 6;

export default function SiteHeader() {
  const { locale, setLocale, t } = useLocale();
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    function handleScroll() {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollY.current;
      lastScrollY.current = currentY;

      if (currentY <= TOP_REVEAL_Y) {
        setVisible(true);
        return;
      }

      if (delta > SCROLL_DELTA_THRESHOLD && currentY > HIDE_AFTER_Y) {
        setVisible(false);
      } else if (delta < -SCROLL_DELTA_THRESHOLD) {
        setVisible(true);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      onFocusCapture={() => setVisible(true)}
      className={`sticky top-0 z-40 border-b border-line/80 bg-canvas/95 backdrop-blur-md transition-transform duration-300 ease-out ${
        visible
          ? "translate-y-0"
          : "-translate-y-full pointer-events-none"
      }`}
    >
      <div className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:gap-3 sm:px-8 sm:py-2.5">
        <Link
          href="/"
          className="group flex min-h-11 shrink-0 items-center gap-2 rounded-xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary sm:gap-2.5"
          aria-label="Sahaara home"
        >
          <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:-rotate-6 sm:h-9 sm:w-9" />
          <span className="flex flex-col justify-center leading-none">
            <span className="font-display text-[1.45rem] font-semibold tracking-tight text-primary sm:text-[1.65rem]">
              Sahaara
            </span>
            <span className="mt-1 hidden text-[0.68rem] font-medium leading-tight text-muted xl:block">
              {t("brand.tagline")}
            </span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <label className="relative inline-flex items-center">
            <span className="sr-only">{t("nav.language")}</span>
            <Icon
              name="globe"
              className="pointer-events-none absolute left-2.5 h-4 w-4 text-muted sm:left-3"
            />
            <select
              aria-label={t("nav.language")}
              value={locale}
              onChange={(event) => setLocale(event.target.value as Locale)}
              className="h-11 w-[6.2rem] appearance-none rounded-full border border-line bg-surface pl-8 pr-6 text-xs font-semibold text-ink transition-colors hover:border-primary/50 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-[7.4rem] sm:pl-9 sm:pr-7 sm:text-sm"
            >
              {LOCALES.map((code) => (
                <option key={code} value={code}>
                  {LOCALE_LABELS[code]}
                </option>
              ))}
            </select>
            <Icon
              name="chevron-down"
              className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-muted sm:right-2.5"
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
