/**
 * generate-theme.ts
 * ─────────────────
 * Reads src/config/design-tokens.json and produces src/styles/theme.css
 * containing a Tailwind v4 @theme block with all design tokens mapped
 * to CSS custom properties.
 *
 * Run: npm run theme
 * Auto-runs before: npm run dev / npm run build
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// ── Paths ───────────────────────────────────────────────
const TOKENS_PATH = resolve(ROOT, 'src/config/design-tokens.json');
const OUTPUT_PATH = resolve(ROOT, 'src/styles/theme.css');

// ── Mapping: JSON key-path → CSS variable prefix ───────
// Tailwind v4 uses specific prefixes to generate utility classes.
// e.g. --color-* → bg-*, text-*, border-*
// e.g. --font-* → font-*
// e.g. --shadow-* → shadow-*
const NAMESPACE_MAP: Record<string, string> = {
  'colors': '--color',
  'typography.fontFamily': '--font',
  'typography.fontSize': '--text',
  'typography.fontWeight': '--font-weight',
  'typography.lineHeight': '--leading',
  'typography.letterSpacing': '--tracking',
  'ui.borderRadius': '--radius',
  'ui.shadow': '--shadow',
  'ui.spacing': '--spacing',
  'ui.transition': '--transition',
};

// ── Flatten JSON into CSS custom properties ─────────────
function flattenTokens(
  obj: Record<string, unknown>,
  parentJsonPath: string = '',
): string[] {
  const lines: string[] = [];

  for (const [key, value] of Object.entries(obj)) {
    const jsonPath = parentJsonPath ? `${parentJsonPath}.${key}` : key;

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      // Check if this path has a namespace mapping
      if (NAMESPACE_MAP[jsonPath]) {
        // Flatten the children under this namespace
        const childLines = flattenNamespace(
          value as Record<string, unknown>,
          NAMESPACE_MAP[jsonPath],
        );
        lines.push(...childLines);
      } else {
        // Recurse deeper
        lines.push(...flattenTokens(value as Record<string, unknown>, jsonPath));
      }
    }
  }

  return lines;
}

function flattenNamespace(
  obj: Record<string, unknown>,
  prefix: string,
): string[] {
  const lines: string[] = [];

  for (const [key, value] of Object.entries(obj)) {
    const varName = `${prefix}-${key}`;

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      lines.push(...flattenNamespace(value as Record<string, unknown>, varName));
    } else {
      lines.push(`  ${varName}: ${value};`);
    }
  }

  return lines;
}

// ── Main ────────────────────────────────────────────────
function main() {
  console.log('🎨 Generating theme from design-tokens.json...');

  const raw = readFileSync(TOKENS_PATH, 'utf-8');
  const tokens = JSON.parse(raw);

  const cssLines = flattenTokens(tokens);

  const output = [
    '/* ═══════════════════════════════════════════════════════════',
    ' * AUTO-GENERATED — Do not edit manually.',
    ' * Edit src/config/design-tokens.json instead, then run:',
    ' *   npm run theme',
    ' * ═══════════════════════════════════════════════════════════ */',
    '',
    '@theme {',
    ...cssLines,
    '}',
    '',
  ].join('\n');

  // Ensure output directory exists
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, output, 'utf-8');

  console.log(`✅ Written ${cssLines.length} CSS variables to src/styles/theme.css`);
}

main();
