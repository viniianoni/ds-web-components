import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define, emit } from '../internal/define.js';
import { choiceStyles } from './checkbox.js';

/**
 * Radio (Figma: Radio). Must live inside <ds-radio-group>, which owns the form value and keyboard.
 *
 * @tag ds-radio
 * @slot - Label text.
 * @csspart control - Visual circle.
 */
export class DsRadio extends LitElement {
  static override properties: PropertyDeclarations = {
    value: { reflect: true },
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };
  declare value: string;
  declare checked: boolean;
  declare disabled: boolean;

  static override styles = [
    base,
    choiceStyles,
    css`
      .box {
        border-radius: 999px;
      }
      :host([checked]) .box {
        border: 1.5px solid var(--primary);
      }
      :host([checked]) .box::after {
        content: '';
        width: 8px;
        height: 8px;
        border-radius: 999px;
        background: var(--primary);
      }
      :host(:focus-visible) {
        outline: none;
      }
      :host(:focus-visible) .box {
        box-shadow: var(--focus-ring);
      }
    `,
  ];

  constructor() {
    super();
    this.value = '';
    this.checked = false;
    this.disabled = false;
  }

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'radio');
  }

  override updated() {
    this.setAttribute('aria-checked', String(this.checked));
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
  }

  override render() {
    return html`<label part="label"><span class="box" part="control" aria-hidden="true"></span><span><slot></slot></span></label>`;
  }
}

/**
 * Radio group (Figma: Fieldset Type=Radio). role="radiogroup" with roving tabindex, form-associated.
 *
 * @tag ds-radio-group
 * @slot - ds-radio elements.
 * @event change - Fired when the selection changes. `event.target.value` is the new value.
 * @event ds-change - detail: { value }.
 * @csspart legend - Group label.
 */
export class DsRadioGroup extends LitElement {
  static formAssociated = true;
  static override properties: PropertyDeclarations = {
    label: {},
    helpText: { attribute: 'help-text' },
    name: {},
    value: { reflect: true },
    required: { type: Boolean },
    disabled: { type: Boolean, reflect: true },
    orientation: { reflect: true },
  };
  declare label: string;
  declare helpText: string;
  declare name: string;
  declare value: string;
  declare required: boolean;
  declare disabled: boolean;
  declare orientation: 'vertical' | 'horizontal';

  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      .legend {
        font: var(--type-label-md);
        margin-bottom: 2px;
      }
      .help {
        font: var(--type-body-sm);
        color: var(--muted-foreground);
        margin: 0 0 8px;
      }
      .options {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      :host([orientation='horizontal']) .options {
        flex-direction: row;
        gap: 16px;
      }
    `,
  ];
  private internals = this.attachInternals();
  private initial = '';

  constructor() {
    super();
    this.label = '';
    this.helpText = '';
    this.name = '';
    this.value = '';
    this.required = false;
    this.disabled = false;
    this.orientation = 'vertical';
  }

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'radiogroup');
    this.initial = this.value;
    this.addEventListener('click', this.onClick);
    this.addEventListener('keydown', this.onKeyDown);
  }

  private get radios(): DsRadio[] {
    return [...this.querySelectorAll<DsRadio>('ds-radio')];
  }

  private sync() {
    const radios = this.radios;
    const enabled = radios.filter((r) => !r.disabled && !this.disabled);
    const current = enabled.find((r) => r.value === this.value) ?? enabled[0];
    for (const r of radios) {
      r.checked = r.value === this.value;
      r.tabIndex = r === current ? 0 : -1;
    }
    this.internals.setFormValue(this.value || null);
    if (this.required && !this.value) this.internals.setValidity({ valueMissing: true }, 'Please select an option.', radios[0]);
    else this.internals.setValidity({});
  }

  override updated() {
    this.setAttribute('aria-required', String(this.required));
    if (this.label) this.setAttribute('aria-label', this.label);
    this.sync();
  }

  private select(r: DsRadio) {
    if (r.disabled || this.disabled || r.value === this.value) return;
    this.value = r.value;
    r.focus();
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    emit(this, 'ds-change', { value: this.value });
  }

  private onClick = (e: Event) => {
    const r = (e.target as Element).closest('ds-radio');
    if (r) this.select(r as DsRadio);
  };

  private onKeyDown = (e: KeyboardEvent) => {
    const enabled = this.radios.filter((r) => !r.disabled);
    const i = enabled.indexOf(e.target as DsRadio);
    if (i < 0) return;
    const step = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0;
    if (step) {
      e.preventDefault();
      this.select(enabled[(i + step + enabled.length) % enabled.length]);
    } else if (e.key === ' ') {
      e.preventDefault();
      this.select(enabled[i]);
    }
  };

  formResetCallback() {
    this.value = this.initial;
  }

  override render() {
    return html`${this.label ? html`<div class="legend" part="legend" aria-hidden="true">${this.label}</div>` : nothing}
      ${this.helpText ? html`<p class="help">${this.helpText}</p>` : nothing}
      <div class="options" part="options"><slot @slotchange=${() => this.sync()}></slot></div>`;
  }
}
define('ds-radio', DsRadio);
define('ds-radio-group', DsRadioGroup);
declare global {
  interface HTMLElementTagNameMap {
    'ds-radio': DsRadio;
    'ds-radio-group': DsRadioGroup;
  }
}
