import type { Metadata } from "next";
import { contactLinks, profile } from "./profile";
export { writingPath } from "./writing-entry";

export const productionOrigin = "https://themanoz.site";
const configuredUrl = process.env.SITE_URL?.trim() ||
  (process.env.VERCEL_ENV === "production" ? productionOrigin : undefined);

export const siteOrigin = configuredUrl ? new URL(configuredUrl) : undefined;

if (
  siteOrigin &&
  (siteOrigin.protocol !== "https:" || siteOrigin.href !== `${siteOrigin.origin}/`)
) {
  throw new Error("SITE_URL must be an HTTPS origin, such as https://themanoz.site.");
}

export const siteTitle = `${profile.name} · ${profile.currentRole.title}`;
export const siteDescription = profile.introduction;

const previewImage = {
  url: "/social-preview.png",
  width: 1200,
  height: 630,
  alt: `${profile.name}, ${profile.currentRole.title}`,
};

type PageDetails = {
  path: string;
  title: string;
  description: string;
  published?: string;
};

export function pageMetadata({ path, title, description, published }: PageDetails): Metadata {
  if (!siteOrigin) return { description };

  return {
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      locale: "en_US",
      images: [previewImage],
      ...(published
        ? { type: "article", publishedTime: published, authors: [siteOrigin.href] }
        : path === "/" ? { type: "profile", username: "themanoz" } : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@the_manoz",
      images: [previewImage],
    },
  };
}

export function personId(origin: URL) {
  return new URL("/#person", origin).href;
}

export function profileStructuredData(origin: URL) {
  const websiteId = new URL("/#website", origin).href;
  const authorId = personId(origin);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: profile.name,
        url: origin.href,
        author: { "@id": authorId },
      },
      {
        "@type": "Person",
        "@id": authorId,
        name: profile.name,
        alternateName: "themanoz",
        jobTitle: profile.currentRole.title,
        url: origin.href,
        sameAs: [contactLinks.github, contactLinks.x, contactLinks.linkedin],
      },
      {
        "@type": "ProfilePage",
        "@id": origin.href,
        name: siteTitle,
        description: siteDescription,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": authorId },
      },
    ],
  };
}

export function articleStructuredData(origin: URL, { path, title, description, published }: PageDetails) {
  const url = new URL(path, origin).href;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: title,
        description,
        datePublished: published,
        image: new URL(previewImage.url, origin).href,
        author: {
          "@type": "Person",
          "@id": personId(origin),
          name: profile.name,
          url: origin.href,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: origin.href },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
}
