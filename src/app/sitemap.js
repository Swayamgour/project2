import { SITE_URL, API_URL } from "@/lib/site";
import { TOPICS } from "@/config/topics";

export const dynamic = "force-dynamic";

const STATIC_ROUTES = [
  { path: "/", changeFrequency: "daily", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/featured-success", changeFrequency: "monthly", priority: 0.7 },
  { path: "/services", changeFrequency: "weekly", priority: 0.9 },
  { path: "/platforms", changeFrequency: "weekly", priority: 0.9 },
  { path: "/industries", changeFrequency: "weekly", priority: 0.9 },
  { path: "/case-studies", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog", changeFrequency: "daily", priority: 0.9 },
  { path: "/resources", changeFrequency: "weekly", priority: 0.8 },
  { path: "/resources/guides", changeFrequency: "weekly", priority: 0.8 },
  { path: "/resources/checklists", changeFrequency: "weekly", priority: 0.8 },
  { path: "/resources/whitepapers", changeFrequency: "weekly", priority: 0.8 },
  { path: "/resources/events", changeFrequency: "monthly", priority: 0.6 },
  { path: "/why-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/why-us/careers", changeFrequency: "monthly", priority: 0.6 },
  { path: "/why-us/faq", changeFrequency: "monthly", priority: 0.8 },
  { path: "/why-us/locations", changeFrequency: "monthly", priority: 0.7 },
  { path: "/why-us/onboarding-guide", changeFrequency: "monthly", priority: 0.7 },
  { path: "/why-us/our-approach", changeFrequency: "monthly", priority: 0.8 },
  { path: "/why-us/partners", changeFrequency: "monthly", priority: 0.7 },
  { path: "/company/leadership", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
];

async function fetchSitemapData() {
  try {
    const res = await fetch(`${API_URL}/seo/sitemap`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || null;
  } catch {
    return null;
  }
}

export default async function sitemap() {
  const now = new Date();
  const entries = new Map();

  const add = (path, lastModified, changeFrequency = "weekly", priority = 0.7) => {
    if (!path) return;
    const clean = path === "/" ? "" : path.replace(/\/+$/, "");
    entries.set(`${SITE_URL}${clean}`, {
      url: `${SITE_URL}${clean}`,
      lastModified: lastModified ? new Date(lastModified) : now,
      changeFrequency,
      priority,
    });
  };

  STATIC_ROUTES.forEach((r) => add(r.path, now, r.changeFrequency, r.priority));
  Object.keys(TOPICS).forEach((topic) =>
    add(`/resources/topics/${topic}`, now, "weekly", 0.6)
  );

  const data = await fetchSitemapData();
  if (data) {
    (data.services || []).forEach((item) =>
      add(`/services/${item.slug}`, item.updatedAt, "weekly", 0.85)
    );
    (data.platforms || []).forEach((item) =>
      add(`/platforms/${item.slug}`, item.updatedAt, "weekly", 0.85)
    );
    (data.industries || []).forEach((item) =>
      add(`/industries/${item.slug}`, item.updatedAt, "weekly", 0.85)
    );
    (data.caseStudies || []).forEach((item) =>
      add(`/success/${item.slug}`, item.updatedAt, "monthly", 0.75)
    );
    (data.caseStudyStories || []).forEach((item) =>
      add(`/success/story/${item.slug}`, item.updatedAt, "monthly", 0.75)
    );
    (data.blogPosts || []).forEach((item) =>
      add(`/blog/${item.slug}`, item.updatedAt, "weekly", 0.8)
    );
    (data.guides || []).forEach((item) =>
      add(`/resources/guide/${item.slug}`, item.updatedAt, "monthly", 0.75)
    );
    (data.checklists || []).forEach((item) =>
      add(`/resources/checklists/${item.slug}`, item.updatedAt, "monthly", 0.75)
    );
    (data.whitepapers || []).forEach((item) =>
      add(`/resources/whitepapers/${item.slug}`, item.updatedAt, "monthly", 0.75)
    );
  }

  return Array.from(entries.values());
}
