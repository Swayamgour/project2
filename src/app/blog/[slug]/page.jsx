import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/blog/BlogDetails";

export const revalidate = 600;

export async function generateStaticParams() {
  const { data } = await fetchApi("getPublishedBlogs");
  return (data?.data || []).filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { data: apiData } = await fetchApi("getBlogBySlug", slug);
  const blogData = apiData?.data;
  return buildMetadata(
    blogData?.seo?.metaTitle || blogData?.title || "Blog",
    blogData?.seo?.metaDescription || blogData?.description || "",
    {
      keywords: blogData?.seo?.keywords,
      canonicalUrl: blogData?.seo?.canonicalUrl,
      ogImage: blogData?.seo?.ogImage || blogData?.featureImage,
      type: "article",
      publishedTime: blogData?.publishedAt,
      modifiedTime: blogData?.updatedAt || blogData?.publishedAt,
      authors: blogData?.author ? [blogData.author] : undefined,
    },
    { path: `/blog/${slug}` }
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { data, status } = await fetchApi("getBlogBySlug", slug);
  if (status === 404) notFound();
  assertUpstream({ data, status });

  const blogData = data?.data;

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            type: "BlogPosting",
            title: blogData?.title,
            description: blogData?.seo?.metaDescription || blogData?.description,
            path: `/blog/${slug}`,
            image: blogData?.seo?.ogImage || blogData?.featureImage,
            datePublished: blogData?.publishedAt,
            dateModified: blogData?.updatedAt || blogData?.publishedAt,
            authorName: blogData?.author,
          }),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            ...(blogData?.title ? [{ name: blogData.title, url: `/blog/${slug}` }] : []),
          ]),
          faqSchema(blogData?.faqs),
        ]}
      />
      <PreloadApi entries={[{ endpointName: "getBlogBySlug", arg: slug, value: data }]} />
      <View />
    </>
  );
}
