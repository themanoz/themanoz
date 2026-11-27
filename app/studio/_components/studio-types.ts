import type { WritingEntry } from "../../../content/writing-entry";

export type PublishedWriting = { entry: WritingEntry; revision: string };

export type WritingDraft = {
  id: string;
  entry: WritingEntry;
  original?: { slug: string; revision: string };
};
