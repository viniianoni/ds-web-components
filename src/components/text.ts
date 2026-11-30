import { LitElement, css, html, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define } from '../internal/define.js';

/**
 * Keyboard key (Figma: Kbd).
 * @tag ds-kbd
 * @slot - Key text, e.g. "Ctrl K".
 * @csspart base - <kbd>.
 */
export class DsKbd extends LitElement {
  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
      }
      kbd {
        font: var(--type-mono-kbd);
        color: var(--text-secondary);
        background: var(--muted);
        border: 1px solid var(--border);
        border-bottom-width: 2px;
        border-radius: var(--radius-xs);
        padding: 1px 6px;
        white-space: nowrap;
      }
    `,
  ];
  override render() {
    return html`<kbd part="base"><slot></slot></kbd>`;
  }
}

/**
 * Inline code (Figma: Code).
 * @tag ds-code
 * @slot - Code text.
 * @csspart base - <code>.
 */
export class DsCode extends LitElement {
  static override styles = [
    base,
    css`
      :host {
        display: inline;
      }
      code {
        font: var(--type-mono-sm);
        background: var(--muted);
        border-radius: var(--radius-xs);
        padding: 1px 5px;
      }
    `,
  ];
  override render() {
    return html`<code part="base"><slot></slot></code>`;
  }
}

/**
 * Divider (Figma: Divider). Horizontal = <hr>-equivalent separator, vertical = role="separator".
 * @tag ds-divider
 * @csspart base - The line.
 */
export class DsDivider extends LitElement {
  static override properties: PropertyDeclarations = {
    orientation: { reflect: true },
    decorative: { type: Boolean },
  };
  declare orientation: 'horizontal' | 'vertical';
  declare decorative: boolean;
  static override styles = css`
    :host {
      display: block;
      flex: none;
      background: var(--border-subtle);
      height: 1px;
      width: 100%;
    }
    :host([orientation='vertical']) {
      display: inline-block;
      width: 1px;
      height: auto;
      align-self: stretch;
      min-height: 1em;
    }
  `;
  constructor() {
    super();
    this.orientation = 'horizontal';
    this.decorative = false;
  }
  override updated() {
    this.setAttribute('role', this.decorative ? 'none' : 'separator');
    if (!this.decorative) this.setAttribute('aria-orientation', this.orientation);
  }
  override render() {
    return html``;
  }
}

define('ds-kbd', DsKbd);
define('ds-code', DsCode);
define('ds-divider', DsDivider);
declare global {
  interface HTMLElementTagNameMap {
    'ds-kbd': DsKbd;
    'ds-code': DsCode;
    'ds-divider': DsDivider;
  }
}
