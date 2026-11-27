import { randomUUID } from "node:crypto";
import { link, mkdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { articlesDirectory, getWriting, normalizeArticleMarkdown, serializeWritingEntry } from "../../../content/writing";
import { isWritingEntry, type WritingEntry } from "../../../content/writing-entry";
import { isStudioHost, writingRevision } from "../_lib/publication";

let publishing = Promise.resolve();

async function publish(entry: WritingEntry, originalRevision?: string) {
  const current = getWriting().find(({ slug }) => entry.slug === slug);

  if (originalRevision && (!current || writingRevision(current) !== originalRevision)) {
    return Response.json({ error: "The local article changed. Reopen it from Writing studio and reapply your edits." }, { status: 409 });
  }
  if (!originalRevision && current) {
    return Response.json({ error: "That article URL is already in use. Choose another slug." }, { status: 409 });
  }

  const temporary = join(articlesDirectory, `.${randomUUID()}.tmp`);
  const target = join(articlesDirectory, `${entry.slug}.md`);
  try {
    await mkdir(articlesDirectory, { recursive: true });
    await writeFile(temporary, serializeWritingEntry(entry), { flag: "wx" });
    if (originalRevision) await rename(temporary, target);
    else await link(temporary, target);
    return Response.json({ entry, revision: writingRevision(entry) });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      return Response.json({ error: "That article URL is already in use. Choose another slug." }, { status: 409 });
    }
    throw error;
  } finally {
    await rm(temporary, { force: true });
  }
}

export async function POST(request: Request) {
  const host = request.headers.get("host");
  if (!isStudioHost(host) || request.headers.get("origin") !== `http://${host}`) {
    return Response.json({ error: "Publishing is available from the local studio only." }, { status: 403 });
  }

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Expected an article in JSON format." }, { status: 415 });
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > 610_000) return Response.json({ error: "This article is too large." }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "The article could not be read." }, { status: 400 });
  }

  const input = body && typeof body === "object" ? body as Record<string, unknown> : {};
  if (!isWritingEntry(input.entry) || (input.original !== undefined && (
    !input.original || typeof input.original !== "object" ||
    !("slug" in input.original) || input.original.slug !== input.entry.slug ||
    !("revision" in input.original) || typeof input.original.revision !== "string" ||
    !/^[a-f0-9]{64}$/.test(input.original.revision)
  ))) {
    return Response.json({ error: "Fill in the title, summary, date, URL slug, and article body." }, { status: 400 });
  }

  const entry: WritingEntry = {
    slug: input.entry.slug,
    title: input.entry.title.trim(),
    summary: input.entry.summary.trim(),
    type: input.entry.type,
    date: input.entry.date,
    markdown: normalizeArticleMarkdown(input.entry.markdown),
  };
  const revision = input.original?.revision as string | undefined;
  const job = publishing.then(() => publish(entry, revision));
  publishing = job.then(() => {}, () => {});

  try {
    return await job;
  } catch (error) {
    console.error("Could not write the local article", error);
    return Response.json({ error: "The local file could not be saved. Your draft is still in the studio." }, { status: 500 });
  }
}
