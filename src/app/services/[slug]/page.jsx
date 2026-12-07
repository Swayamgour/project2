import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/services/ServicesItStrategyConsulting";

export const revalidate = 600;

const formatSlug = (s = "") =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateStaticParams() {
  const { data } = await fetchApi("getCategory");
  const root = (data?.data || []).find((c) => c.slug === "services");
  return (root?.subcategories || [])
    .flatMap((c) => c.items || [])
    .filter((i) => i.slug)
    .map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: apiData } = await fetchApi("getServiceBySlug", slug);
  const pageData = apiData?.data;
  const fallbackTitle = pageData?.title || formatSlug(slug);
  return buildMetadata(
    pageData?.seo?.metaTitle || fallbackTitle,
    pageData?.seo?.metaDescription || pageData?.shortDescription || "",
    {
      keywords: pageData?.seo?.keywords,
      canonicalUrl: pageData?.seo?.canonicalUrl,
      ogImage: pageData?.seo?.ogImage || pageData?.hero?.image?.url,
    },
    { path: `/services/${slug}` }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { data, status } = await fetchApi("getServiceBySlug", slug);
  if (status === 404) notFound();
  assertUpstream({ data, status });

  const pageData = data?.data;
  const title = pageData?.title || formatSlug(slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: title,
            description: pageData?.shortDescription || pageData?.seo?.metaDescription,
            path: `/services/${slug}`,
            serviceType: pageData?.groupName || "IT Consulting Service",
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: title, url: `/services/${slug}` },
          ]),
          faqSchema(pageData?.faqs?.items),
        ]}
      />
      <PreloadApi entries={[{ endpointName: "getServiceBySlug", arg: slug, value: data }]} />
      <View />
    </>
  );
}
