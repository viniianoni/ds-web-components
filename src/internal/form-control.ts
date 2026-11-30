import { LitElement, type PropertyDeclarations, type PropertyValues } from 'lit';

/**
 * Base class for form-associated controls (ds-input, ds-textarea, ds-select, ds-checkbox, ds-switch, ds-range, ...).
 *
 * - Participates in <form> through ElementInternals (value, validity, reset, disabled).
 * - Exposes `name`, `value`, `disabled`, `required`, `invalid`, plus `label`, `helpText` and `error`.
 *   Label and messages render inside the same shadow root as the native control, so <label for> and
 *   aria-describedby work natively. ds-field forwards its attributes to these properties.
 * - `invalid` is set automatically from constraint validation once the user has interacted (on blur or
 *   submit), or explicitly by the app (server errors).
 */
export abstract class FormControl extends LitElement {
  static formAssociated = true;
  static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static override properties: PropertyDeclarations = {
    name: { reflect: true },
    value: {},
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    invalid: { type: Boolean, reflect: true },
    label: {},
    helpText: { attribute: 'help-text' },
    error: {},
  };

  declare name: string;
  declare value: string;
  declare disabled: boolean;
  declare required: boolean;
  declare invalid: boolean;
  declare label: string;
  declare helpText: string;
  declare error: string;

  protected readonly internals: ElementInternals;
  protected defaultValue = '';
  protected touched = false;

  constructor() {
    super();
    this.internals = this.attachInternals();
    this.name = '';
    this.value = '';
    this.disabled = false;
    this.required = false;
    this.invalid = false;
    this.label = '';
    this.helpText = '';
    this.error = '';
  }

  /** aria-label given on the host, moved onto the inner native control. */
  protected hostAriaLabel = '';

  override connectedCallback(): void {
    super.connectedCallback();
    this.defaultValue = this.value;
    const al = this.getAttribute('aria-label');
    if (al) {
      this.hostAriaLabel = al;
      this.removeAttribute('aria-label');
    }
  }

  /** Accessible name for the inner control when no visible label is rendered. */
  protected get innerAriaLabel(): string | undefined {
    return this.label ? undefined : this.hostAriaLabel || undefined;
  }

  get form(): HTMLFormElement | null {
    return this.internals.form;
  }
  get validity(): ValidityState {
    return this.internals.validity;
  }
  get validationMessage(): string {
    return this.internals.validationMessage;
  }
  checkValidity(): boolean {
    return this.internals.checkValidity();
  }
  reportValidity(): boolean {
    this.touched = true;
    this.syncInvalid();
    return this.internals.reportValidity();
  }

  /** The native element whose validity is mirrored (input, textarea, select). */
  protected abstract get nativeControl(): HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;

  /** Value submitted with the form. Override for checkbox-like controls. */
  protected get formValue(): string | null {
    return this.value;
  }

  protected override updated(changed: PropertyValues): void {
    super.updated(changed);
    this.internals.setFormValue(this.formValue);
    this.syncValidity();
    if (changed.has('error')) this.syncInvalid();
  }

  protected syncValidity(): void {
    const el = this.nativeControl;
    if (this.error) {
      this.internals.setValidity({ customError: true }, this.error, el ?? undefined);
    } else if (el && !el.validity.valid) {
      this.internals.setValidity(el.validity, el.validationMessage, el);
    } else {
      this.internals.setValidity({});
    }
  }

  protected syncInvalid(): void {
    this.invalid = !!this.error || (this.touched && !this.internals.validity.valid);
    try {
      if (this.invalid) this.internals.states.add('invalid');
      else this.internals.states.delete('invalid');
    } catch {
      /* CustomStateSet unsupported: the [invalid] attribute still works */
    }
  }

  protected handleBlur = (): void => {
    this.touched = true;
    this.syncValidity();
    this.syncInvalid();
  };

  /** Re-dispatches a native event from inside the shadow root so it crosses the boundary. */
  protected relay(e: Event): void {
    this.dispatchEvent(new Event(e.type, { bubbles: true, composed: true }));
  }

  formResetCallback(): void {
    this.value = this.defaultValue;
    this.touched = false;
    this.invalid = false;
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  formStateRestoreCallback(state: string | File | FormData | null): void {
    if (typeof state === 'string') this.value = state;
  }
}
