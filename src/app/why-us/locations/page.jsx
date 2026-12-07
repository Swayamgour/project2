import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, localBusinessSchemas } from "@/lib/schema";
import { locations, locationSuid, locationIndia } from "@/config/data";
import JsonLd from "@/components/JsonLd";
import View from "@/views/company/CompanyLocations";

export const metadata = buildMetadata(
  "Locations",
  "JJC Systems offices across the United States, Saudi Arabia, the United Arab Emirates and India, delivering genuine 24/7 follow-the-sun coverage.",
  {},
  { path: "/why-us/locations" }
);

export default function Page() {
  const allOffices = [...locations, ...locationSuid, ...locationIndia];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Why Us", url: "/why-us" },
            { name: "Locations", url: "/why-us/locations" },
          ]),
          ...localBusinessSchemas(allOffices),
        ]}
      />
      <View />
    </>
  );
}
