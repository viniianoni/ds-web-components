import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { live } from 'lit/directives/live.js';
import { base } from '../internal/styles.js';
import { define, emit } from '../internal/define.js';
import './icon.js';
import './text.js';

const isMac = () => /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent);

/**
 * Global search bar (Figma: Search Bar). <search> landmark with a keyboard shortcut.
 *
 * @tag ds-search
 * @event ds-search - Debounced (200ms) query. detail: { query }.
 * @event ds-submit - Enter pressed. detail: { query }.
 * @csspart base - Field wrapper.
 * @csspart input - Native input.
 * @csspart shortcut - ds-kbd hint.
 */
export class DsSearch extends LitElement {
  static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static override properties: PropertyDeclarations = {
    placeholder: {},
    value: {},
    shortcut: {},
    label: {},
  };
  declare placeholder: string;
  declare value: string;
  /** "k" binds Ctrl/⌘+K. Empty disables the shortcut. */
  declare shortcut: string;
  declare label: string;

  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      search {
        display: block;
      }
      .base {
        display: flex;
        align-items: center;
        gap: var(--space-control-gap);
        height: var(--size-control-md);
        padding-inline: var(--space-control-x) 6px;
        border-radius: var(--radius-field);
        background: var(--muted);
        border: 1px solid var(--border-subtle);
        color: var(--icon-muted);
        transition: background-color 120ms;
      }
      .base:focus-within {
        background: var(--card);
        border-color: var(--border-strong);
      }
      .base:has(:focus-visible) {
        box-shadow: var(--focus-ring);
      }
      input {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: 0;
        background: transparent;
        font: var(--type-body-md);
        color: var(--foreground);
      }
      input::placeholder {
        color: var(--muted-foreground);
      }
      input::-webkit-search-cancel-button {
        display: none;
      }
    `,
  ];
  private timer?: number;

  constructor() {
    super();
    this.placeholder = 'Search…';
    this.value = '';
    this.shortcut = 'k';
    this.label = 'Search';
  }

  override connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this.onGlobalKey);
  }
  override disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.onGlobalKey);
  }

  private onGlobalKey = (e: KeyboardEvent) => {
    if (!this.shortcut || e.key.toLowerCase() !== this.shortcut || !(e.metaKey || e.ctrlKey)) return;
    const active = e.composedPath()[0] as HTMLElement;
    if (active !== this && active?.isContentEditable) return;
    e.preventDefault();
    this.shadowRoot?.querySelector('input')?.focus();
  };

  private onInput(e: Event) {
    this.value = (e.target as HTMLInputElement).value;
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => emit(this, 'ds-search', { query: this.value }), 200);
  }

  override render() {
    const mod = isMac() ? '⌘' : 'Ctrl';
    return html`<search>
      <div class="base" part="base">
        <ds-icon name="search" size="16"></ds-icon>
        <input
          part="input"
          type="search"
          aria-label=${this.label}
          placeholder=${this.placeholder}
          .value=${live(this.value)}
          aria-keyshortcuts=${this.shortcut ? `Control+${this.shortcut.toUpperCase()} Meta+${this.shortcut.toUpperCase()}` : nothing}
          @input=${this.onInput}
          @keydown=${(e: KeyboardEvent) => {
            if (e.key === 'Enter') emit(this, 'ds-submit', { query: this.value });
            if (e.key === 'Escape') this.value = '';
          }}
        />
        ${this.shortcut ? html`<ds-kbd part="shortcut" aria-hidden="true">${mod} ${this.shortcut.toUpperCase()}</ds-kbd>` : nothing}
      </div>
    </search>`;
  }
}
define('ds-search', DsSearch);
declare global {
  interface HTMLElementTagNameMap {
    'ds-search': DsSearch;
  }
}
