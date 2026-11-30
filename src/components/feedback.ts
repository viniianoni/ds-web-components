import { LitElement, css, html, nothing, type PropertyDeclarations } from 'lit';
import { base } from '../internal/styles.js';
import { define } from '../internal/define.js';

const barStyles = css`
  :host {
    display: block;
  }
  .track {
    position: relative;
    height: 8px;
    border-radius: 999px;
    background: var(--muted);
    overflow: hidden;
  }
  .bar {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    border-radius: 999px;
    background: var(--_c, var(--primary));
    transition: width 200ms;
  }
  .label {
    display: flex;
    justify-content: space-between;
    font: var(--type-label-sm);
    margin-bottom: 6px;
  }
  .label span:last-child {
    color: var(--muted-foreground);
    font: var(--type-body-sm);
  }
`;

/**
 * Progress bar (Figma: Progress). role="progressbar"; omit `value` for indeterminate.
 * @tag ds-progress
 * @csspart track - Track.
 * @csspart bar - Filled bar.
 */
export class DsProgress extends LitElement {
  static override properties: PropertyDeclarations = {
    value: { type: Number },
    max: { type: Number },
    label: {},
    valueText: { attribute: 'value-text' },
  };
  declare value: number | undefined;
  declare max: number;
  declare label: string;
  declare valueText: string;
  static override styles = [
    base,
    barStyles,
    css`
      .indeterminate {
        width: 40%;
        animation: slide 1.2s ease-in-out infinite;
      }
      @keyframes slide {
        from {
          transform: translateX(-100%);
        }
        to {
          transform: translateX(250%);
        }
      }
    `,
  ];
  constructor() {
    super();
    this.max = 100;
    this.label = '';
    this.valueText = '';
  }
  override render() {
    const det = typeof this.value === 'number';
    const pct = det ? Math.min(100, Math.max(0, (this.value! / this.max) * 100)) : 0;
    return html`${this.label ? html`<div class="label" aria-hidden="true"><span>${this.label}</span>${det ? html`<span>${Math.round(pct)}%</span>` : nothing}</div>` : nothing}
      <div
        class="track"
        part="track"
        role="progressbar"
        aria-label=${this.label || 'Progress'}
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${det ? this.value! : nothing}
        aria-valuetext=${this.valueText || nothing}
      >
        <div class="bar ${det ? '' : 'indeterminate'}" part="bar" style=${det ? `width:${pct}%` : ''}></div>
      </div>`;
  }
}

/** Level of a meter value, following the native <meter> algorithm (simplified). */
export function meterLevel(o: { value: number; min: number; max: number; low?: number; high?: number; optimum?: number }): 'low' | 'medium' | 'high' {
  const low = o.low ?? o.min + (o.max - o.min) / 3;
  const high = o.high ?? o.min + ((o.max - o.min) * 2) / 3;
  const optimum = o.optimum ?? o.max;
  const region = (v: number) => (v < low ? 0 : v > high ? 2 : 1);
  const dist = Math.abs(region(o.value) - region(optimum));
  return dist === 0 ? 'high' : dist === 1 ? 'medium' : 'low';
}

/**
 * Meter (Figma: Meter). Level color is derived from low/high/optimum like the native <meter>.
 * @tag ds-meter
 * @csspart track - Track.
 * @csspart bar - Filled bar.
 */
export class DsMeter extends LitElement {
  static override properties: PropertyDeclarations = {
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    low: { type: Number },
    high: { type: Number },
    optimum: { type: Number },
    label: {},
    valueText: { attribute: 'value-text' },
  };
  declare value: number;
  declare min: number;
  declare max: number;
  declare low: number | undefined;
  declare high: number | undefined;
  declare optimum: number | undefined;
  declare label: string;
  declare valueText: string;
  static override styles = [base, barStyles];
  constructor() {
    super();
    this.value = 0;
    this.min = 0;
    this.max = 100;
    this.label = '';
    this.valueText = '';
  }
  /** 'low' | 'medium' | 'high' according to the native <meter> algorithm (simplified). */
  get level(): 'low' | 'medium' | 'high' {
    return meterLevel(this);
  }
  override render() {
    const pct = ((this.value - this.min) / (this.max - this.min || 1)) * 100;
    const color = { low: 'var(--destructive)', medium: 'var(--warning-solid)', high: 'var(--success-solid)' }[this.level];
    return html`${this.label ? html`<div class="label" aria-hidden="true"><span>${this.label}</span><span>${this.valueText}</span></div>` : nothing}
      <div
        class="track"
        part="track"
        role="meter"
        aria-label=${this.label || 'Meter'}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${this.value}
        aria-valuetext=${this.valueText || nothing}
      >
        <div class="bar" part="bar" style="width:${pct}%;--_c:${color}"></div>
      </div>`;
  }
}

/**
 * Spinner (Figma: Spinner). role="status" with a visually hidden label.
 * @tag ds-spinner
 * @csspart base - SVG.
 */
export class DsSpinner extends LitElement {
  static override properties: PropertyDeclarations = { size: { reflect: true }, label: {} };
  declare size: 'sm' | 'md' | 'lg';
  declare label: string;
  static override styles = [
    base,
    css`
      :host {
        display: inline-flex;
        color: var(--primary);
      }
      svg {
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        svg {
          animation: pulse 1.6s ease-in-out infinite !important;
          animation-duration: 1.6s !important;
          animation-iteration-count: infinite !important;
        }
        @keyframes pulse {
          50% {
            opacity: 0.4;
          }
        }
      }
    `,
  ];
  constructor() {
    super();
    this.size = 'md';
    this.label = 'Loading';
  }
  override render() {
    const px = { sm: 16, md: 20, lg: 24 }[this.size] ?? 20;
    return html`<span role=${this.label ? 'status' : 'presentation'}
      ><svg part="base" width=${px} height=${px} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="var(--bg-muted-hover)" stroke-width="3"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg
      >${this.label ? html`<span class="sr-only">${this.label}</span>` : nothing}</span
    >`;
  }
}

/**
 * Skeleton placeholder (Figma: Skeleton). Hidden from assistive technology.
 * @tag ds-skeleton
 */
export class DsSkeleton extends LitElement {
  static override properties: PropertyDeclarations = { shape: { reflect: true } };
  declare shape: 'text' | 'circle' | 'rect';
  static override styles = css`
    :host {
      display: block;
      background: var(--muted);
      border-radius: var(--radius-xs);
      height: 12px;
      width: 100%;
      animation: pulse 1.6s ease-in-out infinite;
    }
    :host([shape='circle']) {
      border-radius: 999px;
      width: 36px;
      height: 36px;
    }
    :host([shape='rect']) {
      border-radius: var(--radius-md);
      height: 96px;
    }
    @keyframes pulse {
      50% {
        opacity: 0.5;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      :host {
        animation: none;
      }
    }
  `;
  constructor() {
    super();
    this.shape = 'text';
  }
  override connectedCallback() {
    super.connectedCallback();
    this.setAttribute('aria-hidden', 'true');
  }
  override render() {
    return html``;
  }
}

define('ds-progress', DsProgress);
define('ds-meter', DsMeter);
define('ds-spinner', DsSpinner);
define('ds-skeleton', DsSkeleton);
declare global {
  interface HTMLElementTagNameMap {
    'ds-progress': DsProgress;
    'ds-meter': DsMeter;
    'ds-spinner': DsSpinner;
    'ds-skeleton': DsSkeleton;
  }
}
