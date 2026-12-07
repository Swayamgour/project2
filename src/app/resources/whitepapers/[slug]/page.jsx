import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/resources/WhitepapersDetail";

export const revalidate = 600;

export async function generateStaticParams() {
  const { data } = await fetchApi("getWhitepapers");
  return (data?.data || []).filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: apiData } = await fetchApi("getWhitepapersBySlug", slug);
  const whitepaper = apiData?.data;
  return buildMetadata(
    whitepaper?.seo?.metaTitle || (whitepaper?.title ? `${whitepaper.title} | Whitepapers` : "Whitepapers"),
    whitepaper?.seo?.metaDescription || whitepaper?.description || "",
    {
      keywords: whitepaper?.seo?.keywords,
      canonicalUrl: whitepaper?.seo?.canonicalUrl,
      ogImage: whitepaper?.seo?.ogImage,
      type: "article",
      modifiedTime: whitepaper?.updatedAt,
    },
    { path: `/resources/whitepapers/${slug}` }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { data, status } = await fetchApi("getWhitepapersBySlug", slug);
  if (status === 404) notFound();
  assertUpstream({ data, status });

  const whitepaper = data?.data;

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            type: "TechArticle",
            title: whitepaper?.title,
            description: whitepaper?.seo?.metaDescription || whitepaper?.description,
            path: `/resources/whitepapers/${slug}`,
            image: whitepaper?.seo?.ogImage,
            datePublished: whitepaper?.createdAt,
            dateModified: whitepaper?.updatedAt,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Resources", url: "/resources" },
            { name: "Whitepapers", url: "/resources/whitepapers" },
            ...(whitepaper?.title ? [{ name: whitepaper.title, url: `/resources/whitepapers/${slug}` }] : []),
          ]),
        ]}
      />
      <PreloadApi entries={[{ endpointName: "getWhitepapersBySlug", arg: slug, value: data }]} />
      <View />
    </>
  );
}
