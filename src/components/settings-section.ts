import { LitElement, css, html, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define, uid } from '../internal/define.js';

/**
 * Two-column settings section (Figma: Settings Form). Intro on the left, content (usually a ds-card
 * holding ds-field controls inside a <form>) on the right. Stacks below 768px.
 *
 * @tag ds-settings-section
 * @slot - Content.
 * @csspart base - <section>.
 * @csspart intro - Heading + description column.
 */
export class DsSettingsSection extends LitElement {
  static override properties: PropertyDeclarations = { heading: {}, description: {} };
  declare heading: string;
  declare description: string;
  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      section {
        display: grid;
        grid-template-columns: 300px 1fr;
        gap: 48px;
      }
      h2 {
        margin: 0 0 6px;
        font: var(--type-heading-h5);
      }
      p {
        margin: 0;
        font: var(--type-body-sm);
        color: var(--muted-foreground);
      }
      @media (max-width: 767px) {
        section {
          grid-template-columns: 1fr;
          gap: 16px;
        }
      }
    `,
  ];
  private hId = uid('settings');
  constructor() {
    super();
    this.heading = '';
    this.description = '';
  }
  override render() {
    return html`<section part="base" aria-labelledby=${this.hId}>
      <div part="intro"><h2 id=${this.hId}>${this.heading}</h2><p>${this.description}</p></div>
      <div><slot></slot></div>
    </section>`;
  }
}
define('ds-settings-section', DsSettingsSection);
declare global {
  interface HTMLElementTagNameMap {
    'ds-settings-section': DsSettingsSection;
  }
}
