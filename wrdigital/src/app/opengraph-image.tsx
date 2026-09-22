import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#f5f6f1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 40 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#14171a",
              color: "#8fdb3a",
              fontSize: 26,
              fontWeight: 700,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            WR
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#14171a" }}>
            Digital
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 56,
            fontWeight: 700,
            color: "#14171a",
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          Sites que carregam rápido, vendem mais e não parecem modelo pronto.
        </div>
      </div>
    ),
    { ...size }
  );
}
