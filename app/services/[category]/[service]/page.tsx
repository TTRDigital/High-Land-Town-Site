import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceTemplate } from "@/components/ServiceTemplate";
import { pageMetadata } from "@/lib/site";
import { services, getService, servicePath } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.filter((s) => s.category !== null).map((s) => ({ category: s.category!, service: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]/[service]">): Promise<Metadata> {
  const { service } = await params;
  const s = getService(service);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: servicePath(s), image: s.image });
}

export default async function ServicePage({ params }: PageProps<"/services/[category]/[service]">) {
  const { category, service } = await params;
  const s = getService(service);
  if (!s || s.category !== category) notFound();
  return <ServiceTemplate service={s} />;
}
