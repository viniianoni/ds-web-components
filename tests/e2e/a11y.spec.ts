import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const combos = [
  { theme: 'light', brand: 'neutral', shape: 'default', density: 'default' },
  { theme: 'dark', brand: 'violet', shape: 'rounded', density: 'default' },
  { theme: 'light', brand: 'orange', shape: 'pill', density: 'comfortable' },
  { theme: 'dark', brand: 'emerald', shape: 'sharp', density: 'compact' },
];

for (const page of ['index.html', 'components.html']) {
  for (const c of combos) {
    test(`axe: ${page} · ${Object.values(c).join(' · ')}`, async ({ page: p }) => {
      await p.goto(`/${page}`);
      await p.evaluate((c) => Object.assign(document.documentElement.dataset, c), c);
      await p.waitForTimeout(150);
      const results = await new AxeBuilder({ page: p })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        // The demo's theme switcher is not part of the library.
        .exclude('.theme-panel')
        .analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);
      expect(summary, summary.join('\n')).toEqual([]);
    });
  }
}
