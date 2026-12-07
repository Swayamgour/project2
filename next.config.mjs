/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "jjcsystems.com" },
      { protocol: "https", hostname: "www.jjcsystems.com" },
    ],
  },
  async redirects() {
    return [
      // Legacy HTML & utility redirects
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/inquiries.html", destination: "/contact", permanent: true },
      { source: "/onboarding.html", destination: "/why-us/onboarding-guide", permanent: true },
      { source: "/approach", destination: "/why-us/our-approach", permanent: true },
      { source: "/professional-it-services", destination: "/services", permanent: true },
      { source: "/it-services", destination: "/services", permanent: true },

      // Guides & Checklists short paths -> /resources/*
      { source: "/guides", destination: "/resources/guides", permanent: true },
      { source: "/guides/:slug", destination: "/resources/guide/:slug", permanent: true },
      { source: "/checklists", destination: "/resources/checklists", permanent: true },
      { source: "/checklists/:slug", destination: "/resources/checklists/:slug", permanent: true },

      // Success & Client Success redirects
      { source: "/success", destination: "/case-studies", permanent: true },
      { source: "/success/featured", destination: "/featured-success", permanent: true },
      { source: "/client-success", destination: "/case-studies", permanent: true },
      { source: "/client-success/capability-strategy-transformation", destination: "/success/strategy-transformation", permanent: true },
      { source: "/client-success/modern-work-automation", destination: "/success/modern-work-and-automation", permanent: true },
      { source: "/client-success/small-mid-market", destination: "/success/small-and-mid-market-enterprises", permanent: true },
      { source: "/client-success/construction-field-services", destination: "/success/construction-and-field-services", permanent: true },
      { source: "/client-success/nonprofits-associations", destination: "/success/nonprofits-and-associations", permanent: true },
      { source: "/client-success/retail-distribution", destination: "/success/retail-and-distribution", permanent: true },
      { source: "/client-success/managed-it-security", destination: "/success/managed-it-and-security", permanent: true },
      { source: "/client-success/:slug", destination: "/success/:slug", permanent: true },

      // Legacy /success/industry-* and /success/capability-*
      { source: "/success/small-mid-market-enterprises", destination: "/success/small-and-mid-market-enterprises", permanent: true },
      { source: "/success/construction-field-services", destination: "/success/construction-and-field-services", permanent: true },
      { source: "/success/industry-small-mid-market", destination: "/success/small-and-mid-market-enterprises", permanent: true },
      { source: "/success/industry-retail-distribution", destination: "/success/retail-and-distribution", permanent: true },
      { source: "/success/industry-construction-field-services", destination: "/success/construction-and-field-services", permanent: true },
      { source: "/success/industry-nonprofits-associations", destination: "/success/nonprofits-and-associations", permanent: true },
      { source: "/success/industry-:slug", destination: "/success/:slug", permanent: true },
      { source: "/success/capability-modern-work-automation", destination: "/success/modern-work-and-automation", permanent: true },
      { source: "/success/capability-data-ai-integration", destination: "/success/data-ai-and-integration", permanent: true },
      { source: "/success/capability-managed-it-security", destination: "/success/managed-it-and-security", permanent: true },
      { source: "/success/capability-strategy-transformation", destination: "/success/strategy-and-transformation", permanent: true },
      { source: "/success/capability-:slug", destination: "/success/:slug", permanent: true },

      // Broken / truncated story slugs
      {
        source: "/success/story/twenty-million-records-a-year-processed-without-new",
        destination: "/success/story/twenty-million-records-a-year-processed-without-new-headcount",
        permanent: true,
      },
      {
        source: "/success/story/threat-detection-and-data-governance-across-a-hybrid-global-estate",
        destination: "/case-studies",
        permanent: true,
      },

      // Short / legacy platform slugs -> live platform & service pages
      { source: "/platforms/azure", destination: "/platforms/microsoft-azure-cloud", permanent: true },
      { source: "/platforms/azure-cloud", destination: "/platforms/microsoft-azure-cloud", permanent: true },
      { source: "/platforms/azure-virtual-desktop", destination: "/platforms/microsoft-azure-virtual-desktop", permanent: true },
      { source: "/platforms/intune", destination: "/platforms/microsoft-intune", permanent: true },
      { source: "/platforms/purview", destination: "/platforms/microsoft-purview", permanent: true },
      { source: "/platforms/fabric", destination: "/platforms/microsoft-fabric", permanent: true },
      { source: "/platforms/defender", destination: "/platforms/microsoft-defender", permanent: true },
      { source: "/platforms/business-central", destination: "/platforms/dynamics-365-business-central", permanent: true },
      { source: "/platforms/d365-sales", destination: "/platforms/dynamics-365-sales", permanent: true },
      { source: "/platforms/d365-finance", destination: "/platforms/dynamics-365-finance", permanent: true },
      { source: "/platforms/d365-customer-service", destination: "/platforms/dynamics-365-customer-service", permanent: true },
      { source: "/platforms/d365-field-service", destination: "/platforms/dynamics-365-field-service", permanent: true },
      { source: "/platforms/d365-customer-insights", destination: "/platforms/dynamics-365-customer-insights", permanent: true },
      { source: "/platforms/d365-contact-center", destination: "/platforms/dynamics-365-contact-center", permanent: true },
      { source: "/platforms/d365-project-operations", destination: "/platforms/dynamics-365-project-operations", permanent: true },
      { source: "/platforms/power-platform", destination: "/platforms/microsoft-power-platform", permanent: true },
      { source: "/platforms/power-bi", destination: "/services/business-intelligence-reporting", permanent: true },
      { source: "/platforms/sharepoint", destination: "/services/intranet-portals-document-management", permanent: true },
      { source: "/platforms/cybersecurity", destination: "/services/cybersecurity-identity-compliance", permanent: true },

      // Legacy / mismatched service & industry slugs
      { source: "/services/microsoft-dynamics-365-solutions", destination: "/services/enterprise-resource-platform", permanent: true },
      { source: "/services/managed-cloud-services", destination: "/services/cloud-infrastructure", permanent: true },
      { source: "/industries/professional-services-rental", destination: "/industries/professional-services", permanent: true },
    ];
  },
  experimental: {
    agentUpgrade: 'security',
  },
};

export default nextConfig;
