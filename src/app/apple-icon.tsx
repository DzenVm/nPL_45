import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1c2a22",
        }}
      >
        <svg width="128" height="128" viewBox="0 0 64 64">
          <path d="M32 10 L48 26 L32 42 L16 26 Z" fill="#2f5d50" />
          <path d="M32 22 L46 36 L32 50 L18 36 Z" fill="#c97a3d" opacity={0.92} />
          <circle cx="32" cy="30" r="4.5" fill="#f4efe6" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
