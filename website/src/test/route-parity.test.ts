import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * `proxy.ts` REWRITES every phone request from `/x` to `/m/x` with the URL
 * unchanged. A desktop route with no `/m` twin therefore 404s on phones —
 * silently, because the desktop route still builds fine.
 *
 * That is exactly how `/book`, `/thank-you`, `/privacy-policy` and `/terms`
 * came to 404 on mobile, including the redirect both lead forms push to on
 * success. This test fails the build instead of shipping that again.
 */

const APP = join(process.cwd(), "src", "app");
const DESKTOP = join(APP, "(desktop)");
const MOBILE = join(APP, "m");

/** Route segments relative to a tree root, e.g. "services/[slug]". */
function routeSegments(root: string, prefix = ""): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    // route groups like (desktop) don't contribute a URL segment
    const isGroup = entry.name.startsWith("(") && entry.name.endsWith(")");
    const segment = isGroup ? prefix : prefix ? `${prefix}/${entry.name}` : entry.name;
    const dir = join(root, entry.name);
    if (existsSync(join(dir, "page.tsx"))) out.push(segment);
    out.push(...routeSegments(dir, segment));
  }
  return out;
}

const desktopRoutes = routeSegments(DESKTOP);
const mobileRoutes = new Set(routeSegments(MOBILE));

describe("desktop → /m route parity (dynamic serving)", () => {
  it("finds the desktop tree", () => {
    expect(desktopRoutes.length).toBeGreaterThan(10);
  });

  it.each(desktopRoutes)("/%s has an /m twin", (route) => {
    expect(mobileRoutes.has(route)).toBe(true);
  });

  it("covers the routes both lead forms redirect to", () => {
    // AuditForm and ContactForm both router.push("/thank-you") on success.
    expect(mobileRoutes.has("thank-you")).toBe(true);
    expect(mobileRoutes.has("book")).toBe(true);
  });
});
