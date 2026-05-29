---
name: Astro blog improvements
overview: "A phased roadmap to evolve your Astro blog template from starter to production-ready: fix structural duplication, strengthen content model and SEO, complete bilingual blog behavior, and improve listing/reading UX—balanced across shipping content and polish."
todos:
  - id: phase1-config-content
    content: Set astro.config site + consts; extend schema (draft, tags, translationKey); filter drafts; add excerpts and image alt
    status: completed
  - id: phase2-dry-layout
    content: Refactor BlogPost to use BaseLayout; extract BlogPostList/BlogPostCard; thin en/vi blog index routes
    status: completed
  - id: phase3-seo-i18n
    content: Article OG/meta, JSON-LD, hreflang + translationKey map for post language switching
    status: completed
  - id: phase4-ux
    content: Blog page title/i18n, pagination, tags, reading time, prev/next links
    status: completed
  - id: phase5-workflow
    content: astro check script, CI build, README for content + i18n workflow
    status: completed
isProject: false
---

# Astro blog improvement roadmap

## Where you are today

You already have solid foundations:

| Area                             | Status                                                                                                                         |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Content collections + Zod schema | [`src/content.config.ts`](src/content.config.ts)                                                                               |
| Blog list + dynamic posts        | [`src/pages/blog/index.astro`](src/pages/blog/index.astro), [`src/pages/blog/[...slug].astro`](src/pages/blog/[...slug].astro) |
| Post layout (hero, dates)        | [`src/layouts/BlogPost.astro`](src/layouts/BlogPost.astro)                                                                     |
| RSS + sitemap                    | [`src/pages/rss.xml.js`](src/pages/rss.xml.js), `@astrojs/sitemap` in [`astro.config.mjs`](astro.config.mjs)                   |
| i18n (EN default, `/vi/`)        | [`src/i18n/`](src/i18n/), [`LanguagePicker.astro`](src/components/LanguagePicker.astro)                                        |
| Theme toggle                     | [`ThemeToggle.astro`](src/components/ThemeToggle.astro)                                                                        |

```mermaid
flowchart TB
  subgraph content [Content layer]
    MD["src/content/blog/en|vi/*.md"]
    Schema["content.config.ts schema"]
  end
  subgraph routes [Routes]
    Index["blog/index.astro"]
    Slug["blog/[...slug].astro"]
    ViIndex["vi/blog/index.astro"]
    ViSlug["vi/blog/[...slug].astro"]
  end
  subgraph ui [UI]
    BlogPost["BlogPost.astro"]
    BaseLayout["BaseLayout.astro"]
  end
  MD --> Schema
  Schema --> Index
  Schema --> Slug
  Index --> BaseLayout
  Slug --> BlogPost
  ViIndex --> BaseLayout
  ViSlug --> BlogPost
```

**Gaps worth addressing:** duplicated blog list pages, `BlogPost` bypasses `BaseLayout`, weak cross-language post linking, blog-specific SEO not fully used, and listing UX is minimal (no excerpts, pagination, or tags).

---

## Phase 1 — Ship-ready basics (do first)

### 1.1 Configure for production

- Set real `site` in [`astro.config.mjs`](astro.config.mjs) (currently `https://example.com`) so canonical URLs, RSS, and sitemap are correct.
- Update [`src/consts.ts`](src/consts.ts): site title, description, your name in [`Footer.astro`](src/components/Footer.astro).
- Replace placeholder copy on home/about; remove or rewrite starter posts under [`src/content/blog/en/`](src/content/blog/en/).

### 1.2 Extend the content schema

Add fields you will actually use in [`src/content.config.ts`](src/content.config.ts):

```ts
draft: z.boolean().default(false),
tags: z.array(z.string()).default([]),
// Optional: link translated posts
translationKey: z.string().optional(),
```

- Filter drafts in `getCollection('blog', ({ data }) => !data.draft)` on index, RSS, and `getStaticPaths`.
- Use `description` as the excerpt on the blog index (today only title + date are shown).

### 1.3 Fix accessibility and images

- Hero `alt=""` in list and post ([`blog/index.astro`](src/pages/blog/index.astro), [`BlogPost.astro`](src/layouts/BlogPost.astro)): use post title or a dedicated `heroImageAlt` in frontmatter.
- Ensure markdown images in posts have meaningful alt text (see [`markdown-style-guide.md`](src/content/blog/en/markdown-style-guide.md)).

### 1.4 Verify before deploy

- `npm run build` and `npm run preview`
- Spot-check Lighthouse on `/blog` and one post (performance should stay strong; watch LCP on hero images—use `astro:assets` `Image` with sensible `widths` as you already do).

---

## Phase 2 — Architecture cleanup (reduce duplication)

### 2.1 Unify layouts

[`BlogPost.astro`](src/layouts/BlogPost.astro) re-declares `<html>`, `Header`, `Footer`, and duplicates `BaseHead` instead of using [`BaseLayout.astro`](src/layouts/BaseLayout.astro). Refactor so posts use `BaseLayout` + an article slot; keeps `lang`, theme script, and header/footer consistent.

### 2.1 Extract shared blog index

[`src/pages/blog/index.astro`](src/pages/blog/index.astro) and [`src/pages/vi/blog/index.astro`](src/pages/vi/blog/index.astro) are ~110 lines of duplicated markup and scoped CSS. Extract:

- `src/components/blog/BlogPostList.astro` — grid/list of cards
- `src/components/blog/BlogPostCard.astro` — image, title, date, excerpt
- Move list styles to a scoped component or [`src/styles/blog.css`](src/styles/blog.css) imported once

Thin route files pass `lang` only:

