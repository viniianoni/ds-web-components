import { css, html, nothing, type PropertyDeclarations } from 'lit';
import { FormControl } from '../internal/form-control.js';
import { base } from '../internal/styles.js';
import { define, emit } from '../internal/define.js';

/**
 * Switch (Figma: Switch). <button role="switch">; applies immediately.
 *
 * @tag ds-switch
 * @slot - Label text.
 * @event change - Fired on toggle.
 * @event ds-change - detail: { checked }.
 * @csspart track - The track (also the focusable button).
 * @csspart thumb - The thumb.
 */
export class DsSwitch extends FormControl {
  static override properties: PropertyDeclarations = {
    ...FormControl.properties,
    checked: { type: Boolean, reflect: true },
  };
  declare checked: boolean;

  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      .root {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
      }
      button {
        all: unset;
        flex: none;
        width: 36px;
        height: 20px;
        padding: 2px;
        box-sizing: border-box;
        border-radius: 999px;
        background: var(--bg-muted-hover);
        display: inline-flex;
        cursor: pointer;
        transition: background-color 150ms;
      }
      button:focus-visible {
        box-shadow: var(--focus-ring);
      }
      .thumb {
        width: 16px;
        height: 16px;
        border-radius: 999px;
        background: var(--card);
        box-shadow: var(--shadow-sm);
        transition: transform 150ms;
      }
      :host([checked]) button {
        background: var(--primary);
      }
      :host([checked]) .thumb {
        transform: translateX(16px);
      }
      :host([disabled]) .root {
        opacity: 0.6;
        cursor: not-allowed;
      }
      :host([disabled]) button {
        cursor: not-allowed;
      }
      @media (forced-colors: active) {
        button {
          border: 1px solid CanvasText;
        }
      }
    `,
  ];
  private defaultChecked = false;
  private labelId = `sw-${Math.random().toString(36).slice(2, 8)}`;

  constructor() {
    super();
    this.checked = false;
    this.value = 'on';
  }

  override connectedCallback() {
    super.connectedCallback();
    this.defaultChecked = this.checked;
  }

  protected get nativeControl() {
    return null;
  }
  protected override get formValue() {
    return this.checked ? this.value : null;
  }
  override formResetCallback() {
    super.formResetCallback();
    this.checked = this.defaultChecked;
  }

  private toggle() {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    emit(this, 'ds-change', { checked: this.checked });
  }

  override render() {
    return html`<span class="root" @click=${(e: Event) => (e.target as Element).localName !== 'button' && this.toggle()}>
      <button
        part="track"
        role="switch"
        aria-checked=${this.checked ? 'true' : 'false'}
        aria-labelledby=${this.label ? nothing : this.labelId}
        aria-label=${this.label || nothing}
        ?disabled=${this.disabled}
        @click=${this.toggle}
      >
        <span class="thumb" part="thumb"></span>
      </button>
      <span id=${this.labelId}><slot></slot></span>
    </span>`;
  }
}
define('ds-switch', DsSwitch);
declare global {
  interface HTMLElementTagNameMap {
    'ds-switch': DsSwitch;
  }
}
