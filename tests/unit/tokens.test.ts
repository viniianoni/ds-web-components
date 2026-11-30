import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { brands, densities, shapes, themes } from '../../src/tokens/themes';

const css = readFileSync(resolve(process.cwd(), 'src/styles/tokens.css'), 'utf8');
const figma = JSON.parse(readFileSync(resolve(process.cwd(), 'tokens/figma-tokens.json'), 'utf8'));

describe('generated tokens.css', () => {
  it('declares every Figma variable as a CSS custom property', () => {
    for (const c of figma.collections) for (const [, , cs] of c.vars) expect(css, `--${cs}`).toContain(`--${cs}:`);
  });

  it('maps every variable mode to a data attribute', () => {
    for (const b of brands) expect(css).toContain(`[data-brand="${b}"]`);
    for (const s of shapes) expect(css).toContain(`[data-shape="${s}"]`);
    for (const d of densities) expect(css).toContain(`[data-density="${d}"]`);
    expect(themes).toEqual(['light', 'dark', 'system']);
    expect(css).toContain('[data-theme="dark"]');
  });

  it('uses the shadcn-compatible names from Figma code syntax', () => {
    for (const name of ['--background', '--foreground', '--primary', '--primary-foreground', '--muted', '--muted-foreground', '--accent', '--border', '--input', '--ring', '--radius', '--card', '--popover', '--destructive'])
      expect(css).toContain(`${name}:`);
  });

  it('resolves light/dark semantic colors with light-dark()', () => {
    expect(css).toMatch(/--background: light-dark\(var\(--brand-neutral-50\), var\(--brand-neutral-950\)\);/);
  });

  it('re-declares semantic tokens on every theming scope so subtrees can be themed', () => {
    expect(css).toContain(':root, [data-theme], [data-brand], [data-shape], [data-density] {');
  });

  it('defaults to Light · Neutral · Default · Default', () => {
    expect(css).toContain(':where(:root), [data-brand="neutral"]');
    expect(css).toContain(':where(:root), [data-shape="default"]');
    expect(css).toContain(':where(:root), [data-density="default"]');
  });

  it('emits text styles and the focus ring', () => {
    expect(css).toContain('--type-label-md: 500 14px/20px var(--font-sans);');
    expect(css).toContain('--focus-ring: 0px 0px 0px 2px var(--card), 0px 0px 0px 4px var(--ring);');
  });
});
