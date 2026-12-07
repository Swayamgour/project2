import { SITE_URL, SITE_NAME, API_URL } from "@/lib/site";

export const revalidate = 1800;

function escapeXml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  let posts = [];
  try {
    const res = await fetch(`${API_URL}/blog?limit=50`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 1800 },
    });
    if (res.ok) {
      const json = await res.json();
      posts = json?.data || [];
    }
  } catch {
    posts = [];
  }

  const itemsXml = posts
    .filter((p) => p?.slug && p?.title)
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.slug}`;
      const pubDate = new Date(post.publishedAt || post.updatedAt || Date.now()).toUTCString();
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.description || "")}</description>
      ${post.author ? `<author>${escapeXml(post.author)}</author>` : ""}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)} Blog</title>
    <link>${escapeXml(`${SITE_URL}/blog`)}</link>
    <description>Practical insights on Microsoft Dynamics 365, Azure, Microsoft 365, Copilot, cybersecurity, and IT strategy.</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
