import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base, focusRing } from '../internal/styles.js';
import { define } from '../internal/define.js';
import './icon.js';

/**
 * Logo (Figma: Logo). Placeholder mark whose color follows --primary.
 * @tag ds-logo
 * @slot mark - Replace the mark with your SVG.
 * @slot - Wordmark text (default "Acme").
 * @csspart base - Anchor.
 */
export class DsLogo extends LitElement {
  static override properties: PropertyDeclarations = { href: {}, label: {}, wordmark: { type: Boolean, reflect: true } };
  declare href: string;
  declare label: string;
  declare wordmark: boolean;
  static override styles = [
    base,
    focusRing,
    css`
      :host {
        display: inline-flex;
      }
      a {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: var(--foreground);
        text-decoration: none;
        border-radius: var(--radius-sm);
      }
      .mark {
        width: 28px;
        height: 28px;
        display: grid;
        place-items: center;
        border-radius: var(--radius-md);
        background: var(--primary);
        color: var(--primary-foreground);
        font: var(--type-label-md);
      }
      .word {
        font: var(--type-heading-h5);
      }
    `,
  ];
  constructor() {
    super();
    this.href = '/';
    this.label = 'Acme home';
    this.wordmark = true;
  }
  override render() {
    // With a visible wordmark the accessible name comes from the text (WCAG 2.5.3 label in name).
    return html`<a part="base" class="focus-ring" href=${this.href} aria-label=${this.wordmark ? nothing : this.label}
      ><slot name="mark"><span class="mark" aria-hidden="true">A</span></slot>${this.wordmark
        ? html`<span class="word"><slot>Acme</slot></span>`
        : nothing}</a
    >`;
  }
}

/**
 * Application header (Figma: Header). Top-level <header> = banner landmark.
 * @tag ds-header
 * @slot brand - ds-logo.
 * @slot nav - Primary navigation links (wrapped in <nav aria-label="Primary">).
 * @slot actions - Search, notification button, account menu.
 * @csspart base - <header>.
 */
export class DsHeader extends LitElement {
  static override properties: PropertyDeclarations = { navLabel: { attribute: 'nav-label' } };
  declare navLabel: string;
  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        height: 56px;
        padding-inline: 24px;
        background: var(--card);
        border-bottom: 1px solid var(--border-subtle);
      }
      .lead,
      .trail {
        display: flex;
        align-items: center;
        gap: 32px;
        min-width: 0;
      }
      .trail {
        gap: 12px;
      }
      nav {
        display: flex;
        gap: 24px;
      }
      ::slotted([slot='nav']) {
        font: var(--type-label-sm);
        color: var(--muted-foreground);
        text-decoration: none;
      }
      ::slotted([slot='nav'][aria-current='page']) {
        color: var(--foreground);
      }
      @media (max-width: 767px) {
        nav {
          display: none;
        }
      }
    `,
  ];
  constructor() {
    super();
    this.navLabel = 'Primary';
  }
  override render() {
    return html`<header part="base">
      <div class="lead"><slot name="brand"></slot><nav aria-label=${this.navLabel}><slot name="nav"></slot></nav></div>
      <div class="trail"><slot name="actions"></slot></div>
    </header>`;
  }
}

/**
 * Sidebar (Figma: Sidebar). <aside> with a labelled <nav>. Groups: use ds-nav-group.
 * @tag ds-sidebar
 * @slot header - Workspace switcher.
 * @slot - ds-nav-group / ds-nav-item elements.
 * @slot footer - User block.
 * @csspart base - <aside>.
 */
export class DsSidebar extends LitElement {
  static override properties: PropertyDeclarations = { label: {} };
  declare label: string;
  static override styles = [
    base,
    css`
      :host {
        display: block;
        height: 100%;
      }
      aside {
        display: flex;
        flex-direction: column;
        gap: 20px;
        height: 100%;
        width: 256px;
        padding: 12px;
        background: var(--background);
        border-inline-end: 1px solid var(--border-subtle);
        overflow-y: auto;
      }
      nav {
        display: flex;
        flex-direction: column;
        gap: 20px;
        flex: 1;
      }
      .footer {
        border-top: 1px solid var(--border-subtle);
        padding-top: 10px;
      }
      .footer:empty {
        display: none;
      }
    `,
  ];
  constructor() {
    super();
    this.label = 'Main';
  }
  override render() {
    return html`<aside part="base">
      <slot name="header"></slot>
      <nav aria-label=${this.label}><slot></slot></nav>
      <div class="footer"><slot name="footer"></slot></div>
    </aside>`;
  }
}

/**
 * A labelled group of nav items (heading + list).
 * @tag ds-nav-group
 * @slot - ds-nav-item elements.
 */
export class DsNavGroup extends LitElement {
  static override properties: PropertyDeclarations = { label: {} };
  declare label: string;
  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      h2 {
        margin: 0;
        padding: 0 8px 4px;
        font: var(--type-label-xs);
        color: var(--muted-foreground);
      }
      ul {
        display: flex;
        flex-direction: column;
        gap: 2px;
        margin: 0;
        padding: 0;
      }
    `,
  ];
  constructor() {
    super();
    this.label = '';
  }
  override render() {
    return html`${this.label ? html`<h2 id="h">${this.label}</h2>` : nothing}
      <div role="list" aria-labelledby=${this.label ? 'h' : nothing}><slot></slot></div>`;
  }
}

