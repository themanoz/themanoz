import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "../../../components/page-frame";
import { StructuredData } from "../../../components/structured-data";
import { WritingArticle } from "../../../components/writing-article";
import { WritingHeader } from "../../../components/writing-header";
import { profile } from "../../../content/profile";
import { articleStructuredData, pageMetadata, siteOrigin, writingPath } from "../../../content/site";
import { getWriting } from "../../../content/writing";

type ArticleProps = { params: Promise<{ slug: string }> };

async function getEntry(params: ArticleProps["params"]) {
  const { slug } = await params;
  const entry = getWriting().find((item) => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getWriting().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const entry = await getEntry(params);
  return {
    title: entry.title,
    ...pageMetadata({
      path: writingPath(entry.slug),
      title: `${entry.title} · ${profile.name}`,
      description: entry.summary,
      published: entry.date,
    }),
  };
}

export default async function WritingEntry({ params }: ArticleProps) {
  const entry = await getEntry(params);
  return (
    <PageFrame header={<WritingHeader href="/writing/" label="Back to writing" />}>
      {siteOrigin && (
        <StructuredData data={articleStructuredData(siteOrigin, {
          path: writingPath(entry.slug),
          title: entry.title,
          description: entry.summary,
          published: entry.date,
        })} />
      )}
      <WritingArticle entry={entry} />
    </PageFrame>
  );
}
