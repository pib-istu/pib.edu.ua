import eslint from '@eslint/js'
import eslintReact from '@eslint-react/eslint-plugin'
import prettierConfig from 'eslint-config-prettier'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import astroPlugin from 'eslint-plugin-astro'
import { importX } from 'eslint-plugin-import-x'
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y-x'
import promisePlugin from 'eslint-plugin-promise'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import regexpPlugin from 'eslint-plugin-regexp'
import storybookPlugin from 'eslint-plugin-storybook'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

import { cssModuleClasses } from './eslint/cssModuleClasses.ts'

/** Files that run only in a browser, but share a TypeScript project with files for Node.js */
const STORYBOOK_BROWSER_FILES = [
  'src/**/*.{stories,fixtures}.{ts,tsx}',
  '.storybook/{decorators,play,preview,screenshots,stylesheet}.{ts,tsx}',
]

export default defineConfig(
  globalIgnores([
    '.astro/',
    '.context/',
    'dist/',
    'public/',
    'storybook-static/',
  ]),

  {
    languageOptions: {
      parserOptions: { projectService: true },
    },
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
  },

  eslint.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  eslintReact.configs['recommended-type-checked'],
  reactHooksPlugin.configs.flat['recommended-latest'],
  jsxA11yPlugin.configs.recommended,
  promisePlugin.configs['flat/recommended'],
  regexpPlugin.configs['flat/recommended'],
  astroPlugin.configs.recommended,
  storybookPlugin.configs['flat/recommended'],
  storybookPlugin.configs['flat/csf'],

  {
    plugins: { 'import-x': importX },
    settings: {
      'import-x/resolver-next': [createTypeScriptImportResolver()],
    },
    rules: {
      'import-x/first': 'error',
      'import-x/newline-after-import': 'error',
      'import-x/export': 'error',
      'import-x/no-mutable-exports': 'error',
      'import-x/no-cycle': 'error',
      'import-x/no-useless-path-segments': 'error',
      'import-x/no-extraneous-dependencies': 'error',
      // `photo.jpg?url` and `photo.jpg?preview` are different URLs
      'import-x/no-duplicates': ['error', { considerQueryString: true }],
      'import-x/order': [
        'error',
        {
          'newlines-between': 'always',
          groups: [
            ['builtin', 'external'],
            ['parent', 'internal', 'sibling', 'index', 'unknown'],
          ],
        },
      ],
    },
  },

  {
    plugins: { pib: { rules: { 'css-module-classes': cssModuleClasses } } },
    rules: { 'pib/css-module-classes': 'error' },
  },

  {
    rules: {
      'func-style': ['error', 'expression'],
      'no-else-return': ['error', { allowElseIf: false }],
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: 'if' },
        { blankLine: 'always', prev: 'if', next: '*' },
        { blankLine: 'always', prev: ['const', 'let'], next: '*' },
        { blankLine: 'any', prev: ['const', 'let'], next: ['const', 'let'] },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector:
            ':matches(ImportDeclaration, ImportExpression, ExportNamedDeclaration, ExportAllDeclaration)[source.value=/\\.(?:avif|gif|jpe?g|png|svg|webp)$/i]',
          message:
            "Add `?url` to the image path: `import logo from './logo.png?url'`. Without it Astro gives an object instead of a URL.",
        },
        {
          selector:
            "CallExpression[callee.property.name='glob']:has(Literal[value=/\\/assets\\//]):not(:has(Property[key.name='query'] > Literal[value=/^\\?(?:url|preview|square-preview)$/]))",
          message:
            "Add `query: '?url'` or `query: '?preview'` to the glob of images. Without it Astro gives objects instead of URLs.",
        },
        {
          selector: "JSXOpeningElement[name.name='svg']",
          message:
            "Move the graphic to an `.svg` file next to the component: `import icon from './assets/icon.svg?url'`",
        },
      ],
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { assertionStyle: 'never' },
      ],
      '@typescript-eslint/consistent-type-exports': [
        'error',
        { fixMixedExportsWithInlineTypeSpecifier: true },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-floating-promises': [
        'error',
        { ignoreVoid: false },
      ],
      '@typescript-eslint/no-non-null-assertion': 'error',
      // Rest siblings are how an object drops a key: `const { id: _id, ...rest } = obj`
      '@typescript-eslint/no-unused-vars': [
        'error',
        { ignoreRestSiblings: true },
      ],

      // Lists on the site end their items with `;`, which looks like a leaked semicolon
      '@eslint-react/jsx-no-leaked-semicolon': 'off',

      // `eslint-plugin-react-hooks` has the same rules
      '@eslint-react/error-boundaries': 'off',
      '@eslint-react/exhaustive-deps': 'off',
      '@eslint-react/purity': 'off',
      '@eslint-react/rules-of-hooks': 'off',
      '@eslint-react/set-state-in-effect': 'off',
      '@eslint-react/set-state-in-render': 'off',
      '@eslint-react/static-components': 'off',
      '@eslint-react/unsupported-syntax': 'off',
      '@eslint-react/use-memo': 'off',
    },
  },

  {
    files: ['src/**/*.{stories,test}.{ts,tsx}', '.storybook/**'],
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
    },
  },

  // Types allow these mistakes, because each TypeScript project covers files of both environments
  {
    files: STORYBOOK_BROWSER_FILES,
    languageOptions: { globals: globals.browser },
    rules: {
      'no-undef': 'error',
      'import-x/no-nodejs-modules': 'error',
    },
  },
  {
    files: ['src/pages/**/*.ts', 'src/middleware.ts'],
    languageOptions: { globals: globals.nodeBuiltin },
    rules: {
      'no-undef': 'error',
    },
  },
  {
    files: ['src/pages/**', 'src/middleware.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '(?:/|\\.)client(?:\\.ts)?$',
              message:
                'Scripts for the browser fail here, because pages render in Node.js. Import them in `src/client.ts`.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/components/**'],
    ignores: ['**/*.{stories,test}.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '(?:^|/)views/',
              message:
                'Views use components, never the reverse. Move what both need into `src/components/`.',
            },
          ],
        },
      ],
    },
  },

  {
    // Links to `#`, links without `href` and empty `<a id>` anchors
    // @todo Remove files from both lists once their legacy markup is replaced
    files: [
      'src/components/{Nav,NavSide}.tsx',
      'src/views/{contact,index}.tsx',
      'src/views/home/reviews.tsx',
      'src/views/pib/{about,benefits}.tsx',
    ],
    rules: {
      'jsx-a11y-x/anchor-is-valid': 'off',
    },
  },
  {
    files: [
      'src/views/contact.tsx',
      'src/views/home/reviews.tsx',
      'src/views/pib/{about,benefits}.tsx',
    ],
    rules: {
      'jsx-a11y-x/anchor-has-content': 'off',
    },
  },
  {
    // @todo Describe the photos, then remove. An empty `alt` would leave their links without a name
    files: ['src/views/home/news/10[1-4]-*.tsx'],
    rules: {
      'jsx-a11y-x/alt-text': 'off',
    },
  },

  {
    // The Astro parser doesn't support type-aware rules with `projectService`
    files: ['**/*.astro'],
    extends: [
      tseslint.configs.disableTypeChecked,
      eslintReact.configs['disable-type-checked'],
    ],
    rules: {
      // Astro has no keys
      '@eslint-react/no-missing-key': 'off',
      // Inline scripts are mostly snippets of analytics and social networks, kept as their vendors wrote them
      'no-var': 'off',
      '@typescript-eslint/no-unused-expressions': 'off',
    },
  },

  prettierConfig,
)
