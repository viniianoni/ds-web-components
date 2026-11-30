import { html, nothing, type PropertyDeclarations } from 'lit';
import { live } from 'lit/directives/live.js';
import { FormControl } from '../internal/form-control.js';
import { base, fieldStyles, focusRing } from '../internal/styles.js';
import { describedBy, renderField } from '../internal/field.js';
import { define, emit, uid } from '../internal/define.js';
import './icon.js';

export type InputType = 'text' | 'email' | 'url' | 'tel' | 'password' | 'search' | 'number';

/**
 * Single-line text control (Figma: Input/Text, Input/Password, Input/Search, Input/Number).
 *
 * @tag ds-input
 * @slot start - Leading adornment, usually a <ds-icon> (Figma: Leading Icon).
 * @slot end - Trailing adornment.
 * @event input - Native input event (re-dispatched, composed).
 * @event change - Native change event (re-dispatched, composed).
 * @event ds-clear - Fired when the search clear button is used.
 * @csspart field - Wrapper around label, control and messages.
 * @csspart label - The label.
 * @csspart base - The bordered wrapper (Figma: Input frame).
 * @csspart control - The native input.
 * @csspart help - Help text.
 * @csspart error - Error text.
 */
export class DsInput extends FormControl {
  static override properties: PropertyDeclarations = {
    ...FormControl.properties,
    type: { reflect: true },
    placeholder: {},
    readonly: { type: Boolean, reflect: true },
    autocomplete: {},
    inputmode: {},
    min: {},
    max: {},
    step: {},
    minlength: { type: Number },
    maxlength: { type: Number },
    pattern: {},
    icon: {},
    clearable: { type: Boolean },
    revealed: { state: true },
  };
  declare type: InputType;
  declare placeholder: string;
  declare readonly: boolean;
  declare autocomplete: string;
  declare inputmode: string;
  declare min: string;
  declare max: string;
  declare step: string;
  declare minlength: number | undefined;
  declare maxlength: number | undefined;
  declare pattern: string;
  /** Leading icon name (shorthand for the `start` slot). */
  declare icon: string;
  declare clearable: boolean;
  declare revealed: boolean;

  static override styles = [base, focusRing, fieldStyles];
  private readonly controlId = uid('input');

  constructor() {
    super();
    this.type = 'text';
    this.placeholder = '';
    this.readonly = false;
    this.autocomplete = '';
    this.inputmode = '';
    this.min = this.max = this.step = this.pattern = '';
    this.icon = '';
    this.clearable = false;
    this.revealed = false;
  }

  protected get nativeControl() {
    return this.renderRoot?.querySelector<HTMLInputElement>('input') ?? null;
  }

  override focus(options?: FocusOptions) {
    this.nativeControl?.focus(options);
  }
  select() {
    this.nativeControl?.select();
  }

  private onInput(e: Event) {
    this.value = (e.target as HTMLInputElement).value;
    this.relay(e);
  }

  private clear() {
    this.value = '';
    emit(this, 'ds-clear');
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.nativeControl?.focus();
  }

  override render() {
    const type = this.type === 'password' && this.revealed ? 'text' : this.type;
    const f = { id: this.controlId, label: this.label, required: this.required, helpText: this.helpText, error: this.error, invalid: this.invalid };
    const leading = this.icon || (this.type === 'search' ? 'search' : '');
    return renderField(
      f,
      html`<div class="control-wrap" part="base">
        <slot name="start">${leading ? html`<ds-icon class="adornment" name=${leading} size="16"></ds-icon>` : nothing}</slot>
        <input
          part="control"
          class="control"
          id=${this.controlId}
          type=${type}
          name=${this.name || nothing}
          .value=${live(this.value)}
          placeholder=${this.placeholder || nothing}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          autocomplete=${(this.autocomplete || nothing) as never}
          inputmode=${(this.inputmode || nothing) as never}
          min=${this.min || nothing}
          max=${this.max || nothing}
          step=${this.step || nothing}
          minlength=${this.minlength ?? nothing}
          maxlength=${this.maxlength ?? nothing}
          pattern=${this.pattern || nothing}
          aria-label=${this.innerAriaLabel ?? nothing}
          aria-invalid=${this.invalid ? 'true' : 'false'}
          aria-describedby=${describedBy(f) || nothing}
          @input=${this.onInput}
          @change=${this.relay}
          @blur=${this.handleBlur}
        />
        ${this.type === 'password'
          ? html`<button
              type="button"
              class="adornment focus-ring"
              style="all:unset;display:inline-flex;cursor:pointer;border-radius:4px;color:var(--icon-muted)"
              aria-label=${this.revealed ? 'Hide password' : 'Show password'}
              aria-pressed=${this.revealed ? 'true' : 'false'}
              ?disabled=${this.disabled}
              @click=${() => (this.revealed = !this.revealed)}
            >
              <ds-icon name=${this.revealed ? 'eye-off' : 'eye'} size="16"></ds-icon>
            </button>`
          : nothing}
        ${this.type === 'search' && this.clearable && this.value
          ? html`<button
              type="button"
              class="adornment focus-ring"
              style="all:unset;display:inline-flex;cursor:pointer;border-radius:4px;color:var(--icon-muted)"
              aria-label="Clear search"
              @click=${this.clear}
            >
              <ds-icon name="x-circle" size="16"></ds-icon>
            </button>`
          : nothing}
        ${this.invalid ? html`<ds-icon class="adornment" name="alert-circle" size="16" style="color:var(--danger-foreground)"></ds-icon>` : nothing}
        <slot name="end"></slot>
      </div>`,
    );
  }
}
define('ds-input', DsInput);
declare global {
  interface HTMLElementTagNameMap {
    'ds-input': DsInput;
  }
}
