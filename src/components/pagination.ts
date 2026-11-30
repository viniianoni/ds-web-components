import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base, focusRing } from '../internal/styles.js';
import { define, emit } from '../internal/define.js';
import './icon.js';

/** Computes the visible page window, e.g. [1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]. */
export function pageWindow(page: number, total: number, siblings = 1): (number | 'ellipsis')[] {
  if (total <= 0) return [];
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const slots = siblings * 2 + 5;
  if (total <= slots) return range(1, total);
  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, total);
  const showLeft = left > 2;
  const showRight = right < total - 1;
  if (!showLeft) return [...range(1, 3 + siblings * 2), 'ellipsis', total];
  if (!showRight) return [1, 'ellipsis', ...range(total - (2 + siblings * 2), total)];
  return [1, 'ellipsis', ...range(left, right), 'ellipsis', total];
}

/**
 * Pagination (Figma: Pagination + Pagination Item). Link mode when `href-template` is set (e.g. "?page={n}"),
 * otherwise button mode that emits `ds-page-change`.
 *
 * @tag ds-pagination
 * @event ds-page-change - detail: { page }.
 * @csspart base - <nav>.
 * @csspart item - A page item.
 * @csspart previous - Previous control.
 * @csspart next - Next control.
 */
export class DsPagination extends LitElement {
  static override properties: PropertyDeclarations = {
    page: { type: Number, reflect: true },
    totalPages: { type: Number, attribute: 'total-pages' },
    siblings: { type: Number },
    hrefTemplate: { attribute: 'href-template' },
    label: {},
  };
  declare page: number;
  declare totalPages: number;
  declare siblings: number;
  declare hrefTemplate: string;
  declare label: string;

  static override styles = [
    base,
    focusRing,
    css`
      :host {
        display: block;
      }
      ul {
        display: flex;
        align-items: center;
        gap: 4px;
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .item {
        all: unset;
        box-sizing: border-box;
        display: inline-grid;
        place-items: center;
        min-width: var(--size-control-sm);
        height: var(--size-control-sm);
        padding-inline: 8px;
        border-radius: var(--radius);
        font: var(--type-label-sm);
        color: var(--foreground);
        cursor: pointer;
        border: 1px solid transparent;
        text-decoration: none;
        gap: 6px;
      }
      .item.nav {
        display: inline-flex;
      }
      .item:hover {
        background: var(--muted);
      }
      .item[aria-current='page'] {
        background: var(--card);
        border-color: var(--border);
      }
      .item[aria-disabled='true'] {
        opacity: 0.5;
        pointer-events: none;
      }
      .ellipsis {
        min-width: var(--size-control-sm);
        text-align: center;
        color: var(--muted-foreground);
      }
    `,
  ];

  constructor() {
    super();
    this.page = 1;
    this.totalPages = 1;
    this.siblings = 1;
    this.hrefTemplate = '';
    this.label = 'Pagination';
  }

  private go(p: number, e?: Event) {
    if (p < 1 || p > this.totalPages || p === this.page) return;
    if (!this.hrefTemplate) e?.preventDefault();
    this.page = p;
    emit(this, 'ds-page-change', { page: p });
  }

  private item(p: number, content: unknown, opts: { cls?: string; label: string; current?: boolean; disabled?: boolean; part?: string }) {
    const attrs = {
      class: `item focus-ring ${opts.cls ?? ''}`,
    };
    if (this.hrefTemplate && !opts.disabled) {
      return html`<a
        part=${opts.part ?? 'item'}
        class=${attrs.class}
        href=${this.hrefTemplate.replace('{n}', String(p))}
        aria-label=${opts.label}
        aria-current=${opts.current ? 'page' : nothing}
        @click=${(e: Event) => this.go(p, e)}
        >${content}</a
      >`;
    }
    return html`<button
      part=${opts.part ?? 'item'}
      class=${attrs.class}
      type="button"
      aria-label=${opts.label}
      aria-current=${opts.current ? 'page' : nothing}
      aria-disabled=${opts.disabled ? 'true' : nothing}
      @click=${(e: Event) => this.go(p, e)}
    >${content}</button>`;
  }

  override render() {
    const pages = pageWindow(this.page, this.totalPages, this.siblings);
    return html`<nav part="base" aria-label=${this.label}>
      <ul>
        <li>${this.item(this.page - 1, html`<ds-icon name="chevron-left" size="16"></ds-icon>Previous`, { cls: 'nav', label: 'Go to previous page', disabled: this.page <= 1, part: 'previous' })}</li>
        ${pages.map((p) =>
          p === 'ellipsis'
            ? html`<li class="ellipsis" aria-hidden="true">…</li>`
            : html`<li>${this.item(p, p, { label: `Page ${p}`, current: p === this.page })}</li>`,
        )}
        <li>${this.item(this.page + 1, html`Next<ds-icon name="chevron-right" size="16"></ds-icon>`, { cls: 'nav', label: 'Go to next page', disabled: this.page >= this.totalPages, part: 'next' })}</li>
      </ul>
    </nav>`;
  }
}
define('ds-pagination', DsPagination);
declare global {
  interface HTMLElementTagNameMap {
    'ds-pagination': DsPagination;
  }
}
