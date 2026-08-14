# Jeremy Vizcaino — Cybersecurity Portfolio

A static portfolio built with Astro, Tailwind CSS, and Markdown content collections.

## Local development

```bash
pnpm install
pnpm run dev
```

Open `http://localhost:4321`. Format and validate the production build:

```bash
pnpm run format
pnpm run check
pnpm run build
pnpm run preview
```

Project Markdown lives in `src/content/projects/`; blog Markdown lives in `src/content/blog/`. Frontmatter schemas are defined in `src/content.config.ts`.

Cloudflare Pages is the primary deployment target. The project builds as a standard static site and includes a `public/_headers` file for security headers on Cloudflare.

## Deploy to Cloudflare Pages

1. Push the repository to GitHub or GitLab.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and use:
   - Framework preset: **Astro**
   - Build command: `pnpm run build`
   - Build output directory: `dist`
   - Node version: `22` (set `NODE_VERSION=22` if needed)
4. Deploy and attach the custom domain in the Pages project settings.

No server adapter is required because Astro outputs static files.

## Optional: Deploy to GitHub Pages

The current root-relative links work without changes for a user site such as `jerevizz.github.io` or for a custom domain. A repository subpath deployment requires a configured Astro `base` and base-aware internal links.

1. Push the repository to GitHub.
2. In **Settings → Pages**, choose **GitHub Actions** as the source.
3. Add `.github/workflows/deploy.yml` with the following workflow:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: withastro/action@v3
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

## Structure to learn

- `src/layouts/` controls the shared document shell and long-form content presentation.
- `src/pages/` uses file-based routing; bracketed routes generate pages from Markdown entries.
- `src/content.config.ts` validates Markdown frontmatter at build time.
- `src/styles/global.css` contains Tailwind theme tokens and reusable component classes.
