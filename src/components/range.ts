import { css, html, nothing, type PropertyDeclarations } from 'lit';
import { live } from 'lit/directives/live.js';
import { FormControl } from '../internal/form-control.js';
import { base, fieldStyles } from '../internal/styles.js';
import { define, uid } from '../internal/define.js';
import { renderField } from '../internal/field.js';

/**
 * Range slider (Figma: Range). Native <input type="range"> with styled track and thumb.
 *
 * @tag ds-range
 * @event input - Live value changes.
 * @event change - Committed value.
 * @csspart control - Native range input.
 */
export class DsRange extends FormControl {
  static override properties: PropertyDeclarations = {
    ...FormControl.properties,
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    valueText: { attribute: 'value-text' },
  };
  declare min: number;
  declare max: number;
  declare step: number;
  declare valueText: string;

  static override styles = [
    base,
    fieldStyles,
    css`
      input {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 20px;
        background: transparent;
        margin: 0;
        cursor: pointer;
        --_p: 50%;
      }
      input::-webkit-slider-runnable-track {
        height: 6px;
        border-radius: 999px;
        background: linear-gradient(to right, var(--primary) var(--_p), var(--bg-muted-hover) var(--_p));
      }
      input::-moz-range-track {
        height: 6px;
        border-radius: 999px;
        background: var(--bg-muted-hover);
      }
      input::-moz-range-progress {
        height: 6px;
        border-radius: 999px;
        background: var(--primary);
      }
      input::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 18px;
        height: 18px;
        margin-top: -6px;
        border-radius: 999px;
        background: var(--card);
        border: 2px solid var(--primary);
        box-shadow: var(--shadow-xs);
      }
      input::-moz-range-thumb {
        width: 14px;
        height: 14px;
        border-radius: 999px;
        background: var(--card);
        border: 2px solid var(--primary);
      }
      input:focus-visible {
        outline: none;
      }
      input:focus-visible::-webkit-slider-thumb {
        box-shadow: var(--focus-ring);
      }
      input:focus-visible::-moz-range-thumb {
        box-shadow: var(--focus-ring);
      }
      :host([disabled]) input {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `,
  ];
  private readonly controlId = uid('range');

  constructor() {
    super();
    this.min = 0;
    this.max = 100;
    this.step = 1;
    this.value = '50';
    this.valueText = '';
  }

  protected get nativeControl() {
    return this.renderRoot?.querySelector('input') ?? null;
  }

  override render() {
    const pct = ((Number(this.value) - this.min) / (this.max - this.min || 1)) * 100;
    const f = { id: this.controlId, label: this.label, required: false, helpText: this.helpText, error: this.error, invalid: this.invalid };
    return renderField(
      f,
      html`<input
        part="control"
        id=${this.controlId}
        type="range"
        name=${this.name || nothing}
        min=${this.min}
        max=${this.max}
        step=${this.step}
        .value=${live(String(this.value))}
        style="--_p:${pct}%"
        aria-valuetext=${this.valueText || nothing}
        ?disabled=${this.disabled}
        @input=${(e: Event) => {
          this.value = (e.target as HTMLInputElement).value;
          this.relay(e);
        }}
        @change=${this.relay}
      />`,
    );
  }
}
define('ds-range', DsRange);
declare global {
  interface HTMLElementTagNameMap {
    'ds-range': DsRange;
  }
}
