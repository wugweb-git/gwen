# Jokula / Wugweb HTML Audit & Naming Map

Audit date: 2026-12-28

- **Original source URL:** <https://www.jokula.com/about-us>
- **Focus:** Extracting **bento** and **grid** layout patterns (plus supporting design system, section, and case-study templates)
- **Typography standard:** `Inter Tight` (Google Fonts weights 300–900) applied across all `public/*.html` files

This document records the audit of the 7 uploaded HTML files against the existing repository contents (`jokula-website-structure-audit-9d578` branch), along with standardized filenames and duplicate checks.

## Summary & Rename Map

| Original Filename | Standardized Repo Path | Size | Lines | MD5 (10) | Status |
| --- | --- | --- | --- | --- | --- |
| `jokula-native (3).html` | `public/jokula-native.html` | 53,044 B | 672 | `4bbbe5000a` | **Exact duplicate** of existing file — not re-added |
| `wugweb-version (4).html` | `public/wugweb-version.html` | 57,579 B | 664 | `119d23d9ed` | **Exact duplicate** of existing file — not re-added |
| `jokula-native (4).html` | `public/jokula-native-design-system.html` | 71,018 B | 754 | `504692f3fa` | **Added** |
| `jokula-patterns-complete (5).html` | `public/jokula-patterns-reference.html` | 93,445 B | 2,133 | `d6d5fb8c6b` | **Added** |
| `wugweb-jokula-patterns (2).html` | `public/wugweb-jokula-homepage-full.html` | 54,355 B | 1,348 | `5ddf19e1e0` | **Added** |
| `wugweb-version (1).html` | `public/wugweb-jokula-layouts-compact.html` | 38,961 B | 416 | `6184b37758` | **Added** |
| `case-study-ref (4).html` | `public/jokula-case-study-templates.html` | 43,606 B | 606 | `de660b8553` | **Added** |

---

## Detailed Structural Audit

### 1. `public/jokula-native-design-system.html` *(from `jokula-native (4).html`)*

- **Title:** `Jokula.com — Complete Design System & Pattern Library`
- **CSS / Fonts:** 13 CSS custom properties; loads `Inter` (300–900) from Google Fonts; 1 `<style>` block, 0 `<script>` blocks, 1 `@media` query.
- **Structure:** 25 `<section id="...">` sections, 37 `<h2>` headings, 1 `<nav>`, 0 `<footer>`, 0 `<form>`, 0 `<img>`, 0 `<svg>`.
- **Notable sections:** Layout Use-Case Map, Global Structure, Grid System, Typography Scale, Color System, Panel/Badge/Button/Breakbar/Card/Pattern Systems, Homepage, Projects Index, **4 Case Study variants** (Brand: Sólar, UX/Enterprise: Walmart, Full: HÍ, Interactive: Volcano Express), Services, Articles Listing, Article Single, Contact, 404, Bento Compositions, Sequence Patterns, Theme Documentation.
- **Assessment:** Most comprehensive Jokula-native reference file in the repo.

### 2. `public/jokula-patterns-reference.html` *(from `jokula-patterns-complete (5).html`)*

- **Title:** `Jokula.com — Complete Design System & Pattern Library`
- **CSS / Fonts:** 14 CSS custom properties; no Google Fonts `<link>` tag (falls back to system fonts unless loaded externally); 1 `<style>` block, 0 `<script>` blocks, 1 `@media` query.
- **Structure:** 20 `<section id="...">` sections, 28 `<h2>` headings, 1 `<nav>`, 0 `<footer>`, 0 `<form>`, 0 `<img>`, 0 `<svg>`.
- **Key differences vs `jokula-native-design-system.html`:** Formatted with expanded whitespace (2,133 lines vs 754), covers a single case study (HÍ), omits the Layout Use-Case Map and Theme Documentation sections.
- **Assessment:** Good readable/unminified baseline pattern reference; missing webfont import.

### 3. `public/wugweb-jokula-homepage-full.html` *(from `wugweb-jokula-patterns (2).html`)*

