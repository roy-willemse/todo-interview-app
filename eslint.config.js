import js from '@eslint/js';
import { configs, plugins } from 'eslint-config-airbnb-extended';
import eslintConfigPrettier from 'eslint-config-prettier';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

export default [
  {
    ignores: ['dist', 'node_modules', 'coverage'],
  },
  js.configs.recommended,

  plugins.stylistic,
  plugins.importX,
  plugins.node,
  plugins.typescriptEslint,
  plugins.react,
  plugins.reactA11y,
  plugins.reactHooks,

  ...configs.base.recommended,
  ...configs.base.typescript,

  ...configs.react.recommended,
  ...configs.react.typescript,

  {
    name: 'app/rules',
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      'react-refresh': reactRefresh,
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',

      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      'no-param-reassign': [
        'error',
        {
          props: true,
          ignorePropertyModificationsFor: ['state'],
        },
      ],

      'react/jsx-props-no-spreading': 'off',
    },
  },

  {
    name: 'app/config-files',
    files: ['*.config.{js,ts}', 'eslint.config.js'],
    languageOptions: { globals: globals.node },
    rules: {
      'import-x/no-extraneous-dependencies': ['error', { devDependencies: true }],
    },
  },

  eslintConfigPrettier,
];
