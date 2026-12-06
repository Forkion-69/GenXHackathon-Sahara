import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "home"
  | "hospital"
  | "route"
  | "wallet"
  | "bed"
  | "bowl"
  | "bus"
  | "sun"
  | "moon"
  | "arrow-right"
  | "arrow-left"
  | "arrow-down"
  | "check"
  | "leaf"
  | "globe"
  | "chevron-down"
  | "phone"
  | "pin"
  | "share"
  | "clock"
  | "info"
  | "sparkle"
  | "heart"
  | "reset"
  | "map"
  | "search"
  | "users"
  | "rupee";

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
};

export function Icon({ name, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

const paths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="M3.5 10.8 12 3.8l8.5 7v8.4a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8z" />
      <path d="M9.2 21v-6.3h5.6V21" />
    </>
  ),
  hospital: (
    <>
      <path d="M5 21V6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5V21" />
      <path d="M3 21h18M12 8v5M9.5 10.5h5" />
      <path d="M9 21v-4h6v4" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2.2" />
      <circle cx="18" cy="6" r="2.2" />
      <path d="M8.2 18h3.3a3 3 0 0 0 0-6H11a3 3 0 0 1 0-6h4.8" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H19a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 17.5z" />
      <path d="M4 8h13.5M16 12.5h4M16 16h4" />
    </>
  ),
  bed: (
    <>
      <path d="M3 19V7M3 15h18v4M21 19v-6a3 3 0 0 0-3-3h-7v5" />
      <circle cx="7" cy="10.5" r="2" />
    </>
  ),
  bowl: (
    <>
      <path d="M4 11h16a8 8 0 0 1-16 0Z" />
      <path d="M8 7c0-1.2 1-1.8 1-3M12 7c0-1.2 1-1.8 1-3M16 7c0-1.2 1-1.8 1-3" />
      <path d="M3 21h18" />
    </>
  ),
  bus: (
    <>
      <rect x="4" y="4" width="16" height="13" rx="3" />
      <path d="M4 11h16M8 20v-3M16 20v-3" />
      <circle cx="8.2" cy="14.2" r=".7" fill="currentColor" stroke="none" />
      <circle cx="15.8" cy="14.2" r=".7" fill="currentColor" stroke="none" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.5 8.5 0 1 0 10.2 10.2Z" />,
  "arrow-right": (
    <>
      <path d="M4.5 12h15" />
      <path d="m13.5 6 6 6-6 6" />
    </>
  ),
  "arrow-left": (
    <>
      <path d="M19.5 12h-15" />
      <path d="m10.5 6-6 6 6 6" />
    </>
  ),
  "arrow-down": (
    <>
      <path d="M12 4.5v15" />
      <path d="m6 13.5 6 6 6-6" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-11" />,
  leaf: (
    <>
      <path d="M20 4c-7.5.4-12 4-13.5 9.2C5.3 17.6 8 20 11.5 19.4 16.7 18.5 19.5 13 20 4Z" />
      <path d="M4 21c1.5-5.5 5-9.5 10.5-12.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.8 12h16.4M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5Z" />
    </>
  ),
  "chevron-down": <path d="m6 9.5 6 6 6-6" />,
  phone: (
    <path d="M7.2 3.8h2.2l1.4 4-1.9 1.5a13 13 0 0 0 5.8 5.8l1.5-1.9 4 1.4v2.2a2.4 2.4 0 0 1-2.6 2.4C10.5 18.6 5.4 13.5 4.8 6.4A2.4 2.4 0 0 1 7.2 3.8Z" />
  ),
  pin: (
    <>
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5.5" r="2.2" />
      <circle cx="6" cy="12" r="2.2" />
      <circle cx="18" cy="18.5" r="2.2" />
      <path d="m8 11 7.8-4.4M8 13l7.8 4.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3.5c.6 4 2.4 5.8 6.5 6.5-4.1.7-5.9 2.5-6.5 6.5-.6-4-2.4-5.8-6.5-6.5 4.1-.7 5.9-2.5 6.5-6.5Z" />
      <path d="M18.5 15.5c.3 2 1.2 2.9 3 3.2-1.8.3-2.7 1.2-3 3.2-.3-2-1.2-2.9-3-3.2 1.8-.3 2.7-1.2 3-3.2Z" />
    </>
  ),
  heart: (
    <path d="M12 20.2s-8-5-8-11a4.6 4.6 0 0 1 8-2.6 4.6 4.6 0 0 1 8 2.6c0 6-8 11-8 11Z" />
  ),
  reset: (
    <>
      <path d="M4.5 9.5A8 8 0 1 1 4 14" />
      <path d="M4.5 4.5v5h5" />
    </>
  ),
  map: (
    <>
      <path d="m3.5 6.5 5-2.5 7 3 5-2.5v14l-5 2.5-7-3-5 2.5z" />
      <path d="M8.5 4v14M15.5 7v14" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.5 15.5 4 4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20c.4-3.4 2.5-5.2 5.5-5.2s5.1 1.8 5.5 5.2" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 6M17.5 15.2c2 .6 3.2 2.2 3.5 4.8" />
    </>
  ),
  rupee: (
    <>
      <path d="M7 4h10M7 8h10M15.5 4c0 4-3.2 6-7 6h-1.5l7 10" />
    </>
  ),
};