- **Title:** `Wugweb × Jokula Patterns — Design System Recreation`
- **CSS / Fonts:** 31 CSS custom properties; loads `Inter` (300–900) and `Space Grotesk` (400–700) from Google Fonts; 1 `<style>` block, 0 `<script>` blocks, 1 `@media` query.
- **Structure:** 7 `<section id="...">` sections (`hero-pattern`, `intro-pattern`, `services-pattern`, `work-pattern`, `logos-pattern`, `articles-pattern`, `contact-pattern`), 9 `<h2>` headings, 1 `<nav>`, 1 `<footer>`, 0 `<form>`, 14 external `<img>` tags (4 unique URLs on `cdn.wugweb.com` / `i0.wp.com`), 0 `<svg>`.
- **Includes:** Hero (*Where vision meets velocity*), Intro, Services, Work, Trusted by leading brands, Decorative patterns system, Thoughts/Articles, Where we are, CTA, Bento grid possibilities, Error 404.
- **Assessment:** Most complete Wugweb-branded homepage recreation. Depends on external CDN images.

### 4. `public/wugweb-jokula-layouts-compact.html` *(from `wugweb-version (1).html`)*

- **Title:** `Wugweb × Jokula Patterns — All Layouts Recreated`
- **CSS / Fonts:** 23 CSS custom properties; loads `Inter` (300–900) and `Space Grotesk` (400–700) from Google Fonts; 1 `<style>` block, 0 `<script>` blocks, 1 `@media` query.
- **Structure:** 7 `<section id="...">` sections (`hero`, `intro`, `services`, `work`, `casestudies`, `blog`, `contact`), 10 `<h2>` headings, 1 `<nav>`, 1 `<footer>`, 0 `<form>`, 9 external `<img>` tags (3 unique URLs on `cdn.wugweb.com`), 0 `<svg>`.
- **Key differences vs `wugweb-jokula-homepage-full.html`:** Compact formatting (416 lines), includes a dedicated `Case study variants` section, omits the Error 404 section and the `i0.wp.com` logo asset.

### 5. `public/jokula-case-study-templates.html` *(from `case-study-ref (4).html`)*

- **Title:** `Case Study Reference — Jokula.com Pattern Templates`
- **CSS / Fonts:** 9 CSS custom properties; loads `Inter` (300–900) from Google Fonts; 1 `<style>` block, 0 `<script>` blocks, 1 `@media` query.
- **Structure:** 7 `<section id="...">` sections (`anatomy`, `brand`, `ux`, `full`, `interactive`, `components`, `checklist`), 5 `<h1>`, 24 `<h2>` headings, 1 `<nav>`, 0 `<footer>`, 0 `<form>`, 0 `<img>`, 0 `<svg>`.
- **Includes:** Universal Case Study Anatomy, 4 full case-study templates (Brand: Sólar, UX/Enterprise: Walmart, Full: HÍ, Interactive: Volcano Express), Components reference, and Checklist.
- **Assessment:** Standalone, self-contained case-study pattern reference with no external image dependencies.

### 6. Existing Files Verified (Exact Duplicates of Uploaded Files)

- **`public/jokula-native.html`** (`4bbbe5000a`, 53,044 B, 672 lines): Exact match to `jokula-native (3).html`.
- **`public/wugweb-version.html`** (`119d23d9ed`, 57,579 B, 664 lines): Exact match to `wugweb-version (4).html`.

### Other Pre-existing Root HTML Files (Different Versions)

- `index.html` (`b09eb7b595`, 7,331 B) — Vite app entry / documentation landing page.
- `jokula-native.html` (`5719256ed6`, 25,098 B) — Smaller root-level native patterns file.
- `wugweb-version.html` (`c1f1cba3ed`, 30,242 B) — Smaller root-level Wugweb patterns file.

## Audit Findings & Recommendations

