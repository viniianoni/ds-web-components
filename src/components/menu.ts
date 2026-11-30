import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define, emit, uid } from '../internal/define.js';
import './icon.js';

/**
 * Menu item (Figma: Menu Item).
 * @tag ds-menu-item
 * @slot - Label.
 * @slot start - Icon (Figma: Icon / Has Icon).
 * @csspart base - Row.
 * @csspart shortcut - Shortcut text.
 */
export class DsMenuItem extends LitElement {
  static override properties: PropertyDeclarations = {
    value: {},
    tone: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    shortcut: {},
    icon: {},
  };
  declare value: string;
  declare tone: 'default' | 'destructive';
  declare disabled: boolean;
  declare shortcut: string;
  declare icon: string;
  static override styles = [
    base,
    css`
      :host {
        display: block;
        outline: none;
      }
      .base {
        display: flex;
        align-items: center;
        gap: 8px;
        height: var(--size-control-sm);
        padding-inline: 8px;
        border-radius: var(--radius-sm);
        font: var(--type-body-sm);
        color: var(--foreground);
        cursor: pointer;
        user-select: none;
      }
      .icon {
        color: var(--icon-muted);
        display: inline-flex;
      }
      .label {
        flex: 1;
      }
      .shortcut {
        font: var(--type-mono-sm);
        color: var(--muted-foreground);
      }
      :host(:focus) .base,
      :host(:hover) .base {
        background: var(--muted);
      }
      :host(:focus-visible) .base {
        box-shadow: inset 0 0 0 2px var(--ring);
      }
      :host([tone='destructive']) .base,
      :host([tone='destructive']) .icon {
        color: var(--danger-foreground);
      }
      :host([tone='destructive']:focus) .base,
      :host([tone='destructive']:hover) .base {
        background: var(--danger-subtle);
      }
      :host([disabled]) {
        opacity: 0.5;
        pointer-events: none;
      }
    `,
  ];
  constructor() {
    super();
    this.value = '';
    this.tone = 'default';
    this.disabled = false;
    this.shortcut = '';
    this.icon = '';
  }
  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'menuitem');
    this.tabIndex = -1;
  }
  override updated() {
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
    if (this.shortcut) this.setAttribute('aria-keyshortcuts', this.shortcut.replace(/\s+/g, '+').replace('Ctrl', 'Control'));
  }
  override render() {
    return html`<div class="base" part="base">
      <span class="icon"><slot name="start">${this.icon ? html`<ds-icon name=${this.icon} size="16"></ds-icon>` : nothing}</slot></span>
      <span class="label"><slot></slot></span>
      ${this.shortcut ? html`<span class="shortcut" part="shortcut" aria-hidden="true">${this.shortcut}</span>` : nothing}
    </div>`;
  }
}

/**
 * Group label inside a menu.
 * @tag ds-menu-label
 */
export class DsMenuLabel extends LitElement {
  static override styles = css`
    :host {
      display: block;
      padding: 6px 8px;
      font: var(--type-label-xs);
      color: var(--muted-foreground);
    }
  `;
  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'presentation');
  }
  override render() {
    return html`<slot></slot>`;
  }
}

type Trigger = HTMLElement & { expanded?: string; haspopup?: string };

/**
 * Dropdown menu (Figma: Menu). The panel uses the Popover API (top layer, light dismiss).
 *
 * @tag ds-menu
 * @slot trigger - The element that opens the menu (usually ds-button or ds-icon-button).
 * @slot - ds-menu-item, ds-menu-label and ds-divider elements.
 * @event ds-select - detail: { value, item }. Cancel it to keep the menu open.
 * @event ds-open
 * @event ds-close
 * @csspart panel - The popover panel.
 */
export class DsMenu extends LitElement {
  static override properties: PropertyDeclarations = {
    open: { type: Boolean, reflect: true },
    placement: {},
    label: {},
  };
  declare open: boolean;
  declare placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  declare label: string;

  static override styles = [
    base,
    css`
      :host {
        display: inline-block;
      }
      .panel {
        position: fixed;
        inset: auto;
        margin: 0;
        min-width: 200px;
        padding: 4px;
        border: 1px solid var(--border-subtle);
        border-radius: var(--radius-lg);
        background: var(--popover);
        color: var(--foreground);
        box-shadow: var(--shadow-lg);
      }
      ::slotted(ds-divider) {
        margin: 4px 0;
      }
    `,
  ];
  private panelId = uid('menu');

