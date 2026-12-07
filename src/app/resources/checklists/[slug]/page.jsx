import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/resources/ChecklistsDetail";

export const revalidate = 600;

export async function generateStaticParams() {
  const { data } = await fetchApi("getChecklists");
  return (data?.data || []).filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: apiData } = await fetchApi("getChecklistsBySlug", slug);
  const checklist = apiData?.data;
  return buildMetadata(
    checklist?.seo?.metaTitle || (checklist?.title ? `${checklist.title} | Checklists` : "Checklists"),
    checklist?.seo?.metaDescription || checklist?.description || "",
    {
      keywords: checklist?.seo?.keywords,
      canonicalUrl: checklist?.seo?.canonicalUrl,
      ogImage: checklist?.seo?.ogImage,
      type: "article",
      modifiedTime: checklist?.updatedAt,
    },
    { path: `/resources/checklists/${slug}` }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { data, status } = await fetchApi("getChecklistsBySlug", slug);
  if (status === 404) notFound();
  assertUpstream({ data, status });

  const checklist = data?.data;

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            type: "HowTo",
            title: checklist?.title,
            description: checklist?.seo?.metaDescription || checklist?.description,
            path: `/resources/checklists/${slug}`,
            image: checklist?.seo?.ogImage,
            datePublished: checklist?.createdAt,
            dateModified: checklist?.updatedAt,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Resources", url: "/resources" },
            { name: "Checklists", url: "/resources/checklists" },
            ...(checklist?.title ? [{ name: checklist.title, url: `/resources/checklists/${slug}` }] : []),
          ]),
        ]}
      />
      <PreloadApi entries={[{ endpointName: "getChecklistsBySlug", arg: slug, value: data }]} />
      <View />
    </>
  );
}