/**
 * Mobile top bar (Figma: Mobile Top Bar).
 * @tag ds-mobile-top-bar
 * @slot start - Menu button.
 * @slot - Page title (rendered as the page <h1>).
 * @slot end - Avatar / actions.
 */
export class DsMobileTopBar extends LitElement {
  static override styles = [
    base,
    css`
      :host {
        display: block;
      }
      header {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        height: 56px;
        padding-inline: 12px;
        background: var(--card);
        border-bottom: 1px solid var(--border-subtle);
      }
      h1 {
        margin: 0;
        font: var(--type-heading-h5);
      }
      .end {
        justify-self: end;
      }
    `,
  ];
  override render() {
    return html`<header>
      <div><slot name="start"></slot></div>
      <h1><slot></slot></h1>
      <div class="end"><slot name="end"></slot></div>
    </header>`;
  }
}

/**
 * Floating bottom tab bar (Figma: Mobile Tab Bar).
 * @tag ds-tab-bar
 * @slot - ds-tab-bar-item elements.
 */
export class DsTabBar extends LitElement {
  static override properties: PropertyDeclarations = { label: {} };
  declare label: string;
  static override styles = [
    base,
    css`
      :host {
        display: block;
        position: fixed;
        inset-inline: 16px;
        bottom: calc(24px + env(safe-area-inset-bottom));
        z-index: 10;
      }
      nav {
        display: flex;
        justify-content: space-between;
        padding: 8px;
        background: var(--popover);
        border: 1px solid var(--border-subtle);
        border-radius: 999px;
        box-shadow: var(--shadow-lg);
      }
    `,
  ];
  constructor() {
    super();
    this.label = 'Primary';
  }
  override render() {
    return html`<nav aria-label=${this.label}><slot></slot></nav>`;
  }
}

/**
 * Tab bar destination.
 * @tag ds-tab-bar-item
 * @slot - Label (always visible).
 */
export class DsTabBarItem extends LitElement {
  static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static override properties: PropertyDeclarations = { href: {}, icon: {}, current: { type: Boolean, reflect: true } };
  declare href: string;
  declare icon: string;
  declare current: boolean;
  static override styles = [
    base,
    css`
      a {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        min-width: 64px;
        min-height: 44px;
        padding: 6px 12px;
        border-radius: 999px;
        font: var(--type-label-xs);
        color: var(--muted-foreground);
        text-decoration: none;
        outline: none;
      }
      a:focus-visible {
        box-shadow: var(--focus-ring);
      }
      :host([current]) a {
        background: var(--accent);
        color: var(--accent-foreground);
      }
    `,
  ];
  constructor() {
    super();
    this.href = '#';
    this.icon = '';
    this.current = false;
  }
  override render() {
    return html`<a href=${this.href} aria-current=${this.current ? 'page' : nothing}
      ><ds-icon name=${this.icon} size="20"></ds-icon><slot></slot
    ></a>`;
  }
}

