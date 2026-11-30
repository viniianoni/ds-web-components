// Copies non-TS assets (global CSS) into dist after `tsc`.
import { cpSync, mkdirSync } from 'node:fs';
mkdirSync('dist/styles', { recursive: true });
cpSync('src/styles', 'dist/styles', { recursive: true, filter: (p) => !p.endsWith('.ts') });
console.log('copied src/styles -> dist/styles');
