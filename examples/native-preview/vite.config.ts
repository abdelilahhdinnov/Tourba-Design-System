import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// Renders the React Native components in a browser through react-native-web,
// straight from ../../src/native, so edits show up live. Phones remain the real test.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@tourba/design-system/native': fileURLToPath(new URL('../../src/native/index.ts', import.meta.url)),
      'react-native': 'react-native-web',
    },
    extensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js'],
    dedupe: ['react', 'react-dom', 'react-native-web'],
  },
  define: { __DEV__: 'true', global: 'globalThis' },
  optimizeDeps: { esbuildOptions: { define: { global: 'globalThis' } } },
  base: './',
});
