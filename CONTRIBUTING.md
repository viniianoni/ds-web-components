# Contributing

## Setup

```bash
npm install
```

```bash
npm run dev
```

The first e2e run in a fresh environment needs the Playwright browser:

```bash
npx playwright install chromium
```

## Workflow

1. **Design first.** New components or tokens start in Figma: variables, then a component with properties and
   variable bindings, then annotations.
2. **Tokens.** Re-export `tokens/figma-tokens.json`, then run `npm run tokens`.
3. **Component.** Add `src/components/<name>.ts` following [AGENTS.md](AGENTS.md), export it from `src/index.ts`,
   and add an example to `demo/components.html`.
4. **Tests.** Logic goes in `tests/unit`, keyboard and a11y flows in `tests/e2e`.
5. **Check.**

   ```bash
   npm run check
   ```

   ```bash
   npm run test:e2e
   ```

## Conventions

- Tags: `ds-` prefix, kebab case, named after the Figma component.
- Attributes: lowercase variant values; booleans are boolean attributes.
- Events: native events re-dispatched with `composed: true`; custom events use the `ds-` prefix with data in `detail`.
- Commits: [Conventional Commits](https://www.conventionalcommits.org) (`feat(button): add loading state`).
