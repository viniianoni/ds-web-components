import { css, html, nothing, type PropertyDeclarations } from 'lit';
import { FormControl } from '../internal/form-control.js';
import { base, fieldStyles } from '../internal/styles.js';
import { define, emit, uid } from '../internal/define.js';
import { renderField } from '../internal/field.js';
import './icon.js';

/**
 * File picker (Figma: File Input). Visually hidden native <input type="file"> + styled button.
 *
 * @tag ds-file-input
 * @slot button-label - Button text (default "Choose file").
 * @event change - Fired when files are chosen. `event.target.files` holds the FileList.
 * @event ds-change - detail: { files }.
 * @csspart base - Field wrapper.
 * @csspart button - Visible "Choose file" button.
 * @csspart file-name - Selected file name(s).
 */
export class DsFileInput extends FormControl {
  static override properties: PropertyDeclarations = {
    ...FormControl.properties,
    accept: {},
    multiple: { type: Boolean },
    fileNames: { state: true },
  };
  declare accept: string;
  declare multiple: boolean;
  declare fileNames: string;

  static override styles = [
    base,
    fieldStyles,
    css`
      .control-wrap {
        padding-inline: 4px;
        gap: 10px;
        position: relative;
      }
      input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
      }
      input:disabled {
        cursor: not-allowed;
      }
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: var(--radius-sm);
        background: var(--muted);
        font: var(--type-label-sm);
      }
      .control-wrap:hover .btn {
        background: var(--bg-muted-hover);
      }
      .name {
        font: var(--type-body-sm);
        color: var(--muted-foreground);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,
  ];
  private readonly controlId = uid('file');
  files: FileList | null = null;

  constructor() {
    super();
    this.accept = '';
    this.multiple = false;
    this.fileNames = '';
  }

  protected get nativeControl() {
    return this.renderRoot?.querySelector('input') ?? null;
  }
  protected override get formValue() {
    return null;
  }

  protected override updated(changed: Map<PropertyKey, unknown>) {
    super.updated(changed);
    if (this.files?.length) {
      const fd = new FormData();
      for (const f of this.files) fd.append(this.name || 'file', f);
      this.internals.setFormValue(fd);
    }
  }

  override render() {
    const f = { id: this.controlId, label: this.label, required: this.required, helpText: this.helpText, error: this.error, invalid: this.invalid };
    return renderField(
      f,
      html`<div class="control-wrap" part="base">
        <span class="btn" part="button" aria-hidden="true"><ds-icon name="upload" size="14"></ds-icon><slot name="button-label">Choose file</slot></span>
        <span class="name" part="file-name" aria-live="polite">${this.fileNames || 'No file chosen'}</span>
        <input
          id=${this.controlId}
          type="file"
          accept=${this.accept || nothing}
          ?multiple=${this.multiple}
          ?required=${this.required}
          ?disabled=${this.disabled}
          @change=${(e: Event) => {
            const input = e.target as HTMLInputElement;
            this.files = input.files;
            this.fileNames = [...(input.files ?? [])].map((x) => x.name).join(', ');
            this.relay(e);
            emit(this, 'ds-change', { files: input.files });
          }}
        />
      </div>`,
    );
  }
}
define('ds-file-input', DsFileInput);
declare global {
  interface HTMLElementTagNameMap {
    'ds-file-input': DsFileInput;
  }
}
