import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — AI automation, engineered and priced in the open`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded OG image — light industrial canvas with single accent discipline. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F4F6F8",
          color: "#111317",
          padding: 72,
          fontFamily: "sans-serif",
          borderTop: "6px solid #FF5C1A",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            letterSpacing: 2,
            color: "#3F4752",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              border: "3px solid #FF5C1A",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 700,
              color: "#111317",
            }}
          >
            ZS
          </div>
          ZSTRONICS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -2, lineHeight: 1.1 }}>
            Your busywork, running itself.
          </div>
          <div style={{ fontSize: 30, color: "#3F4752" }}>
            AI automation — engineered, priced in the open, live in 30 days.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 22,
            color: "#69707A",
            borderTop: "1px solid rgba(17,19,23,0.2)",
            paddingTop: 28,
          }}
        >
          <span>14 services</span>
          <span>·</span>
          <span>fixed quotes</span>
          <span>·</span>
          <span style={{ color: "#2FBF71" }}>30-day guarantee</span>
          <span>·</span>
          <span>{site.domain}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