  constructor() {
    super();
    this.open = false;
    this.placement = 'bottom-start';
    this.label = '';
  }

  private get trigger(): Trigger | null {
    return this.querySelector('[slot=trigger]');
  }
  private get panel(): HTMLElement | null {
    return this.renderRoot.querySelector('.panel');
  }
  private get items(): DsMenuItem[] {
    return [...this.querySelectorAll<DsMenuItem>('ds-menu-item')].filter((i) => !i.disabled);
  }

  override firstUpdated() {
    const t = this.trigger;
    if (!t) return;
    if ('haspopup' in t) t.haspopup = 'menu';
    else t.setAttribute('aria-haspopup', 'menu');
    this.syncTrigger();
    t.addEventListener('click', () => (this.open ? this.hide() : this.show()));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        this.show(e.key === 'ArrowUp' ? 'last' : 'first');
      }
    });
  }

  private syncTrigger() {
    const t = this.trigger;
    if (!t) return;
    if ('expanded' in t) t.expanded = String(this.open);
    else t.setAttribute('aria-expanded', String(this.open));
  }

  show(focus: 'first' | 'last' = 'first') {
    const panel = this.panel;
    if (!panel || this.open) return;
    panel.showPopover();
    this.open = true;
    this.position();
    requestAnimationFrame(() => {
      const items = this.items;
      (focus === 'first' ? items[0] : items[items.length - 1])?.focus();
    });
    emit(this, 'ds-open');
  }

  hide(returnFocus = true) {
    const panel = this.panel;
    if (!panel || !this.open) return;
    try {
      panel.hidePopover();
    } catch {
      /* already closed */
    }
    this.open = false;
    if (returnFocus) this.trigger?.focus();
    emit(this, 'ds-close');
  }

  private position() {
    const t = this.trigger, p = this.panel;
    if (!t || !p) return;
    const r = t.getBoundingClientRect();
    const pr = p.getBoundingClientRect();
    const top = this.placement.startsWith('top') ? r.top - pr.height - 4 : r.bottom + 4;
    const left = this.placement.endsWith('end') ? r.right - pr.width : r.left;
    p.style.top = `${Math.max(8, Math.min(top, innerHeight - pr.height - 8))}px`;
    p.style.left = `${Math.max(8, Math.min(left, innerWidth - pr.width - 8))}px`;
  }

  private onToggle(e: ToggleEvent) {
    if (e.newState === 'closed' && this.open) {
      this.open = false;
      emit(this, 'ds-close');
    }
  }

  private onKeyDown(e: KeyboardEvent) {
    const items = this.items;
    const i = items.indexOf(e.target as DsMenuItem);
    const move = (n: number) => items[(n + items.length) % items.length]?.focus();
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        move(i + 1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        move(i - 1);
        break;
      case 'Home':
        e.preventDefault();
        move(0);
        break;
      case 'End':
        e.preventDefault();
        move(items.length - 1);
        break;
      case 'Escape':
        e.preventDefault();
        this.hide();
        break;
      case 'Tab':
        this.hide(false);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (i >= 0) this.activate(items[i]);
        break;
      default:
        if (e.key.length === 1) {
          const match = items.find((it, idx) => idx > i && it.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase())) ??
            items.find((it) => it.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()));
          match?.focus();
        }
    }
  }

  private activate(item: DsMenuItem) {
    if (item.disabled) return;
    if (emit(this, 'ds-select', { value: item.value || item.textContent?.trim(), item }, { cancelable: true })) this.hide();
  }

  protected override updated() {
    this.syncTrigger();
  }

  override render() {
    return html`<slot name="trigger"></slot>
      <div
        class="panel"
        part="panel"
        id=${this.panelId}
        popover="auto"
        role="menu"
        aria-label=${this.label || nothing}
        @toggle=${this.onToggle}
        @keydown=${this.onKeyDown}
        @click=${(e: Event) => {
          const item = (e.target as Element).closest('ds-menu-item');
          if (item) this.activate(item as DsMenuItem);
        }}
      >
        <slot></slot>
      </div>`;
  }
}
define('ds-menu-item', DsMenuItem);
define('ds-menu-label', DsMenuLabel);
define('ds-menu', DsMenu);
declare global {
  interface HTMLElementTagNameMap {
    'ds-menu-item': DsMenuItem;
    'ds-menu-label': DsMenuLabel;
    'ds-menu': DsMenu;
  }
}
