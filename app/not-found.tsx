import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "../components/page-frame";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <PageFrame>
      <section className="shell writing-entry" aria-labelledby="not-found-title">
        <h1 id="not-found-title" className="page-title">Page not found</h1>
        <p><Link className="text-link" href="/">Return to the homepage</Link></p>
      </section>
    </PageFrame>
  );
}
