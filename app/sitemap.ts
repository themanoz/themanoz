import type { MetadataRoute } from "next";
import { siteOrigin, writingPath } from "../content/site";
import { writing } from "../content/writing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  return [
    { url: siteOrigin.href },
    ...writing.map(({ slug }) => ({ url: new URL(writingPath(slug), siteOrigin).href })),
  ];
}
