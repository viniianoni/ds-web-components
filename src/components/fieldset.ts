import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define } from '../internal/define.js';

/**
 * Fieldset (Figma: Fieldset Type=Checkbox). Native <fieldset>/<legend> grouping for checkboxes or any
 * related controls. For radios use ds-radio-group (radiogroup semantics + arrow keys).
 *
 * @tag ds-fieldset
 * @slot - Grouped controls.
 * @csspart base - <fieldset>.
 * @csspart legend - <legend>.
 * @csspart description - Description text.
 */
export class DsFieldset extends LitElement {
  static override properties: PropertyDeclarations = {
    legend: {},
    description: {},
    disabled: { type: Boolean, reflect: true },
    orientation: { reflect: true },
  };
  declare legend: string;
  declare description: string;
  declare disabled: boolean;
  declare orientation: 'vertical' | 'horizontal';

  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      fieldset {
        border: 0;
        margin: 0;
        padding: 0;
        min-width: 0;
      }
      legend {
        padding: 0;
        font: var(--type-label-md);
      }
      .desc {
        margin: 2px 0 12px;
        font: var(--type-body-sm);
        color: var(--muted-foreground);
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

  constructor() {
    super();
    this.legend = '';
    this.description = '';
    this.disabled = false;
    this.orientation = 'vertical';
  }

  override updated() {
    for (const el of this.querySelectorAll<HTMLElement & { disabled: boolean }>('ds-checkbox, ds-switch, ds-input, ds-select')) {
      if (this.disabled) el.disabled = true;
    }
  }

  override render() {
    return html`<fieldset part="base" ?disabled=${this.disabled} aria-describedby=${this.description ? 'desc' : nothing}>
      <legend part="legend">${this.legend}</legend>
      ${this.description ? html`<p class="desc" id="desc" part="description">${this.description}</p>` : nothing}
      <div class="options"><slot></slot></div>
    </fieldset>`;
  }
}
define('ds-fieldset', DsFieldset);
declare global {
  interface HTMLElementTagNameMap {
    'ds-fieldset': DsFieldset;
  }
}
