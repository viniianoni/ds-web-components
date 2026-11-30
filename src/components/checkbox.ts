import { css, html, nothing, type PropertyDeclarations } from 'lit';
import { live } from 'lit/directives/live.js';
import { FormControl } from '../internal/form-control.js';
import { base, focusRing } from '../internal/styles.js';
import { define, emit } from '../internal/define.js';
import './icon.js';

export const choiceStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }
  label {
    display: inline-flex;
    align-items: flex-start;
    gap: 8px;
    padding-block: 4px;
    cursor: pointer;
    font: var(--type-body-md);
    color: var(--foreground);
  }
  :host([disabled]) label {
    cursor: not-allowed;
    color: var(--text-disabled);
  }
  :host([disabled]) .box {
    opacity: 0.6;
  }
  input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    margin: 0;
    pointer-events: none;
  }
  .box {
    flex: none;
    width: 16px;
    height: 16px;
    margin-top: 3px;
    display: grid;
    place-items: center;
    border: 1px solid var(--border-strong);
    background: var(--card);
    color: var(--primary-foreground);
    transition: background-color 120ms, border-color 120ms;
  }
  label:hover .box {
    background: var(--muted);
  }
  input:focus-visible + .box {
    box-shadow: var(--focus-ring);
  }
  :host([invalid]) .box {
    border-color: var(--danger-border);
  }
  .help {
    display: block;
    font: var(--type-body-sm);
    color: var(--muted-foreground);
  }
  @media (forced-colors: active) {
    input:focus-visible + .box {
      outline: 2px solid CanvasText;
      outline-offset: 2px;
    }
  }
`;

/**
 * Checkbox (Figma: Checkbox). Native <input type="checkbox"> visually replaced.
 *
 * @tag ds-checkbox
 * @slot - Label text (Figma: Label).
 * @slot help - Optional description under the label.
 * @event change - Fired on toggle; `event.target.checked` holds the new state.
 * @csspart control - Visual box.
 * @csspart label - Label wrapper.
 */
export class DsCheckbox extends FormControl {
  static override properties: PropertyDeclarations = {
    ...FormControl.properties,
    checked: { type: Boolean, reflect: true },
    indeterminate: { type: Boolean, reflect: true },
  };
  declare checked: boolean;
  declare indeterminate: boolean;

  static override styles = [
    base,
    focusRing,
    choiceStyles,
    css`
      .box {
        border-radius: var(--radius-check);
      }
      :host([checked]) .box,
      :host([indeterminate]) .box {
        background: var(--primary);
        border-color: var(--primary);
      }
      ds-icon {
        --stroke-icon: 2px;
      }
    `,
  ];
  private defaultChecked = false;

  constructor() {
    super();
    this.checked = false;
    this.indeterminate = false;
    this.value = 'on';
  }

  override connectedCallback() {
    super.connectedCallback();
    this.defaultChecked = this.checked;
  }

  protected get nativeControl() {
    return this.renderRoot?.querySelector('input') ?? null;
  }
  protected override get formValue() {
    return this.checked ? this.value : null;
  }

  override formResetCallback() {
    super.formResetCallback();
    this.checked = this.defaultChecked;
  }

  private onChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.checked = input.checked;
    this.indeterminate = false;
    this.touched = true;
    this.relay(e);
    emit(this, 'ds-change', { checked: this.checked });
  }

  override render() {
    return html`<label part="label">
      <input
        type="checkbox"
        name=${this.name || nothing}
        .checked=${live(this.checked)}
        .indeterminate=${this.indeterminate}
        ?disabled=${this.disabled}
        ?required=${this.required}
        aria-invalid=${this.invalid ? 'true' : 'false'}
        aria-label=${this.label || this.hostAriaLabel || nothing}
        @change=${this.onChange}
        @blur=${this.handleBlur}
      />
      <span class="box" part="control" aria-hidden="true">
        ${this.indeterminate ? html`<ds-icon name="minus" size="12"></ds-icon>` : this.checked ? html`<ds-icon name="check" size="12"></ds-icon>` : nothing}
      </span>
      <span><slot></slot><span class="help"><slot name="help"></slot></span></span>
    </label>`;
  }
}
define('ds-checkbox', DsCheckbox);
declare global {
  interface HTMLElementTagNameMap {
    'ds-checkbox': DsCheckbox;
  }
}
