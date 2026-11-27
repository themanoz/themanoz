import { existsSync, readdirSync } from "node:fs";
import createMDX from "@next/mdx";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

const withMDX = createMDX();

export default function nextConfig(phase) {
  const enableStudio = phase === PHASE_DEVELOPMENT_SERVER && process.env.WRITING_STUDIO === "1";
  const articles = new URL("./content/articles/", import.meta.url);
  const hasArticles = existsSync(articles) && readdirSync(articles, { withFileTypes: true })
    .some((file) => file.isFile() && file.name.endsWith(".md"));

  return withMDX({
    ...(enableStudio ? {} : { output: "export" }),
    trailingSlash: true,
    devIndicators: false,
    pageExtensions: [
      "ts", "tsx", "js", "jsx", "mdx",
      // Static export requires a generated parameter for each dynamic route.
      ...(enableStudio || hasArticles ? ["article.tsx"] : []),
      ...(enableStudio ? ["studio.ts", "studio.tsx"] : []),
    ],
  });
}
