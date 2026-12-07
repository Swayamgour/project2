import { buildMetadata } from "@/lib/seo";
import { fetchApi, assertUpstream } from "@/lib/server-data";
import { breadcrumbSchema, personSchemas } from "@/lib/schema";
import PreloadApi from "@/components/PreloadApi";
import JsonLd from "@/components/JsonLd";
import View from "@/views/company/CompanyLeadership";

export const revalidate = 600;

export const metadata = buildMetadata(
  "Leadership",
  "The JJC Systems leadership team, and what each of them is accountable for.",
  {},
  { path: "/company/leadership" }
);

export default async function Page() {
  const [getTeamRes] = await Promise.all([fetchApi("getTeam")]);
  assertUpstream(getTeamRes);

  const members = getTeamRes.data?.data?.items || [];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Leadership", url: "/company/leadership" },
          ]),
          ...personSchemas(members),
        ]}
      />
      <PreloadApi
        entries={[
          { endpointName: "getTeam", arg: undefined, value: getTeamRes.data },
        ]}
      />
      <View />
    </>
  );
}
