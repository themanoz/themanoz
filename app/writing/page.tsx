import Link from "next/link";
import { PageFrame } from "../../components/page-frame";
import { WritingHeader } from "../../components/writing-header";
import { profile } from "../../content/profile";
import { pageMetadata, writingPath } from "../../content/site";
import { getWriting } from "../../content/writing";
import { writingDateLabel } from "../../content/writing-entry";

export const metadata = {
  title: "Writing",
  ...pageMetadata({
    path: "/writing/",
    title: `Writing · ${profile.name}`,
    description: "Technical articles, learning notes, experiments, and build logs by Manoj Kumar Bonala.",
  }),
};

export default function WritingPage() {
  const entries = getWriting();

  return (
    <PageFrame header={<WritingHeader href="/" label="Back to portfolio" />}>
      <section className="shell writing-shell writing-entry">
        <h1 className="writing-title">Writing</h1>
        {entries.length === 0 ? <p className="writing-empty">No articles published yet.</p> : (
          <ul className="writing-list" role="list">
            {entries.map(({ slug, title, summary, type, date }) => (
              <li key={slug}>
                <p className="writing-meta"><span>{type}</span><time dateTime={date}>{writingDateLabel(date)}</time></p>
                <h2><Link href={writingPath(slug)}>{title}</Link></h2>
                <p>{summary}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PageFrame>
  );
}
