import { fixupConfigRules, fixupPluginRules } from '@eslint/compat';
import pluginJs from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import importPlugin from 'eslint-plugin-import';
import prettier from 'eslint-plugin-prettier';
import pluginReact from 'eslint-plugin-react';
import pluginReactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import { FlatCompat } from '@eslint/eslintrc';
import importRecommendedConfig from 'eslint-plugin-import/config/recommended.js';
import importTypeScriptConfig from 'eslint-plugin-import/config/typescript.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: pluginJs.configs.recommended,
  allConfig: pluginJs.configs.all,
});

export default [
  ...fixupConfigRules(compat.config(importRecommendedConfig)),
  ...fixupConfigRules(compat.config(importTypeScriptConfig)),
  {
    files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
    settings: {
      react: {
        version: 'detect',
      },
      'import/resolver': {
        typescript: true,

        node: {
          paths: ['src'],
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      },
      'import/parsers': {
        espree: ['.js', '.cjs', '.mjs', '.jsx'],
        '@typescript-eslint/parser': ['.ts'],
      },
    },
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',

      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
  },
  {
    ignores: ['**/dist/*', '**/*.config.{js,mjs,cjs,ts}', '**/node_modules/*'],
  },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.amd,
        ...globals.node,
      },
    },
  },
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  {
    plugins: {
      'react-hooks': pluginReactHooks,
      'react-refresh': reactRefresh,
      import: fixupPluginRules(importPlugin),
      prettier: fixupPluginRules(prettier),
    },
    rules: {
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      'react/react-in-jsx-scope': 'off',
      ...pluginReactHooks.configs.recommended.rules,
      ...importPlugin.configs['recommended'].rules,
    },
  },
  // Custom Rules should be added below so that they overwrite any defaults in the above default setup
  {
    plugins: {
      'unused-imports': unusedImports,
    },
    rules: {
      'import/export': 'error',
      'import/newline-after-import': [
        'error',
        { count: 1, considerComments: true },
      ],
      // Keep the below 3 rules turned off, so that unused-imports can do its job.
      'react/react-in-jsx-scope': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',

      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      'object-shorthand': ['error', 'always'],
      // Disable prop-types check as we are using typescript everywhere (Can be enabled again if we need runtime type checking)
      'react/prop-types': [0],
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
];
