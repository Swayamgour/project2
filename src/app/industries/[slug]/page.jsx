import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/industries/IndustriesHealthcare";

export const revalidate = 600;

const formatSlug = (s = "") =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateStaticParams() {
  const { data } = await fetchApi("getCategory");
  const root = (data?.data || []).find((c) => c.slug === "industries");
  return (root?.subcategories || [])
    .flatMap((c) => c.items || [])
    .filter((i) => i.slug)
    .map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: apiData } = await fetchApi("getIndustryBySlug", slug);
  const pageData = apiData?.data;
  const label = pageData?.title || formatSlug(slug);
  return buildMetadata(
    pageData?.seo?.metaTitle || `${label} Technology Consulting`,
    pageData?.seo?.metaDescription ||
      pageData?.shortDescription ||
      `Microsoft technology consulting, security, and managed IT solutions for ${label}.`,
    {
      keywords: pageData?.seo?.keywords,
      canonicalUrl: pageData?.seo?.canonicalUrl,
      ogImage: pageData?.seo?.ogImage || pageData?.hero?.image?.url,
    },
    { path: `/industries/${slug}` }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { data, status } = await fetchApi("getIndustryBySlug", slug);
  if (status === 404) notFound();
  assertUpstream({ data, status });

  const pageData = data?.data;
  const title = pageData?.title || formatSlug(slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: `${title} Technology Consulting`,
            description: pageData?.shortDescription || pageData?.seo?.metaDescription,
            path: `/industries/${slug}`,
            serviceType: `${title} IT Consulting`,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Industries", url: "/industries" },
            { name: title, url: `/industries/${slug}` },
          ]),
          faqSchema(pageData?.faqs?.items),
        ]}
      />
      <PreloadApi entries={[{ endpointName: "getIndustryBySlug", arg: slug, value: data }]} />
      <View />
    </>
  );
}
