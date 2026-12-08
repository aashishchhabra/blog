# blog.aashishc.dev

Engineering notes by Aashish Chhabra. Astro static site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Writing a post

Add `src/content/posts/<slug>.md`:

```md
---
title: Post title
description: One-sentence summary (used in lists, RSS and link previews).
date: 2026-01-31
tags: [kafka, platform]
series: Optional series name
draft: false      # true keeps it out of the build
comments: false   # true shows Giscus (see src/components/Giscus.astro)
---
Markdown body. Fenced code blocks get syntax highlighting, a language label and a Copy button.
```

The post is served at `/<slug>/`. With no published posts the home page shows "Coming soon".

## Local

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Setup notes

- `public/CNAME` = `blog.aashishc.dev`; DNS is a Cloudflare `CNAME` record `blog` -> `aashishchhabra.github.io`, DNS only.
- Pages source must be **GitHub Actions**.
- `src/styles/tokens.css` is a copy of the portfolio's `shared-tokens.css`; keep them in sync when the palette changes.
- GoatCounter (`aashishc.goatcounter.com`) counts page views, cookie-free.
- Comments use Giscus (GitHub Discussions, "Announcements" category); enable per post with `comments: true`.
