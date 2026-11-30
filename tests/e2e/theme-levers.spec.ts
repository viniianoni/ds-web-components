import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Every mode of every lever must resolve to its own Figma value when set on <html>,
 * including the modes declared before the default one (e.g. Sharp, Compact).
 */
const figma = JSON.parse(readFileSync(resolve(process.cwd(), 'tokens/figma-tokens.json'), 'utf8'));
const prim = new Map<string, number>(figma.collections[0].vars.filter((v: unknown[]) => v[1] === 'F').map((v: [string, string, string, number[]]) => [v[0], v[3][0]]));
const slug = (s: string) => s.toLowerCase();

const levers = [
  { name: '03 Theme Controls — Shape', attr: 'shape', probe: '--radius', varName: 'shape/radius/control' },
  { name: '03 Theme Controls — Density', attr: 'density', probe: '--size-control-md', varName: 'density/control/height-md' },
];

for (const lever of levers) {
  const col = figma.collections.find((c: { name: string }) => c.name === lever.name);
  const v = col.vars.find((x: unknown[]) => x[0] === lever.varName);
  col.modes.forEach((mode: string, i: number) => {
    const expected = `${prim.get(String(v[3][i]).slice(1))}px`;
    test(`${lever.attr}=${slug(mode)} resolves ${lever.probe} to ${expected}`, async ({ page }) => {
      await page.goto('/components.html');
      const value = await page.evaluate(
        ({ attr, mode, probe }) => {
          document.documentElement.setAttribute(`data-${attr}`, mode);
          return getComputedStyle(document.documentElement).getPropertyValue(probe).trim();
        },
        { attr: lever.attr, mode: slug(mode), probe: lever.probe },
      );
      expect(value).toBe(expected);
    });
  });
}

test('brand modes change --primary and dark mode changes --background', async ({ page }) => {
  await page.goto('/components.html');
  const read = (attrs: Record<string, string>, prop: string) =>
    page.evaluate(
      ({ attrs, prop }) => {
        Object.assign(document.documentElement.dataset, attrs);
        const probe = document.createElement('div');
        probe.style.color = `var(${prop})`;
        document.body.append(probe);
        const c = getComputedStyle(probe).color;
        probe.remove();
        return c;
      },
      { attrs, prop },
    );
  const primaries = new Set<string>();
  for (const brand of ['neutral', 'blue', 'violet', 'orange', 'emerald']) primaries.add(await read({ theme: 'light', brand }, '--primary'));
  expect(primaries.size).toBe(5);
  expect(await read({ theme: 'dark', brand: 'neutral' }, '--background')).not.toBe(await read({ theme: 'light', brand: 'neutral' }, '--background'));
});
