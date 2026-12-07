import { buildMetadata } from "@/lib/seo";
import View from "@/views/success/Success";

export const metadata = buildMetadata(
    "Client Success",
    "Documented outcomes from Microsoft platform deployments, organized by industry and by capability.",
    {},
    { path: "/case-studies" }
  );

export default function Page() {
  return <View />;
}
