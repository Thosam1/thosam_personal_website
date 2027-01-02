# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose

Personal website of Thösam Norlha-Tsang, AI/ML engineer and content creator.

What a visitor should do, in this order:

1. Follow on YouTube or Instagram, or join the newsletter.
2. Write about an idea or a collaboration.
3. Find the work history quickly, for a role or research.

- **Topics:** AI, engineering and fitness. Also learning, books and Buddhist philosophy.
- **Style:** clean and concise, like pmd.lt. Show what was built before what was studied.
- **Text:** never reword or invent the owner's text without asking. Do not announce a project before it is public.

## Commands

- `npm run dev` — Start dev server with Turbopack
- `npm run build` — Production build (automatically runs `next-sitemap` postbuild)
- `npm run lint` — ESLint with Next.js core web vitals rules

No test framework is configured.

## Architecture

Next.js 16 App Router personal portfolio/blog site using TypeScript and React 19.

### Routing (src/app/)

Two route groups provide different layouts:
- `(main)/` — Pages with Navbar, Newsletter, Footer, and ScrollToTopButton (home, blog). The menu calls the blog "Writings", its address is `/blog`. The home page is the portfolio, and `/portfolio` redirects to it
- `(standalone)/` — Minimal layout for standalone pages. `/links` is the page for the link in the Instagram and YouTube bio

`not-found.tsx` is the 404 page, with the normal menu.

`/banner.svg` is the banner of the GitHub profile (`Thosam1/Thosam1`). It shows day or night by the sun in Zurich, from the files in `data/banner/`. `?phone` gives the narrow one. Do not rename it, the profile links to it.

Blog posts use dynamic routing: `(main)/blog/[slug]/page.tsx`

### Data Layer

All content is file-based with no external CMS:
- **Blog posts** — Markdown files in `data/blog/` with YAML frontmatter (title, publishedAt, summary, tags, seo). An optional `description` replaces the summary for Google and shared links. Parsed by `gray-matter` in `src/utils/blog/utils.ts`.
- **Portfolio data** — TypeScript files in `data/portfolio/` (`worksList.ts`, `volunteeringList.ts`, projects by category, `education/schoolsList.ts` with courses by semester BA1–BA6/MA1–MA7). Skills live in `src/components/Skills.tsx` because they need icon components
- **Photos** — `data/photos.ts`, the pile of polaroids on the homepage. Square 640 px WebP in `public/home/`, without location data. The pile can be clicked from two photos on
- **Audio** — `public/audio/<slug>.m4a`. A post shows its "Listen" button only if this file exists

### Key Utilities

- `src/utils/blog/utils.ts` — `getAllPostsMetadata()`, `getPostMetadata(slug)`, `getPostContent(slug)`, `getHeadings(content)`
- `src/utils/search.ts` — `getSearchItems()`, everything the search in the menu can find. A new homepage section must be added to its `SECTIONS`
- `src/utils/interfaces.ts` — Shared TypeScript interfaces (`IBlogPostMetadata`)
- `src/constants/index.ts` — Navigation links, social links, tagline, personal info
- `src/utils/hints.ts` — `hintOnce()`, for things that move once by themselves to show that they can be clicked
- `src/animations/gsapAnimations.ts` — `gsap` and `prefersReducedMotion()`

## Styling

- **Tailwind CSS v4** as primary styling (via `@tailwindcss/postcss`)
- **CSS transitions** for hover and menus. **GSAP** only for the greeting, the rocket button and the theme button
- Motion must respect `prefers-reduced-motion`: `motion-safe:` in Tailwind, `prefersReducedMotion()` in code
- The greeting (`InitialLoader.tsx`) shows on the first visit only. Its font `tashi-delek.woff2` holds only the letters of the greeting
- All interactive components use the `'use client'` directive

## Conventions

- Path alias: `@/*` maps to `src/*`
- SEO: Pages export `generateMetadata()` for dynamic Open Graph/Twitter meta. The preview image is `public/share-preview.jpg`. Retake it when the hero changes
- Blog markdown rendered with `react-markdown` + `remark-gfm`, code blocks via `react-syntax-highlighter`
- Environment variable `WEBSITE_URL` used for sitemap generation

## Code Review

- **CodeRabbit** — AI code review via GitHub App, configured in `.coderabbit.yaml`
  - Automatically reviews all non-draft PRs (including Dependabot updates)
  - Uses "chill" profile; ESLint, markdownlint, and Gitleaks tools enabled
  - Skips static assets, blog content, and binary files
- **CodeRabbit CLI** — Available locally via `coderabbit` for on-demand reviews before pushing
