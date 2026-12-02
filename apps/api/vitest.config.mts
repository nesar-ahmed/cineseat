import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

// Vitest runs the Jest-style specs natively on Node 22, which avoids Jest's
// Node 24.9+ requirement for loading NestJS 12's ESM-only packages.
export default defineConfig({
  plugins: [swc.vite()],
  test: {
    environment: 'node',
    globals: true,
    include: ['src/**/*.spec.ts'],
  },
});
