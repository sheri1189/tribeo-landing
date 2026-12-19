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
          background: "#5B3DF5",
          borderRadius: 40,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 34,
            left: 62,
            width: 56,
            height: 56,
            borderRadius: 999,
            background: "rgba(255,255,255,0.95)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 84,
            left: 34,
            width: 56,
            height: 56,
            borderRadius: 999,
            background: "rgba(90,169,255,0.9)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 84,
            left: 90,
            width: 56,
            height: 56,
            borderRadius: 999,
            background: "rgba(20,184,166,0.9)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 78,
            left: 78,
            width: 24,
            height: 24,
            borderRadius: 999,
            background: "#FFFFFF",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
