import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import eslintPluginVueScopedCSS from 'eslint-plugin-vue-scoped-css'
import prettierConfig from '@vue/eslint-config-prettier'
import globals from 'globals'
import { includeIgnoreFile } from '@eslint/compat'
import { fileURLToPath } from 'node:url'
import noTablerDirectImport from './src/plugins/no-tabler-direct-import.mjs'

const gitignorePath = fileURLToPath(new URL('.gitignore', import.meta.url))

export default defineConfigWithVueTs(
  includeIgnoreFile(gitignorePath),
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,ts,vue}'],
  },
  pluginVue.configs['flat/strongly-recommended'],
  eslintPluginVueScopedCSS.configs['flat/recommended'],
  vueTsConfigs.recommended,
  prettierConfig,
  {
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'prettier/prettier': [
        'warn',
        {
          semi: false,
          singleQuote: true,
          arrowParens: 'avoid',
          printWidth: 100,
          endOfLine: 'auto',
        },
      ],
      'vue-scoped-css/enforce-style-type': [
        'error',
        {
          allows: ['scoped', 'module'],
        },
      ],
      '@typescript-eslint/no-require-imports': 'off', // TODO: Remove this rule after the migration to ESModules
    },
  },
  {
    files: ['**/*.{ts,vue}'],
    ignores: ['**/smile-icons.d.ts'],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      'no-tabler-direct-import': {
        rules: {
          'no-tabler-direct-import': noTablerDirectImport,
        },
      },
    },
    rules: {
      'no-tabler-direct-import/no-tabler-direct-import': 'error',
    },
  },
)
