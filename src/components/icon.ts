import { LitElement, css, html, type PropertyDeclarations } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { icons } from '../icons/icons.js';
import { define } from '../internal/define.js';

/**
 * Outline icon (Figma: Icon/*). Decorative by default (aria-hidden). Set `label` to make it meaningful.
 *
 * @tag ds-icon
 * @csspart svg - The SVG element.
 * @cssprop --stroke-icon - Stroke width (default 1.5px).
 */
export class DsIcon extends LitElement {
  static override properties: PropertyDeclarations = {
    name: { reflect: true },
    size: { type: Number, reflect: true },
    label: {},
  };
  declare name: string;
  /** 12 | 16 | 20 | 24 | 32 */
  declare size: number;
  declare label: string;

  static override styles = css`
    :host {
      display: inline-flex;
      flex: none;
      color: inherit;
      line-height: 0;
    }
    svg {
      width: var(--_s);
      height: var(--_s);
      stroke: currentColor;
      stroke-width: var(--stroke-icon, 1.5px);
      stroke-linecap: round;
      stroke-linejoin: round;
      fill: none;
    }
  `;

  constructor() {
    super();
    this.name = '';
    this.size = 16;
    this.label = '';
  }

  override render() {
    const body = icons[this.name] ?? '';
    if (!body && this.name) console.warn(`[ds-icon] Unknown icon "${this.name}"`);
    const labelled = !!this.label;
    return html`<svg
      part="svg"
      viewBox="0 0 24 24"
      style="--_s:${this.size}px"
      role=${labelled ? 'img' : 'presentation'}
      aria-hidden=${labelled ? 'false' : 'true'}
      aria-label=${labelled ? this.label : ''}
      focusable="false"
    >${unsafeSVG(body)}</svg>`;
  }
}
define('ds-icon', DsIcon);
declare global {
  interface HTMLElementTagNameMap {
    'ds-icon': DsIcon;
  }
}
