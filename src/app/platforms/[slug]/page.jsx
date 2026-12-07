import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { breadcrumbSchema, serviceSchema, faqSchema } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/platforms/PlatformsMicrosoft365";

export const revalidate = 600;

const formatSlug = (s = "") =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateStaticParams() {
  const { data } = await fetchApi("getCategory");
  const root = (data?.data || []).find((c) => c.slug === "platforms");
  return (root?.subcategories || [])
    .flatMap((c) => c.items || [])
    .filter((i) => i.slug)
    .map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: apiData } = await fetchApi("getPlatformBySlug", slug);
  const pageData = apiData?.data;
  const label = pageData?.title || formatSlug(slug);
  return buildMetadata(
    pageData?.seo?.metaTitle || `${label} Consulting & Implementation`,
    pageData?.seo?.metaDescription ||
      pageData?.shortDescription ||
      `${label} consulting, implementation, migration, and managed support by JJC Systems.`,
    {
      keywords: pageData?.seo?.keywords,
      canonicalUrl: pageData?.seo?.canonicalUrl,
      ogImage: pageData?.seo?.ogImage || pageData?.hero?.image?.url,
    },
    { path: `/platforms/${slug}` }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { data, status } = await fetchApi("getPlatformBySlug", slug);
  if (status === 404) notFound();
  assertUpstream({ data, status });

  const pageData = data?.data;
  const title = pageData?.title || formatSlug(slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: `${title} Consulting & Implementation`,
            description: pageData?.shortDescription || pageData?.seo?.metaDescription,
            path: `/platforms/${slug}`,
            serviceType: `${title} Platform Services`,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Platforms", url: "/platforms" },
            { name: title, url: `/platforms/${slug}` },
          ]),
          faqSchema(pageData?.faqs?.items),
        ]}
      />
      <PreloadApi entries={[{ endpointName: "getPlatformBySlug", arg: slug, value: data }]} />
      <View />
    </>
  );
}
