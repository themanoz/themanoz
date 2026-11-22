# Manoj Kumar Bonala

My engineering portfolio, with selected projects, experience, technical skills, education, and writing.

## Run locally

Use Node.js 26.

```sh
npm ci
npm run dev -- --port 3000
```

Run `npm run build` to generate the static site in `out/`. Set `SITE_URL` to the verified HTTPS production origin before building for release. Builds without it use noindex metadata for preview.

## Deploy

Pushes to `main` trigger the connected Vercel production project. The repository pins Node.js 26 and uses Vercel’s Next.js integration with the `.next/` build directory.
