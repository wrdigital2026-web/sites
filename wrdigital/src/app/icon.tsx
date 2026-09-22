import { ImageResponse } from "next/og";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#14171a",
          borderRadius: 10,
          fontFamily: "sans-serif",
          fontWeight: 700,
          fontSize: 24,
          color: "#8fdb3a",
        }}
      >
        WR
      </div>
    ),
    { ...size }
  );
}
