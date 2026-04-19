# Neural Operations — Infrastructure Template v1.0

A premium, high-performance website template built with **Astro 5**, **React 19**, and **Tailwind CSS v4**. Engineered for speed, precision, and visual impact.

## ✨ Key Features

- **JSON-Driven Theming**: Control the entire visual identity (colors, typography, shadows) from a single `design-tokens.json` file.
- **Data-Driven Content**: Page content and SEO metadata are managed via JSON files and validated with **Zod**.
- **Astro 5 + React 19**: Leveraging the latest frontend technologies for optimal performance and interactivity.
- **Premium SEO**: Built-in centralized SEO component, automated sitemaps, and dynamic `robots.txt`.
- **Next-Gen UX**: Smooth page transitions using Astro View Transitions and accessible "Premium" design patterns.
- **Edge Optimized**: Designed for zero-cost image management and fast delivery on Cloudflare Pages.

## 🚀 Quick Start

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Project Theming**:
   The theme is automatically generated from `src/config/design-tokens.json`.
   ```bash
   npm run theme
   ```

3. **Development**:
   ```bash
   npm run dev
   ```

4. **Build**:
   ```bash
   npm run build
   ```

## 🏗️ Architecture

For a deep dive into the project structure and design decisions, please refer to the [ARCHITECTURE.md](./ARCHITECTURE.md) document.

## 🧞 Commands

| Command | Action |
| :--- | :--- |
| `npc run theme` | Generates CSS variables from design tokens |
| `npm run dev` | Starts local dev server at `localhost:4321` |
| `npm run build` | Build your production site to `./dist/` |
| `npm run preview` | Preview your build locally |

---

Built with precision by **Neural Operations**.
