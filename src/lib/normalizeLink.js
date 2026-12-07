const EXACT_MAP = {
  "/about": "/about",
  "/About": "/about",
  "/featured-success": "/featured-success",
  "/FeaturedSuccess": "/featured-success",
  "/contact.html": "/contact",
  "/inquiries.html": "/contact",
  "/onboarding.html": "/why-us/onboarding-guide",
  "/approach": "/why-us/our-approach",
  "/guides": "/resources/guides",
  "/checklists": "/resources/checklists",
  "/success": "/case-studies",
  "/success/featured": "/featured-success",
  "/client-success": "/case-studies",
  "/professional-it-services": "/services",
  "/it-services": "/services",

  // Short platform slugs -> live platform / service slugs
  "/platforms/azure": "/platforms/microsoft-azure-cloud",
  "/platforms/azure-cloud": "/platforms/microsoft-azure-cloud",
  "/platforms/azure-virtual-desktop": "/platforms/microsoft-azure-virtual-desktop",
  "/platforms/intune": "/platforms/microsoft-intune",
  "/platforms/purview": "/platforms/microsoft-purview",
  "/platforms/fabric": "/platforms/microsoft-fabric",
  "/platforms/defender": "/platforms/microsoft-defender",
  "/platforms/business-central": "/platforms/dynamics-365-business-central",
  "/platforms/d365-sales": "/platforms/dynamics-365-sales",
  "/platforms/d365-finance": "/platforms/dynamics-365-finance",
  "/platforms/d365-customer-service": "/platforms/dynamics-365-customer-service",
  "/platforms/d365-field-service": "/platforms/dynamics-365-field-service",
  "/platforms/d365-customer-insights": "/platforms/dynamics-365-customer-insights",
  "/platforms/d365-contact-center": "/platforms/dynamics-365-contact-center",
  "/platforms/d365-project-operations": "/platforms/dynamics-365-project-operations",
  "/platforms/power-platform": "/platforms/microsoft-power-platform",
  "/platforms/power-bi": "/services/business-intelligence-reporting",
  "/platforms/sharepoint": "/services/intranet-portals-document-management",
  "/platforms/cybersecurity": "/services/cybersecurity-identity-compliance",

  // Legacy / mismatched service & industry slugs
  "/services/microsoft-dynamics-365-solutions": "/services/enterprise-resource-platform",
  "/services/managed-cloud-services": "/services/cloud-infrastructure",
  "/industries/professional-services-rental": "/industries/professional-services",

  // Legacy CaseStudy category slugs -> live /success/:slug
  "/success/small-mid-market-enterprises": "/success/small-and-mid-market-enterprises",
  "/success/construction-field-services": "/success/construction-and-field-services",
  "/success/industry-small-mid-market": "/success/small-and-mid-market-enterprises",
  "/success/industry-retail-distribution": "/success/retail-and-distribution",
  "/success/industry-construction-field-services": "/success/construction-and-field-services",
  "/success/industry-nonprofits-associations": "/success/nonprofits-and-associations",
  "/success/capability-modern-work-automation": "/success/modern-work-and-automation",
  "/success/capability-data-ai-integration": "/success/data-ai-and-integration",
  "/success/capability-managed-it-security": "/success/managed-it-and-security",
  "/success/capability-strategy-transformation": "/success/strategy-and-transformation",
  "/client-success/capability-strategy-transformation": "/success/strategy-transformation",
  "/client-success/modern-work-automation": "/success/modern-work-and-automation",
  "/client-success/small-mid-market": "/success/small-and-mid-market-enterprises",
  "/client-success/construction-field-services": "/success/construction-and-field-services",
  "/client-success/nonprofits-associations": "/success/nonprofits-and-associations",
  "/client-success/retail-distribution": "/success/retail-and-distribution",
  "/client-success/managed-it-security": "/success/managed-it-and-security",

  // Truncated / missing story slugs
  "/success/story/twenty-million-records-a-year-processed-without-new":
    "/success/story/twenty-million-records-a-year-processed-without-new-headcount",
  "/success/story/threat-detection-and-data-governance-across-a-hybrid-global-estate":
    "/case-studies",
};

export const PLATFORM_SLUG_MAP = {
  azure: "/platforms/microsoft-azure-cloud",
  "azure-cloud": "/platforms/microsoft-azure-cloud",
  "azure-virtual-desktop": "/platforms/microsoft-azure-virtual-desktop",
  intune: "/platforms/microsoft-intune",
  purview: "/platforms/microsoft-purview",
  fabric: "/platforms/microsoft-fabric",
  defender: "/platforms/microsoft-defender",
  "business-central": "/platforms/dynamics-365-business-central",
  "d365-sales": "/platforms/dynamics-365-sales",
  "d365-finance": "/platforms/dynamics-365-finance",
  "d365-customer-service": "/platforms/dynamics-365-customer-service",
  "d365-field-service": "/platforms/dynamics-365-field-service",
  "d365-customer-insights": "/platforms/dynamics-365-customer-insights",
  "d365-contact-center": "/platforms/dynamics-365-contact-center",
  "d365-project-operations": "/platforms/dynamics-365-project-operations",
  "power-platform": "/platforms/microsoft-power-platform",
  "power-bi": "/services/business-intelligence-reporting",
  sharepoint: "/services/intranet-portals-document-management",
  cybersecurity: "/services/cybersecurity-identity-compliance",
};

export function resolvePlatformHref(platformSlug) {
  if (!platformSlug) return "/platforms";
  return PLATFORM_SLUG_MAP[platformSlug] || `/platforms/${platformSlug}`;
}

export function normalizeLink(href, fallback = "/") {
  if (!href || typeof href !== "string") return fallback;
  const trimmed = href.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("#") || /^https?:\/\//i.test(trimmed) || trimmed.startsWith("mailto:") || trimmed.startsWith("tel:")) {
    return trimmed;
  }

  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  const clean = withSlash.length > 1 ? withSlash.replace(/\/+$/, "") : withSlash;

  if (EXACT_MAP[clean]) return EXACT_MAP[clean];

  if (clean.startsWith("/guides/")) {
    return `/resources/guide/${clean.slice("/guides/".length)}`;
  }
  if (clean.startsWith("/checklists/")) {
    return `/resources/checklists/${clean.slice("/checklists/".length)}`;
  }
  if (clean.startsWith("/client-success/")) {
    return `/success/${clean.slice("/client-success/".length)}`;
  }
  if (clean.startsWith("/success/industry-")) {
    return `/success/${clean.slice("/success/industry-".length)}`;
  }
  if (clean.startsWith("/success/capability-")) {
    return `/success/${clean.slice("/success/capability-".length)}`;
  }

  return clean;
}
