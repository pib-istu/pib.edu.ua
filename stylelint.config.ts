import type { Config } from 'stylelint'

export default {
  extends: 'stylelint-config-standard-scss',

  // Fails on disable comments that no longer suppress anything
  reportNeedlessDisables: true,
  // An exception needs a reason: `// stylelint-disable-next-line <rule> -- <reason>`
  reportDescriptionlessDisables: true,

  ignoreFiles: ['public/**', 'dist/**', 'storybook-static/**'],

  rules: {
    // ======================================
    // `stylelint-config-standard-scss` overrides
    // ======================================

    // Allow grouping of properties
    'declaration-empty-line-before': [
      'always',
      {
        except: ['first-nested'],
        ignore: [
          'after-declaration',
          'after-comment',
          'inside-single-line-block',
        ],
      },
    ],

    // Class names of CSS Modules are camelCase, and those of plain content in `global.scss` are kebab-case
    'selector-class-pattern': null,

    // ======================================
    // Selectors
    // ======================================

    'selector-max-id': 0,
    'selector-max-universal': 0,
    'selector-max-attribute': 1,
    // `:hover:not(:disabled)` counts as three
    'selector-max-pseudo-class': 3,
    // Keeps selectors flat
    'selector-max-compound-selectors': 3,
    'selector-no-qualifying-type': true,
    'max-nesting-depth': [
      3,
      { ignore: ['blockless-at-rules', 'pseudo-classes'] },
    ],
    'scss/selector-no-redundant-nesting-selector': true,
    'scss/selector-no-union-class-name': true,

    // ======================================
    // Declarations and values
    // ======================================

    'color-named': 'never',
    'declaration-no-important': true,
    'declaration-property-value-disallowed-list': [
      { cursor: ['not-allowed'] },
      { message: 'Expected `cursor: default` on disabled elements' },
    ],
    'font-weight-notation': 'numeric',
    'function-url-no-scheme-relative': true,
    'no-unknown-animations': true,
    // Mobile-first. The list below can't find `width < 600px`, so ranges aren't allowed
    'media-feature-range-notation': 'prefix',
    'media-feature-name-disallowed-list': ['max-width'],
    'property-disallowed-list': [
      ['/^--/'],
      {
        message:
          'Expected plain CSS or a SCSS variable. If only a custom property can do it, disable the rule with the reason',
      },
    ],
    'time-min-milliseconds': 100,
    'at-rule-property-required-list': {
      'font-face': ['font-display', 'font-family', 'font-style'],
    },

    // ======================================
    // SCSS
    // ======================================

    'scss/at-each-key-value-single-line': true,
    'scss/at-if-no-null': true,
    'scss/comment-no-loud': true,
    'scss/declaration-nested-properties': 'never',
    'scss/dimension-no-non-numeric-values': true,
    'scss/dollar-variable-no-missing-interpolation': true,
    'scss/function-quote-no-quoted-strings-inside': true,
    'scss/function-unquote-no-unquoted-strings-inside': true,
  },
} satisfies Config
