export const projects = [
  {
    name: "GitTrek",
    id: "gittrek",
    summary: "Watch GitHub repositories by label and get Discord alerts for matching issues.",
    contribution: "I built the watchlist, API, and scheduled workers.",
    writingSlug: "how-gittrek-checks-watchlists",
    stack: ["Next.js", "Tailwind CSS", "BullMQ", "Redis"],
    href: "https://dodo-mu.vercel.app/",
    preview: {
      compact: "/projects/gittrek-live-360.webp",
      full: "/projects/gittrek-live-720.webp",
      height: 352,
    },
  },
  {
    name: "OnParleFrench",
    id: "onparlefrench",
    summary: "Teachers upload French learning materials. Students subscribe to access them.",
    contribution: "I built the teacher upload and student access flows, integrating storage, caching, payments, and email.",
    stack: ["Next.js", "PostgreSQL", "AWS S3", "Redis"],
    href: "https://onparlefrench.vercel.app/",
    preview: {
      compact: "/projects/onparlefrench-live-360.webp",
      full: "/projects/onparlefrench-live-720.webp",
      height: 405,
    },
  },
] as const;
