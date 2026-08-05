"use client";

/**
 * GA4/GTM event helpers — no-op cleanly when GTM absent (site.gtmId null).
 * Events per plan: generate_lead, whatsapp_click, phone_click.
 */
declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  event: "generate_lead" | "whatsapp_click" | "phone_click",
  params: Record<string, string | number> = {},
) {
  if (typeof window === "undefined" || !window.dataLayer) return;
  window.dataLayer.push({ event, ...params });
}
