import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define } from '../internal/define.js';

export type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

/**
 * Badge (Figma: Badge). Presentational; state must also be conveyed by its text.
 *
 * @tag ds-badge
 * @slot - Label.
 * @csspart base - The pill.
 * @csspart dot - Status dot.
 */
export class DsBadge extends LitElement {
  static override properties: PropertyDeclarations = {
    tone: { reflect: true },
    appearance: { reflect: true },
    dot: { type: Boolean, reflect: true },
  };
  declare tone: Tone;
  declare appearance: 'subtle' | 'solid' | 'outline';
  declare dot: boolean;

  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
        vertical-align: middle;
        --_subtle: var(--muted);
        --_fg: var(--text-secondary);
        --_solid: var(--bg-inverse);
        --_solid-fg: var(--text-inverse);
        --_border: var(--border);
        --_outline-fg: var(--foreground);
      }
      :host([tone='accent']) {
        --_subtle: var(--accent);
        --_fg: var(--accent-foreground);
        --_solid: var(--primary);
        --_solid-fg: var(--primary-foreground);
        --_border: var(--accent-foreground);
        --_outline-fg: var(--accent-foreground);
      }
      :host([tone='success']) {
        --_subtle: var(--success-subtle);
        --_fg: var(--success-foreground);
        --_solid: var(--success-solid);
        --_solid-fg: var(--success-solid-foreground);
        --_border: var(--success-border);
        --_outline-fg: var(--success-foreground);
      }
      :host([tone='warning']) {
        --_subtle: var(--warning-subtle);
        --_fg: var(--warning-foreground);
        --_solid: var(--warning-solid);
        --_solid-fg: var(--warning-solid-foreground);
        --_border: var(--warning-border);
        --_outline-fg: var(--warning-foreground);
      }
      :host([tone='danger']) {
        --_subtle: var(--danger-subtle);
        --_fg: var(--danger-foreground);
        --_solid: var(--destructive);
        --_solid-fg: var(--danger-solid-foreground);
        --_border: var(--danger-border);
        --_outline-fg: var(--danger-foreground);
      }
      :host([tone='info']) {
        --_subtle: var(--info-subtle);
        --_fg: var(--info-foreground);
        --_solid: var(--info-solid);
        --_solid-fg: var(--info-solid-foreground);
        --_border: var(--info-border);
        --_outline-fg: var(--info-foreground);
      }
      .base {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 8px;
        border-radius: var(--radius-badge);
        font: var(--type-label-xs);
        white-space: nowrap;
        background: var(--_subtle);
        color: var(--_fg);
        border: 1px solid transparent;
      }
      :host([appearance='solid']) .base {
        background: var(--_solid);
        color: var(--_solid-fg);
      }
      :host([appearance='outline']) .base {
        background: transparent;
        color: var(--_outline-fg);
        border-color: var(--_border);
      }
      .dot {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: currentColor;
      }
    `,
  ];

  constructor() {
    super();
    this.tone = 'neutral';
    this.appearance = 'subtle';
    this.dot = false;
  }

  override render() {
    return html`<span class="base" part="base">${this.dot ? html`<span class="dot" part="dot" aria-hidden="true"></span>` : nothing}<slot></slot></span>`;
  }
}
define('ds-badge', DsBadge);
declare global {
  interface HTMLElementTagNameMap {
    'ds-badge': DsBadge;
  }
}
