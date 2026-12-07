import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { breadcrumbSchema } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/success/SuccessIndustryHealthcare";

export const revalidate = 600;

const formatSlug = (s = "") =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: apiData } = await fetchApi("getCaseStudyBySlug", slug);
  const pageData = apiData?.data;
  const label = pageData?.title || formatSlug(slug);
  const rawCanonical = pageData?.seo?.canonicalUrl;
  const safeCanonical =
    rawCanonical && !String(rawCanonical).includes("/client-success")
      ? rawCanonical
      : undefined;
  return buildMetadata(
    pageData?.seo?.metaTitle || `${label} Success Stories`,
    pageData?.seo?.metaDescription ||
      pageData?.description ||
      `Documented Microsoft platform outcomes in ${label}, with the challenge, approach, and measured results.`,
    {
      keywords: pageData?.seo?.keywords,
      canonicalUrl: safeCanonical,
      ogImage: pageData?.seo?.ogImage,
    },
    { path: `/success/${slug}` }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { data, status } = await fetchApi("getCaseStudyBySlug", slug);
  if (status === 404) notFound();
  assertUpstream({ data, status });

  const pageData = data?.data;
  const title = pageData?.title || formatSlug(slug);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Client Success", url: "/case-studies" },
          { name: title, url: `/success/${slug}` },
        ])}
      />
      <PreloadApi entries={[{ endpointName: "getCaseStudyBySlug", arg: slug, value: data }]} />
      <View />
    </>
  );
}
