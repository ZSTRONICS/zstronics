import { NextResponse, type NextRequest } from "next/server";
import { isPhone } from "@/lib/device";
import { site } from "@/config/site";

/**
 * 1. Canonical host: www → apex (preserve path + query).
 * 2. Desktop/tablet UA on /m/* → 307 to canonical desktop URL.
 * 3. Phone UA on desktop route → REWRITE to /m/* (URL unchanged —
 *    Google dynamic serving; `Vary: User-Agent` set on the response).
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const host = request.headers.get("host") ?? "";
  const ua = request.headers.get("user-agent");

  if (host === `www.${site.domain}`) {
    const canonical = new URL(url.pathname + url.search, site.url);
    return NextResponse.redirect(canonical, 308);
  }

  const onMobileTree = url.pathname === "/m" || url.pathname.startsWith("/m/");
  const phone = isPhone(ua);

  if (onMobileTree && !phone) {
    const desktopPath = url.pathname.replace(/^\/m(?=\/|$)/, "") || "/";
    const dest = url.clone();
    dest.pathname = desktopPath;
    return NextResponse.redirect(dest, 307);
  }

  if (!onMobileTree && phone) {
    const dest = url.clone();
    dest.pathname = `/m${url.pathname === "/" ? "" : url.pathname}`;
    const res = NextResponse.rewrite(dest);
    res.headers.set("Vary", "User-Agent");
    return res;
  }

  const res = NextResponse.next();
  res.headers.set("Vary", "User-Agent");
  return res;
}

export const config = {
  // pages only: skip api, next internals, and any file with an extension
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
