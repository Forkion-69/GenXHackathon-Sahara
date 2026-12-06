import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-devanagari";
import "./globals.css";
import { Suspense } from "react";
import { LocaleProvider } from "@/components/LocaleProvider";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SiteNav, SiteNavFallback } from "@/components/SiteNav";
import SkipLink from "@/components/SkipLink";

export const metadata: Metadata = {
  title: {
    default: "Sahaara — support near your hospital",
    template: "%s · Sahaara",
  },
  description:
    "Find the support that already exists around your hospital: places to stay, food and transport. Plan the cost of your stay in Pune.",
  applicationName: "Sahaara",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FCEBDD" },
    { media: "(prefers-color-scheme: dark)", color: "#1E120D" },
  ],
};

const themeScript = `(function(){try{var stored=window.localStorage.getItem("sahaara-theme");var dark=stored?stored==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var root=document.documentElement;root.dataset.theme=dark?"dark":"light";root.style.colorScheme=dark?"dark":"light";}catch(e){document.documentElement.dataset.theme="light";}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-canvas text-ink">
        <LocaleProvider>
          <SkipLink />
          <SiteHeader />
          <div id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </div>
          <SiteFooter />
          <Suspense fallback={<SiteNavFallback variant="desktop" />}>
            <SiteNav variant="desktop" />
          </Suspense>
        </LocaleProvider>
      </body>
    </html>
  );
}
