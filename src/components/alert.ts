import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base, focusRing } from '../internal/styles.js';
import { define, emit } from '../internal/define.js';
import './icon.js';

const ICON = { info: 'info', success: 'check-circle', warning: 'alert-triangle', danger: 'alert-circle' } as const;

/**
 * Alert banner (Figma: Alert). role="alert" for danger/warning, role="status" for info/success.
 * Set `static` for content present on page load (no live-region announcement).
 *
 * @tag ds-alert
 * @slot - Description.
 * @slot action - Action link/button (Figma: Has Action).
 * @slot icon - Overrides the tone icon.
 * @event ds-dismiss - Cancelable. Fired before the alert hides.
 * @csspart base - Banner.
 * @csspart heading - Title.
 * @csspart dismiss - Close button.
 */
export class DsAlert extends LitElement {
  static override properties: PropertyDeclarations = {
    tone: { reflect: true },
    heading: {},
    dismissible: { type: Boolean },
    isStatic: { type: Boolean, attribute: 'static' },
  };
  declare tone: keyof typeof ICON;
  declare heading: string;
  declare dismissible: boolean;
  declare isStatic: boolean;

  static override styles = [
    base,
    focusRing,
    css`
      :host {
        display: block;
        --_bg: var(--info-subtle);
        --_fg: var(--info-foreground);
        --_bd: var(--info-border);
      }
      :host([tone='success']) {
        --_bg: var(--success-subtle);
        --_fg: var(--success-foreground);
        --_bd: var(--success-border);
      }
      :host([tone='warning']) {
        --_bg: var(--warning-subtle);
        --_fg: var(--warning-foreground);
        --_bd: var(--warning-border);
      }
      :host([tone='danger']) {
        --_bg: var(--danger-subtle);
        --_fg: var(--danger-foreground);
        --_bd: var(--danger-border);
      }
      .base {
        display: flex;
        gap: 12px;
        padding: 14px 16px;
        border-radius: var(--radius-lg);
        background: var(--_bg);
        border: 1px solid color-mix(in oklab, var(--_bd) 50%, transparent);
      }
      .icon {
        color: var(--_fg);
        padding-top: 1px;
      }
      .content {
        flex: 1;
        display: grid;
        gap: 4px;
      }
      .heading {
        font: var(--type-label-md);
        color: var(--_fg);
        margin: 0;
      }
      .desc {
        font: var(--type-body-sm);
        color: var(--text-secondary);
      }
      ::slotted([slot='action']) {
        font: var(--type-label-sm);
        color: var(--_fg);
      }
      button {
        all: unset;
        align-self: flex-start;
        display: inline-flex;
        border-radius: 4px;
        color: var(--icon-muted);
        cursor: pointer;
      }
    `,
  ];

  constructor() {
    super();
    this.tone = 'info';
    this.heading = '';
    this.dismissible = false;
    this.isStatic = false;
  }

  private dismiss() {
    if (emit(this, 'ds-dismiss', undefined, { cancelable: true })) this.hidden = true;
  }

  override render() {
    const role = this.isStatic ? nothing : this.tone === 'danger' || this.tone === 'warning' ? 'alert' : 'status';
    return html`<div class="base" part="base" role=${role}>
      <span class="icon"><slot name="icon"><ds-icon name=${ICON[this.tone] ?? 'info'} size="20"></ds-icon></slot></span>
      <div class="content">
        ${this.heading ? html`<p class="heading" part="heading">${this.heading}</p>` : nothing}
        <div class="desc"><slot></slot></div>
        <slot name="action"></slot>
      </div>
      ${this.dismissible
        ? html`<button class="focus-ring" part="dismiss" aria-label="Dismiss" @click=${this.dismiss}><ds-icon name="x" size="16"></ds-icon></button>`
        : nothing}
    </div>`;
  }
}
define('ds-alert', DsAlert);
declare global {
  interface HTMLElementTagNameMap {
    'ds-alert': DsAlert;
  }
}
