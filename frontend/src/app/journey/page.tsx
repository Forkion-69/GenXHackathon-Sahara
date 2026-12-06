"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Icon, type IconName } from "@/components/icons";
import { useLocale } from "@/components/LocaleProvider";
import { HOSPITALS, type Hospital } from "@/lib/hospitals";
import type { MessageKey } from "@/lib/i18n";
import { useStoredValue } from "@/lib/useStoredValue";

const HOSPITAL_KEY = "sahaara-hospital";
const JOURNEY_KEY = "sahaara-journey-v1";

type JourneyStep = {
  id: number;
  icon: IconName;
  title: MessageKey;
  body: MessageKey;
  action: MessageKey;
  accent: string;
  wash: string;
  href: (hospital: Hospital["id"]) => string;
};

const STEPS: JourneyStep[] = [
  {
    id: 1,
    icon: "bed",
    title: "journey.step1Title",
    body: "journey.step1Body",
    action: "journey.step1Action",
    accent: "text-stay",
    wash: "bg-stay/10",
    href: (hospital) => `/hospitals/${hospital}?need=stay`,
  },
  {
    id: 2,
    icon: "bowl",
    title: "journey.step2Title",
    body: "journey.step2Body",
    action: "journey.step2Action",
    accent: "text-food",
    wash: "bg-food/10",
    href: (hospital) => `/hospitals/${hospital}?need=food`,
  },
  {
    id: 3,
    icon: "bus",
    title: "journey.step3Title",
    body: "journey.step3Body",
    action: "journey.step3Action",
    accent: "text-transport",
    wash: "bg-transport/10",
    href: (hospital) => `/hospitals/${hospital}?need=transport`,
  },
  {
    id: 4,
    icon: "wallet",
    title: "journey.step4Title",
    body: "journey.step4Body",
    action: "journey.step4Action",
    accent: "text-costs",
    wash: "bg-costs/10",
    href: (hospital) => `/plan?hospital=${hospital}`,
  },
];

