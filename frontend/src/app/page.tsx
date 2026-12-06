"use client";

import Link from "next/link";
import HeroScene from "@/components/HeroScene";
import { Icon, type IconName } from "@/components/icons";
import { useLocale } from "@/components/LocaleProvider";
import { HOSPITALS, type Hospital } from "@/lib/hospitals";
import type { MessageKey } from "@/lib/i18n";
import { useStoredValue } from "@/lib/useStoredValue";

const HOSPITAL_KEY = "sahaara-hospital";

type NeedTile = {
  id: string;
  icon: IconName;
  title: MessageKey;
  sub: MessageKey;
  accent: string;
  wash: string;
  border: string;
  href: (hospital: Hospital["id"]) => string;
};

const NEED_TILES: NeedTile[] = [
  {
    id: "stay",
    icon: "bed",
    title: "home.needStay",
    sub: "home.needStaySub",
    accent: "text-stay",
    wash: "bg-stay/10",
    border: "hover:border-stay/40",
    href: (hospital) => `/hospitals/${hospital}?need=stay`,
  },
  {
    id: "food",
    icon: "bowl",
    title: "home.needFood",
    sub: "home.needFoodSub",
    accent: "text-food",
    wash: "bg-food/10",
    border: "hover:border-food/40",
    href: (hospital) => `/hospitals/${hospital}?need=food`,
  },
  {
    id: "transport",
    icon: "bus",
    title: "home.needTransport",
    sub: "home.needTransportSub",
    accent: "text-transport",
    wash: "bg-transport/10",
    border: "hover:border-transport/40",
    href: (hospital) => `/hospitals/${hospital}?need=transport`,
  },
  {
    id: "costs",
    icon: "wallet",
    title: "home.needCosts",
    sub: "home.needCostsSub",
    accent: "text-costs",
    wash: "bg-costs/10",
    border: "hover:border-costs/40",
    href: (hospital) => `/plan?hospital=${hospital}`,
  },
];

