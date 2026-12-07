import { SITE_URL } from "@/lib/site";

const DISALLOW_PATHS = [
  "/api/",
  "/client-portal",
  "/why-us/open-a-ticket",
  "/*?*industry=",
  "/*?*service=",
  "/*?*platform=",
  "/*?*type=",
];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: ["/api/", "/client-portal", "/why-us/open-a-ticket"],
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: ["/api/", "/client-portal", "/why-us/open-a-ticket"],
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
        disallow: ["/api/", "/client-portal", "/why-us/open-a-ticket"],
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: ["/api/", "/client-portal", "/why-us/open-a-ticket"],
      },
      {
        userAgent: "GPTBot",
        allow: "/",
        disallow: ["/api/", "/client-portal", "/why-us/open-a-ticket"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
