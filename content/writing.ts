import { readdirSync, readFileSync, type Dirent } from "node:fs";
import { join } from "node:path";
import { parse, stringify } from "yaml";
import { isWritingEntry, type WritingEntry } from "./writing-entry";

export const articlesDirectory = join(process.cwd(), "content", "articles");

function articleFiles(): Dirent[] {
  try {
    return readdirSync(articlesDirectory, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export function normalizeArticleMarkdown(markdown: string) {
  return markdown.replace(/^(?:\r?\n)+|(?:\r?\n)+$/g, "");
}

export function getWriting(): WritingEntry[] {
  return articleFiles()
    .filter((file) => file.isFile() && file.name.endsWith(".md"))
    .map(({ name }) => {
      const file = readFileSync(join(articlesDirectory, name), "utf8");
      const [, frontmatter, markdown] = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(file) ?? [];
      const entry = {
        ...(frontmatter && parse(frontmatter, { maxAliasCount: 0 })),
        slug: name.slice(0, -3),
        markdown: markdown === undefined ? undefined : normalizeArticleMarkdown(markdown),
      };

      if (!isWritingEntry(entry)) throw new Error(`Invalid writing entry in ${name}.`);
      return entry;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function serializeWritingEntry({ title, summary, type, date, markdown }: WritingEntry) {
  const frontmatter = stringify({ title: title.trim(), summary: summary.trim(), type, date });
  return `---\n${frontmatter}---\n\n${normalizeArticleMarkdown(markdown)}\n`;
}
