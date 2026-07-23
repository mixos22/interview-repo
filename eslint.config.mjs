import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import playwright from 'eslint-plugin-playwright';
import prettierConfig from 'eslint-config-prettier';

export default [
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'allure-results/**',
      'allure-report/**',
      'html-report/**',
      'test-results/**',
    ],
  },

  // ── TypeScript source files ──────────────────────────────────────────────────
  {
    files: ['src/**/*.ts', 'playwright.config.ts'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: './tsconfig.json',
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
    },
    rules: {
      ...tseslint.configs.recommended.rules,

      // ── TypeScript ─────────────────────────────────────────────────────────
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/no-misused-promises': 'error',

      // ── General ────────────────────────────────────────────────────────────
      'no-console': 'warn',
      'prefer-const': 'error',
      'no-var': 'error',
    },
  },

  // ── Playwright test files ─────────────────────────────────────────────────────
  {
    files: ['src/tests/**/*.spec.ts', 'src/tests/**/*.test.ts'],
    plugins: {
      playwright,
    },
    rules: {
      ...playwright.configs['flat/recommended'].rules,

      'playwright/expect-expect': 'off',
      // 'playwright/no-focused-test': 'error',
      // 'playwright/no-skipped-test': 'warn',
      // 'playwright/no-wait-for-timeout': 'warn',
      // 'playwright/prefer-web-first-assertions': 'error',
      // 'playwright/valid-expect': 'error',
    },
  },

  // ── Disable formatting rules (Prettier owns those) ───────────────────────────
  prettierConfig,
];
