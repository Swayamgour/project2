import { buildMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/server-data";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/company/CompanyAbout";

export const revalidate = 600;

export const metadata = buildMetadata(
  "About Us",
  "One partner, one point of contact, one invoice. Four decades of Microsoft consulting and managed IT across eleven industries.",
  {},
  { path: "/about" }
);

export default async function Page() {
  const [getHomeSectionRes] = await Promise.all([
    fetchApi("getHomeSection", "clientLogos"),
  ]);

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE_NAME}`,
    url: `${SITE_URL}/about`,
    description:
      "One partner, one point of contact, one invoice. Four decades of Microsoft consulting and managed IT across eleven industries.",
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <JsonLd
        data={[
          aboutSchema,
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "About Us", url: "/about" },
          ]),
        ]}
      />
      {getHomeSectionRes.data != null && (
        <PreloadApi
          entries={[
            {
              endpointName: "getHomeSection",
              arg: "clientLogos",
              value: getHomeSectionRes.data,
            },
          ]}
        />
      )}
      <View />
    </>
  );
}
