# Template Websites — Architecture & Design Decisions

## Project Overview
**Stack:** Astro 5.x · React 19 · TypeScript · Tailwind CSS v4
**Purpose:** A reusable website template repository where the entire look and feel is controlled by design tokens (`design-tokens.json`) and the content is driven by JSON (`default.json`).

---

## Core Architecture

### 1. JSON → CSS Theming Pipeline
A build-time script converts JSON design tokens into Tailwind v4 CSS variables.
```
design-tokens.json → generate-theme.ts → theme.css (@theme block) → Tailwind v4 utilities
```
- **Source of truth:** `src/config/design-tokens.json`
- **Output:** `src/styles/theme.css` (auto-generated)
- **Hooks:** Runs via `predev` and `prebuild`.

### 2. SEO & indexing Strategy
Replicated from `neural-ops-page` for high-performance indexing:
- **Centralized SEO**: `src/components/base/SEO.astro` manages all metadata, OG tags, and JSON-LD.
- **Automated Sitemaps**: `@astrojs/sitemap` integration.
- **Dynamic Robots**: `src/pages/robots.txt.ts` serves the `robots.txt` file.
- **Canonical URLs**: Automatically generated based on `site` config.

### 3. Data-Driven Metadata
The `landingSchema` includes an `seo` block. Metadata is defined in the content JSON (`src/content/landing/default.json`) and validated with Zod, ensuring zero configuration sprawl across pages.

---

## Directory Structure
```
src/
├── components/
│   ├── base/           # Atomic: Button, SEO, etc.
│   └── blocks/         # Composite: HeroBlock, FeaturesBlock
├── config/
│   ├── design-tokens.json    # 🎨 Visual identity
│   └── schema.ts             # Zod content schemas
├── content/
│   └── landing/
│       └── default.json      # 📝 Page content + SEO
├── layouts/
│   └── Layout.astro          # Premium shell (SEO + Transitions)
├── pages/
│   ├── index.astro           # Landing page
│   └── robots.txt.ts         # Dynamic SEO route
└── styles/
    ├── global.css             # Tailwind + base resets
    └── theme.css              # ⚡ AUTO-GENERATED
```

---

## Key Technical Decisions

### 1. Tailwind CSS v4
- CSS-first configuration via `@theme`.
- Performance-first engine integrated via Vite.

### 2. Premium UX & Transitions
- **Astro View Transitions**: Enabled via `<ClientRouter />` for seamless internal navigation.
- **Global Glows**: CSS-based radial gradients in the background provide a high-end "Galactic" feel without heavy assets.

### 3. Accessibility (A11y)
- **Skip to Content**: Standard accessible navigation provided in the base layout.
- **Semantic HTML**: Proper heading hierarchy and landmark regions.

---

## Deployment & Hosting
- **Platform**: Optimized for Cloudflare Pages.
- **Image Service**: Uses `passthroughImageService` for zero-cost image management on the edge.
