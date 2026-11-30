import { LitElement, css, html, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define } from '../internal/define.js';

/**
 * Tooltip (Figma: Tooltip). Wrap the trigger. Shows on hover and focus after a delay, dismisses on Esc
 * (WCAG 1.4.13) and stays open while hovered. Supplementary only: icon buttons still need their own label.
 *
 * @tag ds-tooltip
 * @slot - The trigger.
 * @csspart tooltip - The bubble.
 */
export class DsTooltip extends LitElement {
  static override properties: PropertyDeclarations = {
    content: {},
    placement: { reflect: true },
    delay: { type: Number },
    visible: { state: true },
  };
  declare content: string;
  declare placement: 'top' | 'bottom';
  declare delay: number;
  declare visible: boolean;

  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
        position: relative;
      }
      .tip {
        position: fixed;
        inset: auto;
        margin: 0;
        border: 0;
        padding: 5px 8px;
        border-radius: var(--radius-sm);
        background: var(--bg-inverse);
        color: var(--text-inverse);
        font: var(--type-label-xs);
        max-width: 240px;
        pointer-events: auto;
      }
    `,
  ];
  private timer?: number;

  constructor() {
    super();
    this.content = '';
    this.placement = 'top';
    this.delay = 300;
    this.visible = false;
  }

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('pointerenter', this.schedule);
    this.addEventListener('pointerleave', this.hide);
    this.addEventListener('focusin', this.schedule);
    this.addEventListener('focusout', this.hide);
    this.addEventListener('keydown', this.onKey);
  }

  private get tip() {
    return this.renderRoot.querySelector<HTMLElement>('.tip');
  }

  private schedule = () => {
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.show(), this.delay);
  };

  private show() {
    const tip = this.tip;
    if (!tip || !this.content) return;
    tip.showPopover();
    this.visible = true;
    const r = this.getBoundingClientRect(), tr = tip.getBoundingClientRect();
    const top = this.placement === 'bottom' ? r.bottom + 6 : r.top - tr.height - 6;
    tip.style.top = `${Math.max(4, top)}px`;
    tip.style.left = `${Math.max(4, Math.min(r.left + r.width / 2 - tr.width / 2, innerWidth - tr.width - 4))}px`;
  }

  private hide = () => {
    clearTimeout(this.timer);
    if (!this.visible) return;
    try {
      this.tip?.hidePopover();
    } catch {
      /* noop */
    }
    this.visible = false;
  };

  private onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.visible) {
      e.stopPropagation();
      this.hide();
    }
  };

  override render() {
    return html`<slot></slot><div class="tip" part="tooltip" role="tooltip" popover="manual">${this.content}</div>`;
  }
}
define('ds-tooltip', DsTooltip);
declare global {
  interface HTMLElementTagNameMap {
    'ds-tooltip': DsTooltip;
  }
}
