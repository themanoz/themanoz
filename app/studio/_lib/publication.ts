import { createHash } from "node:crypto";
import { serializeWritingEntry } from "../../../content/writing";
import type { WritingEntry } from "../../../content/writing-entry";

export function isStudioHost(host: string | null): host is string {
  return host !== null && /^(?:127\.0\.0\.1|localhost)(?::\d{1,5})?$/.test(host);
}

export function writingRevision(entry: WritingEntry) {
  return createHash("sha256").update(serializeWritingEntry(entry)).digest("hex");
}
