# Manoj Kumar Bonala

My engineering portfolio, with selected projects, experience, technical skills, education, and writing.

## Run locally

Use Node.js 26.

```sh
npm ci
npm run dev -- --port 3000
```

Run `npm run build` to generate the static site in `out/`. Vercel production builds default to `https://themanoz.site`. Set `SITE_URL` to override the canonical origin. Local and preview builds without `SITE_URL` use noindex metadata.

## Deploy

Pushes to `main` trigger the connected Vercel production project. The repository pins Node.js 26 and uses Vercel’s Next.js integration with the `.next/` build directory.
