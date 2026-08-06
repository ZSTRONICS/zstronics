import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo/meta";
import { JsonLd, serviceGraph } from "@/lib/seo/jsonld";
import { getService, services } from "@/content/services";
import { ServiceDetail } from "@/components/pages/ServiceDetail";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return buildMetadata({
      title: "Service not found",
      description: "The requested service page does not exist.",
      path: `/services/${slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: service.meta.title,
    description: service.meta.description,
    path: `/services/${service.slug}`,
  });
}

export default async function MobileServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd data={serviceGraph(service)} />
      <ServiceDetail service={service} compact />
    </>
  );
}
