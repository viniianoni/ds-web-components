# Tokens & theming

## Source of truth

`tokens/figma-tokens.json` is exported from the Figma file (variables, text styles, effect styles). It contains
5 collections and 372 variables:

| Collection | Modes | Role |
| --- | --- | --- |
| `01 Primitives` | Value | OKLCH color ramps (13 families × 11 steps), spacing, radius, type scale. Never used directly by components. |
| `03 Theme Controls — Brand` | Neutral · Blue · Violet · Orange · Emerald | **Lever 1**: accent ramp + matching tinted neutral ramp + role colors. |
| `03 Theme Controls — Shape` | Sharp · Default · Rounded · Pill | **Lever 2**: radius scale and per-component radii. |
| `03 Theme Controls — Density` | Compact · Default · Comfortable | Control heights, paddings, insets, row height. |
| `02 Semantic Tokens` | Light · Dark | The only tokens components consume. |

`npm run tokens` compiles it to `src/styles/tokens.css`.

## How the CSS works

```css
:root { --color-zinc-50: #fafafc; … }                         /* primitives */
:where(:root), [data-brand="neutral"] { --brand-neutral-50: var(--color-zinc-50); … }
[data-brand="violet"] { --brand-neutral-50: var(--color-mauve-50); … }
:where(:root), [data-shape="default"] { --shape-radius-control: var(--radius-6); … }
:where(:root), [data-density="default"] { --density-control-height-md: var(--space-9); … }

/* Semantic tokens, re-declared on every theming scope */
:root, [data-theme], [data-brand], [data-shape], [data-density] {
  --background: light-dark(var(--brand-neutral-50), var(--brand-neutral-950));
  --radius: var(--shape-radius-control);
  --size-control-md: var(--density-control-height-md);
  --type-label-md: 500 14px/20px var(--font-sans);
  --focus-ring: 0 0 0 2px var(--card), 0 0 0 4px var(--ring);
}
[data-theme="dark"] { color-scheme: dark; }
```

- **Light/dark** uses `light-dark()`, which resolves against `color-scheme` at the point of use, so a nested
  `data-theme` works.
- **Brand, shape and density** are re-declared on each scope element, so nested scopes recompute their semantics.
- `data-theme="system"` follows the OS (`color-scheme: light dark`).
- Default modes use `:where(:root)` (zero specificity), so an explicit `data-*` value on `<html>` always wins,
  including modes declared before the default (Sharp, Compact).

## Updating tokens from Figma

1. In Figma, change variables (never hard-code values in components).
2. Re-export `tokens/figma-tokens.json`. The export script is a small `use_figma` / plugin snippet that serializes
   `figma.variables.getLocalVariablesAsync()`, text styles and effect styles. Its format: `collections[].vars[] = [name, type(C|F|S), codeSyntax, valuesPerMode]`;
   aliases are `"@variable/name"`.
3. Run `npm run tokens && npm test`. The unit tests check that every Figma variable became a custom property.

## Token names

CSS names come from the Figma variables' **WEB code syntax**. Highlights:

| Figma | CSS |
| --- | --- |
| bg/canvas · bg/surface · bg/overlay | `--background` · `--card` · `--popover` |
| text/primary · text/muted | `--foreground` · `--muted-foreground` |
| accent/primary · /hover · /foreground | `--primary` · `--accent-primary-hover` · `--primary-foreground` |
| accent/subtle · /foreground | `--accent` · `--accent-foreground` |
| border/default · border/input · ring/focus | `--border` · `--input` · `--ring` |
| radius/control · radius/field · radius/card | `--radius` · `--radius-field` · `--radius-card` |
| size/control/sm·md·lg · size/row | `--size-control-sm` … · `--size-row` |
| danger · success · warning · info | `--destructive`, `--{tone}-subtle`, `--{tone}-foreground`, `--{tone}-border`, `--{tone}-solid` |
| Text styles | `--type-{style}` (font shorthand), `--tracking-{style}` |
| Effect styles | `--shadow-xs … --shadow-xl`, `--focus-ring`, `--focus-ring-danger` |
