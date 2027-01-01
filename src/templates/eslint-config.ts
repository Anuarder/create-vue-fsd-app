export function generateEslintConfig(): string {
  return `import js from '@eslint/js';
import pluginVitest from '@vitest/eslint-plugin';
import prettierConfig from 'eslint-config-prettier/flat';
import checkFile from 'eslint-plugin-check-file';
import pluginVue from 'eslint-plugin-vue';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import boundaries from './eslint.boundaries.js';

export default defineConfig(
  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**', '**/node_modules/**', '**/coverage/**', '**/css/**'],
  },

  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,vue}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      pluginVue.configs['flat/recommended'],
      prettierConfig,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        parser: tseslint.parser,
      },
    },
    rules: {
      // Vue rules
      'vue/block-lang': ['error', { script: { lang: 'ts' } }],
      'vue/component-api-style': ['error', ['script-setup']],

      // TypeScript rules
      'no-undef': 'off', // vue-tsc already checks this
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/explicit-function-return-type': [
        'warn',
        { allowExpressions: true, allowTypedFunctionExpressions: true },
      ],

      // General rules
      curly: ['error', 'all'],
    },
  },

  boundaries,

  {
    name: 'app/vitest',
    files: ['**/__tests__/**/*.ts', '**/*.test.ts', '**/*.spec.ts'],
    ...pluginVitest.configs.recommended,
  },

  {
    name: 'app/vue-file-naming',
    files: ['**/*.vue'],
    plugins: {
      'check-file': checkFile,
    },
    rules: {
      // Vue component files must be PascalCase
      'check-file/filename-naming-convention': ['error', { '**/*.vue': 'PASCAL_CASE' }],
      // Folders must be kebab-case
      'check-file/folder-naming-convention': ['error', { '**/*': 'KEBAB_CASE' }],
    },
  },

  {
    name: 'app/ts-file-naming',
    files: ['**/*.ts'],
    ignores: ['vite.config.ts', 'vitest.config.ts'],
    plugins: {
      'check-file': checkFile,
    },
    rules: {
      // TypeScript files must be kebab-case
      'check-file/filename-naming-convention': [
        'error',
        { '**/*.ts': 'KEBAB_CASE' },
        { ignoreMiddleExtensions: true },
      ],
      // Folders must be kebab-case
      'check-file/folder-naming-convention': ['error', { '**/*': 'KEBAB_CASE' }],
    },
  }
);
`;
}
