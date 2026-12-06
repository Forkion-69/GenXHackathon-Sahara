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
        className="hidden items-center gap-1 lg:flex"
      >
        {NAV_ITEMS.map((item) => {
          const active = pathname ? item.isActive(pathname) : false;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                active
                  ? "bg-chip text-ink"
                  : "text-muted hover:bg-surface hover:text-ink"
              }`}
            >
              {t(item.label)}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label={t("nav.main")}
      className="mx-auto flex w-full max-w-6xl gap-1 overflow-x-auto px-3 pb-2 lg:hidden"
    >
      {NAV_ITEMS.map((item) => {
        const active = pathname ? item.isActive(pathname) : false;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 text-[0.78rem] font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              active
                ? "bg-chip text-primary"
                : "text-muted hover:bg-surface hover:text-ink"
            }`}
          >
            <Icon name={item.icon} className="h-[1.15rem] w-[1.15rem]" />
            {t(item.label)}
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
