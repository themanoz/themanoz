export const writing = [
  {
    slug: "how-gittrek-checks-watchlists",
    title: "How GitTrek checks watched repositories",
    type: "Build log",
    date: "2026-11-20",
    dateLabel: "20 Nov 2026",
    summary: "How one scheduled repository check can serve several watchlists and keep Discord notifications grouped.",
    sections: [
      {
        heading: "Schedule by repository",
        body: "A GitTrek watchlist pairs a repository with the issue labels a user wants to follow. On each scheduled pass, the scheduler groups active watches by repository and queues one BullMQ check per repository. Several watches can therefore share a single check.",
      },
      {
        heading: "Match each watchlist",
        body: "The worker fetches issues for the repository and normalizes their labels to lowercase. It compares those labels with each user’s watchlist, so people can follow different categories on the same repository.",
      },
      {
        heading: "Deliver matches in batches",
        body: "The worker groups the matching issues by user before queueing notifications. The notification service then groups issues by repository in the Discord message. This separates the repository check from delivery and keeps related matches together.",
      },
    ],
  },
] as const;