```astro
---
import BlogPostList from '../../components/blog/BlogPostList.astro';
const lang = 'en';
---
<BaseLayout ...>
  <BlogPostList lang={lang} />
</BaseLayout>
```

Aligns with your [auto-attached pattern](.cursor/rules/auto-attached-pattern.mdc): one component per file, pages as thin composers.

### 2.2 Optional: single dynamic blog route

Longer term, replace four blog route files with `[lang]/blog/...` or middleware-driven locale—but only if you want less duplication; current EN-at-root + `/vi/` layout is fine if you keep thin wrappers.

---

## Phase 3 — SEO and discoverability

### 3.1 Post-specific metadata in `BaseHead`

Today [`BaseHead.astro`](src/components/BaseHead.astro) always sets `og:type` to `website`. For posts, pass props:

- `og:type="article"`
- `article:published_time` / `article:modified_time` from `pubDate` / `updatedDate`
- Post hero as `image` (already supported via optional `image` prop)

Use a dedicated title pattern: `{post.title} | {SITE_TITLE}` on posts; keep blog index title as `Blog | {SITE_TITLE}` via i18n strings in [`src/i18n/ui.ts`](src/i18n/ui.ts).

### 3.2 hreflang for bilingual posts

Language switcher works for **routes** (`/about` ↔ `/vi/gioi-thieu`) but not for **paired posts** (EN `first-post` vs VI `bai-dau-tien` are unrelated slugs).

Add to frontmatter:

```yaml
translationKey: welcome-post
```

Build a map at build time (`translationKey` → `{ en: slug, vi: slug }`) and:

- Use it in `switchLanguagePath` for blog posts (navigate to the translated slug, or fall back to blog index).
- Emit `<link rel="alternate" hreflang="..." />` in `BaseHead` for each locale.

### 3.3 Structured data

Add JSON-LD `BlogPosting` on post pages (title, datePublished, image, description). Helps search and sharing; keep inline in layout or a small `BlogPostSchema.astro` component.

### 3.4 RSS and sitemap per locale

- [`rss.xml.js`](src/pages/rss.xml.js) is English-only; add `/vi/rss.xml` or one feed with language tags.
- Confirm sitemap includes `/vi/*` (default `@astrojs/sitemap` should; verify after `site` is set).

---

## Phase 4 — Reading and listing UX

### 4.1 Blog index improvements

| Improvement                       | Why                                                         |
| --------------------------------- | ----------------------------------------------------------- |
| Show `description` excerpt        | Scannable list                                              |
| Optional “featured” post          | Keep first-item highlight or use `featured: true` in schema |
| Tags on cards + `/blog/tag/[tag]` | Discovery when archive grows                                |
| Pagination (e.g. 10 per page)     | Avoid huge static HTML as posts accumulate                  |
| Distinct page heading + meta      | Better SEO than reusing `SITE_TITLE` on `/blog`             |

### 4.2 Post page improvements

| Improvement                                | Effort                                                                           |
| ------------------------------------------ | -------------------------------------------------------------------------------- |
| Reading time (word count from body)        | Low                                                                              |
| Prev/next post links (sorted by `pubDate`) | Low                                                                              |
| Table of contents for long posts           | Medium — `@astrojs/markdown-remark` + `rehype-slug` / `rehype-autolink-headings` |
| Syntax highlighting                        | Medium — Shiki (often default in Astro) — confirm in MDX/code blocks             |
| “Related posts” (shared tags)              | Medium                                                                           |

### 4.3 Typography

`.prose` in [`BlogPost.astro`](src/layouts/BlogPost.astro) only sets width/color; markdown styles live in [`global.css`](src/styles/global.css). Consider:

- Consistent heading hierarchy, `code`, `blockquote`, tables
- Or `@tailwindcss/typography` via `astro add tailwind` if you want a full prose plugin (optional; not required)

---

## Phase 5 — Content workflow and quality

- **Authoring**: Write in `src/content/blog/en/`; add VI siblings under `vi/` with same `translationKey`.
- **Preview drafts**: `draft: true` excludes from build (filter in collection queries).
- **Type safety**: Run `astro check` (add script in `package.json` if missing).
- **CI**: GitHub Action on PR — `npm run build` + `astro check`.
- **Docs**: Update [`README.md`](README.md) with i18n folder layout, how to add a post, and deploy notes.

---

## Suggested order (balanced track)

```mermaid
flowchart LR
  P1[Phase1_Ship basics]
  P2[Phase2_DRY components]
  P3[Phase3_SEO hreflang]
  P4[Phase4_UX listing reading]
  P1 --> P2
  P2 --> P3
  P3 --> P4
```

1. **Week 1:** Phase 1 (config, schema, real content, alt text, deploy).
2. **Week 2:** Phase 2 (BlogPostList, BaseLayout for posts) + Phase 3.1 (article OG tags).
3. **Ongoing:** Phase 3.2 `translationKey`, excerpts on index, pagination when you have 10+ posts.
4. **When needed:** Tags, TOC, related posts (Phase 4).

---

## Out of scope (unless you need them later)

- Comments (Giscus / Utterances island)
- Full-text search (Pagefind — great fit for static Astro)
- CMS (Decap, Sanity) — only if non-technical authors need a UI
- View Transitions for theme/language — polish only

---

## Success criteria

- Real `site` URL; build passes; blog index shows title + date + excerpt.
- No duplicated 100-line blog index files; `BlogPost` uses shared layout.
- Switching language on a paired post lands on the correct translated URL (or sensible fallback).
- Post pages pass basic SEO checks (article OG, canonical, JSON-LD).
- Lighthouse remains strong on list and post pages in light and dark mode.
