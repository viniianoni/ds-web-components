import { css, html, nothing, type PropertyDeclarations } from 'lit';
import { live } from 'lit/directives/live.js';
import { FormControl } from '../internal/form-control.js';
import { base, fieldStyles, focusRing } from '../internal/styles.js';
import { describedBy, renderField } from '../internal/field.js';
import { define, uid } from '../internal/define.js';
import './icon.js';

/**
 * Multi-line text control (Figma: Textarea).
 *
 * @tag ds-textarea
 * @event input - Native input event (re-dispatched).
 * @event change - Native change event (re-dispatched).
 * @csspart base - Bordered wrapper.
 * @csspart control - Native textarea.
 * @csspart counter - Character counter.
 */
export class DsTextarea extends FormControl {
  static override properties: PropertyDeclarations = {
    ...FormControl.properties,
    placeholder: {},
    rows: { type: Number },
    maxlength: { type: Number },
    counter: { type: Boolean },
    readonly: { type: Boolean, reflect: true },
  };
  declare placeholder: string;
  declare rows: number;
  declare maxlength: number | undefined;
  declare counter: boolean;
  declare readonly: boolean;

  static override styles = [
    base,
    focusRing,
    fieldStyles,
    css`
      .control-wrap {
        flex-direction: column;
        align-items: stretch;
        padding-block: var(--space-control-y);
      }
      textarea {
        resize: vertical;
        min-height: 72px;
      }
      .counter {
        align-self: flex-end;
        font: var(--type-caption);
        color: var(--muted-foreground);
      }
    `,
  ];
  private readonly controlId = uid('textarea');

  constructor() {
    super();
    this.placeholder = '';
    this.rows = 4;
    this.counter = false;
    this.readonly = false;
  }

  protected get nativeControl() {
    return this.renderRoot?.querySelector('textarea') ?? null;
  }

  override render() {
    const f = { id: this.controlId, label: this.label, required: this.required, helpText: this.helpText, error: this.error, invalid: this.invalid };
    const counterId = `${this.controlId}-count`;
    const desc = [describedBy(f), this.counter ? counterId : ''].filter(Boolean).join(' ');
    return renderField(
      f,
      html`<div class="control-wrap" part="base">
        <textarea
          part="control"
          class="control"
          id=${this.controlId}
          name=${this.name || nothing}
          rows=${this.rows}
          .value=${live(this.value)}
          placeholder=${this.placeholder || nothing}
          maxlength=${this.maxlength ?? nothing}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          aria-label=${this.innerAriaLabel ?? nothing}
          aria-invalid=${this.invalid ? 'true' : 'false'}
          aria-describedby=${desc || nothing}
          @input=${(e: Event) => {
            this.value = (e.target as HTMLTextAreaElement).value;
            this.relay(e);
          }}
          @change=${this.relay}
          @blur=${this.handleBlur}
        ></textarea>
        ${this.counter
          ? html`<span class="counter" part="counter" id=${counterId}>${this.value.length}${this.maxlength ? ` / ${this.maxlength}` : ''}</span>`
          : nothing}
      </div>`,
    );
  }
}
define('ds-textarea', DsTextarea);
declare global {
  interface HTMLElementTagNameMap {
    'ds-textarea': DsTextarea;
  }
}
