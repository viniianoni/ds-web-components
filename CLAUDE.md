# CLAUDE.md

Follow [AGENTS.md](AGENTS.md): it is the single source of instructions for AI assistants working in this repository.

Quick reference:
- `npm run check` must pass before committing; `npm run test:e2e` for UI changes (axe: 0 violations).
- Do not edit generated files: `src/styles/tokens.css`, `src/tokens/themes.ts`, `custom-elements.json`, `docs/COMPONENTS.md`.
- Design tokens come from Figma (`tokens/figma-tokens.json`); never hard-code colors, radii or spacing.
