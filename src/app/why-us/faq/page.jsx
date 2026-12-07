import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { ALL_FAQS } from "@/config/faqData";
import JsonLd from "@/components/JsonLd";
import View from "@/views/why-us/Faq";

export const metadata = buildMetadata(
  "FAQ",
  "The questions you would ask on a call, answered here. If a question you care about is not here, submit it from the contact form.",
  {},
  { path: "/why-us/faq" }
);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Why Us", url: "/why-us" },
            { name: "FAQ", url: "/why-us/faq" },
          ]),
          faqSchema(ALL_FAQS),
        ]}
      />
      <View />
    </>
  );
}
