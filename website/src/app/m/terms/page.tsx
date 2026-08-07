import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { TermsDoc } from "@/components/pages/TermsDoc";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "Terms for using the ZSTronics website and engaging our AI automation services — fixed written quotes, clear IP ownership, no surprise clauses.",
  path: "/terms",
});

export default function MobileTerms() {
  return <TermsDoc compact />;
}
