import type { Brand, Density, Shape, Theme } from './tokens/themes.js';
export * from './tokens/themes.js';

export interface ThemeSettings {
  theme?: Theme;
  brand?: Brand;
  shape?: Shape;
  density?: Density;
}

/**
 * Applies the Figma variable modes as data attributes on an element (default: <html>).
 * Any subtree can be themed independently, e.g. a dark card inside a light page.
 *
 * @example setTheme({ theme: 'dark', brand: 'violet', shape: 'rounded', density: 'compact' })
 */
export function setTheme(settings: ThemeSettings, el: HTMLElement = document.documentElement): void {
  for (const [key, value] of Object.entries(settings)) {
    if (value) el.setAttribute(`data-${key}`, value);
    else el.removeAttribute(`data-${key}`);
  }
}

export function getTheme(el: HTMLElement = document.documentElement): ThemeSettings {
  return {
    theme: (el.dataset.theme as Theme) ?? 'light',
    brand: (el.dataset.brand as Brand) ?? 'neutral',
    shape: (el.dataset.shape as Shape) ?? 'default',
    density: (el.dataset.density as Density) ?? 'default',
  };
}
