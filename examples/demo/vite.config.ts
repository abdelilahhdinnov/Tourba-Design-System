import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

// The demo imports the design system straight from ../../src, so edits show up live.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@tourba/design-system': fileURLToPath(new URL('../../src/index.ts', import.meta.url)) },
    dedupe: ['react', 'react-dom', '@untitledui/icons'],
  },
  base: './',
});
