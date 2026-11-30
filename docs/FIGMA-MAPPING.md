# Figma ↔ code mapping

Figma file: `DUTGOjWRB8GyOdBmVskerC` (pages: Foundations · Atoms · Molecules · Organisms · Templates · Pages · HTML Map).
Each Figma component has **Web Component** and **Accessibility** annotations in Dev Mode that describe this API.

## Rules

| Figma | Code |
| --- | --- |
| Component name (`Button`, `Form Field`) | Tag `ds-button`, `ds-field` |
| Variant property `Variant=Primary` | Reflected attribute `variant="primary"` (lowercase) |
| `Size=sm/md/lg` | `size="sm"` … |
| `State=Hover / Focus / Disabled / Error` | **Not** attributes: `:hover`, `:focus-visible`, `[disabled]`, `[invalid]` + `aria-invalid` |
| `State=Selected / Current` | ARIA state (`aria-selected`, `aria-current`) via `selected` / `current` |
| Boolean `Has Leading Icon` | Slot `start` (or the `icon` attribute shorthand) |
| Boolean HTML attribute (`Required`, `Dismissible`) | Boolean attribute of the same name |
| Text property (`Label`, `Value`, `Helper Text`) | Default slot / `value` / `help-text` |
| Instance swap (`Leading Icon`, `Icon`) | Named slot (`start`, `end`) or `icon="name"` |
| Exposed nested instance (`Control` in Form Field) | Slotted child element |
| SLOT property (`Content`, `Main`, `Page Header`) | Default / named slot |
| Variable modes (Light/Dark, Brand, Shape, Density) | `data-theme`, `data-brand`, `data-shape`, `data-density` |

## Component index

| Figma | Element(s) | Module |
| --- | --- | --- |
| Icon/* | `ds-icon` | `icon.ts` |
| Button | `ds-button` | `button.ts` |
| Icon Button | `ds-icon-button` | `icon-button.ts` |
| Link | `ds-link` | `link.ts` |
| Label | `ds-label` (controls render their own label) | `label.ts` |
| Input/Text · Password · Search · Number | `ds-input type="…"` | `input.ts` |
| Textarea | `ds-textarea` | `textarea.ts` |
| Select | `ds-select` (native select + light-DOM options) | `select.ts` |
| Checkbox | `ds-checkbox` | `checkbox.ts` |
| Radio / Fieldset Type=Radio | `ds-radio`, `ds-radio-group` | `radio.ts` |
| Switch | `ds-switch` | `switch.ts` |
| Range | `ds-range` | `range.ts` |
| File Input | `ds-file-input` | `file-input.ts` |
| Badge | `ds-badge tone appearance dot` | `badge.ts` |
| Avatar | `ds-avatar` | `avatar.ts` |
| Kbd · Code · Divider | `ds-kbd`, `ds-code`, `ds-divider` | `text.ts` |
| Progress · Meter · Spinner · Skeleton | `ds-progress`, `ds-meter`, `ds-spinner`, `ds-skeleton` | `feedback.ts` |
| Table Cell/Header · Body | native `th`/`td` inside `ds-data-table` | `data-table.ts` |
| Form Field | `ds-field` | `field.ts` |
| Input Group | `ds-input-group` | `input-group.ts` |
| Search Bar | `ds-search` | `search.ts` |
| Fieldset Type=Checkbox | `ds-fieldset` | `fieldset.ts` |
| Alert | `ds-alert` | `alert.ts` |
| Toast | `ds-toast`, `ds-toaster`, `toast()` | `toast.ts` |
| Breadcrumb (+ Item) | `ds-breadcrumb`, `ds-breadcrumb-item` | `breadcrumb.ts` |
| Pagination (+ Item) | `ds-pagination` | `pagination.ts` |
| Tabs (+ Tab) | `ds-tabs`, `ds-tab`, `ds-tab-panel` | `tabs.ts` |
| Card | `ds-card` | `card.ts` |
| Menu (+ Menu Item) | `ds-menu`, `ds-menu-item`, `ds-menu-label` | `menu.ts` |
| Tooltip | `ds-tooltip` | `tooltip.ts` |
| Nav Item | `ds-nav-item`, `ds-nav-group` | `nav-item.ts`, `layout.ts` |
| Logo · Header · Sidebar | `ds-logo`, `ds-header`, `ds-sidebar` | `layout.ts` |
| Mobile Top Bar · Tab Bar | `ds-mobile-top-bar`, `ds-tab-bar`, `ds-tab-bar-item` | `layout.ts` |
| Data Table | `ds-data-table` | `data-table.ts` |
| Dialog Type=Modal/Drawer | `ds-dialog variant="modal\|drawer"` | `dialog.ts` |
| Settings Form | `ds-settings-section` | `settings-section.ts` |
| Template / App Shell — Desktop · Mobile | `ds-app-shell`, `ds-mobile-shell` | `layout.ts` |

## Intentional differences from Figma

- The **Button** loading state (`loading`) and **Search** clear button exist only in code.
- **Segmented tabs** and **Input Group addons** use `--text-secondary` instead of `--muted-foreground` to pass AA (see ACCESSIBILITY.md).
- The **Dialog** close button is built in; Figma exposes it as a nested Icon Button.
