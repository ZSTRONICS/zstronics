import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — AI automation, engineered and priced in the open`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Brand tokens, literal.
 *
 * `next/og` renders through Satori, which resolves no CSS custom properties
 * and sees none of the Tailwind `@theme` layer — this file is the one place
 * in the app where the hexes have to be written out. They are copied from
 * `globals.css`, including the two owner-approved AA corrections; if a token
 * moves there, move it here too.
 */
const GROUND = "#F3F2F2";
const INK = "#201E1D";
const INK_SOFT = "#4A4744";
const MUTED = "#6f6c68";
const BRAND = "#1B4DB1";

/**
 * 2C Pinwheel, verbatim from the brand pack's 100×100 grid — three ink bars
 * turning around an open centre with the left bar in Signal Blue. Satori has
 * no SVG `<rect>`, so each bar is an absolutely positioned block scaled off
 * the same grid the handoff specifies.
 */
function PinwheelMark({ size: px }: { size: number }) {
  const u = px / 100;
  const bars: { x: number; y: number; w: number; h: number; fill: string }[] = [
    { x: 14, y: 14, w: 48, h: 12, fill: INK },
    { x: 74, y: 14, w: 12, h: 48, fill: INK },
    { x: 38, y: 74, w: 48, h: 12, fill: INK },
    { x: 14, y: 38, w: 12, h: 48, fill: BRAND },
  ];
  return (
    <div style={{ display: "flex", position: "relative", width: px, height: px }}>
      {bars.map((bar, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: bar.x * u,
            top: bar.y * u,
            width: bar.w * u,
            height: bar.h * u,
            background: bar.fill,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Archivo static instances, committed to the repo rather than fetched.
 * `next/font/google` ships woff2 and Satori cannot parse woff2, so the OG
 * renderer needs its own TrueType copies — 3 weights, ~40 KB each, read at
 * prerender time so the build stays offline-deterministic.
 */
const FONT_DIR = join(process.cwd(), "src", "app", "_og-fonts");

async function archivo() {
  const [regular, bold, extraBold] = await Promise.all([
    readFile(join(FONT_DIR, "Archivo-Regular.ttf")),
    readFile(join(FONT_DIR, "Archivo-Bold.ttf")),
    readFile(join(FONT_DIR, "Archivo-ExtraBold.ttf")),
  ]);
  return [
    { name: "Archivo", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Archivo", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Archivo", data: extraBold, weight: 800 as const, style: "normal" as const },
  ];
}

/**
 * Branded OG image. Composed like the handoff's own website spec: 2px ink
 * frame, lockup top-left, 60/800 statement flush left, and the signature
 * full-bleed Signal Blue close band. Radius is 0 throughout — nothing in this
 * composition takes one (the mark is square by brand mandate, and the canvas
 * itself must stay a full-bleed rectangle).
 */
export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: GROUND,
          color: INK,
          border: `2px solid ${INK}`,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "56px 64px 0" }}>
          <PinwheelMark size={44} />
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <div
              style={{
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: "0.15em",
                color: INK,
              }}
            >
              ZSTRONICS
            </div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: MUTED,
              }}
            >
              LLC
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", padding: "0 64px 8px" }}>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            AI automation &amp; finance operations · registered in the USA
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 68,
              fontWeight: 800,
              letterSpacing: -2.4,
              lineHeight: 1,
              color: INK,
            }}
          >
            Your busywork, running itself.
          </div>
          <div style={{ marginTop: 24, fontSize: 28, lineHeight: 1.4, color: INK_SOFT }}>
            AI automation — engineered, priced in the open, live in 30 days.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: BRAND,
            color: GROUND,
            padding: "40px 64px",
          }}
        >
          <div style={{ display: "flex", gap: 20, fontSize: 22, fontWeight: 600 }}>
            <span>15 services</span>
            <span>·</span>
            <span>fixed quotes</span>
            <span>·</span>
            <span>30-day guarantee</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "0.06em" }}>
            {site.domain}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await archivo() },
  );
}
