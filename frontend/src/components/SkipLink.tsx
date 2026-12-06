"use client";

import { useLocale } from "./LocaleProvider";

export default function SkipLink() {
  const { t } = useLocale();

  return (
    <a href="#main" className="skip-link">
      {t("skip")}
    </a>
  );
}
