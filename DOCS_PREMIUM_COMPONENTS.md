# Premium Component Documentation

## Overview
The template now includes "Premium" versions of the Hero and Features blocks. These components shift from simple static grids to interactive, data-driven experiences inspired by high-end SaaS marketing pages.

## Architecture Decisions

### 1. Dual-Mode Features Layout
The `FeaturesBlock` now supports a `type` field in the JSON schema:
- **`carousel`**: Uses a custom scroll-snap implementation for mobile, transitioning to a responsive grid on desktop. This optimizes the mobile experience by focusing on one value proposition at a time.
- **`tabs`**: A desktop-first layout that uses a side-by-side view (Content + Visual Mock). It leverages `AnimatePresence` for smooth transitions between feature categories.

### 2. SVG-Augmented Hero
The `HeroBlock` combines Astro-rendered static content (for SEO) with React-rendered interactive nodes.
- **Visual Connection**: A static SVG background draws lines between nodes, creating a "hub" or "ecosystem" visual effect.
- **Interactive Nodes**: Each node is a miniature card with an icon, label, and specialized glow effect, configured entirely via JSON.

### 3. Gradient Typography
We introduced `titleGradient` in the schema. This allows users to designate a specific part of the headline to receive a multi-stage linear gradient, improving visual hierarchy without touching the CSS.

## Data Schema (Summary)
The `landingSchema` in `src/config/schema.ts` now enforces:
- **Hero**: `badge`, `titleGradient`, and an array of `nodes`.
- **Features**: A `type` (carousel/tabs) and an array of `items`, where each item can have its own `accentColor`, `icon`, and list of `features`.

## Key Dependencies
- `framer-motion`: Used for layout animations, selection glows, and list entry pulses.
- `lucide-react`: Dynamic icon rendering based on icon names provided in the JSON string.
