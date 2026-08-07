import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { PrivacyPolicyDoc } from "@/components/pages/PrivacyPolicyDoc";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How ZSTronics collects, uses, and protects your data — plainly stated: form data goes to our own n8n pipeline, analytics only with consent, nothing is sold.",
  path: "/privacy-policy",
});

export default function MobilePrivacyPolicy() {
  return <PrivacyPolicyDoc compact />;
}
