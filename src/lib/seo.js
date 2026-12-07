import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "./site";

function absolute(url) {
  const u = String(url).trim();
  if (/^https?:\/\//i.test(u)) return u;
  return `${SITE_URL}/${u.replace(/^\/+/, "")}`;
}

/**
 * Strip trailing "| JJC Systems" so titles never double up with RootLayout's
 * `title.template: "%s | JJC Systems"`.
 */
export function normalizeTitle(title) {
  if (!title) return undefined;
  return String(title).replace(/\s*\|\s*JJC Systems\s*$/i, "").trim() || undefined;
}

/**
 * Server-side Metadata builder for generateMetadata() / `export const metadata`.
 *
 *   buildMetadata(title, description, { keywords, canonicalUrl, ogImage, type, publishedTime, modifiedTime, authors, noIndex }, { path })
 */
export function buildMetadata(title, description, options = {}, { path = "/" } = {}) {
  const {
    keywords,
    canonicalUrl,
    ogImage,
    type = "website",
    publishedTime,
    modifiedTime,
    authors,
    noIndex = false,
  } = options || {};

  const cleanTitle = normalizeTitle(title);
  const cleanPath = path.replace(/\/+$/, "") || "/";
  const canonical =
    canonicalUrl && String(canonicalUrl).trim()
      ? absolute(canonicalUrl)
      : `${SITE_URL}${cleanPath}`;

  const image = ogImage ? absolute(ogImage) : DEFAULT_OG_IMAGE;
  const kw = Array.isArray(keywords) ? keywords.join(", ") : keywords || undefined;

  return {
    ...(cleanTitle ? { title: cleanTitle } : {}),
    ...(description ? { description } : {}),
    ...(kw ? { keywords: kw } : {}),
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical },
    openGraph: {
      type,
      siteName: SITE_NAME,
      url: canonical,
      ...(cleanTitle ? { title: cleanTitle } : {}),
      ...(description ? { description } : {}),
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      ...(type === "article" && authors?.length ? { authors } : {}),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      ...(cleanTitle ? { title: cleanTitle } : {}),
      ...(description ? { description } : {}),
      images: [image],
    },
  };
}
