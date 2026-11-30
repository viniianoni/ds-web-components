import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base, focusRing } from '../internal/styles.js';
import { define } from '../internal/define.js';
import './icon.js';

/**
 * Breadcrumb item (Figma: Breadcrumb Item). Without `href` it is the current page.
 * @tag ds-breadcrumb-item
 * @slot - Label.
 * @csspart link - Anchor or current-page span.
 * @csspart separator - Chevron.
 */
export class DsBreadcrumbItem extends LitElement {
  static override properties: PropertyDeclarations = { href: {} };
  declare href: string;
  static override styles = [
    base,
    focusRing,
    css`
      :host {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font: var(--type-body-sm);
      }
      a {
        color: var(--muted-foreground);
        text-decoration: none;
        border-radius: 4px;
      }
      a:hover {
        color: var(--foreground);
        text-decoration: underline;
      }
      .current {
        color: var(--foreground);
        font: var(--type-label-sm);
      }
      .sep {
        color: var(--icon-muted);
      }
      :host(:last-of-type) .sep {
        display: none;
      }
    `,
  ];
  constructor() {
    super();
    this.href = '';
  }
  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'listitem');
  }
  override render() {
    return html`${this.href
        ? html`<a part="link" class="focus-ring" href=${this.href}><slot></slot></a>`
        : html`<span part="link" class="current" aria-current="page"><slot></slot></span>`}<ds-icon
        class="sep"
        part="separator"
        name="chevron-right"
        size="14"
      ></ds-icon>`;
  }
}

/**
 * Breadcrumb (Figma: Breadcrumb). <nav aria-label="Breadcrumb"> with an ordered list.
 * @tag ds-breadcrumb
 * @slot - ds-breadcrumb-item elements.
 */
export class DsBreadcrumb extends LitElement {
  static override properties: PropertyDeclarations = { label: {} };
  declare label: string;
  static override styles = css`
    :host {
      display: block;
    }
    .list {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }
  `;
  constructor() {
    super();
    this.label = 'Breadcrumb';
  }
  override render() {
    return html`<nav aria-label=${this.label || nothing}><div class="list" role="list"><slot></slot></div></nav>`;
  }
}
define('ds-breadcrumb-item', DsBreadcrumbItem);
define('ds-breadcrumb', DsBreadcrumb);
declare global {
  interface HTMLElementTagNameMap {
    'ds-breadcrumb-item': DsBreadcrumbItem;
    'ds-breadcrumb': DsBreadcrumb;
  }
}
