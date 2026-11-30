import { html } from 'lit';
import { mountThemePanel } from './shared.js';
import { toast, type DataTableColumn, type DsDataTable, type DsDialog, type DsInput } from '../src/index.js';

mountThemePanel();

interface Member extends Record<string, unknown> {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Invited' | 'Suspended';
  last: string;
}

const members: Member[] = [
  { id: '1', name: 'Ada Lovelace', email: 'ada@acme.design', role: 'Owner', status: 'Active', last: '2 min ago' },
  { id: '2', name: 'Grace Hopper', email: 'grace@acme.design', role: 'Admin', status: 'Active', last: '1 h ago' },
  { id: '3', name: 'Alan Turing', email: 'alan@acme.design', role: 'Member', status: 'Invited', last: '—' },
  { id: '4', name: 'Katherine Johnson', email: 'katherine@acme.design', role: 'Member', status: 'Active', last: 'Yesterday' },
  { id: '5', name: 'Margaret Hamilton', email: 'margaret@acme.design', role: 'Member', status: 'Suspended', last: '3 weeks ago' },
];

const tone = { Active: 'success', Invited: 'warning', Suspended: 'danger' } as const;

const columns: DataTableColumn<Member>[] = [
  { key: 'name', header: 'Name', sortable: true, render: (m) => html`<span class="person"><ds-avatar name=${m.name} size="xs" decorative></ds-avatar>${m.name}</span>` },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role', render: (m) => html`<ds-badge tone=${m.role === 'Owner' ? 'accent' : 'neutral'} appearance=${m.role === 'Owner' ? 'subtle' : 'outline'}>${m.role}</ds-badge>` },
  { key: 'status', header: 'Status', render: (m) => html`<ds-badge tone=${tone[m.status]} dot>${m.status}</ds-badge>` },
  { key: 'last', header: 'Last active', sortable: true },
  {
    key: 'actions',
    header: 'Actions',
    hideHeader: true,
    align: 'end',
    render: (m) => html`<ds-menu placement="bottom-end" label=${`Actions for ${m.name}`}>
      <ds-icon-button slot="trigger" variant="ghost" size="sm" icon="more-horizontal" label=${`Actions for ${m.name}`}></ds-icon-button>
      <ds-menu-item icon="user">View profile</ds-menu-item>
      <ds-menu-item icon="sliders">Change role</ds-menu-item>
      <ds-divider decorative></ds-divider>
      <ds-menu-item icon="trash" tone="destructive">Remove from team</ds-menu-item>
    </ds-menu>`,
  },
];

const table = document.querySelector<DsDataTable<Member>>('#members')!;
table.columns = columns;
table.rows = members;

const filter = table.querySelector<DsInput>('ds-input')!;
filter.addEventListener('input', () => {
  const q = filter.value.toLowerCase();
  table.rows = members.filter((m) => `${m.name} ${m.email}`.toLowerCase().includes(q));
});

const dialog = document.querySelector<DsDialog>('#invite-dialog')!;
for (const id of ['#invite', '#invite2']) document.querySelector(id)?.addEventListener('click', () => dialog.show());
document.querySelector('#cancel')?.addEventListener('click', () => dialog.close('cancel'));
document.querySelector('#send')?.addEventListener('click', () => {
  const field = dialog.querySelector('ds-field')!;
  const email = dialog.querySelector<DsInput>('ds-input[name=email]')!;
  const ok = /.+@.+\..+/.test(email.value);
  field.error = ok ? '' : 'Enter a valid email address.';
  if (!ok) {
    email.focus();
    return;
  }
  dialog.close('sent');
  toast({ title: 'Invitation sent', description: `${email.value} will get an email shortly.`, tone: 'success', action: { label: 'Undo', onClick: () => toast({ title: 'Invitation cancelled' }) } });
  email.value = '';
});
document.querySelector('#export')?.addEventListener('click', () => toast({ title: 'Export started', description: 'We’ll email you a CSV when it’s ready.' }));
