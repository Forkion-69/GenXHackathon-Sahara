import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sahaara",
  description:
    "Find the support that already exists around your hospital: places to stay, food and transport.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
