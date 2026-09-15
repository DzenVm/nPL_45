import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Strategia przeglądarkowa dla jednego gracza",
    short_name: "Strategia regionu",
    description:
      "Przeglądarkowa strategia gospodarcza dla jednego gracza — mapa regionu, magazyny i szlaki handlowe bez instalacji.",
    start_url: "/",
    display: "standalone",
    background_color: siteConfig.backgroundColor,
    theme_color: siteConfig.themeColor,
    lang: "pl-PL",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
