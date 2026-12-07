import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "./site";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const SOCIAL_PROFILES = [
  "https://www.linkedin.com/company/jjc-systems",
  "https://twitter.com/JJCSystems",
  "https://www.facebook.com/people/JJC-Systems-Computer-Services-Azure-Intune/100089050985358/",
  "https://www.instagram.com/jjcsystems/",
];

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    legalName: "JJC Systems",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/assets/logo1.png`,
    },
    image: DEFAULT_OG_IMAGE,
    description:
      "Microsoft consulting, Dynamics 365, Azure, Microsoft 365, cybersecurity, and managed IT partner.",
    sameAs: SOCIAL_PROFILES,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+1-888-329-0625",
        contactType: "customer service",
        email: "info@jjcsystems.com",
        areaServed: ["US", "SA", "AE", "IN"],
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "technical support",
        email: "support@jjcsystems.com",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/blog?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(items = []) {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.url
        ? { item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}` }
        : {}),
    })),
  };
}

export function serviceSchema({ name, description, path, serviceType }) {
  if (!name) return null;
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description: description || undefined,
    serviceType: serviceType || name,
    url,
    provider: { "@id": ORG_ID },
    areaServed: ["US", "SA", "AE", "IN"],
  };
}

export function articleSchema({
  type = "BlogPosting",
  title,
  description,
  path,
  image,
  datePublished,
  dateModified,
  authorName,
}) {
  if (!title) return null;
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    headline: title,
    description: description || undefined,
    image: image ? (image.startsWith("http") ? image : `${SITE_URL}${image}`) : DEFAULT_OG_IMAGE,
    datePublished: datePublished ? new Date(datePublished).toISOString() : undefined,
    dateModified: dateModified
      ? new Date(dateModified).toISOString()
      : datePublished
      ? new Date(datePublished).toISOString()
      : undefined,
    author: authorName && authorName !== SITE_NAME
      ? { "@type": "Person", name: authorName, worksFor: { "@id": ORG_ID } }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function faqSchema(items = []) {
  const valid = (items || []).filter((f) => f?.question && f?.answer);
  if (!valid.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: valid.map((f) => ({
      "@type": "Question",
      name: String(f.question).trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: String(f.answer).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
      },
    })),
  };
}

export function localBusinessSchemas(offices = []) {
  return offices.map((office) => ({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${SITE_NAME} — ${office.city || office.title}`,
    url: `${SITE_URL}/why-us/locations`,
    image: DEFAULT_OG_IMAGE,
    telephone: "+1-888-329-0625",
    parentOrganization: { "@id": ORG_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
    },
  }));
}

export function personSchemas(members = []) {
  return (members || [])
    .filter((m) => m?.title)
    .map((m) => ({
      "@context": "https://schema.org",
      "@type": "Person",
      name: m.title,
      jobTitle: m.subtitle || undefined,
      description: m.description || undefined,
      image: m.image?.url || undefined,
      worksFor: { "@id": ORG_ID },
    }));
}
