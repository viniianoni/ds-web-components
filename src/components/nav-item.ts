import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define } from '../internal/define.js';
import './icon.js';

/**
 * Navigation link for sidebars and rails (Figma: Nav Item).
 *
 * @tag ds-nav-item
 * @slot - Label.
 * @slot start - Icon (Figma: Icon).
 * @slot end - Custom trailing content.
 * @csspart base - Anchor.
 * @csspart count - Count pill.
 */
export class DsNavItem extends LitElement {
  static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static override properties: PropertyDeclarations = {
    href: {},
    current: { type: Boolean, reflect: true },
    icon: {},
    count: {},
    countLabel: { attribute: 'count-label' },
  };
  declare href: string;
  declare current: boolean;
  declare icon: string;
  declare count: string;
  /** Context for the count, e.g. "members" → "8 members" for screen readers. */
  declare countLabel: string;

  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      a {
        display: flex;
        align-items: center;
        gap: 10px;
        height: var(--size-control-sm);
        padding-inline: 8px;
        border-radius: var(--radius);
        font: var(--type-label-sm);
        color: var(--text-secondary);
        text-decoration: none;
        outline: none;
      }
      a:hover {
        background: var(--muted);
        color: var(--foreground);
      }
      a:focus-visible {
        box-shadow: var(--focus-ring);
      }
      .icon {
        display: inline-flex;
        color: var(--icon-muted);
      }
      :host([current]) a {
        background: var(--accent);
        color: var(--accent-foreground);
      }
      :host([current]) .icon {
        color: var(--accent-foreground);
      }
      .label {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .count {
        font: var(--type-label-xs);
        color: var(--text-secondary);
        background: var(--muted);
        border-radius: 999px;
        padding: 1px 6px;
      }
      :host([current]) .count {
        background: var(--card);
      }
    `,
  ];

  constructor() {
    super();
    this.href = '#';
    this.current = false;
    this.icon = '';
    this.count = '';
    this.countLabel = '';
  }

  override connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('role')) this.setAttribute('role', 'listitem');
  }

  override render() {
    return html`<a part="base" href=${this.href} aria-current=${this.current ? 'page' : nothing}>
      <span class="icon"><slot name="start">${this.icon ? html`<ds-icon name=${this.icon} size="16"></ds-icon>` : nothing}</slot></span>
      <span class="label"><slot></slot></span>
      <slot name="end"
        >${this.count
          ? html`<span class="count" part="count"><span aria-hidden=${this.countLabel ? 'true' : 'false'}>${this.count}</span>${this.countLabel
                ? html`<span class="sr-only">, ${this.count} ${this.countLabel}</span>`
                : nothing}</span
            >`
          : nothing}</slot
      >
    </a>`;
  }
}
define('ds-nav-item', DsNavItem);
declare global {
  interface HTMLElementTagNameMap {
    'ds-nav-item': DsNavItem;
  }
}
