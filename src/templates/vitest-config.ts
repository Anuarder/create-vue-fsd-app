export function generateVitestConfig(): string {
  return `import vue from '@vitejs/plugin-vue';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/'],
    },
  },
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./src', import.meta.url)),
      '~app': fileURLToPath(new URL('./src/app', import.meta.url)),
      '~shared': fileURLToPath(new URL('./src/shared', import.meta.url)),
      '~entities': fileURLToPath(new URL('./src/entities', import.meta.url)),
      '~features': fileURLToPath(new URL('./src/features', import.meta.url)),
      '~modules': fileURLToPath(new URL('./src/modules', import.meta.url)),
      '~pages': fileURLToPath(new URL('./src/pages', import.meta.url)),
    },
  },
});
`;
}

