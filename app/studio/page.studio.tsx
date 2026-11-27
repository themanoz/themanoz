import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { PageFrame } from "../../components/page-frame";
import { productionOrigin, siteOrigin } from "../../content/site";
import { getWriting } from "../../content/writing";
import { StudioLoader } from "./_components/studio-loader";
import { isStudioHost, writingRevision } from "./_lib/publication";

export const metadata: Metadata = {
  title: "Writing studio",
  robots: { index: false, follow: false },
};

export default async function StudioPage() {
  const requestHeaders = await headers();
  if (!isStudioHost(requestHeaders.get("host"))) notFound();

  const published = getWriting().map((entry) => ({ entry, revision: writingRevision(entry) }));

  return (
    <PageFrame>
      <StudioLoader initialPublished={published} publicOrigin={siteOrigin?.origin ?? productionOrigin} />
    </PageFrame>
  );
}
