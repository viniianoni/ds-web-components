# Component API reference

> Generated from `custom-elements.json` by `npm run docs`. Do not edit by hand.

- [`<ds-alert>`](#ds-alert)
- [`<ds-avatar>`](#ds-avatar)
- [`<ds-badge>`](#ds-badge)
- [`<ds-breadcrumb-item>`](#ds-breadcrumb-item)
- [`<ds-breadcrumb>`](#ds-breadcrumb)
- [`<ds-button>`](#ds-button)
- [`<ds-card>`](#ds-card)
- [`<ds-checkbox>`](#ds-checkbox)
- [`<ds-data-table>`](#ds-data-table)
- [`<ds-dialog>`](#ds-dialog)
- [`<ds-progress>`](#ds-progress)
- [`<ds-meter>`](#ds-meter)
- [`<ds-spinner>`](#ds-spinner)
- [`<ds-skeleton>`](#ds-skeleton)
- [`<ds-field>`](#ds-field)
- [`<ds-fieldset>`](#ds-fieldset)
- [`<ds-file-input>`](#ds-file-input)
- [`<ds-icon-button>`](#ds-icon-button)
- [`<ds-icon>`](#ds-icon)
- [`<ds-input-group>`](#ds-input-group)
- [`<ds-input>`](#ds-input)
- [`<ds-label>`](#ds-label)
- [`<ds-logo>`](#ds-logo)
- [`<ds-header>`](#ds-header)
- [`<ds-sidebar>`](#ds-sidebar)
- [`<ds-nav-group>`](#ds-nav-group)
- [`<ds-mobile-top-bar>`](#ds-mobile-top-bar)
- [`<ds-tab-bar>`](#ds-tab-bar)
- [`<ds-tab-bar-item>`](#ds-tab-bar-item)
- [`<ds-app-shell>`](#ds-app-shell)
- [`<ds-mobile-shell>`](#ds-mobile-shell)
- [`<ds-link>`](#ds-link)
- [`<ds-menu-item>`](#ds-menu-item)
- [`<ds-menu-label>`](#ds-menu-label)
- [`<ds-menu>`](#ds-menu)
- [`<ds-nav-item>`](#ds-nav-item)
- [`<ds-pagination>`](#ds-pagination)
- [`<ds-radio>`](#ds-radio)
- [`<ds-radio-group>`](#ds-radio-group)
- [`<ds-range>`](#ds-range)
- [`<ds-search>`](#ds-search)
- [`<ds-select>`](#ds-select)
- [`<ds-settings-section>`](#ds-settings-section)
- [`<ds-switch>`](#ds-switch)
- [`<ds-tab>`](#ds-tab)
- [`<ds-tab-panel>`](#ds-tab-panel)
- [`<ds-tabs>`](#ds-tabs)
- [`<ds-kbd>`](#ds-kbd)
- [`<ds-code>`](#ds-code)
- [`<ds-divider>`](#ds-divider)
- [`<ds-textarea>`](#ds-textarea)
- [`<ds-toast>`](#ds-toast)
- [`<ds-toaster>`](#ds-toaster)
- [`<ds-tooltip>`](#ds-tooltip)

## `<ds-alert>`

Alert banner (Figma: Alert). role="alert" for danger/warning, role="status" for info/success. Set `static` for content present on page load (no live-region announcement).

Source: `src/components/alert.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `tone` | `tone` | keyof typeof ICON | 'info' |
| `heading` | `heading` | string | '' |
| `dismissible` | `dismissible` | boolean | false |
| `static` | `isStatic` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Description. |
| `action` | Action link/button (Figma: Has Action). |
| `icon` | Overrides the tone icon. |

**Events**

| Event | Description |
| --- | --- |
| `ds-dismiss` | Cancelable. Fired before the alert hides. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Banner. |
| `heading` | Title. |
| `dismiss` | Close button. |

## `<ds-avatar>`

Avatar (Figma: Avatar). Image → initials → user icon fallback.

Source: `src/components/avatar.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `src` | `src` | string | '' |
| `name` | `name` | string | '' |
| `initials` | `initials` | string | '' |
| `size` | `size` | keyof typeof SIZES | 'md' |
| `status` | `status` | '' \| 'online' \| 'offline' | '' |
| `decorative` | `decorative` | boolean | false |
| `failed` | `failed` | boolean | false |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Circle. |
| `image` | <img>. |
| `initials` | Initials text. |
| `status` | Presence dot. |

## `<ds-badge>`

Badge (Figma: Badge). Presentational; state must also be conveyed by its text.

Source: `src/components/badge.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `tone` | `tone` | Tone | 'neutral' |
| `appearance` | `appearance` | 'subtle' \| 'solid' \| 'outline' | 'subtle' |
| `dot` | `dot` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | The pill. |
| `dot` | Status dot. |

## `<ds-breadcrumb-item>`

Breadcrumb item (Figma: Breadcrumb Item). Without `href` it is the current page.

Source: `src/components/breadcrumb.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `href` | `href` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label. |

**CSS parts**

| Part | Description |
| --- | --- |
| `link` | Anchor or current-page span. |
| `separator` | Chevron. |

## `<ds-breadcrumb>`

Breadcrumb (Figma: Breadcrumb). <nav aria-label="Breadcrumb"> with an ordered list.

Source: `src/components/breadcrumb.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `label` | `label` | string | 'Breadcrumb' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | ds-breadcrumb-item elements. |

## `<ds-button>`

Button (Figma: Button). Renders a native <button>, or an <a> when `href` is set. Form-associated: `type="submit"` / `"reset"` act on the surrounding form.

Source: `src/components/button.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `variant` | `variant` | ButtonVariant | 'primary' |
| `size` | `size` | ControlSize | 'md' |
| `type` | `type` | 'button' \| 'submit' \| 'reset' | 'button' |
| `disabled` | `disabled` | boolean | false |
| `loading` | `loading` | boolean | false |
| `href` | `href` | string | '' |
| `target` | `target` | string | '' |
| `rel` | `rel` | string | '' |
| `name` | `name` | string | '' |
| `value` | `value` | string | '' |
| `pressed` | `pressed` | string | '' |
| `expanded` | `expanded` | string | '' |
| `haspopup` | `haspopup` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label. |
| `start` | Leading icon (Figma: Leading Icon). |
| `end` | Trailing icon (Figma: Trailing Icon). |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | The native button / anchor. |
| `label` | Label wrapper. |

## `<ds-card>`

Card (Figma: Card). <article> or labelled <section>.

Source: `src/components/card.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `appearance` | `appearance` | 'outline' \| 'elevated' | 'outline' |
| `heading` | `heading` | string | '' |
| `description` | `description` | string | '' |
| `heading-level` | `headingLevel` | number | 3 |

**Slots**

| Slot | Description |
| --- | --- |
| `header` | Replaces the default title/description. |
| (default) | Content (Figma: Content SLOT). |
| `footer` | Actions (Figma: Has Footer). |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Surface. |
| `header` | Header. |
| `title` | Heading. |
| `content` | Content wrapper. |
| `footer` | Footer. |

## `<ds-checkbox>`

Checkbox (Figma: Checkbox). Native <input type="checkbox"> visually replaced.

Source: `src/components/checkbox.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `checked` | `checked` | boolean | false |
| `indeterminate` | `indeterminate` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label text (Figma: Label). |
| `help` | Optional description under the label. |

**Events**

| Event | Description |
| --- | --- |
| `change` | Fired on toggle; `event.target.checked` holds the new state. |

**CSS parts**

| Part | Description |
| --- | --- |
| `control` | Visual box. |
| `label` | Label wrapper. |

## `<ds-data-table>`

Data table (Figma: Data Table). Native <table> with sortable headers, optional row selection, a loading state and toolbar/footer slots. Data is passed as properties.

Source: `src/components/data-table.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `row-key` | `rowKey` | string | 'id' |
| `sort-key` | `sortKey` | string | '' |
| `sort-direction` | `sortDirection` | SortDirection | 'ascending' |
| `selectable` | `selectable` | boolean | false |
| `loading` | `loading` | boolean | false |
| `caption` | `caption` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| `title` | Table title (labels the region and the table). |
| `toolbar` | Search, filters, primary action. |
| `footer` | Pagination and summary. |
| `empty` | Shown when there are no rows. |

**Events**

| Event | Description |
| --- | --- |
| `ds-sort` | detail: { key, direction }. |
| `ds-selection-change` | detail: { ids }. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Section. |
| `toolbar` | Toolbar. |
| `table` | <table>. |
| `row` | <tr>. |
| `footer` | Footer. |

## `<ds-dialog>`

Dialog (Figma: Dialog Type=Modal \| Drawer). Native <dialog> opened with showModal(): top layer, inert background, focus trap, Esc to close and focus restore are all native.

Source: `src/components/dialog.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `open` | `open` | boolean | false |
| `variant` | `variant` | 'modal' \| 'drawer' | 'modal' |
| `heading` | `heading` | string | '' |
| `description` | `description` | string | '' |
| `dismissible` | `dismissible` | boolean | true |
| `alert` | `alert` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Body. |
| `footer` | Actions. |

**Events**

| Event | Description |
| --- | --- |
| `ds-open` |  |
| `ds-close` | detail: { returnValue }. |
| `ds-request-close` | Cancelable; fired on Esc, backdrop click or the close button. |

**CSS parts**

| Part | Description |
| --- | --- |
| `panel` | The <dialog>. |
| `header` | Header. |
| `title` | Title. |
| `body` | Body. |
| `footer` | Footer. |

## `<ds-progress>`

Progress bar (Figma: Progress). role="progressbar"; omit `value` for indeterminate.

Source: `src/components/feedback.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `value` | `value` | number \| undefined |  |
| `max` | `max` | number | 100 |
| `label` | `label` | string | '' |
| `value-text` | `valueText` | string | '' |

**CSS parts**

| Part | Description |
| --- | --- |
| `track` | Track. |
| `bar` | Filled bar. |

## `<ds-meter>`

Meter (Figma: Meter). Level color is derived from low/high/optimum like the native <meter>.

Source: `src/components/feedback.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `value` | `value` | number | 0 |
| `min` | `min` | number | 0 |
| `max` | `max` | number | 100 |
| `low` | `low` | number \| undefined |  |
| `high` | `high` | number \| undefined |  |
| `optimum` | `optimum` | number \| undefined |  |
| `label` | `label` | string | '' |
| `value-text` | `valueText` | string | '' |

**CSS parts**

| Part | Description |
| --- | --- |
| `track` | Track. |
| `bar` | Filled bar. |

## `<ds-spinner>`

Spinner (Figma: Spinner). role="status" with a visually hidden label.

Source: `src/components/feedback.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `size` | `size` | 'sm' \| 'md' \| 'lg' | 'md' |
| `label` | `label` | string | 'Loading' |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | SVG. |

## `<ds-skeleton>`

Skeleton placeholder (Figma: Skeleton). Hidden from assistive technology.

Source: `src/components/feedback.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `shape` | `shape` | 'text' \| 'circle' \| 'rect' | 'text' |

## `<ds-field>`

Form field (Figma: Form Field). Forwards `label`, `help-text`, `error`, `required` and `disabled` to the slotted control (ds-input, ds-select, ds-textarea, ds-range, ds-file-input). The control renders the label and messages in its own shadow root, so ARIA associations stay native.

Source: `src/components/field.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `label` | `label` | string | '' |
| `help-text` | `helpText` | string | '' |
| `error` | `error` | string | '' |
| `required` | `required` | boolean | false |
| `disabled` | `disabled` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | The control. |

## `<ds-fieldset>`

Fieldset (Figma: Fieldset Type=Checkbox). Native <fieldset>/<legend> grouping for checkboxes or any related controls. For radios use ds-radio-group (radiogroup semantics + arrow keys).

Source: `src/components/fieldset.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `legend` | `legend` | string | '' |
| `description` | `description` | string | '' |
| `disabled` | `disabled` | boolean | false |
| `orientation` | `orientation` | 'vertical' \| 'horizontal' | 'vertical' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Grouped controls. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | <fieldset>. |
| `legend` | <legend>. |
| `description` | Description text. |

## `<ds-file-input>`

File picker (Figma: File Input). Visually hidden native <input type="file"> + styled button.

Source: `src/components/file-input.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `accept` | `accept` | string | '' |
| `multiple` | `multiple` | boolean | false |
| `fileNames` | `fileNames` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| `button-label` | Button text (default "Choose file"). |

**Events**

| Event | Description |
| --- | --- |
| `change` | Fired when files are chosen. `event.target.files` holds the FileList. |
| `ds-change` | detail: { files }. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Field wrapper. |
| `button` | Visible "Choose file" button. |
| `file-name` | Selected file name(s). |

## `<ds-icon-button>`

Square icon-only button (Figma: Icon Button). `label` is required and becomes the aria-label.

Source: `src/components/icon-button.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `label` | `label` | string | '' |
| `icon` | `icon` | string | '' |
| `variant` | `variant` | ButtonVariant | 'primary' |
| `size` | `size` | ControlSize | 'md' |
| `type` | `type` | 'button' \| 'submit' \| 'reset' | 'button' |
| `disabled` | `disabled` | boolean | false |
| `loading` | `loading` | boolean | false |
| `href` | `href` | string | '' |
| `target` | `target` | string | '' |
| `rel` | `rel` | string | '' |
| `name` | `name` | string | '' |
| `value` | `value` | string | '' |
| `pressed` | `pressed` | string | '' |
| `expanded` | `expanded` | string | '' |
| `haspopup` | `haspopup` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | A single <ds-icon>. Alternatively set the `icon` attribute. |
| `start` | Leading icon (Figma: Leading Icon). |
| `end` | Trailing icon (Figma: Trailing Icon). |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | The native button. |
| `label` | Label wrapper. |

## `<ds-icon>`

Outline icon (Figma: Icon/*). Decorative by default (aria-hidden). Set `label` to make it meaningful.

Source: `src/components/icon.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `name` | `name` | string | '' |
| `size` | `size` | number | 16 |
| `label` | `label` | string | '' |

**CSS parts**

| Part | Description |
| --- | --- |
| `svg` | The SVG element. |

## `<ds-input-group>`

Input group (Figma: Input Group). Merges text addons with a slotted ds-input, or places an action button next to it. Addon text is added to the input's description for screen readers.

Source: `src/components/input-group.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `prefix` | `prefix` | string | '' |
| `suffix` | `suffix` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | A ds-input. |
| `prefix` | Custom prefix addon. |
| `suffix` | Custom suffix addon. |
| `action` | A ds-button placed after the input (Figma: Type=Button). |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Wrapper. |
| `prefix` | Prefix addon. |
| `suffix` | Suffix addon. |

## `<ds-input>`

Single-line text control (Figma: Input/Text, Input/Password, Input/Search, Input/Number).

Source: `src/components/input.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `type` | `type` | InputType | 'text' |
| `placeholder` | `placeholder` | string | '' |
| `readonly` | `readonly` | boolean | false |
| `autocomplete` | `autocomplete` | string | '' |
| `inputmode` | `inputmode` | string | '' |
| `min` | `min` | string |  |
| `max` | `max` | string |  |
| `step` | `step` | string |  |
| `minlength` | `minlength` | number \| undefined |  |
| `maxlength` | `maxlength` | number \| undefined |  |
| `pattern` | `pattern` | string |  |
| `icon` | `icon` | string | '' |
| `clearable` | `clearable` | boolean | false |
| `revealed` | `revealed` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| `start` | Leading adornment, usually a <ds-icon> (Figma: Leading Icon). |
| `end` | Trailing adornment. |

**Events**

| Event | Description |
| --- | --- |
| `input` | Native input event (re-dispatched, composed). |
| `change` | Native change event (re-dispatched, composed). |
| `ds-clear` | Fired when the search clear button is used. |

**CSS parts**

| Part | Description |
| --- | --- |
| `field` | Wrapper around label, control and messages. |
| `label` | The label. |
| `base` | The bordered wrapper (Figma: Input frame). |
| `control` | The native input. |
| `help` | Help text. |
| `error` | Error text. |

## `<ds-label>`

Standalone label (Figma: Label). Inside shadow DOM `for` cannot reach other roots, so form controls render their own label via their `label` attribute. Use ds-label for native, light-DOM controls.

Source: `src/components/label.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `for` | `for` | string | '' |
| `required` | `required` | boolean | false |
| `disabled` | `disabled` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label text. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | The native label. |

## `<ds-logo>`

Logo (Figma: Logo). Placeholder mark whose color follows --primary.

Source: `src/components/layout.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `href` | `href` | string | '/' |
| `label` | `label` | string | 'Acme home' |
| `wordmark` | `wordmark` | boolean | true |

**Slots**

| Slot | Description |
| --- | --- |
| `mark` | Replace the mark with your SVG. |
| (default) | Wordmark text (default "Acme"). |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Anchor. |

## `<ds-header>`

Application header (Figma: Header). Top-level <header> = banner landmark.

Source: `src/components/layout.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `nav-label` | `navLabel` | string | 'Primary' |

**Slots**

| Slot | Description |
| --- | --- |
| `brand` | ds-logo. |
| `nav` | Primary navigation links (wrapped in <nav aria-label="Primary">). |
| `actions` | Search, notification button, account menu. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | <header>. |

## `<ds-sidebar>`

Sidebar (Figma: Sidebar). <aside> with a labelled <nav>. Groups: use ds-nav-group.

Source: `src/components/layout.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `label` | `label` | string | 'Main' |

**Slots**

| Slot | Description |
| --- | --- |
| `header` | Workspace switcher. |
| (default) | ds-nav-group / ds-nav-item elements. |
| `footer` | User block. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | <aside>. |

## `<ds-nav-group>`

A labelled group of nav items (heading + list).

Source: `src/components/layout.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `label` | `label` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | ds-nav-item elements. |

## `<ds-mobile-top-bar>`

Mobile top bar (Figma: Mobile Top Bar).

Source: `src/components/layout.ts`

**Slots**

| Slot | Description |
| --- | --- |
| `start` | Menu button. |
| (default) | Page title (rendered as the page <h1>). |
| `end` | Avatar / actions. |

## `<ds-tab-bar>`

Floating bottom tab bar (Figma: Mobile Tab Bar).

Source: `src/components/layout.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `label` | `label` | string | 'Primary' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | ds-tab-bar-item elements. |

## `<ds-tab-bar-item>`

Tab bar destination.

Source: `src/components/layout.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `href` | `href` | string | '#' |
| `icon` | `icon` | string | '' |
| `current` | `current` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label (always visible). |

## `<ds-app-shell>`

Desktop application shell (Figma: Template / App Shell — Desktop).

Source: `src/components/layout.ts`

**Slots**

| Slot | Description |
| --- | --- |
| `sidebar` | ds-sidebar. |
| `header` | ds-header. |
| `page-header` | Breadcrumb, <h1>, actions, tabs (Figma SLOT "Page Header"). |
| (default) | Main content (Figma SLOT "Main"). |

**CSS parts**

| Part | Description |
| --- | --- |
| `main` | <main>. |

## `<ds-mobile-shell>`

Mobile application shell (Figma: Template / App Shell — Mobile).

Source: `src/components/layout.ts`

**Slots**

| Slot | Description |
| --- | --- |
| `header` | ds-mobile-top-bar. |
| (default) | Main content. |
| `tab-bar` | ds-tab-bar. |

## `<ds-link>`

Inline link (Figma: Link). Renders a native <a>.

Source: `src/components/link.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `href` | `href` | string | '' |
| `target` | `target` | string | '' |
| `rel` | `rel` | string | '' |
| `external` | `external` | boolean | false |
| `disabled` | `disabled` | boolean | false |
| `current` | `current` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Link text. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | The anchor. |

## `<ds-menu-item>`

Menu item (Figma: Menu Item).

Source: `src/components/menu.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `value` | `value` | string | '' |
| `tone` | `tone` | 'default' \| 'destructive' | 'default' |
| `disabled` | `disabled` | boolean | false |
| `shortcut` | `shortcut` | string | '' |
| `icon` | `icon` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label. |
| `start` | Icon (Figma: Icon / Has Icon). |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Row. |
| `shortcut` | Shortcut text. |

## `<ds-menu-label>`

Group label inside a menu.

Source: `src/components/menu.ts`

## `<ds-menu>`

Dropdown menu (Figma: Menu). The panel uses the Popover API (top layer, light dismiss).

Source: `src/components/menu.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `open` | `open` | boolean | false |
| `placement` | `placement` | 'bottom-start' \| 'bottom-end' \| 'top-start' \| 'top-end' | 'bottom-start' |
| `label` | `label` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| `trigger` | The element that opens the menu (usually ds-button or ds-icon-button). |
| (default) | ds-menu-item, ds-menu-label and ds-divider elements. |

**Events**

| Event | Description |
| --- | --- |
| `ds-select` | detail: { value, item }. Cancel it to keep the menu open. |
| `ds-open` |  |
| `ds-close` |  |

**CSS parts**

| Part | Description |
| --- | --- |
| `panel` | The popover panel. |

## `<ds-nav-item>`

Navigation link for sidebars and rails (Figma: Nav Item).

Source: `src/components/nav-item.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `href` | `href` | string | '#' |
| `current` | `current` | boolean | false |
| `icon` | `icon` | string | '' |
| `count` | `count` | string | '' |
| `count-label` | `countLabel` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label. |
| `start` | Icon (Figma: Icon). |
| `end` | Custom trailing content. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Anchor. |
| `count` | Count pill. |

## `<ds-pagination>`

Pagination (Figma: Pagination + Pagination Item). Link mode when `href-template` is set (e.g. "?page={n}"), otherwise button mode that emits `ds-page-change`.

Source: `src/components/pagination.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `page` | `page` | number | 1 |
| `total-pages` | `totalPages` | number | 1 |
| `siblings` | `siblings` | number | 1 |
| `href-template` | `hrefTemplate` | string | '' |
| `label` | `label` | string | 'Pagination' |

**Events**

| Event | Description |
| --- | --- |
| `ds-page-change` | detail: { page }. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | <nav>. |
| `item` | A page item. |
| `previous` | Previous control. |
| `next` | Next control. |

## `<ds-radio>`

Radio (Figma: Radio). Must live inside <ds-radio-group>, which owns the form value and keyboard.

Source: `src/components/radio.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `value` | `value` | string | '' |
| `checked` | `checked` | boolean | false |
| `disabled` | `disabled` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label text. |

**CSS parts**

| Part | Description |
| --- | --- |
| `control` | Visual circle. |

## `<ds-radio-group>`

Radio group (Figma: Fieldset Type=Radio). role="radiogroup" with roving tabindex, form-associated.

Source: `src/components/radio.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `label` | `label` | string | '' |
| `help-text` | `helpText` | string | '' |
| `name` | `name` | string | '' |
| `value` | `value` | string | '' |
| `required` | `required` | boolean | false |
| `disabled` | `disabled` | boolean | false |
| `orientation` | `orientation` | 'vertical' \| 'horizontal' | 'vertical' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | ds-radio elements. |

**Events**

| Event | Description |
| --- | --- |
| `change` | Fired when the selection changes. `event.target.value` is the new value. |
| `ds-change` | detail: { value }. |

**CSS parts**

| Part | Description |
| --- | --- |
| `legend` | Group label. |

## `<ds-range>`

Range slider (Figma: Range). Native <input type="range"> with styled track and thumb.

Source: `src/components/range.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `min` | `min` | number | 0 |
| `max` | `max` | number | 100 |
| `step` | `step` | number | 1 |
| `value-text` | `valueText` | string | '' |

**Events**

| Event | Description |
| --- | --- |
| `input` | Live value changes. |
| `change` | Committed value. |

**CSS parts**

| Part | Description |
| --- | --- |
| `control` | Native range input. |

## `<ds-search>`

Global search bar (Figma: Search Bar). <search> landmark with a keyboard shortcut.

Source: `src/components/search.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `placeholder` | `placeholder` | string | 'Search…' |
| `value` | `value` | string | '' |
| `shortcut` | `shortcut` | string | 'k' |
| `label` | `label` | string | 'Search' |

**Events**

| Event | Description |
| --- | --- |
| `ds-search` | Debounced (200ms) query. detail: { query }. |
| `ds-submit` | Enter pressed. detail: { query }. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Field wrapper. |
| `input` | Native input. |
| `shortcut` | ds-kbd hint. |

## `<ds-select>`

Select (Figma: Select). Progressive enhancement over a native <select>: put <option> elements in the light DOM; they are mirrored into the internal native select, which keeps native keyboard, screen-reader and mobile pickers.

Source: `src/components/select.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `placeholder` | `placeholder` | string | '' |
| `icon` | `icon` | string | '' |
| `options` | `options` | { value: string; label: string; disabled: boolean; group?: string }[] | [] |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | <option> / <optgroup> elements. |
| `start` | Leading icon (Figma: Leading Icon). |

**Events**

| Event | Description |
| --- | --- |
| `change` | Fired when the selection changes. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Bordered trigger. |
| `control` | Native select. |

## `<ds-settings-section>`

Two-column settings section (Figma: Settings Form). Intro on the left, content (usually a ds-card holding ds-field controls inside a <form>) on the right. Stacks below 768px.

Source: `src/components/settings-section.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `heading` | `heading` | string | '' |
| `description` | `description` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Content. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | <section>. |
| `intro` | Heading + description column. |

## `<ds-switch>`

Switch (Figma: Switch). <button role="switch">; applies immediately.

Source: `src/components/switch.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `checked` | `checked` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label text. |

**Events**

| Event | Description |
| --- | --- |
| `change` | Fired on toggle. |
| `ds-change` | detail: { checked }. |

**CSS parts**

| Part | Description |
| --- | --- |
| `track` | The track (also the focusable button). |
| `thumb` | The thumb. |

## `<ds-tab>`

Tab (Figma: Tab). Used inside ds-tabs.

Source: `src/components/tabs.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `value` | `value` | string | '' |
| `selected` | `selected` | boolean | false |
| `disabled` | `disabled` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Label. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Tab body. |

## `<ds-tab-panel>`

Tab panel. `value` matches a ds-tab.

Source: `src/components/tabs.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `value` | `value` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Panel content. |

## `<ds-tabs>`

Tabs (Figma: Tabs). Manages selection, roving tabindex and tab/panel wiring.

Source: `src/components/tabs.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `value` | `value` | string | '' |
| `appearance` | `appearance` | 'underline' \| 'segmented' | 'underline' |
| `activation` | `activation` | 'auto' \| 'manual' | 'auto' |
| `label` | `label` | string | '' |

**Slots**

| Slot | Description |
| --- | --- |
| `tab` | ds-tab elements. |
| (default) | ds-tab-panel elements. |

**Events**

| Event | Description |
| --- | --- |
| `ds-tab-change` | detail: { value }. |

**CSS parts**

| Part | Description |
| --- | --- |
| `tablist` | The tablist. |

## `<ds-kbd>`

Keyboard key (Figma: Kbd).

Source: `src/components/text.ts`

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Key text, e.g. "Ctrl K". |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | <kbd>. |

## `<ds-code>`

Inline code (Figma: Code).

Source: `src/components/text.ts`

**Slots**

| Slot | Description |
| --- | --- |
| (default) | Code text. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | <code>. |

## `<ds-divider>`

Divider (Figma: Divider). Horizontal = <hr>-equivalent separator, vertical = role="separator".

Source: `src/components/text.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `orientation` | `orientation` | 'horizontal' \| 'vertical' | 'horizontal' |
| `decorative` | `decorative` | boolean | false |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | The line. |

## `<ds-textarea>`

Multi-line text control (Figma: Textarea).

Source: `src/components/textarea.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `placeholder` | `placeholder` | string | '' |
| `rows` | `rows` | number | 4 |
| `maxlength` | `maxlength` | number \| undefined |  |
| `counter` | `counter` | boolean | false |
| `readonly` | `readonly` | boolean | false |

**Events**

| Event | Description |
| --- | --- |
| `input` | Native input event (re-dispatched). |
| `change` | Native change event (re-dispatched). |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Bordered wrapper. |
| `control` | Native textarea. |
| `counter` | Character counter. |

## `<ds-toast>`

Toast (Figma: Toast). Created through `toast()`; rendered inside <ds-toaster>.

Source: `src/components/toast.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `heading` | `heading` | string | '' |
| `description` | `description` | string | '' |
| `tone` | `tone` | 'default' \| 'success' \| 'danger' | 'default' |
| `duration` | `duration` | number | 5000 |
| `action-label` | `actionLabel` | string | '' |

**Events**

| Event | Description |
| --- | --- |
| `ds-toast-close` | When the toast closes. |
| `ds-toast-action` | When the action button is pressed. |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | Card. |

## `<ds-toaster>`

Toast region. Place once per page (or let `toast()` create it). F8 moves focus into it.

Source: `src/components/toast.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `placement` | `placement` | 'bottom-end' \| 'top-end' \| 'bottom-center' | 'bottom-end' |

**CSS parts**

| Part | Description |
| --- | --- |
| `base` | The <ol> stack. |

## `<ds-tooltip>`

Tooltip (Figma: Tooltip). Wrap the trigger. Shows on hover and focus after a delay, dismisses on Esc (WCAG 1.4.13) and stays open while hovered. Supplementary only: icon buttons still need their own label.

Source: `src/components/tooltip.ts`

**Attributes**

| Attribute | Property | Type | Default |
| --- | --- | --- | --- |
| `content` | `content` | string | '' |
| `placement` | `placement` | 'top' \| 'bottom' | 'top' |
| `delay` | `delay` | number | 300 |
| `visible` | `visible` | boolean | false |

**Slots**

| Slot | Description |
| --- | --- |
| (default) | The trigger. |

**CSS parts**

| Part | Description |
| --- | --- |
| `tooltip` | The bubble. |

