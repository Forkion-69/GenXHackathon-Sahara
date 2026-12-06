"use client";

import BrandMark from "./BrandMark";
import { Icon } from "./icons";
import { useLocale } from "./LocaleProvider";

export default function SiteFooter() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between lg:pb-24">
        <div className="max-w-md">
          <div className="flex items-center gap-2">
            <BrandMark className="h-7 w-7" />
            <span className="font-display text-xl font-semibold tracking-tight text-primary">
              Sahaara
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t("footer.note")}
          </p>
        </div>
        <div className="max-w-sm text-sm leading-relaxed text-muted md:text-right">
          <p>{t("footer.source")}</p>
          <p className="mt-2 inline-flex items-start gap-1.5 md:justify-end">
            <Icon
              name="heart"
              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
            />
            {t("footer.made")}
          </p>
        </div>
      </div>
    </footer>
  );
}
