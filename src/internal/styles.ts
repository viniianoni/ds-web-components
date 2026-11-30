import { css } from 'lit';

/** Shared base for every component's shadow root. */
export const base = css`
  :host {
    box-sizing: border-box;
    font: var(--type-body-md);
    color: var(--foreground);
  }
  :host([hidden]) {
    display: none !important;
  }
  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

/** Focus ring that matches the Figma "Focus/ring" effect style. Apply to the focusable part. */
export const focusRing = css`
  .focus-ring:focus-visible,
  .focus-ring-within:focus-within:has(:focus-visible) {
    outline: none;
    box-shadow: var(--focus-ring);
  }
  @media (forced-colors: active) {
    .focus-ring:focus-visible,
    .focus-ring-within:focus-within {
      outline: 2px solid CanvasText;
      outline-offset: 2px;
    }
  }
`;

/** Shared chrome for text-like controls (input, textarea, select): label, help and error text. */
export const fieldStyles = css`
  :host {
    display: block;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .label {
    font: var(--type-label-sm);
    color: var(--foreground);
  }
  .label .req {
    color: var(--danger-foreground);
    margin-inline-start: 2px;
  }
  :host([disabled]) .label {
    color: var(--text-disabled);
  }
  .help {
    font: var(--type-caption);
    color: var(--muted-foreground);
    margin: 0;
  }
  .error {
    font: var(--type-caption);
    color: var(--danger-foreground);
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
  }
  .control-wrap {
    display: flex;
    align-items: center;
    gap: var(--space-control-gap);
    min-height: var(--size-control-md);
    padding-inline: var(--space-control-x);
    background: var(--card);
    border: 1px solid var(--input);
    border-radius: var(--radius-field);
    color: var(--foreground);
    transition: border-color 120ms, box-shadow 120ms;
  }
  .control-wrap:hover {
    border-color: var(--border-strong);
  }
  .control-wrap:focus-within {
    border-color: var(--border-strong);
  }
  .control-wrap:has(:focus-visible) {
    box-shadow: var(--focus-ring);
  }
  :host([invalid]) .control-wrap {
    border-color: var(--danger-border);
  }
  :host([invalid]) .control-wrap:has(:focus-visible) {
    box-shadow: var(--focus-ring-danger);
  }
  :host([data-grouped]) .control-wrap {
    border: 0;
    border-radius: 0;
    box-shadow: none !important;
  }
  :host([readonly]) .control-wrap {
    background: var(--muted);
  }
  :host([disabled]) .control-wrap {
    background: var(--bg-disabled);
    opacity: 0.6;
    cursor: not-allowed;
  }
  .control {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: var(--type-body-md);
    padding: 0;
  }
  .control::placeholder {
    color: var(--muted-foreground);
  }
  .control:disabled {
    cursor: not-allowed;
  }
  ::slotted(ds-icon),
  .adornment {
    color: var(--icon-muted);
    flex: none;
  }
`;
