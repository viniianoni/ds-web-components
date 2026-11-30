import { LitElement, css, html, nothing, type PropertyDeclarations, type TemplateResult } from 'lit';
import { base, focusRing } from '../internal/styles.js';
import { define, emit, uid } from '../internal/define.js';
import './icon.js';
import './checkbox.js';
import './feedback.js';

export interface DataTableColumn<T = Record<string, unknown>> {
  key: string;
  header: string;
  sortable?: boolean;
  align?: 'start' | 'end' | 'center';
  width?: string;
  /** Custom cell renderer (avatars, badges, actions). Defaults to the raw value. */
  render?: (row: T) => TemplateResult | string;
  /** Hide the header text visually (e.g. an actions column) while keeping it for screen readers. */
  hideHeader?: boolean;
}

export type SortDirection = 'ascending' | 'descending';

/**
 * Data table (Figma: Data Table). Native <table> with sortable headers, optional row selection,
 * a loading state and toolbar/footer slots. Data is passed as properties.
 *
 * @tag ds-data-table
 * @slot title - Table title (labels the region and the table).
 * @slot toolbar - Search, filters, primary action.
 * @slot footer - Pagination and summary.
 * @slot empty - Shown when there are no rows.
 * @event ds-sort - detail: { key, direction }.
 * @event ds-selection-change - detail: { ids }.
 * @csspart base - Section.
 * @csspart toolbar - Toolbar.
 * @csspart table - <table>.
 * @csspart row - <tr>.
 * @csspart footer - Footer.
 */
export class DsDataTable<T extends Record<string, unknown> = Record<string, unknown>> extends LitElement {
  static override properties: PropertyDeclarations = {
    columns: { attribute: false },
    rows: { attribute: false },
    rowKey: { attribute: 'row-key' },
    sortKey: { attribute: 'sort-key' },
    sortDirection: { attribute: 'sort-direction' },
    selectable: { type: Boolean },
    selected: { attribute: false },
    loading: { type: Boolean, reflect: true },
    caption: {},
  };
  declare columns: DataTableColumn<T>[];
  declare rows: T[];
  declare rowKey: string;
  declare sortKey: string;
  declare sortDirection: SortDirection;
  declare selectable: boolean;
  declare selected: Set<string>;
  declare loading: boolean;
  /** Accessible name when no title slot is used. */
  declare caption: string;

  static override styles = [
    base,
    focusRing,
    css`
      :host {
        display: block;
      }
      section {
        background: var(--card);
        border: 1px solid var(--border-subtle);
        border-radius: var(--radius-card);
        overflow: hidden;
      }
      .toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        padding: 14px 16px;
      }
      .title {
        font: var(--type-heading-h5);
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .scroll {
        overflow-x: auto;
      }
      .scroll:focus-visible {
        outline: none;
        box-shadow: inset var(--focus-ring);
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font: var(--type-body-sm);
      }
      th,
      td {
        height: var(--size-row);
        padding: 0 12px;
        text-align: start;
        border-bottom: 1px solid var(--border-subtle);
        white-space: nowrap;
      }
      th {
        font: var(--type-label-sm);
        color: var(--muted-foreground);
        position: sticky;
        top: 0;
        background: var(--card);
      }
      th[data-align='end'],
      td[data-align='end'] {
        text-align: end;
      }
      th[data-align='center'],
      td[data-align='center'] {
        text-align: center;
      }
      .sort {
        all: unset;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        border-radius: 4px;
      }
      .sort:hover {
        color: var(--foreground);
      }
      .sort ds-icon {
        color: var(--icon-muted);
      }
      tbody tr:hover td {
        background: var(--muted);
      }
      tbody tr[aria-selected='true'] td {
        background: var(--accent);
      }
      .select-col {
        width: 44px;
      }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        padding: 10px 16px;
        font: var(--type-body-sm);
        color: var(--muted-foreground);
      }
      .empty {
        padding: 40px 16px;
        text-align: center;
        color: var(--muted-foreground);
      }
    `,
  ];
  private titleId = uid('dt-title');
  private liveId = uid('dt-live');
  private announcement = '';

  constructor() {
    super();
    this.columns = [];
    this.rows = [];
    this.rowKey = 'id';
    this.sortKey = '';
    this.sortDirection = 'ascending';
    this.selectable = false;
    this.selected = new Set();
    this.loading = false;
    this.caption = '';
  }

  private keyOf(row: T): string {
    return String(row[this.rowKey]);
  }

  /** Rows sorted locally when `sortKey` is set. Listen to ds-sort and preventDefault for server sorting. */
  get sortedRows(): T[] {
    if (!this.sortKey) return this.rows;
    const dir = this.sortDirection === 'ascending' ? 1 : -1;
    return [...this.rows].sort((a, b) => String(a[this.sortKey] ?? '').localeCompare(String(b[this.sortKey] ?? ''), undefined, { numeric: true }) * dir);
  }

