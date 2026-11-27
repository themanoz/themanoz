import type { MetadataRoute } from "next";
import { siteOrigin, writingPath } from "../content/site";
import { getWriting } from "../content/writing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  return [
    { url: siteOrigin.href },
    { url: new URL("/writing/", siteOrigin).href },
    ...getWriting().map(({ slug }) => ({ url: new URL(writingPath(slug), siteOrigin).href })),
  ];
}
