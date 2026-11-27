import Link from "next/link";
import { useRef, useState } from "react";
import { ThemeToggle } from "../../../components/theme-toggle";
import { WritingArticle } from "../../../components/writing-article";
import {
  isWritingEntry,
  isWritingSlug,
  slugFromTitle,
  writingLimits,
  writingPath,
  writingTypes,
  type WritingEntry,
  type WritingType,
} from "../../../content/writing-entry";
import { ArticleEditor } from "./article-editor";
import { loadDrafts, newDraft, removeDraft, saveDraft } from "./drafts";
import type { PublishedWriting, WritingDraft } from "./studio-types";
import "./studio.css";

type Message = { text: string; error?: boolean };

export default function WritingStudio({ initialPublished, publicOrigin }: {
  initialPublished: PublishedWriting[];
  publicOrigin: string;
}) {
  const [drafts, setDrafts] = useState(loadDrafts);
  const [draft, setDraft] = useState(() => drafts[0] ?? newDraft());
  const activeDraft = useRef(draft);
  const [published, setPublished] = useState(initialPublished);
  const [view, setView] = useState<"write" | "preview">("write");
  const [publishing, setPublishing] = useState(false);
  const [message, setMessage] = useState<Message>();
  const [editorMessage, setEditorMessage] = useState("");
  const preview = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLInputElement>(null);
  const { entry } = draft;
  const ready = isWritingEntry(entry);
  const invalidSlug = !!entry.slug && !isWritingSlug(entry.slug);
  const isDraft = drafts.some(({ id }) => id === draft.id);
  const localArticle = draft.original && published.find((post) => post.entry.slug === draft.original?.slug);

  function selectDraft(next: WritingDraft) {
    activeDraft.current = next;
    setDraft(next);
    setView("write");
    setMessage(undefined);
    setEditorMessage("");
    requestAnimationFrame(() => title.current?.focus());
  }

  function openArticle(post: PublishedWriting) {
    const existingDraft = drafts.find(({ original }) => original?.slug === post.entry.slug && original.revision === post.revision);
    selectDraft(existingDraft ?? {
      id: crypto.randomUUID(),
      entry: post.entry,
      original: { slug: post.entry.slug, revision: post.revision },
    });
  }

  function updateEntry(changes: Partial<WritingEntry>) {
    const current = activeDraft.current;
    const next = { ...current, entry: { ...current.entry, ...changes } };
    activeDraft.current = next;
    setDraft(next);
    setDrafts((list) => list.some(({ id }) => id === next.id)
      ? list.map((item) => item.id === next.id ? next : item)
      : [next, ...list]);
    setMessage(saveDraft(next) ? undefined : { text: "Browser storage is unavailable. Copy your draft before closing this tab.", error: true });
  }

  function changeTitle(value: string) {
    const current = activeDraft.current;
    const autoSlug = !current.original && (!current.entry.slug || current.entry.slug === slugFromTitle(current.entry.title));
    updateEntry({ title: value, ...(autoSlug ? { slug: slugFromTitle(value) } : {}) });
  }

  async function publishDraft() {
    const selectedDraft = activeDraft.current;
    if (!isWritingEntry(selectedDraft.entry) || publishing) return;

    setPublishing(true);
    setMessage(undefined);

    try {
      const response = await fetch("/studio/publish/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedDraft),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "The article could not be published locally.");

      const post = result as PublishedWriting;
      const next = { id: selectedDraft.id, entry: post.entry, original: { slug: post.entry.slug, revision: post.revision } };
      activeDraft.current = next;
      setDraft(next);
      setDrafts((list) => list.filter(({ id }) => id !== next.id));
      removeDraft(next.id);
      setPublished((list) => [post, ...list.filter(({ entry }) => entry.slug !== post.entry.slug)]);
      setView("preview");
      setMessage({ text: "Published on your local portfolio." });
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : "The article could not be published locally.", error: true });
    } finally {
      setPublishing(false);
    }
  }

  async function copy(kind: "markdown" | "formatted" | "url") {
    try {
      const markdown = [entry.summary, entry.markdown].filter(Boolean).join("\n\n");
      const article = preview.current?.querySelector("article");
      const articleUrl = new URL(writingPath(entry.slug), publicOrigin);
      if (kind === "formatted" && article && typeof ClipboardItem !== "undefined") {
        const copy = article.cloneNode(true) as HTMLElement;
        for (const element of copy.querySelectorAll("a[href], img[src]")) {
          const attribute = element.tagName === "IMG" ? "src" : "href";
          const url = element.getAttribute(attribute);
          if (url) element.setAttribute(attribute, new URL(url, articleUrl).href);
        }
        const summary = copy.querySelector(".writing-summary")?.outerHTML ?? "";
        const body = copy.querySelector(".writing-prose")?.innerHTML ?? "";
        await navigator.clipboard.write([new ClipboardItem({
          "text/html": new Blob([summary, body], { type: "text/html" }),
          "text/plain": new Blob([markdown], { type: "text/plain" }),
        })]);
      } else {
        await navigator.clipboard.writeText(kind === "url" ? articleUrl.href : markdown);
      }
      setMessage({ text: kind === "url" ? "Portfolio URL copied." : "Article body copied." });
    } catch {
      setMessage({ text: "Clipboard access failed. You can select and copy the article from the preview.", error: true });
    }
  }

  return (
    <div className="studio-shell">
      <div className="studio-topbar">
        <div className="studio-brand">
          <ThemeToggle />
          <Link className="writing-back" href="/writing/"><span aria-hidden="true">←</span>Portfolio writing</Link>
        </div>
        <h1>Writing studio</h1>
      </div>

      <div className="studio-layout">
        <aside className="studio-rail" aria-label="Articles and drafts">
          <div className="studio-rail-heading">
            <h2>Drafts</h2>
            <button className="studio-button studio-new" type="button" disabled={publishing} onClick={() => selectDraft(newDraft())}>New draft</button>
          </div>
          {drafts.length === 0 ? <p className="studio-empty">No saved drafts.</p> : (
            <ul className="studio-rail-list" role="list">
              {drafts.map((item) => (
                <li key={item.id}>
                  <button type="button" aria-current={draft.id === item.id ? "true" : undefined} disabled={publishing} onClick={() => selectDraft(item)}>
                    {item.entry.title.trim() || "Untitled article"}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {published.length > 0 && (
            <div className="studio-published-list">
              <h2>Local portfolio</h2>
              <ul className="studio-rail-list" role="list">
                {published.map((post) => (
                  <li key={post.entry.slug}>
                    <button type="button" aria-current={localArticle === post && !isDraft ? "true" : undefined} disabled={publishing} onClick={() => openArticle(post)}>
                      {post.entry.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        <section className="studio-workspace" aria-label="Article workspace">
          <div className="studio-actions">
            <div className="studio-view" aria-label="Article view" role="group">
              <button type="button" aria-pressed={view === "write"} disabled={publishing} onClick={() => setView("write")}>Write</button>
              <button type="button" aria-pressed={view === "preview"} disabled={publishing} onClick={() => setView("preview")}>Preview</button>
            </div>
            <button className="studio-button studio-primary" type="button" disabled={!ready || publishing || (!!localArticle && !isDraft)} onClick={publishDraft}>
              {publishing ? "Publishing…" : draft.original ? "Update local article" : "Publish locally"}
            </button>
          </div>
          <p className="studio-status" aria-live="polite" data-error={message?.error || undefined}>
            {message?.text ?? (isDraft ? "Draft saved in this browser." : localArticle ? "Article is on your local portfolio." : "Drafts stay in this browser.")}
          </p>

          <fieldset className="studio-fields" hidden={view !== "write"} disabled={publishing}>
            <legend className="sr-only">Article details</legend>
            <label className="studio-field studio-title-field">
              <span className="sr-only">Title</span>
              <input ref={title} value={entry.title} onChange={(event) => changeTitle(event.target.value)} placeholder="Untitled article" maxLength={writingLimits.title} />
            </label>
            <label className="studio-field">
              <span>Summary</span>
              <input value={entry.summary} onChange={(event) => updateEntry({ summary: event.target.value })} placeholder="What will readers take away?" maxLength={writingLimits.summary} />
            </label>
            <div className="studio-meta-fields">
              <label className="studio-field">
                <span>Type</span>
                <select value={entry.type} onChange={(event) => updateEntry({ type: event.target.value as WritingType })}>
                  {writingTypes.map((type) => <option key={type}>{type}</option>)}
                </select>
              </label>
              <label className="studio-field">
                <span>Date</span>
                <input type="date" value={entry.date} onChange={(event) => updateEntry({ date: event.target.value })} />
              </label>
              <label className="studio-field">
                <span>URL slug</span>
                <input value={entry.slug} onChange={(event) => updateEntry({ slug: event.target.value })} placeholder="article-url" readOnly={!!draft.original} maxLength={writingLimits.slug}
                  aria-invalid={invalidSlug || undefined} aria-describedby={invalidSlug ? "studio-slug-error" : undefined} />
                {invalidSlug && <span id="studio-slug-error" className="studio-field-error">Use lowercase letters, numbers, and single hyphens.</span>}
              </label>
            </div>
            <section className="studio-editor-frame" aria-label="Article body" inert={publishing}>
              <ArticleEditor
                key={draft.id}
                markdown={entry.markdown}
                onChange={(markdown) => { setEditorMessage(""); updateEntry({ markdown }); }}
                onError={setEditorMessage}
              />
            </section>
            {editorMessage && <p className="studio-status" data-error="true" role="status">{editorMessage}</p>}
            {entry.markdown.length > writingLimits.markdown && <p className="studio-status" data-error="true" role="status">Shorten the body to {writingLimits.markdown.toLocaleString()} characters before publishing.</p>}
          </fieldset>

          {view === "preview" && (
            <>
              <div className="studio-preview-panel" ref={preview}>
                <WritingArticle entry={entry} preview />
                {!entry.markdown.trim() && <p className="studio-empty">Write the article to see it here.</p>}
              </div>
              {entry.markdown.trim() && (
                <section className="studio-share" aria-labelledby="studio-share-title">
                  <h2 id="studio-share-title">Share the article</h2>
                  <div className="studio-share-actions">
                    <button className="studio-button" type="button" onClick={() => copy("markdown")}>Copy Markdown</button>
                    <button className="studio-button" type="button" onClick={() => copy("formatted")}>Copy formatted body</button>
                    {localArticle && !isDraft && <button className="studio-button" type="button" onClick={() => copy("url")}>Copy public URL</button>}
                  </div>
                  {localArticle && !isDraft && (
                    <p><a className="text-link" href={writingPath(entry.slug)} target="_blank" rel="noreferrer">Open local article</a></p>
                  )}
                  <p>After the portfolio article is live, import its URL into Medium or paste the article body into Hashnode or Substack.</p>
                  <ul className="studio-share-links" role="list">
                    <li><a className="text-link" href="https://help.medium.com/hc/en-us/articles/214550207-Importing-a-post-to-Medium" target="_blank" rel="noreferrer">Medium</a></li>
                    <li><a className="text-link" href="https://github.com/Hashnode/support/blob/main/docs/write-an-article.md" target="_blank" rel="noreferrer">Hashnode</a></li>
                    <li><a className="text-link" href="https://support.substack.com/hc/en-us/articles/360037831771-How-do-I-publish-a-new-post-on-Substack" target="_blank" rel="noreferrer">Substack</a></li>
                  </ul>
                </section>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
