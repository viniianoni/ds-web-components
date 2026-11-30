import { html, nothing, type TemplateResult } from 'lit';

export interface FieldChrome {
  id: string;
  label: string;
  required: boolean;
  helpText: string;
  error: string;
  invalid: boolean;
}

/** ids to put in the native control's aria-describedby. */
export function describedBy(f: FieldChrome): string {
  return [f.helpText && !f.invalid ? `${f.id}-help` : '', f.invalid && f.error ? `${f.id}-error` : ''].filter(Boolean).join(' ');
}

/**
 * Renders label + control + help / error text in one shadow tree so native <label for>
 * and aria-describedby work. Mirrors the Figma "Form Field" molecule.
 */
export function renderField(f: FieldChrome, control: TemplateResult): TemplateResult {
  return html`<div class="field" part="field">
    ${f.label
      ? html`<label class="label" part="label" for=${f.id}>${f.label}${f.required ? html`<span class="req" aria-hidden="true">*</span>` : nothing}</label>`
      : nothing}
    ${control}
    ${f.invalid && f.error
      ? html`<p class="error" part="error" id="${f.id}-error"><ds-icon name="alert-circle" size="14"></ds-icon>${f.error}</p>`
      : f.helpText
        ? html`<p class="help" part="help" id="${f.id}-help">${f.helpText}</p>`
        : nothing}
  </div>`;
}
