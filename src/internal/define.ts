/** Registers a custom element once (safe for multiple bundles / HMR). */
export function define(tag: string, ctor: CustomElementConstructor): void {
  if (!customElements.get(tag)) customElements.define(tag, ctor);
}

let counter = 0;
/** Stable unique id for ARIA wiring inside a shadow root. */
export const uid = (prefix = 'ds') => `${prefix}-${++counter}`;

/** Dispatches a bubbling, composed CustomEvent and returns false if it was cancelled. */
export function emit<T>(el: HTMLElement, name: string, detail?: T, opts: { cancelable?: boolean } = {}): boolean {
  return el.dispatchEvent(new CustomEvent<T>(name, { detail, bubbles: true, composed: true, cancelable: !!opts.cancelable }));
}
