export const contactLinks = {
  email: "mailto:manojkbonala@gmail.com",
  x: "https://x.com/the_manoz",
  github: "https://github.com/themanoz",
  linkedin: "https://www.linkedin.com/in/themanoz/",
} as const;

export const profile = {
  name: "Manoj Kumar Bonala",
  introduction: "I'm Manoj, a Junior AI Engineer at Wexa\u00a0AI. I build connectors, ingestion and reliability features across the full stack. Outside work, I make developer tools and explore AI engineering.",
  about: "I build connectors, ingestion and reliability features at Wexa\u00a0AI, and developer tools on the side.",
  openingStatement: "I build the connectors, ingestion and backend systems that let AI agents work with the tools and data people already use.",
  currentRole: { title: "Junior AI Engineer", company: "WEXA AI" },
  links: [
    { label: "GitHub", href: contactLinks.github },
    { label: "LinkedIn", href: contactLinks.linkedin },
    { label: "Email", href: contactLinks.email },
  ],
  experience: {
    company: "Wexa AI",
    location: "Hyderabad, Telangana",
    summary: "Worked across the full stack of an AI agent platform.",
    roles: [
      {
        title: "Junior AI Engineer",
        start: { month: "2026-06", label: "Jun 2026" },
        end: null,
        highlights: [
          "Built an AI-powered learning platform and a voice-agent support desk as prototypes using the Wexa Fabric SDK.",
          "Rebuilt core screens for configuring agents, testing workflows, and reviewing approvals and runs.",
          "Added connector discovery and sign-in so agents could work with apps teams already use.",
          "Exposed model usage through the API and SDKs and added live progress reporting so users could spot stalled data syncs.",
        ],
      },
      {
        title: "Developer Intern",
        start: { month: "2026-01", label: "Jan 2026" },
        end: { month: "2026-06", label: "Jun 2026" },
        highlights: [
          "Refined an existing MCP backend for production. It gives other platform services a central place to find available MCP servers.",
          "Validated the backend across a range of MCP servers and tested connector and agent workflows end to end.",
          "Moved connector checks into background jobs and improved tracing and retries so failed runs were easier to diagnose and recover from.",
        ],
      },
    ] as readonly Role[],
  },
  skills: [
    { group: "AI", items: ["LLM engineering"] },
    { group: "Frontend", items: ["React", "Next.js"] },
    { group: "Backend", items: ["Node.js", "Express", "PostgreSQL", "Redis", "BullMQ"] },
    { group: "Infra", items: ["Docker", "AWS S3", "Git"] },
    { group: "Languages", items: ["TypeScript", "JavaScript"] },
  ],
  education: {
    school: "Rajiv Gandhi University of Knowledge Technologies",
    location: "Srikakulam, Andhra Pradesh",
    programs: [
      { title: "Bachelor’s degree", field: "Computer Science", startYear: "2019", date: "April 2023", month: "2023-04" },
      { title: "Pre-University Course", field: null, startYear: "2017", date: "April 2019", month: "2019-04" },
    ],
  },
  certifications: [
    { name: "Full Stack Development", issuer: "100xdevs", summary: "End-to-end full-stack development." },
    { name: "Docker Training Course", issuer: "Kode Kloud", summary: "Docker CLI and Compose." },
  ],
} as const;

export interface Role {
  title: string;
  start: { month: string; label: string };
  end: { month: string; label: string } | null;
  highlights: readonly string[];
}
