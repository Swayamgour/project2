import { buildMetadata } from "@/lib/seo";
import { fetchApi } from "@/lib/server-data";
import PreloadApi from "@/components/PreloadApi";
import View from "@/views/Home";

export const revalidate = 600;

export const metadata = buildMetadata(
  "Microsoft Consulting, Cloud & Managed IT Services",
  "JJC Systems is your single Microsoft consulting and managed IT partner for Dynamics 365, Azure, Microsoft 365, cybersecurity, and custom business solutions.",
  {},
  { path: "/" }
);

export default async function Page() {
  const [testimonialsRes, clientLogosRes] = await Promise.all([
    fetchApi("getTestimonials"),
    fetchApi("getHomeSection", "clientLogos"),
  ]);

  const entries = [
    testimonialsRes.data != null && {
      endpointName: "getTestimonials",
      arg: undefined,
      value: testimonialsRes.data,
    },
    clientLogosRes.data != null && {
      endpointName: "getHomeSection",
      arg: "clientLogos",
      value: clientLogosRes.data,
    },
  ].filter(Boolean);

  return (
    <>
      {entries.length > 0 && <PreloadApi entries={entries} />}
      <View />
    </>
  );
}
