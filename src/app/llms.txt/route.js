import { SITE_URL, API_URL, SITE_NAME } from "@/lib/site";

export const revalidate = 3600;

async function safeJson(path) {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function GET() {
  const [catRes, blogsRes, guidesRes, checklistsRes, whitepapersRes, storiesRes] =
    await Promise.all([
      safeJson("/categories"),
      safeJson("/blog?limit=25"),
      safeJson("/guides"),
      safeJson("/checklists"),
      safeJson("/whitepapers"),
      safeJson("/case-study-stories"),
    ]);

  const categories = catRes?.data || [];
  const flattenItems = (slug) => {
    const cat = categories.find((c) => c.slug === slug);
    return (cat?.subcategories || []).flatMap((sub) => sub.items || []);
  };

  const services = flattenItems("services");
  const platforms = flattenItems("platforms");
  const industries = flattenItems("industries");
  const blogs = blogsRes?.data || [];
  const guides = guidesRes?.data || [];
  const checklists = checklistsRes?.data || [];
  const whitepapers = whitepapersRes?.data || [];
  const stories = storiesRes?.data || [];

  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> JJC Systems is a Microsoft-focused technology consulting and managed IT partner specializing in Dynamics 365, Microsoft Azure, Microsoft 365, Copilot & AI readiness, cybersecurity, and custom business applications across North America, the Middle East, and India.`,
    "",
    `- Website: ${SITE_URL}`,
    `- Contact: ${SITE_URL}/contact`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    `- RSS Feed: ${SITE_URL}/rss.xml`,
    "",
    "## Core Company Pages",
    `- [About JJC Systems](${SITE_URL}/about): Firm overview, 40+ years combined experience, single-partner accountability.`,
    `- [Why Us](${SITE_URL}/why-us): How we structure engagements, fixed-price projects, and 24/7 follow-the-sun support.`,
    `- [Our Approach](${SITE_URL}/why-us/our-approach): Discovery, baseline measurement, implementation, and adoption methodology.`,
    `- [Leadership](${SITE_URL}/company/leadership): Executive team and named delivery accountability roles.`,
    `- [Locations](${SITE_URL}/why-us/locations): 8 global offices across the US, Saudi Arabia, UAE, and India.`,
    `- [FAQ](${SITE_URL}/why-us/faq): Common questions on pricing, scope, security, SLAs, and ownership.`,
    "",
  ];

  const appendSection = (heading, items, buildUrl, descFn) => {
    if (!items.length) return;
    lines.push(`## ${heading}`);
    items.forEach((item) => {
      const title = item.title || item.name;
      const slug = item.slug;
      if (!title || !slug) return;
      const desc = (descFn(item) || "").replace(/\s+/g, " ").trim();
      lines.push(`- [${title}](${SITE_URL}${buildUrl(slug)})${desc ? `: ${desc}` : ""}`);
    });
    lines.push("");
  };

  appendSection("Services", services, (s) => `/services/${s}`, (i) => i.description);
  appendSection("Microsoft Platforms", platforms, (s) => `/platforms/${s}`, (i) => i.description);
  appendSection("Industries", industries, (s) => `/industries/${s}`, (i) => i.description);
  appendSection("Client Success Stories", stories, (s) => `/success/story/${s}`, (i) => i.summary || i.description);
  appendSection("Implementation Guides", guides, (s) => `/resources/guide/${s}`, (i) => i.description);
  appendSection("Whitepapers", whitepapers, (s) => `/resources/whitepapers/${s}`, (i) => i.description);
  appendSection("Checklists", checklists, (s) => `/resources/checklists/${s}`, (i) => i.description);
  appendSection("Recent Blog Insights", blogs, (s) => `/blog/${s}`, (i) => i.description);

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
