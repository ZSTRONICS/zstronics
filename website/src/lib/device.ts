/**
 * Phone detection for dynamic serving (proxy rewrite → /m pages).
 * Tablets deliberately get the desktop (responsive 768px→4K) experience.
 */
const MOBILE_RE =
  /Android.+Mobile|iPhone|iPod|Windows Phone|Mobile.*Firefox|Opera Mini|Mobile Safari/i;
const TABLET_RE = /iPad|Android(?!.*Mobile)|Tablet|Silk/i;

export function isPhone(ua: string | null): boolean {
  if (!ua) return false;
  return MOBILE_RE.test(ua) && !TABLET_RE.test(ua);
}
