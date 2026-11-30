# Agent guide (LLMs and coding assistants)

Read this before generating UI with, or changing, this library.

## Using the components

- Machine-readable API: `custom-elements.json`. Human-readable: `docs/COMPONENTS.md`.
- Load `tokens.css` once (plus `base.css` optionally), then import `@viniianoni/ds-web-components` or individual modules.
- Compose pages from the shells: `ds-app-shell` (desktop) / `ds-mobile-shell` (mobile). Put exactly one `<h1>` in `slot="page-header"`.
- Forms: wrap controls in `ds-field label="…" help-text="…" error="…"` or set those attributes on the control itself. Use a native `<form>` and `FormData`.
- Icons: `<ds-icon name="…">` with names from `src/icons/icons.ts`. Icon-only buttons: `<ds-icon-button icon="x" label="Close">` (`label` is required).
- Theming: never hard-code colors, radii or spacing. Use tokens (`var(--primary)`, `var(--radius-card)`, `var(--space-stack)`), or change the levers with `setTheme()` / `data-*` attributes.
- Tables: `ds-data-table` with `columns` (`render` for custom cells) and `rows` set as JS properties.

## Changing the library

- One module per component family in `src/components/`. Lit 3 **without decorators**: `static properties` plus `declare` fields, with defaults set in the constructor.
- Register with `define('ds-x', Class)` and add the tag to `HTMLElementTagNameMap`.
- Document with JSDoc (`@tag`, `@slot`, `@event`, `@csspart`), which feeds `custom-elements.json` and `docs/COMPONENTS.md`.
- Style only with semantic tokens. Include `base` (and `focusRing` for focusable parts) from `src/internal/styles.ts`.
- Form controls extend `FormControl` (`src/internal/form-control.ts`) and render their label through `renderField()`.
- Accessibility contract: see `docs/ACCESSIBILITY.md` and the component's Accessibility annotation in Figma.
- Before committing, run `npm run check`, and `npm run test:e2e` for UI changes (axe must stay at 0 violations).
- Never edit generated files: `src/styles/tokens.css`, `src/tokens/themes.ts`, `custom-elements.json`, `docs/COMPONENTS.md`.
