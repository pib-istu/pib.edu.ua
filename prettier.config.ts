import type { Config } from 'prettier'

export default {
  semi: false,
  trailingComma: 'all',
  singleQuote: true,
  tabWidth: 2,
  plugins: ['prettier-plugin-astro'],
} satisfies Config
