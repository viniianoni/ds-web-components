# ds-web-components

Themeable, accessible **Web Components** built with [Lit](https://lit.dev), generated from the Figma
design system ("Foundations" + Atomic Design library). They work in any framework, or none.

- **54 custom elements**: atoms, molecules, organisms and page shells (`<ds-button>`, `<ds-input>`, `<ds-data-table>`, `<ds-dialog>`, `<ds-app-shell>`, …)
- **Tokens from Figma**: `tokens/figma-tokens.json` is exported from the Figma variables and compiled to CSS custom properties
- **Four theme levers**, the same as the Figma variable modes: `data-theme` · `data-brand` · `data-shape` · `data-density`
- **Accessible by default**: native elements inside shadow DOM, form-associated controls, WCAG 2.2 AA checked with axe in CI
- **LLM-friendly**: `custom-elements.json`, a generated [API reference](docs/COMPONENTS.md) and an [agent guide](AGENTS.md)

## Live demo

- **Team page** (the Figma page rebuilt from components): https://viniianoni.github.io/ds-web-components/
- **Component gallery**: https://viniianoni.github.io/ds-web-components/components.html

Use the "Theme levers" panel (bottom right) to switch mode, brand, shape and density. The site is deployed by
`.github/workflows/pages.yml` on every push to `main`.

## Quick start

```bash
npm install
```

```bash
npm run dev
```

The dev server opens the demo: a **Team page** that rebuilds the Figma page, and a **component gallery**. A
floating "Theme levers" panel switches mode, brand, shape and density live.

## Usage

```html
<link rel="stylesheet" href="/node_modules/@viniianoni/ds-web-components/dist/styles/tokens.css" />
<link rel="stylesheet" href="/node_modules/@viniianoni/ds-web-components/dist/styles/base.css" />
<script type="module">
  import '@viniianoni/ds-web-components';
</script>

<html data-theme="light" data-brand="violet" data-shape="rounded" data-density="default">
  <ds-field label="Email" help-text="We'll only use this for account updates." required>
    <ds-input type="email" name="email" icon="mail" placeholder="name@company.com"></ds-input>
  </ds-field>
  <ds-button type="submit"><ds-icon slot="start" name="plus"></ds-icon>Invite member</ds-button>
</html>
```

To keep bundles small, import only what you use:

```js
import '@viniianoni/ds-web-components/components/button.js';
import '@viniianoni/ds-web-components/components/input.js';
```

### Theming

The Figma variable modes map one-to-one to data attributes. Set them on `<html>` or on any subtree, for
example a dark card inside a light page:

| Figma collection | Attribute | Values |
| --- | --- | --- |
| 02 Semantic Tokens | `data-theme` | `light` · `dark` · `system` |
| 03 Theme Controls — Brand | `data-brand` | `neutral` · `blue` · `violet` · `orange` · `emerald` |
| 03 Theme Controls — Shape | `data-shape` | `sharp` · `default` · `rounded` · `pill` |
| 03 Theme Controls — Density | `data-density` | `compact` · `default` · `comfortable` |

```js
import { setTheme } from '@viniianoni/ds-web-components';
setTheme({ theme: 'dark', brand: 'emerald', shape: 'sharp', density: 'compact' });
```

Token names follow the Figma variables' WEB code syntax, which uses shadcn names where one exists:
`--background`, `--foreground`, `--primary`, `--primary-foreground`, `--muted`, `--accent`, `--border`, `--input`,
`--ring`, `--radius`, plus `--size-control-md`, `--space-control-x`, `--type-label-md` and others. See [docs/TOKENS.md](docs/TOKENS.md).

### Forms

Every input-like element is **form-associated** (`ElementInternals`). Values, validation, `reset` and
`disabled` work with plain `<form>` and `FormData`:

```js
form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log(Object.fromEntries(new FormData(form)));
});
```

### Styling hooks

Override tokens (`--primary`, `--radius`, …) or target exposed parts:

```css
ds-button::part(base) { text-transform: uppercase; }
ds-input::part(control) { font-variant-numeric: tabular-nums; }
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Demo site with hot reload (`demo/`) |
| `npm run tokens` | Rebuild `src/styles/tokens.css` from `tokens/figma-tokens.json` |
| `npm run build` | Tokens → `tsc` to `dist/` → copy CSS → `custom-elements.json` → `docs/COMPONENTS.md` |
| `npm run build:demo` | Static demo in `demo-dist/` |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Playwright: axe-core accessibility scans in four theme combinations, plus keyboard and form flows |
| `npm run check` | Typecheck + unit tests + build |

## Project structure

```
tokens/figma-tokens.json     Figma variables, text styles and effects (source of truth)
scripts/build-tokens.mjs     → src/styles/tokens.css + src/tokens/themes.ts
src/components/*.ts          One module per component family (Lit, no decorators)
src/internal/                Shared styles, FormControl base class, field chrome, helpers
src/icons/icons.ts           The 36 Figma icons
src/styles/base.css          Optional global base styles
demo/                        Team page + component gallery (Vite)
tests/unit, tests/e2e        Vitest + Playwright/axe
docs/                        API reference, tokens, accessibility, Figma mapping
```

## Docs

- [Component API reference](docs/COMPONENTS.md) (generated)
- [Tokens & theming](docs/TOKENS.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Figma ↔ code mapping](docs/FIGMA-MAPPING.md)
- [Agent / LLM guide](AGENTS.md)
- [Contributing](CONTRIBUTING.md)

## Browser support

Evergreen browsers from 2024 onward (they need `light-dark()`, `ElementInternals`, the Popover API and `:has()`).
