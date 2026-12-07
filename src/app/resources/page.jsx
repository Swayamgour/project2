import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import View from "@/views/resources/Resources";

export const metadata = buildMetadata(
  "Resources",
  "Browse JJC Systems blog articles, implementation guides, actionable checklists, whitepapers, and events organized by Microsoft platform and topic.",
  {},
  { path: "/resources" }
);

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Resources", url: "/resources" },
        ])}
      />
      <View />
    </>
  );
}
