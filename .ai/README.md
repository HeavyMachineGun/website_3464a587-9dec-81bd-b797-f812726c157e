# 🤖 AI Agent Guide — Template Website Repository

## Architecture Overview

This is a JSON-driven website template built with **Astro 5**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

The entire visual identity is controlled by a single file: `src/config/design-tokens.json`.

---

## How to Customize the Theme

### 1. Edit Design Tokens
Open `src/config/design-tokens.json` and modify any values:

```json
{
  "colors": {
    "accent": {
      "primary": "#ff6b00"  // ← Change this to rebrand the entire site
    }
  }
}
```

### 2. Regenerate Theme CSS
Run `npm run theme` to regenerate `src/styles/theme.css` from the JSON.
This happens automatically on `npm run dev` and `npm run build`.

### 3. How It Works
```
design-tokens.json  →  generate-theme.ts  →  theme.css (@theme block)  →  Tailwind v4 utilities
```

Tailwind v4 reads the `@theme` CSS directive and generates utility classes:
- `--color-accent-primary` → `bg-accent-primary`, `text-accent-primary`, `border-accent-primary`
- `--font-sans` → `font-sans`
- `--shadow-glow` → `shadow-glow`

---

## How to Change Content

Edit `src/content/landing/default.json`. The content is validated at build time by the Zod schema at `src/config/schema.ts`.

---

## Directory Structure

```
src/
├── components/
│   ├── base/           # Atomic components (Button, Input, etc.)
│   └── blocks/         # Page sections (HeroBlock, FeaturesBlock)
├── config/
│   ├── design-tokens.json    # 🎨 THE visual identity file
│   └── schema.ts             # Zod content schemas
├── content/
│   └── landing/
│       └── default.json      # 📝 Landing page content
├── layouts/
│   └── Layout.astro          # Base HTML wrapper
├── pages/
│   └── index.astro           # Landing page
└── styles/
    ├── global.css             # Tailwind import + base resets
    └── theme.css              # ⚡ AUTO-GENERATED (do not edit)
scripts/
└── generate-theme.ts          # JSON → CSS build script
```

---

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (auto-generates theme) |
| `npm run build` | Production build (auto-generates theme) |
| `npm run theme` | Manually regenerate theme.css |
| `npm run preview` | Preview production build |

---

## Component Conventions

1. **Base components** (`src/components/base/`) are atomic, reusable, and strictly typed
2. **Block components** (`src/components/blocks/`) are page sections that compose base components
3. All components use **Tailwind classes derived from design tokens** (never hardcoded colors)
4. Props are typed via exported interfaces from `src/config/schema.ts`
