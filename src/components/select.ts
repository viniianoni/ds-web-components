import { css, html, nothing, type PropertyDeclarations } from 'lit';
import { FormControl } from '../internal/form-control.js';
import { base, fieldStyles, focusRing } from '../internal/styles.js';
import { describedBy, renderField } from '../internal/field.js';
import { define, uid } from '../internal/define.js';
import './icon.js';

/**
 * Select (Figma: Select). Progressive enhancement over a native <select>: put <option> elements
 * in the light DOM; they are mirrored into the internal native select, which keeps native keyboard,
 * screen-reader and mobile pickers.
 *
 * @tag ds-select
 * @slot - <option> / <optgroup> elements.
 * @slot start - Leading icon (Figma: Leading Icon).
 * @event change - Fired when the selection changes.
 * @csspart base - Bordered trigger.
 * @csspart control - Native select.
 */
export class DsSelect extends FormControl {
  static override properties: PropertyDeclarations = {
    ...FormControl.properties,
    placeholder: {},
    icon: {},
    options: { state: true },
  };
  declare placeholder: string;
  declare icon: string;
  declare options: { value: string; label: string; disabled: boolean; group?: string }[];

  static override styles = [
    base,
    focusRing,
    fieldStyles,
    css`
      .control-wrap {
        position: relative;
      }
      select {
        appearance: none;
        cursor: pointer;
        padding-inline-end: 24px;
        height: 100%;
        min-height: calc(var(--size-control-md) - 2px);
      }
      select.placeholder {
        color: var(--muted-foreground);
      }
      .chevron {
        position: absolute;
        inset-inline-end: var(--space-control-x);
        pointer-events: none;
        color: var(--icon-muted);
      }
      option {
        color: var(--foreground);
        background: var(--popover);
      }
    `,
  ];
  private readonly controlId = uid('select');
  private observer?: MutationObserver;

  constructor() {
    super();
    this.placeholder = '';
    this.icon = '';
    this.options = [];
  }

  override connectedCallback() {
    super.connectedCallback();
    this.readOptions();
    this.observer = new MutationObserver(() => this.readOptions());
    this.observer.observe(this, { childList: true, subtree: true, attributes: true, characterData: true });
  }
  override disconnectedCallback() {
    super.disconnectedCallback();
    this.observer?.disconnect();
  }

  private readOptions() {
    this.options = [...this.querySelectorAll('option')].map((o) => ({
      value: o.value,
      label: o.textContent ?? '',
      disabled: o.disabled,
      group: o.parentElement instanceof HTMLOptGroupElement ? o.parentElement.label : undefined,
    }));
    const selected = this.querySelector<HTMLOptionElement>('option[selected]');
    if (!this.value && selected) {
      this.value = selected.value;
      this.defaultValue = selected.value;
    }
  }

  protected get nativeControl() {
    return this.renderRoot?.querySelector('select') ?? null;
  }

  override render() {
    const f = { id: this.controlId, label: this.label, required: this.required, helpText: this.helpText, error: this.error, invalid: this.invalid };
    return renderField(
      f,
      html`<div class="control-wrap" part="base">
        <slot name="start">${this.icon ? html`<ds-icon class="adornment" name=${this.icon} size="16"></ds-icon>` : nothing}</slot>
        <select
          part="control"
          class="control ${this.value ? '' : 'placeholder'}"
          id=${this.controlId}
          name=${this.name || nothing}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.innerAriaLabel ?? nothing}
          aria-invalid=${this.invalid ? 'true' : 'false'}
          aria-describedby=${describedBy(f) || nothing}
          @change=${(e: Event) => {
            this.value = (e.target as HTMLSelectElement).value;
            this.relay(e);
          }}
          @blur=${this.handleBlur}
        >
          ${this.placeholder ? html`<option value="" disabled ?selected=${!this.value} hidden>${this.placeholder}</option>` : nothing}
          ${this.options.map((o) => html`<option value=${o.value} ?disabled=${o.disabled} ?selected=${o.value === this.value}>${o.label}</option>`)}
        </select>
        <ds-icon class="chevron" name="chevrons-up-down" size="16"></ds-icon>
      </div>
      <slot hidden></slot>`,
    );
  }
}
define('ds-select', DsSelect);
declare global {
  interface HTMLElementTagNameMap {
    'ds-select': DsSelect;
  }
}
