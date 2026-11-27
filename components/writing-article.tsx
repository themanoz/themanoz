import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { isWritingDate, writingDateLabel, type WritingEntry } from "../content/writing-entry";

export function WritingArticle({ entry, preview = false }: { entry: WritingEntry; preview?: boolean }) {
  const Title = preview ? "h2" : "h1";

  return (
    <article className={`writing-article${preview ? " writing-preview" : " shell writing-shell writing-entry"}`}>
      <header className="writing-masthead">
        <p className="writing-meta">
          <span>{entry.type}</span>
          {isWritingDate(entry.date) && <time dateTime={entry.date}>{writingDateLabel(entry.date)}</time>}
        </p>
        <Title className="writing-title">{entry.title.trim() || "Untitled article"}</Title>
        {entry.summary.trim() && <p className="writing-summary">{entry.summary}</p>}
      </header>
      <div className="writing-prose">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          skipHtml
          components={{
            h1: ({ children }) => <h2>{children}</h2>,
            pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
            p: ({ node, children }) => {
              const image = node?.children.length === 1 ? node.children[0] : undefined;
              if (image?.type !== "element" || image.tagName !== "img") return <p>{children}</p>;

              const caption = image.properties.title;
              return (
                <figure>
                  {children}
                  {typeof caption === "string" && caption && <figcaption>{caption}</figcaption>}
                </figure>
              );
            },
            img: ({ src, alt, title }) => (
              // Markdown can reference images of unknown dimensions on other hosts.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt={alt ?? ""} title={title} loading="lazy" decoding="async" />
            ),
            table: ({ children }) => (
              <div className="writing-table" role="region" aria-label="Article table" tabIndex={0}>
                <table>{children}</table>
              </div>
            ),
          }}
        >
          {entry.markdown}
        </ReactMarkdown>
      </div>
    </article>
  );
}