export default function Home() {
  const { t } = useLocale();
  const [savedHospital, setSavedHospital] = useStoredValue(
    HOSPITAL_KEY,
    "sassoon",
  );
  const hospitalId: Hospital["id"] = HOSPITALS.some(
    (item) => item.id === savedHospital,
  )
    ? (savedHospital as Hospital["id"])
    : "sassoon";

  function chooseHospital(id: Hospital["id"]) {
    setSavedHospital(id);
  }

  const hospital =
    HOSPITALS.find((item) => item.id === hospitalId) ?? HOSPITALS[0];

  return (
    <main>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-primary-soft/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sage/15 blur-3xl"
        />

        <div className="container-page relative grid gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-20">
          <div className="animate-fade-up">
            <p className="eyebrow">
              <Icon name="sparkle" className="h-4 w-4" />
              {t("home.eyebrow")}
            </p>
            <h1 className="mt-4 max-w-[13ch] text-balance font-display text-[2.9rem] leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.35rem]">
              {t("home.title")}
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
              {t("home.lede")}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="#choose" className="btn-primary">
                {t("home.chooseCta")}
                <Icon name="arrow-down" className="h-4 w-4" />
              </Link>
              <Link href="/journey" className="btn-secondary">
                {t("home.journeyCta")}
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-muted">
              <Icon
                name="info"
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              />
              {t("home.trustShort")}
            </p>
          </div>

          <div className="relative animate-fade-up-late">
            <div className="glass rounded-[2rem] p-2.5 shadow-[0_30px_80px_-42px_rgba(59,29,20,0.55)]">
              <HeroScene className="h-auto w-full rounded-[1.55rem]" />
            </div>
            <div className="absolute -bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink shadow-sm sm:left-6">
              <span className="h-2 w-2 rounded-full bg-done" />
              {t("home.rhythm")}
            </div>
          </div>
        </div>
      </section>

      <section id="choose" className="container-page scroll-mt-36 pb-14">
        <div className="rounded-[2rem] border border-line bg-surface p-5 shadow-sm sm:p-8">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chip text-xs font-bold text-ink">
              01
            </span>
            <div>
              <h2 className="text-balance font-display text-2xl leading-tight sm:text-3xl">
                {t("home.hospitalQuestion")}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
                {t("home.hospitalHelp")}
              </p>
            </div>
          </div>

          <div
            className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            role="group"
            aria-label={t("home.hospitalQuestion")}
          >
            {HOSPITALS.map((item) => {
              const selected = item.id === hospitalId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => chooseHospital(item.id)}
                  aria-pressed={selected}
                  className={`group relative flex min-h-[8.25rem] flex-col rounded-[1.35rem] border p-4 text-left transition-all duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    selected
                      ? "border-primary bg-surface-raised shadow-[0_14px_34px_-24px_rgba(59,29,20,0.6)] sm:scale-[1.015]"
                      : "border-line bg-canvas/45 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-raised"
                  }`}
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-muted">
                      {item.area}
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
                        selected
                          ? "bg-primary text-on-primary"
                          : "border border-line-strong text-transparent"
                      }`}
                    >
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </span>
                  </span>
                  <span className="mt-2 font-display text-xl leading-[1.1] text-ink">
                    {item.name}
                  </span>
                  <span className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                    {item.isSample ? (
                      <span className="rounded-full bg-chip px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-muted">
                        {t("home.demo")}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-muted">
                        {selected ? t("home.selected") : item.shortName}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 border-t border-line pt-7">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chip text-xs font-bold text-ink">
                02
              </span>
              <div>
                <h2 className="text-balance font-display text-2xl leading-tight sm:text-3xl">
                  {t("home.needsTitle")}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
                  {t("home.needsHelp")}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {NEED_TILES.map((tile) => (
                <Link
                  key={tile.id}
                  href={tile.href(hospitalId)}
                  className={`group flex min-h-[9.5rem] flex-col rounded-[1.35rem] border border-line bg-canvas/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-surface-raised hover:shadow-[0_18px_34px_-26px_rgba(59,29,20,0.65)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-[10.5rem] sm:p-5 ${tile.border}`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tile.wash} ${tile.accent} transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110`}
                  >
                    <Icon name={tile.icon} className="h-5 w-5" />
                  </span>
                  <span className="mt-3 font-display text-lg leading-tight text-ink sm:text-xl">
                    {t(tile.title)}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {t(tile.sub)}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-auto flex items-center gap-1.5 pt-3 text-xs font-semibold ${tile.accent}`}
                  >
                    <Icon
                      name="arrow-right"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-sm text-muted">
                <Icon name="pin" className="h-4 w-4 text-primary" />
                {t("home.selected")}:{" "}
                <span className="font-semibold text-ink">{hospital.name}</span>
              </p>
              <Link
                href={`/hospitals/${hospital.id}`}
                className="btn-primary w-full sm:w-auto"
              >
                {t("home.cta", { hospital: hospital.shortName })}
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-8 text-on-primary sm:px-10 sm:py-10">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 220"
            className="pointer-events-none absolute -right-8 -top-6 h-[120%] w-auto opacity-20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="300" cy="80" r="62" strokeDasharray="4 10" />
            <circle cx="300" cy="80" r="104" strokeDasharray="4 12" />
            <path d="M80 210c60-70 130-96 220-130" strokeDasharray="2 10" />
            <circle cx="160" cy="166" r="7" fill="currentColor" stroke="none" />
            <circle cx="240" cy="130" r="7" fill="currentColor" stroke="none" />
            <circle cx="300" cy="80" r="10" fill="currentColor" stroke="none" />
          </svg>

          <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div className="max-w-2xl">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-on-primary">
                {t("journey.eyebrow")}
              </p>
              <h2 className="mt-2 text-balance font-display text-3xl leading-tight sm:text-4xl">
                {t("home.journeyTeaser")}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-on-primary sm:text-lg">
                {t("home.journeyTeaserBody")}
              </p>
            </div>
            <Link
              href="/journey"
              className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-surface px-6 text-sm font-semibold text-link transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-raised hover:shadow-md active:translate-y-0"
            >
              {t("home.journeyTeaserCta")}
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