/**
 * Desktop application shell (Figma: Template / App Shell — Desktop).
 * @tag ds-app-shell
 * @slot sidebar - ds-sidebar.
 * @slot header - ds-header.
 * @slot page-header - Breadcrumb, <h1>, actions, tabs (Figma SLOT "Page Header").
 * @slot - Main content (Figma SLOT "Main").
 * @csspart main - <main>.
 */
export class DsAppShell extends LitElement {
  static override styles = [
    base,
    focusRing,
    css`
      :host {
        display: grid;
        grid-template-columns: auto 1fr;
        height: 100dvh;
        background: var(--card);
      }
      .skip {
        position: absolute;
        left: 8px;
        top: -48px;
        z-index: 100;
        padding: 8px 12px;
        border-radius: var(--radius);
        background: var(--primary);
        color: var(--primary-foreground);
        font: var(--type-label-sm);
        text-decoration: none;
      }
      .skip:focus {
        top: 8px;
      }
      .col {
        display: flex;
        flex-direction: column;
        min-width: 0;
        min-height: 0;
      }
      main {
        flex: 1;
        overflow-y: auto;
        padding: 32px 48px;
        display: flex;
        flex-direction: column;
        gap: var(--space-section);
        outline: none;
      }
      .page-header {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
      @media (max-width: 1023px) {
        ::slotted([slot='sidebar']) {
          display: none;
        }
        main {
          padding: 24px;
        }
      }
    `,
  ];
  private skip(e: Event) {
    e.preventDefault();
    const main = this.renderRoot.querySelector('main');
    main?.focus();
  }
  override render() {
    return html`<a class="skip focus-ring" href="#main" @click=${this.skip}>Skip to main content</a>
      <slot name="sidebar"></slot>
      <div class="col">
        <slot name="header"></slot>
        <main id="main" part="main" tabindex="-1">
          <div class="page-header"><slot name="page-header"></slot></div>
          <slot></slot>
        </main>
      </div>`;
  }
}

/**
 * Mobile application shell (Figma: Template / App Shell — Mobile).
 * @tag ds-mobile-shell
 * @slot header - ds-mobile-top-bar.
 * @slot - Main content.
 * @slot tab-bar - ds-tab-bar.
 */
export class DsMobileShell extends LitElement {
  static override styles = [
    base,
    css`
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100dvh;
        background: var(--background);
      }
      main {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 16px 16px calc(104px + env(safe-area-inset-bottom));
      }
    `,
  ];
  override render() {
    return html`<slot name="header"></slot>
      <main id="main"><slot></slot></main>
      <slot name="tab-bar"></slot>`;
  }
}

define('ds-logo', DsLogo);
define('ds-header', DsHeader);
define('ds-sidebar', DsSidebar);
define('ds-nav-group', DsNavGroup);
define('ds-mobile-top-bar', DsMobileTopBar);
define('ds-tab-bar', DsTabBar);
define('ds-tab-bar-item', DsTabBarItem);
define('ds-app-shell', DsAppShell);
define('ds-mobile-shell', DsMobileShell);
declare global {
  interface HTMLElementTagNameMap {
    'ds-logo': DsLogo;
    'ds-header': DsHeader;
    'ds-sidebar': DsSidebar;
    'ds-nav-group': DsNavGroup;
    'ds-mobile-top-bar': DsMobileTopBar;
    'ds-tab-bar': DsTabBar;
    'ds-tab-bar-item': DsTabBarItem;
    'ds-app-shell': DsAppShell;
    'ds-mobile-shell': DsMobileShell;
  }
}
