import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { unsafeStatic, html as staticHtml } from 'lit/static-html.js';
import { base } from '../internal/styles.js';
import { define, uid } from '../internal/define.js';

/**
 * Card (Figma: Card). <article> or labelled <section>.
 *
 * @tag ds-card
 * @slot header - Replaces the default title/description.
 * @slot - Content (Figma: Content SLOT).
 * @slot footer - Actions (Figma: Has Footer).
 * @csspart base - Surface.
 * @csspart header - Header.
 * @csspart title - Heading.
 * @csspart content - Content wrapper.
 * @csspart footer - Footer.
 */
export class DsCard extends LitElement {
  static override properties: PropertyDeclarations = {
    appearance: { reflect: true },
    heading: {},
    description: {},
    headingLevel: { type: Number, attribute: 'heading-level' },
  };
  declare appearance: 'outline' | 'elevated';
  declare heading: string;
  declare description: string;
  declare headingLevel: number;

  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      .base {
        display: flex;
        flex-direction: column;
        gap: var(--space-stack);
        padding: var(--space-inset-card);
        background: var(--card);
        border: 1px solid var(--border-subtle);
        border-radius: var(--radius-card);
        height: 100%;
      }
      :host([appearance='elevated']) .base {
        box-shadow: var(--shadow-sm);
      }
      .header {
        display: grid;
        gap: 4px;
      }
      .title {
        margin: 0;
        font: var(--type-heading-h5);
      }
      .desc {
        margin: 0;
        font: var(--type-body-sm);
        color: var(--muted-foreground);
      }
      .footer {
        display: flex;
        justify-content: flex-end;
        gap: var(--space-control-gap);
        flex-wrap: wrap;
      }
    `,
  ];
  private headingId = uid('card-title');
  private hasFooter = false;

  constructor() {
    super();
    this.appearance = 'outline';
    this.heading = '';
    this.description = '';
    this.headingLevel = 3;
  }

  override render() {
    const level = Math.min(6, Math.max(2, this.headingLevel));
    const tag = unsafeStatic(`h${level}`);
    const labelled = !!this.heading;
    this.hasFooter = !!this.querySelector('[slot=footer]');
    return html`<article class="base" part="base" aria-labelledby=${labelled ? this.headingId : nothing}>
      <slot name="header">
        ${labelled || this.description
          ? html`<div class="header" part="header">
              ${labelled ? staticHtml`<${tag} class="title" part="title" id=${this.headingId}>${this.heading}</${tag}>` : nothing}
              ${this.description ? html`<p class="desc">${this.description}</p>` : nothing}
            </div>`
          : nothing}
      </slot>
      <div part="content"><slot></slot></div>
      ${this.hasFooter ? html`<div class="footer" part="footer"><slot name="footer"></slot></div>` : html`<slot name="footer" hidden></slot>`}
    </article>`;
  }
}
define('ds-card', DsCard);
declare global {
  interface HTMLElementTagNameMap {
    'ds-card': DsCard;
  }
}
