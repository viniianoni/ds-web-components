/**
 * @viniianoni/ds-web-components
 * Importing this module registers every custom element. For smaller bundles import individual
 * components: `import '@viniianoni/ds-web-components/components/button.js'`.
 * Also load the tokens once: `import '@viniianoni/ds-web-components/tokens.css'`.
 */
export * from './theme.js';
export { icons, registerIcon } from './icons/icons.js';

// Atoms
export * from './components/icon.js';
export * from './components/button.js';
export * from './components/icon-button.js';
export * from './components/link.js';
export * from './components/label.js';
export * from './components/input.js';
export * from './components/textarea.js';
export * from './components/select.js';
export * from './components/checkbox.js';
export * from './components/radio.js';
export * from './components/switch.js';
export * from './components/range.js';
export * from './components/file-input.js';
export * from './components/badge.js';
export * from './components/avatar.js';
export * from './components/text.js';
export * from './components/feedback.js';
// Molecules
export * from './components/field.js';
export * from './components/input-group.js';
export * from './components/search.js';
export * from './components/fieldset.js';
export * from './components/alert.js';
export * from './components/toast.js';
export * from './components/breadcrumb.js';
export * from './components/pagination.js';
export * from './components/tabs.js';
export * from './components/card.js';
export * from './components/menu.js';
export * from './components/tooltip.js';
export * from './components/nav-item.js';
// Organisms + templates
export * from './components/layout.js';
export * from './components/dialog.js';
export * from './components/data-table.js';
export * from './components/settings-section.js';