export default function JourneyPage() {
  const { t } = useLocale();
  const [savedHospital, setSavedHospital] = useStoredValue(
    HOSPITAL_KEY,
    "sassoon",
  );
  const [stepsRaw, setStepsRaw] = useStoredValue(JOURNEY_KEY, "[]");

  const hospitalId: Hospital["id"] = HOSPITALS.some(
    (item) => item.id === savedHospital,
  )
    ? (savedHospital as Hospital["id"])
    : "sassoon";

  const done = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(stepsRaw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (value): value is number =>
          typeof value === "number" &&
          STEPS.some((step) => step.id === value),
      );
    } catch {
      return [];
    }
  }, [stepsRaw]);

  function chooseHospital(id: Hospital["id"]) {
    setSavedHospital(id);
  }

  function toggleStep(id: number) {
    const next = done.includes(id)
      ? done.filter((value) => value !== id)
      : [...done, id];
    setStepsRaw(JSON.stringify(next));
  }

  function resetSteps() {
    setStepsRaw("[]");
  }

  const hospital =
    HOSPITALS.find((item) => item.id === hospitalId) ?? HOSPITALS[0];
  const allDone = done.length === STEPS.length;
  const progress = Math.round((done.length / STEPS.length) * 100);

  return (
    <main className="container-page pb-16 pt-10 sm:pt-14">
      <header className="max-w-3xl">
        <p className="eyebrow">
          <Icon name="route" className="h-4 w-4" />
          {t("journey.eyebrow")}
        </p>
        <h1 className="mt-3 text-balance font-display text-[2.6rem] leading-[1.04] text-ink sm:text-5xl lg:text-6xl">
          {t("journey.title")}
        </h1>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted sm:text-xl">
          {t("journey.lede")}
        </p>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start lg:gap-10">
        <section aria-labelledby="journey-steps">
          <div className="rounded-[1.5rem] border border-line bg-surface p-4 sm:p-5">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted">
              {t("journey.hospitalLabel")}
            </p>
            <div
              className="mt-3 flex gap-2 overflow-x-auto pb-1"
              role="group"
              aria-label={t("journey.hospitalLabel")}
            >
              {HOSPITALS.map((item) => {
                const selected = item.id === hospitalId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => chooseHospital(item.id)}
                    aria-pressed={selected}
                    className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      selected
                        ? "border-primary bg-chip text-ink"
                        : "border-line bg-canvas/40 text-muted hover:border-primary/40 hover:text-ink"
                    }`}
                  >
                    {selected && (
                      <Icon name="check" className="h-3.5 w-3.5" />
                    )}
                    {item.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex items-end justify-between gap-4">
            <div>
              <h2
                id="journey-steps"
                className="font-display text-2xl leading-tight text-ink"
              >
                {t("journey.progress", {
                  done: done.length,
                  total: STEPS.length,
                })}
              </h2>
              <div
                className="mt-3 h-2 w-44 overflow-hidden rounded-full bg-chip sm:w-56"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-label={t("journey.progress", {
                  done: done.length,
                  total: STEPS.length,
                })}
              >
                <div
                  className="h-full rounded-full bg-done transition-[width] duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            {done.length > 0 && (
              <button
                type="button"
                onClick={resetSteps}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted transition-colors hover:bg-surface hover:text-primary focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Icon name="reset" className="h-4 w-4" />
                {t("journey.reset")}
              </button>
            )}
          </div>

          <ol className="relative mt-5 space-y-3">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[2.375rem] top-6 w-[3px] rounded-full bg-line"
            />
            <div
              aria-hidden="true"
              className="absolute left-[2.375rem] top-6 w-[3px] rounded-full bg-done transition-[height] duration-500 ease-out"
              style={{
                height: `calc((100% - 3rem) * ${done.length / STEPS.length})`,
              }}
            />

            {STEPS.map((step, index) => {
              const isDone = done.includes(step.id);
              return (
                <li key={step.id} className="relative z-10">
                  <div
                    className={`flex gap-3 rounded-[1.5rem] border p-4 transition-all duration-300 sm:gap-4 sm:p-5 ${
                      isDone
                        ? "border-done/30 bg-surface/80"
                        : "border-line bg-surface"
                    }`}
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isDone}
                      aria-label={t(step.title)}
                      onClick={() => toggleStep(step.id)}
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        isDone
                          ? "border-done bg-done text-on-primary"
                          : "border-line-strong bg-canvas text-muted hover:border-primary hover:text-primary"
                      }`}
                    >
                      {isDone ? (
                        <Icon
                          name="check"
                          className="h-5 w-5"
                          style={{
                            animation:
                              "tick-pop 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) both",
                          }}
                        />
                      ) : (
                        <span className="text-sm font-bold">{index + 1}</span>
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          id={`step-${step.id}`}
                          className={`font-display text-xl leading-tight transition-colors sm:text-2xl ${
                            isDone
                              ? "text-muted line-through decoration-1"
                              : "text-ink"
                          }`}
                        >
                          {t(step.title)}
                        </h3>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${step.wash} ${step.accent}`}
                        >
                          <Icon name={step.icon} className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
                        {t(step.body, { hospital: hospital.shortName })}
                      </p>
                      <Link
                        href={step.href(hospitalId)}
                        className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-link"
                      >
                        {t(step.action)}
                        <Icon
                          name="arrow-right"
                          className="h-4 w-4 transition-transform duration-300 hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {allDone && (
            <div
              role="status"
              className="mt-6 rounded-[1.5rem] border border-done/30 bg-done/10 p-5"
            >
              <div className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-done text-on-primary">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-xl text-done">
                    {t("journey.allDone")}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {t("journey.allDoneBody")}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        <aside className="lg:sticky lg:top-40">
          <div className="rounded-[1.5rem] border border-line bg-surface p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage/15 text-done">
              <Icon name="leaf" className="h-5 w-5" />
            </span>
            <h2 className="mt-3 font-display text-xl text-ink">
              {t("journey.noteTitle")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t("journey.note")}
            </p>
            <div className="mt-4 border-t border-line pt-4">
              <Link
                href={`/hospitals/${hospitalId}`}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-link"
              >
                {t("home.cta", { hospital: hospital.shortName })}
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
