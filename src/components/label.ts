import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define } from '../internal/define.js';

/**
 * Standalone label (Figma: Label). Inside shadow DOM `for` cannot reach other roots, so form controls
 * render their own label via their `label` attribute. Use ds-label for native, light-DOM controls.
 *
 * @tag ds-label
 * @slot - Label text.
 * @csspart base - The native label.
 */
export class DsLabel extends LitElement {
  static override properties: PropertyDeclarations = {
    for: {},
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };
  declare for: string;
  declare required: boolean;
  declare disabled: boolean;

  static override styles = [
    base,
    css`
      :host {
        display: inline-block;
      }
      label {
        font: var(--type-label-sm);
        color: var(--foreground);
        cursor: default;
      }
      :host([disabled]) label {
        color: var(--text-disabled);
      }
      .req {
        color: var(--danger-foreground);
        margin-inline-start: 2px;
      }
    `,
  ];

  constructor() {
    super();
    this.for = '';
    this.required = false;
    this.disabled = false;
  }

  private focusTarget() {
    const target = this.for ? (this.getRootNode() as Document | ShadowRoot).getElementById?.(this.for) : null;
    (target as HTMLElement | null)?.focus();
  }

  override render() {
    return html`<label part="base" @click=${this.focusTarget}
      ><slot></slot>${this.required ? html`<span class="req" aria-hidden="true">*</span>` : nothing}</label
    >`;
  }
}
define('ds-label', DsLabel);
declare global {
  interface HTMLElementTagNameMap {
    'ds-label': DsLabel;
  }
}
