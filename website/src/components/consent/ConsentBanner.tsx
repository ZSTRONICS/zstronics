"use client";

import Script from "next/script";
import { useState } from "react";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";

const KEY = "zst-consent";

/**
 * Consent Mode v2, default-DENY before GTM loads (EEA/UK hard requirement).
 * Fixed position (zero CLS). Renders nothing when gtmId is unset.
 */
export function ConsentBanner() {
  const [decision, setDecision] = useState<"pending" | "granted" | "denied" | null>(
    () => {
      if (typeof window === "undefined") return null;
      const stored = localStorage.getItem(KEY);
      return stored === "granted" || stored === "denied" ? stored : "pending";
    },
  );

  if (!site.gtmId || decision === null) return null;

  const decide = (granted: boolean) => {
    const value = granted ? "granted" : "denied";
    localStorage.setItem(KEY, value);
    setDecision(value);
    window.dataLayer?.push({
      event: "consent_update",
      // GTM consent-update tag reads this
      analytics_consent: value,
      ad_consent: value,
    });
  };

  return (
    <>
      <Script id="consent-default" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: 'denied', wait_for_update: 500
});`}
      </Script>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${site.gtmId}');`}
      </Script>
      {decision === "pending" && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-xl border border-line-strong bg-raised p-5 rounded-[var(--radius-panel)] md:inset-x-auto md:right-6"
        >
          <p className="text-sm leading-relaxed text-ink-muted">
            We use one analytics cookie set to measure what content helps — nothing is
            tracked until you say yes.
          </p>
          <div className="mt-4 flex gap-3">
            <Button onClick={() => decide(true)}>Allow analytics</Button>
            <Button variant="ghost" onClick={() => decide(false)}>
              Decline
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
