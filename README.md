# Manoj Kumar Bonala

My engineering portfolio, with selected projects, experience, technical skills, education, and writing.

## Run locally

Use Node.js 26.

```sh
npm ci
npm run dev -- --port 3000
```

Run `npm run build` to generate the static site in `out/`. Vercel production builds default to `https://themanoz.site`. Set `SITE_URL` to override the canonical origin. Local and preview builds without `SITE_URL` use noindex metadata.

## Writing Studio

Run `npm run dev:studio` and open [Writing Studio](http://127.0.0.1:3000/studio/). Drafts are saved in the browser. Preview uses the public article layout.

Select **Publish locally** to save the approved article in `content/articles/`. Commit the Markdown file and push it to `main` to publish it through Vercel. Once the online article is available, use the studio’s copy actions to share it elsewhere.

## Deploy

Pushes to `main` trigger the connected Vercel production project. The repository pins Node.js 26 and uses Vercel’s Next.js integration with the `.next/` build directory.
