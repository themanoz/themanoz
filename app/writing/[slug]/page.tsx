import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFrame } from "../../../components/page-frame";
import { StructuredData } from "../../../components/structured-data";
import { ThemeToggle } from "../../../components/theme-toggle";
import { profile } from "../../../content/profile";
import { articleStructuredData, pageMetadata, siteOrigin, writingPath } from "../../../content/site";
import { writing } from "../../../content/writing";

type ArticleProps = { params: Promise<{ slug: string }> };

async function getEntry(params: ArticleProps["params"]) {
  const { slug } = await params;
  const entry = writing.find((item) => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return writing.map(({ slug }) => ({ slug }));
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
    <PageFrame header={
      <header className="shell writing-shell writing-header">
        <ThemeToggle />
        <Link className="text-link" href="/">Back to portfolio</Link>
      </header>
    }>
      {siteOrigin && (
        <StructuredData data={articleStructuredData(siteOrigin, {
          path: writingPath(entry.slug),
          title: entry.title,
          description: entry.summary,
          published: entry.date,
        })} />
      )}
      <article className="shell writing-shell writing-entry writing-article">
        <header>
          <p className="writing-meta"><span>{entry.type}</span><time dateTime={entry.date}>{entry.dateLabel}</time></p>
          <h1>{entry.title}</h1>
          <p>{entry.summary}</p>
        </header>
        {entry.sections.map(({ heading, body }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
      </article>
    </PageFrame>
  );
}
