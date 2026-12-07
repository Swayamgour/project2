import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/resources/GuidesDetail";

export const revalidate = 600;

export async function generateStaticParams() {
  const { data } = await fetchApi("getGuides");
  return (data?.data || []).filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: apiData } = await fetchApi("getGuideBySlug", slug);
  const guideData = apiData?.data;
  return buildMetadata(
    guideData?.seo?.metaTitle || (guideData?.title ? `${guideData.title} | Guides` : "Guides"),
    guideData?.seo?.metaDescription || guideData?.description || "",
    {
      keywords: guideData?.seo?.keywords,
      canonicalUrl: guideData?.seo?.canonicalUrl,
      ogImage: guideData?.seo?.ogImage,
      type: "article",
      modifiedTime: guideData?.updatedAt,
    },
    { path: `/resources/guide/${slug}` }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { data, status } = await fetchApi("getGuideBySlug", slug);
  if (status === 404) notFound();
  assertUpstream({ data, status });

  const guide = data?.data;

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            type: "TechArticle",
            title: guide?.title,
            description: guide?.seo?.metaDescription || guide?.description,
            path: `/resources/guide/${slug}`,
            image: guide?.seo?.ogImage,
            datePublished: guide?.createdAt,
            dateModified: guide?.updatedAt,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Resources", url: "/resources" },
            { name: "Guides", url: "/resources/guides" },
            ...(guide?.title ? [{ name: guide.title, url: `/resources/guide/${slug}` }] : []),
          ]),
        ]}
      />
      <PreloadApi entries={[{ endpointName: "getGuideBySlug", arg: slug, value: data }]} />
      <View />
    </>
  );
}
