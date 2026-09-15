import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CookieNotice } from "@/components/cookie-notice";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Przeglądarkowa strategia dla jednego gracza",
    template: "%s · Przeglądarkowa strategia",
  },
  description:
    "Prowadź jeden region w przeglądarkowej strategii dla jednego gracza: planuj magazyny, szlaki handlowe i relacje z sąsiednimi frakcjami, bez instalacji i bez rywalizacji w czasie rzeczywistym.",
  applicationName: "Przeglądarkowa strategia",
  keywords: [
    "gra strategiczna przeglądarkowa",
    "strategia online dla jednego gracza",
    "gra ekonomiczna w przeglądarce",
    "zarządzanie regionem gra",
  ],
  alternates: {
    canonical: "/",
    languages: { "pl-PL": "/" },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: "Przeglądarkowa strategia",
    title: "Przeglądarkowa strategia dla jednego gracza",
    description:
      "Region, magazyny, szlaki handlowe i sąsiednie frakcje — przeglądarkowa strategia gospodarcza bez instalacji i bez rywalizacji w czasie rzeczywistym.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Przeglądarkowa strategia dla jednego gracza",
    description:
      "Region, magazyny, szlaki handlowe i sąsiednie frakcje — bez instalacji, bez rywalizacji w czasie rzeczywistym.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <a href="#glowna-tresc" className="skip-link">
          Przejdź do treści głównej
        </a>
        <SiteHeader />
        <main id="glowna-tresc">{children}</main>
        <SiteFooter />
        <CookieNotice />
      </body>
    </html>
  );
}
