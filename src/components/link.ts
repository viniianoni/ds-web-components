import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base, focusRing } from '../internal/styles.js';
import { define } from '../internal/define.js';
import './icon.js';

/**
 * Inline link (Figma: Link). Renders a native <a>.
 *
 * @tag ds-link
 * @slot - Link text.
 * @csspart base - The anchor.
 */
export class DsLink extends LitElement {
  static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static override properties: PropertyDeclarations = {
    href: {},
    target: {},
    rel: {},
    external: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    current: { type: Boolean, reflect: true },
  };
  declare href: string;
  declare target: string;
  declare rel: string;
  declare external: boolean;
  declare disabled: boolean;
  declare current: boolean;

  static override styles = [
    base,
    focusRing,
    css`
      :host {
        display: inline;
      }
      a {
        color: var(--text-link);
        font: inherit;
        font-weight: 500;
        text-decoration: none;
        text-underline-offset: 3px;
        border-radius: 4px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      a:hover,
      a:focus-visible {
        text-decoration: underline;
      }
      :host([disabled]) a {
        color: var(--text-disabled);
        cursor: not-allowed;
        text-decoration: none;
      }
    `,
  ];

  constructor() {
    super();
    this.href = '';
    this.target = '';
    this.rel = '';
    this.external = false;
    this.disabled = false;
    this.current = false;
  }

  override render() {
    const blank = this.target === '_blank';
    return html`<a
      part="base"
      class="focus-ring"
      href=${this.disabled || !this.href ? nothing : this.href}
      target=${this.target || nothing}
      rel=${blank ? this.rel || 'noopener noreferrer' : this.rel || nothing}
      aria-disabled=${this.disabled ? 'true' : nothing}
      aria-current=${this.current ? 'page' : nothing}
      ><slot></slot>${this.external
        ? html`<ds-icon name="external-link" size="14"></ds-icon>${blank ? html`<span class="sr-only">(opens in a new tab)</span>` : nothing}`
        : nothing}</a
    >`;
  }
}
define('ds-link', DsLink);
declare global {
  interface HTMLElementTagNameMap {
    'ds-link': DsLink;
  }
}
