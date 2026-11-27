export const writingTypes = ["Technical article", "Learning notes", "Experiment", "Build log"] as const;
export type WritingType = (typeof writingTypes)[number];

export type WritingEntry = {
  slug: string;
  title: string;
  summary: string;
  type: WritingType;
  date: string;
  markdown: string;
};

export const writingLimits = { slug: 100, title: 160, summary: 360, markdown: 100_000 } as const;

export function writingPath(slug: string) {
  return `/writing/${slug}/`;
}

export function isWritingSlug(value: string) {
  return value.length <= writingLimits.slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function slugFromTitle(title: string) {
  return title
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, writingLimits.slug)
    .replace(/-+$/, "");
}

export function isWritingDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(date.valueOf()) &&
    date.toISOString().slice(0, 10) === value;
}

export function isWritingEntry(value: unknown): value is WritingEntry {
  if (!value || typeof value !== "object") return false;

  const entry = value as Record<string, unknown>;
  return typeof entry.slug === "string" && isWritingSlug(entry.slug) &&
    typeof entry.title === "string" && entry.title.trim().length > 0 && entry.title.length <= writingLimits.title &&
    typeof entry.summary === "string" && entry.summary.trim().length > 0 && entry.summary.length <= writingLimits.summary &&
    !/[\r\n]/.test(entry.title) && !/[\r\n]/.test(entry.summary) &&
    writingTypes.some((type) => type === entry.type) &&
    typeof entry.date === "string" && isWritingDate(entry.date) &&
    typeof entry.markdown === "string" && entry.markdown.trim().length > 0 && entry.markdown.length <= writingLimits.markdown;
}

const writingDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export function writingDateLabel(date: string) {
  return writingDateFormat.format(new Date(`${date}T00:00:00Z`));
}
