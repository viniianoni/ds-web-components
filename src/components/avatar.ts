import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define } from '../internal/define.js';
import './icon.js';

const SIZES = { xs: 20, sm: 28, md: 36, lg: 48 } as const;

/**
 * Avatar (Figma: Avatar). Image → initials → user icon fallback.
 *
 * @tag ds-avatar
 * @csspart base - Circle.
 * @csspart image - <img>.
 * @csspart initials - Initials text.
 * @csspart status - Presence dot.
 */
export class DsAvatar extends LitElement {
  static override properties: PropertyDeclarations = {
    src: {},
    name: {},
    initials: {},
    size: { reflect: true },
    status: { reflect: true },
    decorative: { type: Boolean },
    failed: { state: true },
  };
  declare src: string;
  /** Person's full name, used as the accessible name. */
  declare name: string;
  declare initials: string;
  declare size: keyof typeof SIZES;
  declare status: '' | 'online' | 'offline';
  /** Set when the name is already visible next to the avatar. */
  declare decorative: boolean;
  declare failed: boolean;

  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
        position: relative;
        flex: none;
      }
      .base {
        width: var(--_s);
        height: var(--_s);
        border-radius: 999px;
        overflow: hidden;
        display: grid;
        place-items: center;
        background: var(--accent);
        color: var(--accent-foreground);
        font: var(--type-label-sm);
        user-select: none;
      }
      :host([size='xs']) .base,
      :host([size='sm']) .base {
        font: var(--type-label-xs);
      }
      :host([size='xs']) .base {
        font-size: 9px;
      }
      :host([size='lg']) .base {
        font: var(--type-label-lg);
      }
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .status {
        position: absolute;
        right: 0;
        bottom: 0;
        width: var(--_d);
        height: var(--_d);
        border-radius: 999px;
        background: var(--success-solid);
        box-shadow: 0 0 0 2px var(--card);
      }
      :host([status='offline']) .status {
        background: var(--border-strong);
      }
    `,
  ];

  constructor() {
    super();
    this.src = '';
    this.name = '';
    this.initials = '';
    this.size = 'md';
    this.status = '';
    this.decorative = false;
    this.failed = false;
  }

  private get computedInitials() {
    if (this.initials) return this.initials;
    return this.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join('');
  }

  override render() {
    const px = SIZES[this.size] ?? 36;
    const dot = Math.max(6, Math.round(px * 0.28));
    const hidden = this.decorative || !this.name;
    const label = hidden ? nothing : this.name + (this.status ? ` (${this.status})` : '');
    const ini = this.computedInitials;
    const content =
      this.src && !this.failed
        ? html`<img part="image" src=${this.src} alt="" @error=${() => (this.failed = true)} />`
        : ini
          ? html`<span part="initials">${ini}</span>`
          : html`<ds-icon name="user" size=${Math.round(px / 2)}></ds-icon>`;
    return html`<span
        class="base"
        part="base"
        style="--_s:${px}px;--_d:${dot}px"
        role=${hidden ? 'presentation' : 'img'}
        aria-hidden=${hidden ? 'true' : nothing}
        aria-label=${label}
        >${content}</span
      >${this.status ? html`<span class="status" part="status" aria-hidden="true"></span>` : nothing}`;
  }
}
define('ds-avatar', DsAvatar);
declare global {
  interface HTMLElementTagNameMap {
    'ds-avatar': DsAvatar;
  }
}