1. **Deduplication:** `jokula-native (3).html` and `wugweb-version (4).html` are identical to files already in `public/`, so they were not duplicated in git.
2. **External Dependencies:** The two new Wugweb files reference external images (`cdn.wugweb.com` and `i0.wp.com`). Consider mirroring assets locally if offline/archival rendering is required.
3. **Font Standardized (`Inter Tight`):** All 7 `public/*.html` files have been updated to load and use `Inter Tight` (weights 300–900) via Google Fonts, including adding the previously missing font `<link>` to `public/jokula-patterns-reference.html` and replacing `Inter` / `Space Grotesk` tokens.
4. **Root vs `public/` Drift:** The repo still has older root-level `jokula-native.html` and `wugweb-version.html` files that differ in size and content from the `public/` versions.
5. **Interactivity / Accessibility:** All 5 added files are pure static HTML/CSS (`0 <script>`, `0 <form>`), and have only 1 `@media` query each — check mobile responsiveness before using as production templates.

## Scroll, Sticky & Motion Audit (Live `jokula.com`)
Inspected directly from `js-exceptional-site-bde31d.shared.9873a4ab0.css` and live page HTML (`/`, `/about-us`, `/projects/hi-website`):

- **Sticky elements (6 CSS rules):**
  - `.navbar` — sticky top bar (`z-index: 10`, padding `var(--gutter)`).
  - `.side.panel` — sticky sidebar pinned at `top: calc(var(--nav-height) - var(--gutter) / 2)`, height `calc(100vh - var(--nav-height))`.
  - `.statement-header` — sticky case-study chapter headline pinned at `top: calc(var(--nav-height) - var(--gutter) * .5)`, `min-height: calc(100vh - var(--nav-height))` (pairs with scrolling proof column in `grid-12`).
  - `.section_article_metainfo` — sticky article metadata column pinned beneath the navbar for long-form reads.
  - `.div-block-12` — sticky surface-colored backdrop strip (`height: calc(var(--nav-height) + var(--gutter))`, `top: 0`).
- **Dynamic viewport sizing (mobile-safe scroll):** Uses `100dvh` (9 rules) and `100svh` (2 rules) alongside `100vh` (8 rules) so hero/sticky panels adapt cleanly to mobile browser chrome (`calc(100dvh - var(--nav-height) + var(--gutter))`).
- **Overflow clipping:** Uses `overflow: clip` (10 rules) rather than `overflow: hidden` so `position: sticky` descendants inside rounded panels keep working without breaking sticky context.
- **No heavy smooth-scroll library:** No Lenis, GSAP, or ScrollTrigger detected in the audited pages. Uses native Webflow IX2 (`data-w-id=4` per page), jQuery 3.5.1, Finsweet Accordion (`@finsweet/attributes-accordion@1` on `/about-us`), and lightweight CSS transitions (`15` rules).
- **Marquee & micro-interactions:** Horizontal `.marquee_wrapper` strips appear 23–37 times per page (powered by Webflow/custom JS ticker). Includes a custom `[jo-figma-effect]` underline hover/select transition (`transform: scaleX(0)` → `scaleX(1)` over `.1s`).

## `public/jokula-native.html` vs `jokula-patterns-complete (5).html` (`public/jokula-patterns-reference.html`)
- **No — they are different documents, not an extension of one another:**
  - `public/jokula-native.html` (51 KB, 672 lines, 75 CSS classes, 0 section IDs, 12 H2s) is a **visual page mockup deck** (*Jokula.com — All Patterns*: Homepage, Case Study, Services, Articles, etc.).
  - `public/jokula-patterns-reference.html` (93 KB, 2,136 lines, 95 CSS classes, 20 section IDs, 28 H2s) is a **numbered design-system reference** (*Complete Design System & Pattern Library*: sections `1. Global Structure` through `20. Recurring Sequence Patterns`).
  - Only **7 CSS classes overlap** between them (`68` unique to `jokula-native.html`, `88` unique to `jokula-patterns-reference.html`).
- **Recommendation:** Do **not** merge those two legacy files into each other (their CSS class systems and layouts differ completely). Keep both intact as preserved reference snapshots, and use **`public/jokula-native-design-system.html`** as the single consolidated, live-token master document.
