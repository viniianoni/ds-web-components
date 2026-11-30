import { css, html, nothing, type PropertyDeclarations } from 'lit';
import { DsButton } from './button.js';
import { define } from '../internal/define.js';
import './icon.js';

/**
 * Square icon-only button (Figma: Icon Button). `label` is required and becomes the aria-label.
 *
 * @tag ds-icon-button
 * @slot - A single <ds-icon>. Alternatively set the `icon` attribute.
 * @csspart base - The native button.
 */
export class DsIconButton extends DsButton {
  static override properties: PropertyDeclarations = {
    ...DsButton.properties,
    label: {},
    icon: {},
  };
  declare label: string;
  declare icon: string;

  static override styles = [
    ...DsButton.styles,
    css`
      .base {
        width: var(--size-control-md);
        padding: 0;
      }
      :host([size='sm']) .base {
        width: var(--size-control-sm);
      }
      :host([size='lg']) .base {
        width: var(--size-control-lg);
      }
    `,
  ];

  constructor() {
    super();
    this.label = '';
    this.icon = '';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.label) console.warn('[ds-icon-button] `label` is required for accessibility.', this);
  }

  override render() {
    const size = this.size === 'lg' ? 20 : 16;
    return html`<button
      part="base"
      class="base focus-ring"
      type="button"
      aria-label=${this.label || nothing}
      aria-pressed=${(this.pressed || nothing) as never}
      aria-expanded=${(this.expanded || nothing) as never}
      aria-haspopup=${(this.haspopup || nothing) as never}
      ?disabled=${this.disabled}
      @click=${(e: MouseEvent) => (this.disabled ? e.stopImmediatePropagation() : null)}
    >
      <slot>${this.icon ? html`<ds-icon name=${this.icon} size=${size}></ds-icon>` : nothing}</slot>
    </button>`;
  }
}
define('ds-icon-button', DsIconButton);
declare global {
  interface HTMLElementTagNameMap {
    'ds-icon-button': DsIconButton;
  }
}
