"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./icons";
import { useLocale } from "./LocaleProvider";
import type { MessageKey } from "@/lib/i18n";

type NavItem = {
  href: string;
  label: MessageKey;
  icon: IconName;
  isActive: (pathname: string) => boolean;
};

type Variant = "desktop" | "mobile";

export const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "nav.home",
    icon: "home",
    isActive: (pathname) => pathname === "/",
  },
  {
    href: "/#choose",
    label: "nav.hospitals",
    icon: "hospital",
    isActive: (pathname) =>
      pathname.startsWith("/hospitals") || pathname.startsWith("/listings"),
  },
  {
    href: "/journey",
    label: "nav.journey",
    icon: "route",
    isActive: (pathname) => pathname.startsWith("/journey"),
  },
  {
    href: "/plan",
    label: "nav.plan",
    icon: "wallet",
    isActive: (pathname) => pathname.startsWith("/plan"),
  },
];

function NavLinks({
  pathname,
  variant,
}: {
  pathname: string | null;
  variant: Variant;
}) {
  const { t } = useLocale();

  if (variant === "desktop") {
    return (
      <nav
        aria-label={t("nav.main")}
        className="glass fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1.5 rounded-full p-1.5 shadow-[0_14px_38px_-12px_rgba(var(--shadow-color),0.28)] lg:flex"
      >
        {NAV_ITEMS.map((item) => {
          const active = pathname ? item.isActive(pathname) : false;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={t(item.label)}
              aria-current={active ? "page" : undefined}
              className={`group inline-flex h-11 items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active
                  ? "bg-primary text-on-primary shadow-sm"
                  : "text-muted hover:bg-surface/85 hover:text-ink"
              }`}
            >
              <Icon
                name={item.icon}
                className="h-[1.2rem] w-[1.2rem] shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="grid grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity,margin] duration-300 ease-out group-hover:ml-2 group-hover:grid-cols-[1fr] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:grid-cols-[1fr] group-focus-visible:opacity-100"
              >
                <span className="overflow-hidden whitespace-nowrap">
                  {t(item.label)}
                </span>
              </span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label={t("nav.main")}
      className="mx-auto grid w-full max-w-6xl grid-cols-4 gap-1 px-3 pb-2.5 lg:hidden"
    >
      {NAV_ITEMS.map((item) => {
        const active = pathname ? item.isActive(pathname) : false;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-2xl px-1.5 py-1.5 text-center text-[0.72rem] font-semibold leading-tight transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              active
                ? "bg-chip text-primary"
                : "text-muted hover:bg-surface hover:text-ink"
            }`}
          >
            <Icon name={item.icon} className="h-[1.15rem] w-[1.15rem] shrink-0" />
            <span className="max-w-full truncate">{t(item.label)}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteNav({ variant }: { variant: Variant }) {
  const pathname = usePathname();
  return <NavLinks pathname={pathname} variant={variant} />;
}

export function SiteNavFallback({ variant }: { variant: Variant }) {
  return <NavLinks pathname={null} variant={variant} />;
}
