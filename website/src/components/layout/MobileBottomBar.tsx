"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { waLink } from "@/config/site";
import { trackEvent } from "@/components/consent/analytics";

/**
 * Persistent thumb-reach CTA bar on every mobile page.
 * Safe-area padded; two actions only (single-floater law — the chatbot
 * launcher is suppressed on mobile in favor of this bar’s WhatsApp).
 */
export function MobileBottomBar() {
  const pathname = usePathname();
  const prefill = `Hi ZSTronics — I was reading ${pathname === "/m" ? "your site" : `about ${pathname.replace(/^\/m\/?/, "").replaceAll("/", " ")}`} and have a question.`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ground/[0.98] px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3">
      <div className="flex gap-3">
        <Button variant="ghost" href="/audit" className="min-h-11 flex-1">
          Free audit
        </Button>
        <Button
          variant="ghost"
          href={waLink(prefill)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location: "mobile-bar" })}
          className="min-h-11 flex-1"
        >
          WhatsApp
        </Button>
      </div>
    </div>
  );
}
