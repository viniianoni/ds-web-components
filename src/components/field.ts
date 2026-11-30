import { LitElement, css, html, type PropertyDeclarations } from 'lit';
import { define } from '../internal/define.js';

type FieldControl = HTMLElement & { label?: string; helpText?: string; error?: string; required?: boolean; disabled?: boolean };

/**
 * Form field (Figma: Form Field). Forwards `label`, `help-text`, `error`, `required` and `disabled` to the
 * slotted control (ds-input, ds-select, ds-textarea, ds-range, ds-file-input). The control renders the label
 * and messages in its own shadow root, so ARIA associations stay native.
 *
 * @tag ds-field
 * @slot - The control.
 */
export class DsField extends LitElement {
  static override properties: PropertyDeclarations = {
    label: {},
    helpText: { attribute: 'help-text' },
    error: {},
    required: { type: Boolean },
    disabled: { type: Boolean },
  };
  declare label: string;
  declare helpText: string;
  declare error: string;
  declare required: boolean;
  declare disabled: boolean;

  static override styles = css`
    :host {
      display: block;
    }
  `;

  constructor() {
    super();
    this.label = '';
    this.helpText = '';
    this.error = '';
    this.required = false;
    this.disabled = false;
  }

  private get control(): FieldControl | null {
    return (this.querySelector(':scope > *') as FieldControl) ?? null;
  }

  override updated() {
    const c = this.control;
    if (!c) return;
    c.label = this.label;
    c.helpText = this.helpText;
    c.error = this.error;
    if (this.required) c.required = true;
    if (this.disabled) c.disabled = true;
  }

  override render() {
    return html`<slot @slotchange=${() => this.requestUpdate()}></slot>`;
  }
}
define('ds-field', DsField);
declare global {
  interface HTMLElementTagNameMap {
    'ds-field': DsField;
  }
}
