import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Podgląd społecznościowy renderowany jest przez Satori bez wbudowanego
// wsparcia polskich znaków diakrytycznych, dlatego treść na samej grafice
// (w odróżnieniu od reszty serwisu) celowo pozbawiona jest ogonków i kresek.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f4efe6",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "58%",
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#2f5d50",
              marginBottom: 24,
              display: "flex",
            }}
          >
            Strategia przegladarkowa
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.15,
              color: "#1c2a22",
              display: "flex",
            }}
          >
            Jeden region. Jeden gracz. Decyzje, ktore zostaja.
          </div>
        </div>
        <div
          style={{
            width: "42%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="420" height="420" viewBox="0 0 420 420">
            <rect width="420" height="420" rx="32" fill="#ece3d2" />
            <path
              d="M0 260 C70 220,130 270,200 235 C260 205,310 250,420 225 V420 H0 Z"
              fill="#2f5d50"
            />
            <path
              d="M40 150 L110 105 L185 155 L130 195 Z"
              fill="#c97a3d"
            />
            <path
              d="M230 110 L300 75 L360 120 L300 155 Z"
              fill="#a8503a"
            />
          </svg>
        </div>
      </div>
    ),
    { ...size }
  );
}
