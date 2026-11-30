#!/usr/bin/env node
// Generates docs/COMPONENTS.md (API reference) from custom-elements.json.
import { readFileSync, writeFileSync } from 'node:fs';

const m = JSON.parse(readFileSync('custom-elements.json', 'utf8'));
const decls = m.modules.flatMap((mod) => (mod.declarations ?? []).filter((d) => d.tagName).map((d) => ({ ...d, path: mod.path })));
const esc = (s = '') => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (head, rows) => (rows.length ? `| ${head.join(' | ')} |\n| ${head.map(() => '---').join(' | ')} |\n${rows.map((r) => `| ${r.map(esc).join(' | ')} |`).join('\n')}\n` : '');

let out = `# Component API reference\n\n> Generated from \`custom-elements.json\` by \`npm run docs\`. Do not edit by hand.\n\n`;
out += decls.map((d) => `- [\`<${d.tagName}>\`](#${d.tagName})`).join('\n') + '\n\n';
for (const d of decls) {
  out += `## \`<${d.tagName}>\`\n\n${esc(d.description)}\n\nSource: \`${d.path}\`\n\n`;
  const attrs = (d.attributes ?? []).map((a) => [`\`${a.name}\``, a.fieldName ? `\`${a.fieldName}\`` : '', a.type?.text ?? '', a.default ?? '']);
  out += attrs.length ? `**Attributes**\n\n${table(['Attribute', 'Property', 'Type', 'Default'], attrs)}\n` : '';
  const slots = (d.slots ?? []).map((s) => [s.name ? `\`${s.name}\`` : '(default)', s.description ?? '']);
  out += slots.length ? `**Slots**\n\n${table(['Slot', 'Description'], slots)}\n` : '';
  const events = (d.events ?? []).filter((e) => e.name).map((e) => [`\`${e.name}\``, e.description ?? '']);
  out += events.length ? `**Events**\n\n${table(['Event', 'Description'], events)}\n` : '';
  const parts = (d.cssParts ?? []).map((p) => [`\`${p.name}\``, p.description ?? '']);
  out += parts.length ? `**CSS parts**\n\n${table(['Part', 'Description'], parts)}\n` : '';
}
writeFileSync('docs/COMPONENTS.md', out);
console.log(`docs/COMPONENTS.md: ${decls.length} elements`);
