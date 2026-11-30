import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base, focusRing } from '../internal/styles.js';
import { define } from '../internal/define.js';
import './feedback.js';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
export type ControlSize = 'sm' | 'md' | 'lg';

export const buttonStyles = css`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }
  .base {
    all: unset;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-control-gap);
    height: var(--size-control-md);
    padding-inline: var(--space-control-x);
    border-radius: var(--radius);
    border: 1px solid transparent;
    font: var(--type-label-md);
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    transition: background-color 120ms, border-color 120ms, box-shadow 120ms;
    --_bg: var(--primary);
    --_bg-hover: var(--accent-primary-hover);
    --_fg: var(--primary-foreground);
    background: var(--_bg);
    color: var(--_fg);
  }
  .base:hover {
    background: var(--_bg-hover);
  }
  :host([size='sm']) .base {
    height: var(--size-control-sm);
    font: var(--type-label-sm);
  }
  :host([size='lg']) .base {
    height: var(--size-control-lg);
    font: var(--type-label-lg);
  }
  :host([variant='secondary']) .base {
    --_bg: var(--muted);
    --_bg-hover: var(--bg-muted-hover);
    --_fg: var(--foreground);
  }
  :host([variant='outline']) .base {
    --_bg: var(--card);
    --_bg-hover: var(--muted);
    --_fg: var(--foreground);
    border-color: var(--border);
  }
  :host([variant='ghost']) .base {
    --_bg: transparent;
    --_bg-hover: var(--muted);
    --_fg: var(--foreground);
  }
  :host([variant='destructive']) .base {
    --_bg: var(--destructive);
    --_bg-hover: color-mix(in oklab, var(--destructive) 90%, black);
    --_fg: var(--danger-solid-foreground);
  }
  :host([disabled]) .base {
    opacity: 0.5;
    pointer-events: none;
    cursor: not-allowed;
  }
  :host([loading]) .base {
    pointer-events: none;
    cursor: progress;
  }
  ::slotted(ds-icon) {
    color: inherit;
  }
`;

/**
 * Button (Figma: Button). Renders a native <button>, or an <a> when `href` is set.
 * Form-associated: `type="submit"` / `"reset"` act on the surrounding form.
 *
 * @tag ds-button
 * @slot - Label.
 * @slot start - Leading icon (Figma: Leading Icon).
 * @slot end - Trailing icon (Figma: Trailing Icon).
 * @csspart base - The native button / anchor.
 * @csspart label - Label wrapper.
 */
export class DsButton extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static override properties: PropertyDeclarations = {
    variant: { reflect: true },
    size: { reflect: true },
    type: {},
    disabled: { type: Boolean, reflect: true },
    loading: { type: Boolean, reflect: true },
    href: {},
    target: {},
    rel: {},
    name: {},
    value: {},
    pressed: {},
    expanded: {},
    haspopup: {},
  };
  /** 'true' | 'false' → aria-pressed on the inner button (toggle buttons). */
  declare pressed: string;
  /** 'true' | 'false' → aria-expanded on the inner button (set by ds-menu). */
  declare expanded: string;
  /** e.g. 'menu' → aria-haspopup on the inner button. */
  declare haspopup: string;
  declare variant: ButtonVariant;
  declare size: ControlSize;
  declare type: 'button' | 'submit' | 'reset';
  declare disabled: boolean;
  declare loading: boolean;
  declare href: string;
  declare target: string;
  declare rel: string;
  declare name: string;
  declare value: string;

  static override styles = [base, focusRing, buttonStyles];
  private readonly internals: ElementInternals;

  constructor() {
    super();
    this.internals = this.attachInternals();
    this.variant = 'primary';
    this.size = 'md';
    this.type = 'button';
    this.disabled = false;
    this.loading = false;
    this.href = '';
    this.target = '';
    this.rel = '';
    this.name = '';
    this.value = '';
    this.pressed = '';
    this.expanded = '';
    this.haspopup = '';
  }

  private onClick(e: MouseEvent) {
    if (this.disabled || this.loading) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    const form = this.internals.form;
    if (!form || this.href) return;
    if (this.type === 'submit') form.requestSubmit();
    if (this.type === 'reset') form.reset();
  }

  override render() {
    const inner = html`<slot name="start"></slot>${this.loading ? html`<ds-spinner size="sm" label=""></ds-spinner>` : nothing}<span part="label"><slot></slot></span><slot name="end"></slot>`;
    if (this.href) {
      const rel = this.target === '_blank' ? this.rel || 'noopener noreferrer' : this.rel;
      return html`<a
        part="base"
        class="base focus-ring"
        href=${this.disabled ? nothing : this.href}
        target=${this.target || nothing}
        rel=${rel || nothing}
        aria-disabled=${this.disabled ? 'true' : nothing}
        @click=${this.onClick}
        >${inner}</a
      >`;
    }
    return html`<button
      part="base"
      class="base focus-ring"
      type="button"
      ?disabled=${this.disabled}
      aria-busy=${this.loading ? 'true' : nothing}
      aria-pressed=${(this.pressed || nothing) as never}
      aria-expanded=${(this.expanded || nothing) as never}
      aria-haspopup=${(this.haspopup || nothing) as never}
      @click=${this.onClick}
    >${inner}</button>`;
  }
}
define('ds-button', DsButton);
declare global {
  interface HTMLElementTagNameMap {
    'ds-button': DsButton;
  }
}
