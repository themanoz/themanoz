import { writingTypes } from "../../../content/writing-entry";
import type { WritingDraft } from "./studio-types";

const draftPrefix = "portfolio-writing-draft:";

export function loadDrafts(): WritingDraft[] {
  const drafts: WritingDraft[] = [];

  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(draftPrefix)) continue;
      const value = localStorage.getItem(key);
      if (!value) continue;

      try {
        const draft = JSON.parse(value) as WritingDraft;
        if (draft.id && key === `${draftPrefix}${draft.id}` && typeof draft.entry?.title === "string" &&
          typeof draft.entry.slug === "string" && typeof draft.entry.summary === "string" &&
          typeof draft.entry.date === "string" && typeof draft.entry.markdown === "string" &&
          writingTypes.includes(draft.entry.type)) drafts.push(draft);
      } catch {
        // A damaged draft does not prevent the other drafts from opening.
      }
    }
  } catch {
    // The editor still works when the browser disallows storage.
  }

  return drafts;
}

export function saveDraft(draft: WritingDraft) {
  try {
    localStorage.setItem(`${draftPrefix}${draft.id}`, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

export function removeDraft(id: string) {
  try {
    localStorage.removeItem(`${draftPrefix}${id}`);
  } catch {
    // Publication has already succeeded when the studio removes a draft.
  }
}

export function newDraft(): WritingDraft {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

  return {
    id: crypto.randomUUID(),
    entry: { slug: "", title: "", summary: "", type: "Technical article", date: localDate, markdown: "" },
  };
}
