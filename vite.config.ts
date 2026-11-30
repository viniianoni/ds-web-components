import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Dev server + static build for the demo / documentation site in ./demo.
// The library itself is compiled with `tsc` (unbundled ESM), see package.json "build".
export default defineConfig({
  root: 'demo',
  base: './',
  build: {
    outDir: '../demo-dist',
    emptyOutDir: true,
    rollupOptions: {
      input: { index: resolve(import.meta.dirname, 'demo/index.html'), components: resolve(import.meta.dirname, 'demo/components.html') },
    },
  },
  server: { port: 5173 },
  preview: { port: 4173 },
});
