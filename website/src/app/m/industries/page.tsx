import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { JsonLd, breadcrumbGraph } from "@/lib/seo/jsonld";
import { industriesMeta } from "@/content/industries";
import { IndustriesDoc } from "@/components/pages/IndustriesDoc";

export const metadata: Metadata = buildMetadata({
  title: industriesMeta.title,
  description: industriesMeta.description,
  path: "/industries",
});

export default function MobileIndustriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbGraph([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <IndustriesDoc compact />
    </>
  );
}
