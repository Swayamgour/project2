import "./globals.css";

import Providers from "@/components/Providers";
import PreloadApi from "@/components/PreloadApi";
import AppShell from "@/components/AppShell";
import JsonLd from "@/components/JsonLd";

import { fetchApi } from "@/lib/server-data";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
} from "@/lib/site";

import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: `${SITE_NAME} | Microsoft Consulting & Managed IT Services`,
    template: `%s | ${SITE_NAME}`,
  },

  description:
    "JJC Systems provides IT consulting, managed services, cloud, cybersecurity and business technology solutions.",

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/rss.xml`,
    },
  },

  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({ children }) {
  const [categories, caseStudyCategories] = await Promise.all([
    fetchApi("getCategory"),
    fetchApi("getCaseStudyCategory"),
  ]);

  const preloadEntries = [
    categories.data != null && {
      endpointName: "getCategory",
      arg: undefined,
      value: categories.data,
    },
    caseStudyCategories.data != null && {
      endpointName: "getCaseStudyCategory",
      arg: undefined,
      value: caseStudyCategories.data,
    },
  ].filter(Boolean);

  return (
    <html lang="en" className={jakarta.variable}>
      <head>
        {/* Global Organization + WebSite Schema */}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-92MTPB0B5T"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-92MTPB0B5T');
          `}
        </Script>
      </head>

      <body>
        <Providers>
          {preloadEntries.length > 0 && <PreloadApi entries={preloadEntries} />}

          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
