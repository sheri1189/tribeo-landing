import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";
export const ogAlt = "Tribeo — Find your tribe. Meet in real life.";

export function createOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 84px",
          background: "linear-gradient(125deg, #4A2FD4 0%, #5B3DF5 55%, #0E7C6F 135%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 24,
              background: "rgba(255,255,255,0.16)",
              display: "flex",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 28,
                width: 28,
                height: 28,
                borderRadius: 999,
                background: "#FFFFFF",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 40,
                left: 14,
                width: 28,
                height: 28,
                borderRadius: 999,
                background: "#5AA9FF",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 40,
                left: 42,
                width: 28,
                height: 28,
                borderRadius: 999,
                background: "#14B8A6",
              }}
            />
          </div>
          <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: -1 }}>
            Tribeo
          </div>
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
            maxWidth: 980,
          }}
        >
          Find your tribe. Meet in real life.
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 32,
            lineHeight: 1.4,
            color: "rgba(255,255,255,0.88)",
            maxWidth: 900,
          }}
        >
          Discover people nearby, join Tribes and Events, and broadcast
          spontaneous Table Talk meetups.
        </div>
        <div
          style={{
            marginTop: 44,
            display: "flex",
            gap: 16,
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              padding: "14px 26px",
              borderRadius: 999,
              background: "#FFFFFF",
              color: "#4A2FD4",
            }}
          >
            Now on Android
          </div>
          <div
            style={{
              padding: "14px 26px",
              borderRadius: 999,
              border: "2px solid rgba(255,255,255,0.55)",
              color: "#FFFFFF",
            }}
          >
            iOS coming soon
          </div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
