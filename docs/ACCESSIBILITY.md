# Accessibility

Target: **WCAG 2.2 AA**. Every component carries an Accessibility annotation in Figma (Dev Mode). This page
summarizes how the code implements them.

## Principles

1. **Native first.** Components render real `<button>`, `<a>`, `<input>`, `<select>`, `<textarea>`, `<dialog>`
   and `<table>` elements inside their shadow root. ARIA is used only where HTML has no equivalent (tabs, menu,
   switch, radiogroup).
2. **Labels live with controls.** Shadow DOM blocks `<label for>` and `aria-describedby` across roots, so form
   controls render their own label, help and error text (`label`, `help-text`, `error`). `<ds-field>` forwards
   those attributes to its child control.
3. **Focus is always visible.** `:focus-visible` uses `--focus-ring` (2px offset + 2px `--ring`). In
   `forced-colors` mode it falls back to a system outline.
4. **Motion is optional.** All transitions and animations respect `prefers-reduced-motion`.

## Keyboard map

| Component | Keys |
| --- | --- |
| ds-button, ds-icon-button | Enter / Space |
| ds-checkbox, ds-switch | Space (switch also Enter) |
| ds-radio-group | Arrow keys move **and** select (wrapping); Tab enters/leaves the group (roving tabindex) |
| ds-tabs | ←/→ (wrapping), Home/End; `activation="manual"` → Enter/Space selects |
| ds-menu | Enter/Space/↓ open on the first item, ↑ on the last; ↑/↓ move, Home/End, typeahead, Enter selects, Esc closes and returns focus, Tab closes |
| ds-dialog | Esc closes (cancelable via `ds-request-close`); focus is trapped and restored natively (`showModal`) |
| ds-tooltip | Shows on focus as well as hover; Esc dismisses (WCAG 1.4.13) |
| ds-toaster | F8 focuses the notification region; Esc closes the focused toast |
| ds-search | Ctrl/⌘ + K focuses it (`aria-keyshortcuts`) |
| ds-app-shell | First Tab stop: "Skip to main content" |

## Live regions

- `ds-alert`: `role="alert"` (danger, warning) or `role="status"`. Add `static` for content present at load.
- `ds-toast`: `role="status"` (danger: `alert`); auto-dismiss pauses on hover and focus; toasts with actions persist.
- `ds-data-table`: sort changes are announced politely ("Sorted by Name, ascending").
- `ds-file-input`: the chosen file name is announced politely.

## Contrast

All semantic text/background pairs pass AA in every brand × mode combination. The pairs were verified in Figma
with OKLCH math, and the e2e suite runs axe `color-contrast` in four theme combinations. Two pairs were fixed in
code where the Figma components used `--muted-foreground` on `--muted` (about 4.4:1): segmented tabs and
input-group addons now use `--text-secondary`.

## Testing

```bash
npm run test:e2e
```

This runs axe-core (wcag2a/aa, 2.1, 2.2) on both demo pages in four theme combinations, plus keyboard and form
tests. Also check manually with VoiceOver (Safari) and NVDA (Firefox/Chrome) before releases.

## Known limitations

- `ds-tooltip` cannot set `aria-describedby` across shadow roots. Treat it as supplementary; icon buttons carry their own `label`.
- `ds-menu` positions with JS (no CSS anchor positioning yet), so the panel does not follow the trigger while scrolling.
