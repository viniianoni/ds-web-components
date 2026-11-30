import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base, focusRing } from '../internal/styles.js';
import { define, emit } from '../internal/define.js';
import './icon.js';
import './button.js';

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: 'default' | 'success' | 'danger';
  /** ms; 0 = persistent. Toasts with an action never auto-dismiss. */
  duration?: number;
  action?: { label: string; onClick: () => void };
}

const ICON = { default: '', success: 'check-circle', danger: 'alert-circle' } as const;

/**
 * Toast (Figma: Toast). Created through `toast()`; rendered inside <ds-toaster>.
 *
 * @tag ds-toast
 * @event ds-toast-close - When the toast closes.
 * @event ds-toast-action - When the action button is pressed.
 * @csspart base - Card.
 */
export class DsToast extends LitElement {
  static override properties: PropertyDeclarations = {
    heading: {},
    description: {},
    tone: { reflect: true },
    duration: { type: Number },
    actionLabel: { attribute: 'action-label' },
  };
  declare heading: string;
  declare description: string;
  declare tone: 'default' | 'success' | 'danger';
  declare duration: number;
  declare actionLabel: string;
  onAction?: () => void;

  static override styles = [
    base,
    focusRing,
    css`
      :host {
        display: block;
        animation: in 180ms ease-out;
      }
      @keyframes in {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
      }
      .base {
        display: flex;
        gap: 12px;
        width: min(380px, calc(100vw - 32px));
        padding: 16px;
        border-radius: var(--radius-lg);
        background: var(--popover);
        border: 1px solid var(--border-subtle);
        box-shadow: var(--shadow-lg);
      }
      .content {
        flex: 1;
        display: grid;
        gap: 2px;
      }
      .title {
        font: var(--type-label-md);
      }
      .desc {
        font: var(--type-body-sm);
        color: var(--muted-foreground);
      }
      :host([tone='success']) .icon {
        color: var(--success-foreground);
      }
      :host([tone='danger']) .icon {
        color: var(--danger-foreground);
      }
      .close {
        all: unset;
        align-self: flex-start;
        display: inline-flex;
        color: var(--icon-muted);
        cursor: pointer;
        border-radius: 4px;
      }
    `,
  ];
  private timer?: number;

  constructor() {
    super();
    this.heading = '';
    this.description = '';
    this.tone = 'default';
    this.duration = 5000;
    this.actionLabel = '';
  }

  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', this.tone === 'danger' ? 'alert' : 'status');
    this.addEventListener('mouseenter', this.pause);
    this.addEventListener('focusin', this.pause);
    this.addEventListener('mouseleave', this.start);
    this.addEventListener('focusout', this.start);
    this.addEventListener('keydown', (e) => e.key === 'Escape' && this.close());
    this.start();
  }

  private pause = () => clearTimeout(this.timer);
  private start = () => {
    clearTimeout(this.timer);
    if (this.duration > 0 && !this.actionLabel) this.timer = window.setTimeout(() => this.close(), this.duration);
  };

  close() {
    clearTimeout(this.timer);
    emit(this, 'ds-toast-close');
    this.remove();
  }

  override render() {
    const icon = ICON[this.tone];
    return html`<div class="base" part="base">
      ${icon ? html`<ds-icon class="icon" name=${icon} size="20"></ds-icon>` : nothing}
      <div class="content">
        <span class="title">${this.heading}</span>
        ${this.description ? html`<span class="desc">${this.description}</span>` : nothing}
      </div>
      ${this.actionLabel
        ? html`<ds-button
            variant="outline"
            size="sm"
            @click=${() => {
              emit(this, 'ds-toast-action');
              this.onAction?.();
              this.close();
            }}
            >${this.actionLabel}</ds-button
          >`
        : nothing}
      <button class="close focus-ring" aria-label="Close notification" @click=${() => this.close()}><ds-icon name="x" size="16"></ds-icon></button>
    </div>`;
  }
}

/**
 * Toast region. Place once per page (or let `toast()` create it). F8 moves focus into it.
 *
 * @tag ds-toaster
 * @csspart base - The <ol> stack.
 */
export class DsToaster extends LitElement {
  static override properties: PropertyDeclarations = { placement: { reflect: true } };
  declare placement: 'bottom-end' | 'top-end' | 'bottom-center';
  static override styles = css`
    :host {
      position: fixed;
      z-index: 1000;
      inset-block-end: 16px;
      inset-inline-end: 16px;
      display: block;
    }
    :host([placement='top-end']) {
      inset-block: 16px auto;
    }
    :host([placement='bottom-center']) {
      inset-inline: 0;
      display: flex;
      justify-content: center;
    }
    ol {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column-reverse;
      gap: 8px;
    }
  `;
  constructor() {
    super();
    this.placement = 'bottom-end';
  }
  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', 'Notifications (F8)');
    this.tabIndex = -1;
    window.addEventListener('keydown', this.onKey);
  }
  override disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.onKey);
  }
  private onKey = (e: KeyboardEvent) => {
    if (e.key === 'F8') {
      e.preventDefault();
      (this.querySelector('ds-toast') as HTMLElement | null)?.focus();
      this.focus();
    }
  };
  add(opts: ToastOptions): DsToast {
    const t = document.createElement('ds-toast');
    t.heading = opts.title;
    t.description = opts.description ?? '';
    t.tone = opts.tone ?? 'default';
    t.duration = opts.duration ?? 5000;
    if (opts.action) {
      t.actionLabel = opts.action.label;
      t.onAction = opts.action.onClick;
    }
    this.append(t);
    // keep at most 3
    const all = this.querySelectorAll('ds-toast');
    if (all.length > 3) (all[0] as DsToast).close();
    return t;
  }
  override render() {
    return html`<ol part="base"><slot></slot></ol>`;
  }
}

/** Imperative API: `toast({ title: 'Saved', tone: 'success' })`. */
export function toast(opts: ToastOptions): DsToast {
  let host = document.querySelector('ds-toaster');
  if (!host) {
    host = document.createElement('ds-toaster');
    document.body.append(host);
  }
  return host.add(opts);
}

define('ds-toast', DsToast);
define('ds-toaster', DsToaster);
declare global {
  interface HTMLElementTagNameMap {
    'ds-toast': DsToast;
    'ds-toaster': DsToaster;
  }
}
