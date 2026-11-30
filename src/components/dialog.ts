import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base, focusRing } from '../internal/styles.js';
import { define, emit, uid } from '../internal/define.js';
import './icon.js';

/**
 * Dialog (Figma: Dialog Type=Modal | Drawer). Native <dialog> opened with showModal(): top layer,
 * inert background, focus trap, Esc to close and focus restore are all native.
 *
 * @tag ds-dialog
 * @slot - Body.
 * @slot footer - Actions.
 * @event ds-open
 * @event ds-close - detail: { returnValue }.
 * @event ds-request-close - Cancelable; fired on Esc, backdrop click or the close button.
 * @csspart panel - The <dialog>.
 * @csspart header - Header.
 * @csspart title - Title.
 * @csspart body - Body.
 * @csspart footer - Footer.
 */
export class DsDialog extends LitElement {
  static override properties: PropertyDeclarations = {
    open: { type: Boolean, reflect: true },
    variant: { reflect: true },
    heading: {},
    description: {},
    dismissible: { type: Boolean },
    alert: { type: Boolean },
  };
  declare open: boolean;
  declare variant: 'modal' | 'drawer';
  declare heading: string;
  declare description: string;
  declare dismissible: boolean;
  /** Use role="alertdialog" (destructive confirmations). */
  declare alert: boolean;
  returnValue = '';

  static override styles = [
    base,
    focusRing,
    css`
      dialog {
        width: min(480px, calc(100vw - 32px));
        max-height: calc(100dvh - 32px);
        padding: var(--space-inset-overlay);
        border: 1px solid var(--border-subtle);
        border-radius: var(--radius-overlay);
        background: var(--popover);
        color: var(--foreground);
        box-shadow: var(--shadow-xl);
        display: none;
        flex-direction: column;
        gap: 20px;
      }
      dialog[open] {
        display: flex;
        animation: pop 160ms ease-out;
      }
      dialog::backdrop {
        background: var(--bg-scrim);
      }
      :host([variant='drawer']) dialog {
        margin: 0 0 0 auto;
        height: 100dvh;
        max-height: 100dvh;
        width: min(420px, 100vw);
        border-radius: var(--radius-overlay) 0 0 var(--radius-overlay);
        animation-name: slide;
      }
      @keyframes pop {
        from {
          opacity: 0;
          transform: scale(0.97);
        }
      }
      @keyframes slide {
        from {
          transform: translateX(24px);
          opacity: 0;
        }
      }
      .header {
        display: flex;
        gap: 12px;
        align-items: flex-start;
      }
      .titles {
        flex: 1;
        display: grid;
        gap: 4px;
      }
      h2 {
        margin: 0;
        font: var(--type-heading-h4);
      }
      .desc {
        margin: 0;
        font: var(--type-body-sm);
        color: var(--muted-foreground);
      }
      .body {
        display: flex;
        flex-direction: column;
        gap: var(--space-stack);
        overflow-y: auto;
      }
      :host([variant='drawer']) .body {
        flex: 1;
      }
      .footer {
        display: flex;
        justify-content: flex-end;
        gap: var(--space-control-gap);
        flex-wrap: wrap;
      }
      .close {
        all: unset;
        display: inline-grid;
        place-items: center;
        width: var(--size-control-sm);
        height: var(--size-control-sm);
        border-radius: var(--radius);
        color: var(--foreground);
        cursor: pointer;
      }
      .close:hover {
        background: var(--muted);
      }
    `,
  ];
  private titleId = uid('dlg-title');
  private descId = uid('dlg-desc');

  constructor() {
    super();
    this.open = false;
    this.variant = 'modal';
    this.heading = '';
    this.description = '';
    this.dismissible = true;
    this.alert = false;
  }

  private get dialog(): HTMLDialogElement | null {
    return this.renderRoot?.querySelector('dialog') ?? null;
  }

  show() {
    this.open = true;
  }
  close(returnValue = '') {
    this.returnValue = returnValue;
    this.open = false;
  }

  protected override updated(changed: Map<PropertyKey, unknown>) {
    const d = this.dialog;
    if (!d || !changed.has('open')) return;
    if (this.open && !d.open) {
      d.showModal();
      emit(this, 'ds-open');
    } else if (!this.open && d.open) {
      d.close(this.returnValue);
    }
  }

  private requestClose(source: string) {
    if (!this.dismissible && source !== 'button') return;
    if (emit(this, 'ds-request-close', { source }, { cancelable: true })) this.close();
  }

  private onNativeClose() {
    if (this.open) this.open = false;
    emit(this, 'ds-close', { returnValue: this.returnValue });
  }

  override render() {
    return html`<dialog
      part="panel"
      role=${this.alert ? 'alertdialog' : nothing}
      aria-labelledby=${this.titleId}
      aria-describedby=${this.description ? this.descId : nothing}
      @cancel=${(e: Event) => {
        e.preventDefault();
        this.requestClose('escape');
      }}
      @close=${this.onNativeClose}
      @click=${(e: MouseEvent) => {
        if (e.target === this.dialog) this.requestClose('backdrop');
      }}
    >
      <div class="header" part="header">
        <div class="titles">
          <h2 id=${this.titleId} part="title">${this.heading}</h2>
          ${this.description ? html`<p class="desc" id=${this.descId}>${this.description}</p>` : nothing}
        </div>
        <button class="close focus-ring" aria-label="Close" @click=${() => this.requestClose('button')}><ds-icon name="x" size="16"></ds-icon></button>
      </div>
      <div class="body" part="body"><slot></slot></div>
      <div class="footer" part="footer"><slot name="footer"></slot></div>
    </dialog>`;
  }
}
define('ds-dialog', DsDialog);
declare global {
  interface HTMLElementTagNameMap {
    'ds-dialog': DsDialog;
  }
}