  private sort(key: string) {
    const direction: SortDirection = this.sortKey === key && this.sortDirection === 'ascending' ? 'descending' : 'ascending';
    if (!emit(this, 'ds-sort', { key, direction }, { cancelable: true })) return;
    this.sortKey = key;
    this.sortDirection = direction;
    const col = this.columns.find((c) => c.key === key);
    this.announcement = `Sorted by ${col?.header ?? key}, ${direction}`;
  }

  private toggle(id: string, on: boolean) {
    const next = new Set(this.selected);
    on ? next.add(id) : next.delete(id);
    this.selected = next;
    emit(this, 'ds-selection-change', { ids: [...next] });
  }

  private toggleAll(on: boolean) {
    this.selected = on ? new Set(this.rows.map((r) => this.keyOf(r))) : new Set();
    emit(this, 'ds-selection-change', { ids: [...this.selected] });
  }

  private label(row: T): string {
    const first = this.columns[0];
    return first ? String(row[first.key] ?? '') : this.keyOf(row);
  }

  override render() {
    const rows = this.sortedRows;
    const all = rows.length > 0 && this.selected.size === rows.length;
    const some = this.selected.size > 0 && !all;
    const named = this.caption || this.querySelector('[slot=title]');
    return html`<section part="base" aria-labelledby=${named ? this.titleId : nothing} aria-busy=${this.loading ? 'true' : 'false'}>
      <div class="toolbar" part="toolbar">
        <h2 class="title" id=${this.titleId}><slot name="title">${this.caption}</slot></h2>
        <div class="actions"><slot name="toolbar"></slot></div>
      </div>
      <div class="scroll" tabindex="0" role="region" aria-labelledby=${named ? this.titleId : nothing}>
        <table part="table" aria-labelledby=${named ? this.titleId : nothing}>
          <thead>
            <tr>
              ${this.selectable
                ? html`<th class="select-col" scope="col">
                    <ds-checkbox label="Select all rows" .checked=${all} .indeterminate=${some} @ds-change=${(e: CustomEvent) => this.toggleAll(e.detail.checked)}></ds-checkbox>
                  </th>`
                : nothing}
              ${this.columns.map((c) => {
                const sorted = this.sortKey === c.key;
                return html`<th
                  scope="col"
                  data-align=${c.align ?? 'start'}
                  style=${c.width ? `width:${c.width}` : ''}
                  aria-sort=${c.sortable ? (sorted ? this.sortDirection : 'none') : nothing}
                >
                  ${c.sortable
                    ? html`<button class="sort focus-ring" @click=${() => this.sort(c.key)}>
                        ${c.header}<ds-icon name=${sorted ? (this.sortDirection === 'ascending' ? 'chevron-up' : 'chevron-down') : 'chevrons-up-down'} size="14"></ds-icon>
                      </button>`
                    : c.hideHeader
                      ? html`<span class="sr-only">${c.header}</span>`
                      : c.header}
                </th>`;
              })}
            </tr>
          </thead>
          <tbody>
            ${this.loading
              ? [0, 1, 2].map(
                  () => html`<tr>
                    ${this.selectable ? html`<td></td>` : nothing}${this.columns.map(() => html`<td><ds-skeleton></ds-skeleton></td>`)}
                  </tr>`,
                )
              : rows.map((row) => {
                  const id = this.keyOf(row);
                  const sel = this.selected.has(id);
                  return html`<tr part="row" aria-selected=${this.selectable ? String(sel) : nothing}>
                    ${this.selectable
                      ? html`<td><ds-checkbox label=${`Select ${this.label(row)}`} .checked=${sel} @ds-change=${(e: CustomEvent) => this.toggle(id, e.detail.checked)}></ds-checkbox></td>`
                      : nothing}
                    ${this.columns.map((c) => html`<td data-align=${c.align ?? 'start'}>${c.render ? c.render(row) : String(row[c.key] ?? '')}</td>`)}
                  </tr>`;
                })}
          </tbody>
        </table>
        ${!this.loading && rows.length === 0 ? html`<div class="empty"><slot name="empty">No results.</slot></div>` : nothing}
      </div>
      ${this.querySelector('[slot=footer]') ? html`<div class="footer" part="footer"><slot name="footer"></slot></div>` : nothing}
      <div class="sr-only" id=${this.liveId} aria-live="polite">${this.announcement}</div>
    </section>`;
  }
}
define('ds-data-table', DsDataTable);
declare global {
  interface HTMLElementTagNameMap {
    'ds-data-table': DsDataTable;
  }
}
