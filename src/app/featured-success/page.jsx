import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import View from "@/views/FeaturedSuccessStory";

export const metadata = buildMetadata(
  "Featured Success Story",
  "A public-sector IT provider unified nearly forty siloed systems into one citizen record and resolved 30% of cases at first level within weeks.",
  {},
  { path: "/featured-success" }
);

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Client Success", url: "/case-studies" },
          { name: "Featured Success Story", url: "/featured-success" },
        ])}
      />
      <View />
    </>
  );
}
