"use client";

import dynamic from "next/dynamic";
import type { PublishedWriting } from "./studio-types";

const WritingStudio = dynamic(() => import("./writing-studio"), {
  ssr: false,
  loading: () => <p className="shell studio-loading" role="status">Loading writing studio…</p>,
});

export function StudioLoader(props: { initialPublished: PublishedWriting[]; publicOrigin: string }) {
  return <WritingStudio {...props} />;
}
