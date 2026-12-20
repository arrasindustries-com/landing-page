import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      // Typed rules (floating promises, unsafe casts) need the type checker.
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    // Wallets reject with plain objects, not Error instances, and the tests
    // reproduce that with stubs that have nothing to await.
    files: ['**/*.test.ts'],
    rules: {
      '@typescript-eslint/only-throw-error': 'off',
      '@typescript-eslint/require-await': 'off',
    },
  },
  {
    // Build and check scripts run in Node.
    files: ['scripts/**/*.mjs'],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: globals.node,
    },
  },
  {
    // These scripts also hold functions that run inside the browser page.
    files: ['scripts/smoke.mjs', 'scripts/og-cards.mjs'],
    languageOptions: { globals: globals.browser },
  },
  {
    // Loaded by index.html before the bundle; plain browser script.
    files: ['public/*.js'],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 5,
      sourceType: 'script',
      globals: globals.browser,
    },
    // ES5 requires a binding in catch even when it is not used.
    rules: { 'no-unused-vars': ['error', { caughtErrors: 'none' }] },
  },
])
