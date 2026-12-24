import stylelint from 'stylelint'
import { expect, it } from 'vitest'

import plugin from './mobileFirst'

const countWarnings = async (query: string) => {
  const { results } = await stylelint.lint({
    code: `.root { @media ${query} { top: 0 } }`,
    config: {
      customSyntax: 'postcss-scss',
      plugins: [plugin],
      rules: { 'pib/mobile-first': true },
    },
  })

  return results.flatMap(({ warnings }) => warnings).length
}

it.each([
  '(max-width: 600px)',
  '(width < 600px)',
  '(width <= $breakpoint)',
  '(600px > width)',
  '(400px <= width <= 600px)',
])('reports %s', async (query) => {
  expect(await countWarnings(query)).toBe(1)
})

it.each([
  '(min-width: 600px)',
  '(width >= 600px)',
  '(600px <= width)',
  '(width >= $max-width)',
  '($min-width <= width)',
  '(width >= breakpoints.$max-width)',
  '(height < 600px)',
  '(scripting: none)',
])('accepts %s', async (query) => {
  expect(await countWarnings(query)).toBe(0)
})
