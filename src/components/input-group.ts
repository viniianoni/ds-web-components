import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define } from '../internal/define.js';

/**
 * Input group (Figma: Input Group). Merges text addons with a slotted ds-input, or places an action
 * button next to it. Addon text is added to the input's description for screen readers.
 *
 * @tag ds-input-group
 * @slot - A ds-input.
 * @slot prefix - Custom prefix addon.
 * @slot suffix - Custom suffix addon.
 * @slot action - A ds-button placed after the input (Figma: Type=Button).
 * @csspart base - Wrapper.
 * @csspart prefix - Prefix addon.
 * @csspart suffix - Suffix addon.
 */
export class DsInputGroup extends LitElement {
  static override properties: PropertyDeclarations = { prefix: {}, suffix: {} };
  declare prefix: string;
  declare suffix: string;

  static override styles = [
    base,
    css`
      :host {
        display: flex;
        align-items: stretch;
        gap: var(--space-control-gap);
      }
      .group {
        display: flex;
        flex: 1;
        min-width: 0;
        border: 1px solid var(--input);
        border-radius: var(--radius-field);
        background: var(--card);
        overflow: hidden;
      }
      .group:focus-within:has(:focus-visible) {
        box-shadow: var(--focus-ring);
      }
      .addon {
        display: flex;
        align-items: center;
        padding-inline: var(--space-control-x);
        background: var(--muted);
        color: var(--text-secondary);
        font: var(--type-body-md);
        white-space: nowrap;
      }
      .addon.pre {
        border-inline-end: 1px solid var(--input);
      }
      .addon.suf {
        border-inline-start: 1px solid var(--input);
      }
      ::slotted(ds-input) {
        flex: 1;
        min-width: 0;
      }
    `,
  ];

  constructor() {
    super();
    this.prefix = '';
    this.suffix = '';
  }

  override updated() {
    const input = this.querySelector('ds-input');
    const grouped = !!(this.prefix || this.suffix || this.querySelector('[slot=prefix],[slot=suffix]'));
    input?.toggleAttribute('data-grouped', grouped);
    const addon = [this.prefix, this.suffix].filter(Boolean).join(' … ');
    if (input && addon && !input.helpText) input.setAttribute('aria-description', addon);
  }

  override render() {
    const hasAddons = this.prefix || this.suffix || this.querySelector('[slot=prefix],[slot=suffix]');
    if (!hasAddons) return html`<slot></slot><slot name="action"></slot>`;
    return html`<div class="group" part="base" role="group">
        <slot name="prefix">${this.prefix ? html`<span class="addon pre" part="prefix">${this.prefix}</span>` : nothing}</slot>
        <slot></slot>
        <slot name="suffix">${this.suffix ? html`<span class="addon suf" part="suffix">${this.suffix}</span>` : nothing}</slot>
      </div>
      <slot name="action"></slot>`;
  }
}
define('ds-input-group', DsInputGroup);
declare global {
  interface HTMLElementTagNameMap {
    'ds-input-group': DsInputGroup;
  }
}
