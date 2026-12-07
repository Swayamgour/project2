import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/success/SuccessStoryPatientOutreachThatPeopleActuallyRespondTo";

export const revalidate = 600;

const formatSlug = (s = "") =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: apiData } = await fetchApi("getCaseStudyStoryBySlug", slug);
  const pageData = apiData?.data;
  const label = pageData?.title || formatSlug(slug);
  return buildMetadata(
    pageData?.seo?.metaTitle || `${label} | Client Success`,
    pageData?.seo?.metaDescription ||
      pageData?.summary ||
      pageData?.description ||
      `Case study: ${label} — challenge, solution architecture, and measurable outcomes by JJC Systems.`,
    {
      keywords: pageData?.seo?.keywords,
      canonicalUrl: pageData?.seo?.canonicalUrl,
      ogImage: pageData?.seo?.ogImage,
      type: "article",
      modifiedTime: pageData?.updatedAt,
    },
    { path: `/success/story/${slug}` }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const storyRes = await fetchApi("getCaseStudyStoryBySlug", slug);
  if (storyRes.status === 404) notFound();
  assertUpstream(storyRes);

  const pageData = storyRes.data?.data;
  const storyId = pageData?._id;
  const relatedRes = storyId ? await fetchApi("getRelatedStoryById", storyId) : { data: null };
  if (storyId) assertUpstream(relatedRes, { allow404: true });

  const title = pageData?.title || formatSlug(slug);

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            type: "Article",
            title,
            description: pageData?.seo?.metaDescription || pageData?.summary || pageData?.description,
            path: `/success/story/${slug}`,
            image: pageData?.seo?.ogImage,
            datePublished: pageData?.createdAt,
            dateModified: pageData?.updatedAt,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Client Success", url: "/case-studies" },
            { name: title, url: `/success/story/${slug}` },
          ]),
        ]}
      />
      <PreloadApi
        entries={[
          { endpointName: "getCaseStudyStoryBySlug", arg: slug, value: storyRes.data },
          { endpointName: "getRelatedStoryById", arg: storyId, value: relatedRes.data },
        ]}
      />
      <View />
    </>
  );
}
