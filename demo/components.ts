import { mountThemePanel } from './shared.js';
import { icons, toast, type DsCheckbox, type DsDialog } from '../src/index.js';

mountThemePanel();

const badges = document.querySelector('#badges')!;
for (const appearance of ['subtle', 'solid', 'outline'])
  for (const tone of ['neutral', 'accent', 'success', 'warning', 'danger', 'info'])
    badges.insertAdjacentHTML('beforeend', `<ds-badge tone="${tone}" appearance="${appearance}" ${appearance === 'subtle' ? 'dot' : ''}>${tone}</ds-badge>`);

const iconWrap = document.querySelector('#icons')!;
for (const name of Object.keys(icons))
  iconWrap.insertAdjacentHTML('beforeend', `<ds-tooltip content="${name}"><ds-icon-button variant="ghost" label="${name}"><ds-icon name="${name}" size="20"></ds-icon></ds-icon-button></ds-tooltip>`);

(document.querySelector('#indet') as DsCheckbox).indeterminate = true;

const form = document.querySelector<HTMLFormElement>('#demo-form')!;
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = [...new FormData(form).entries()].map(([k, v]) => `${k}=${typeof v === 'string' ? v : v.name}`).join(', ');
  document.querySelector('#form-out')!.textContent = data || '(empty)';
});

document.querySelector('#toast-btn')?.addEventListener('click', () => toast({ title: 'Changes saved', description: 'Your profile is up to date.', tone: 'success' }));
const dlg = document.querySelector<DsDialog>('#dlg')!;
const drawer = document.querySelector<DsDialog>('#drawer')!;
document.querySelector('#open-dialog')?.addEventListener('click', () => dlg.show());
document.querySelector('#open-drawer')?.addEventListener('click', () => drawer.show());
for (const d of [dlg, drawer]) d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => d.close()));
