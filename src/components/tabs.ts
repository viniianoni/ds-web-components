import { LitElement, css, html, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define, emit, uid } from '../internal/define.js';

/**
 * Tab (Figma: Tab). Used inside ds-tabs.
 * @tag ds-tab
 * @slot - Label.
 * @csspart base - Tab body.
 */
export class DsTab extends LitElement {
  static override properties: PropertyDeclarations = {
    value: { reflect: true },
    selected: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };
  declare value: string;
  declare selected: boolean;
  declare disabled: boolean;
  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
        outline: none;
        cursor: pointer;
      }
      .base {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 10px 2px;
        font: var(--type-label-md);
        color: var(--muted-foreground);
        border-bottom: 2px solid transparent;
        border-radius: 2px;
        white-space: nowrap;
      }
      :host(:hover) .base,
      :host([selected]) .base {
        color: var(--foreground);
      }
      :host([selected]) .base {
        border-bottom-color: var(--primary);
      }
      :host(:focus-visible) .base {
        box-shadow: var(--focus-ring);
      }
      :host([disabled]) {
        opacity: 0.5;
        cursor: not-allowed;
      }
      :host([data-appearance='segmented']) .base {
        color: var(--text-secondary);
        padding: 5px 12px;
        font: var(--type-label-sm);
        border: 0;
        border-radius: var(--radius-sm);
        width: 100%;
        justify-content: center;
      }
      :host([data-appearance='segmented'][selected]) .base {
        background: var(--card);
        box-shadow: var(--shadow-xs);
      }
      :host([data-appearance='segmented']:focus-visible) .base {
        box-shadow: var(--focus-ring);
      }
    `,
  ];
  constructor() {
    super();
    this.value = '';
    this.selected = false;
    this.disabled = false;
  }
  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'tab');
    if (!this.slot) this.slot = 'tab';
    if (!this.id) this.id = uid('tab');
  }
  override updated() {
    this.setAttribute('aria-selected', String(this.selected));
    if (this.disabled) this.setAttribute('aria-disabled', 'true');
    else this.removeAttribute('aria-disabled');
    this.tabIndex = this.selected ? 0 : -1;
  }
  override render() {
    return html`<span class="base" part="base"><slot></slot></span>`;
  }
}

/**
 * Tab panel. `value` matches a ds-tab.
 * @tag ds-tab-panel
 * @slot - Panel content.
 */
export class DsTabPanel extends LitElement {
  static override properties: PropertyDeclarations = { value: { reflect: true } };
  declare value: string;
  static override styles = css`
    :host {
      display: block;
      outline: none;
    }
    :host([hidden]) {
      display: none;
    }
    :host(:focus-visible) {
      box-shadow: var(--focus-ring);
      border-radius: var(--radius-sm);
    }
  `;
  constructor() {
    super();
    this.value = '';
  }
  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'tabpanel');
    this.tabIndex = 0;
    if (!this.id) this.id = uid('panel');
  }
  override render() {
    return html`<slot></slot>`;
  }
}

/**
 * Tabs (Figma: Tabs). Manages selection, roving tabindex and tab/panel wiring.
 *
 * @tag ds-tabs
 * @slot tab - ds-tab elements.
 * @slot - ds-tab-panel elements.
 * @event ds-tab-change - detail: { value }.
 * @csspart tablist - The tablist.
 */
export class DsTabs extends LitElement {
  static override properties: PropertyDeclarations = {
    value: { reflect: true },
    appearance: { reflect: true },
    activation: {},
    label: {},
  };
  declare value: string;
  declare appearance: 'underline' | 'segmented';
  declare activation: 'auto' | 'manual';
  declare label: string;

  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      .tablist {
        display: flex;
        gap: 24px;
        border-bottom: 1px solid var(--border-subtle);
        margin-bottom: 16px;
        overflow-x: auto;
      }
      :host([appearance='segmented']) .tablist {
        display: inline-flex;
        gap: 2px;
        padding: 3px;
        background: var(--muted);
        border-radius: var(--radius);
        border: 0;
      }
      :host([appearance='segmented'][data-fill]) .tablist {
        display: flex;
      }
      :host([appearance='segmented']) ::slotted(ds-tab) {
        flex: 1;
      }
    `,
  ];

  constructor() {
    super();
    this.value = '';
    this.appearance = 'underline';
    this.activation = 'auto';
    this.label = '';
  }

  private get tabs(): DsTab[] {
    return [...this.querySelectorAll<DsTab>(':scope > ds-tab')];
  }
  private get panels(): DsTabPanel[] {
    return [...this.querySelectorAll<DsTabPanel>(':scope > ds-tab-panel')];
  }

  private sync() {
    const tabs = this.tabs;
    if (!this.value && tabs[0]) this.value = tabs.find((t) => !t.disabled)?.value ?? '';
    for (const t of tabs) {
      t.selected = t.value === this.value;
      t.setAttribute('data-appearance', this.appearance);
      const panel = this.panels.find((p) => p.value === t.value);
      if (panel) {
        t.setAttribute('aria-controls', panel.id);
        panel.setAttribute('aria-labelledby', t.id);
        panel.hidden = t.value !== this.value;
      }
    }
  }

  override updated() {
    this.sync();
  }

  private select(t: DsTab, focus = true) {
    if (t.disabled) return;
    if (focus) t.focus();
    if (t.value !== this.value) {
      this.value = t.value;
      emit(this, 'ds-tab-change', { value: this.value });
    }
  }

  private onKeyDown(e: KeyboardEvent) {
    const tabs = this.tabs.filter((t) => !t.disabled);
    const i = tabs.indexOf(e.target as DsTab);
    if (i < 0) return;
    let next: DsTab | undefined;
    if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
    else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === 'Home') next = tabs[0];
    else if (e.key === 'End') next = tabs[tabs.length - 1];
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.select(tabs[i]);
      return;
    }
    if (next) {
      e.preventDefault();
      if (this.activation === 'auto') this.select(next);
      else next.focus();
    }
  }

  override render() {
    return html`<div
        class="tablist"
        part="tablist"
        role="tablist"
        aria-label=${this.label || 'Tabs'}
        @click=${(e: Event) => {
          const t = (e.target as Element).closest('ds-tab');
          if (t) this.select(t as DsTab);
        }}
        @keydown=${this.onKeyDown}
      >
        <slot name="tab" @slotchange=${() => this.sync()}></slot>
      </div>
      <slot @slotchange=${() => this.sync()}></slot>`;
  }
}
define('ds-tab', DsTab);
define('ds-tab-panel', DsTabPanel);
define('ds-tabs', DsTabs);
declare global {
  interface HTMLElementTagNameMap {
    'ds-tab': DsTab;
    'ds-tab-panel': DsTabPanel;
    'ds-tabs': DsTabs;
  }
}
