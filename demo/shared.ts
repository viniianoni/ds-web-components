import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../src/styles/tokens.css';
import '../src/styles/base.css';
import './demo.css';
import '../src/index.js';
import { brands, densities, getTheme, setTheme, shapes, themes, type ThemeSettings } from '../src/theme.js';

const STORAGE = 'ds-demo-theme';

/** Floating theme switcher: the four Figma variable-mode levers. */
export function mountThemePanel(): void {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE) ?? 'null') as ThemeSettings | null;
    if (saved) setTheme(saved);
  } catch {
    /* storage unavailable */
  }
  const current = getTheme();
  const panel = document.createElement('details');
  panel.className = 'theme-panel';
  const select = (key: keyof ThemeSettings, label: string, values: readonly string[]) =>
    `<ds-select label="${label}" data-key="${key}" value="${current[key]}">${values.map((v) => `<option value="${v}">${v[0].toUpperCase() + v.slice(1)}</option>`).join('')}</ds-select>`;
  panel.innerHTML = `<summary class="theme-panel__title">Theme levers</summary><div class="theme-panel__grid">
    ${select('theme', 'Mode', themes)}${select('brand', 'Brand', brands)}${select('shape', 'Shape', shapes)}${select('density', 'Density', densities)}</div>`;
  panel.addEventListener('change', (e) => {
    const el = e.target as HTMLElement & { value: string };
    const key = el.dataset.key as keyof ThemeSettings | undefined;
    if (!key) return;
    setTheme({ [key]: el.value });
    try {
      localStorage.setItem(STORAGE, JSON.stringify(getTheme()));
    } catch {
      /* storage unavailable */
    }
  });
  document.body.append(panel);
  const toaster = document.createElement('ds-toaster');
  toaster.setAttribute('placement', 'top-end');
  document.body.append(toaster);
}
