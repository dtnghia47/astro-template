# Astro Blog Template

Bilingual (English / Vietnamese) blog built with Astro content collections, RSS, sitemap, dark/light theme, and i18n routing.

## Setup

```sh
npm install
```

Update site metadata before deploying:

- [`src/consts.ts`](src/consts.ts) — `SITE_URL`, `SITE_TITLE`, `SITE_DESCRIPTION`, `SITE_AUTHOR`
- [`astro.config.mjs`](astro.config.mjs) — `site` (defaults to `SITE_URL` env or `https://example.com`)

```sh
SITE_URL=https://your-domain.com npm run build
```

## Commands

| Command           | Action                          |
| ----------------- | ------------------------------- |
| `npm run dev`     | Dev server at `localhost:4321`  |
| `npm run build`   | Production build to `./dist/`   |
| `npm run preview` | Preview production build        |
| `npm run check`   | Type-check with `astro check`   |

## Project structure

```text
src/
├── components/blog/   # BlogPostList, BlogPostCard, pagination, nav
├── content/blog/
│   ├── en/            # English posts
│   └── vi/            # Vietnamese posts
├── i18n/              # UI strings, path helpers
├── layouts/           # BaseLayout, BlogPost
├── lib/               # blog + hreflang helpers
└── pages/
    ├── blog/          # English blog (default locale, no prefix)
    └── vi/            # Vietnamese routes
```

## Adding a blog post

1. Create a Markdown or MDX file under `src/content/blog/en/` (or `vi/`).
2. Include required frontmatter:

```yaml
---
title: 'Post title'
description: 'Short excerpt for listings and SEO'
pubDate: 'May 29 2026'
heroImage: '../../../assets/blog-placeholder-1.jpg'
heroImageAlt: 'Optional alt text (defaults to title)'
draft: false
featured: false
tags: ['astro']
translationKey: 'my-post-id' # same key links EN/VI versions
---
```

3. For a Vietnamese translation, add a matching file in `src/content/blog/vi/` with the same `translationKey` (slug can differ).

Draft posts (`draft: true`) are excluded from the site, RSS, and sitemaps.

## URLs

| English              | Vietnamese                    |
| -------------------- | ----------------------------- |
| `/blog`              | `/vi/blog`                    |
| `/blog/my-post`      | `/vi/blog/bai-viet`           |
| `/blog/tag/astro`    | `/vi/blog/tag/astro`          |
| `/blog/page/2`       | `/vi/blog/page/2`             |
| `/about`             | `/vi/gioi-thieu`              |
| `/rss.xml`           | `/vi/rss.xml`                 |

## i18n

- UI strings: [`src/i18n/ui.ts`](src/i18n/ui.ts)
- Route slugs per locale: `routes` in the same file
- Language switcher: [`src/components/LanguagePicker.astro`](src/components/LanguagePicker.astro)

## Credit

Based on [Bear Blog](https://github.com/HermanMartinus/bearblog/) and the [Astro blog template](https://astro.build/themes/).
