"use client";

import { useRef, useSyncExternalStore } from "react";
import { useLocale } from "./LocaleProvider";

type Theme = "light" | "dark";

const STORAGE_KEY = "sahaara-theme";
const listeners = new Set<() => void>();
let mediaQuery: MediaQueryList | null = null;

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => unknown;
};

function emit() {
  for (const listener of listeners) listener();
}

function readStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyToDom(theme: Theme, persist: boolean) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The theme still changes for this visit.
    }
  }
  emit();
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (!mediaQuery) {
    mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  }
  const query = mediaQuery;

  const onSystemChange = (event: MediaQueryListEvent) => {
    if (readStoredTheme()) return;
    applyToDom(event.matches ? "dark" : "light", false);
  };

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    const stored = readStoredTheme();
    applyToDom(
      stored ?? (query.matches ? "dark" : "light"),
      false,
    );
  };

  query.addEventListener("change", onSystemChange);
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    query.removeEventListener("change", onSystemChange);
    window.removeEventListener("storage", onStorage);
  };
}

export default function ThemeToggle() {
  const { t } = useLocale();
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const root = document.documentElement;
    const viewDocument = document as ViewTransitionDocument;

    if (!reduceMotion && viewDocument.startViewTransition && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      root.style.setProperty("--theme-x", `${x}px`);
      root.style.setProperty("--theme-y", `${y}px`);
      root.style.setProperty("--theme-radius", `${radius}px`);

      try {
        viewDocument.startViewTransition(() => applyToDom(next, true));
        return;
      } catch {
        // Fall through to the colour tween below.
      }
    }

    if (!reduceMotion) {
      root.classList.add("theme-tween");
      window.setTimeout(() => root.classList.remove("theme-tween"), 520);
    }
    applyToDom(next, true);
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      className="theme-toggle group inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
      aria-label={theme === "dark" ? t("theme.toLight") : t("theme.toDark")}
      aria-pressed={theme === "dark"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}
    >
      <svg
        viewBox="0 0 24 24"
        className="theme-toggle-icon h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g className="theme-sun">
          <circle cx="12" cy="12" r="3.9" />
          <path d="M12 2.6v1.9M12 19.5v1.9M4.7 4.7 6 6M18 18l1.3 1.3M2.6 12h1.9M19.5 12h1.9M4.7 19.3 6 18M18 6l1.3-1.3" />
        </g>
        <path
          className="theme-moon"
          d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.5 8.5 0 1 0 10.2 10.2Z"
        />
        <g className="theme-stars">
          <path d="M18.5 4.5v2M17.5 5.5h2" />
          <path d="M20 8.5v1M19.5 9h1" />
        </g>
      </svg>
    </button>
  );
}
