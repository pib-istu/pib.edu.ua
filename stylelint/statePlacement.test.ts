import stylelint from 'stylelint'
import { expect, it } from 'vitest'

import plugin from './statePlacement'

const countWarnings = async (code: string) => {
  const { results } = await stylelint.lint({
    code,
    config: {
      customSyntax: 'postcss-scss',
      plugins: [plugin],
      rules: { 'pib/state-placement': true },
    },
  })

  return results.flatMap(({ warnings }) => warnings).length
}

it.each([
  '.root { &:hover .preview::after {} }',
  '.root { &.isActive .title {} }',
  '.root { &:checked + .label {} }',
  '.root { &:nth-child(2n + 1) > .title {} }',
  '.root { &:hover a {} }',
  '.root { &.compact p {} }',
  '.root { &:global(.active) .title {} }',
  '.root:hover .title {}',
  '.root[open] .title {}',
  ':global(.legacy):hover .title {}',
  '.title { .root:hover & .inner {} }',
  '.title, .root:hover .title {}',
  ':is(.root:hover, .root:focus) .title {}',
  '.root:hover :global(.legacy).title {}',
  // Nested
  '.root { &.isActive { .title {} } }',
  '.root { &:hover { > .title {} } }',
  '.root { &.isActive { .preview { &::after {} } } }',
  '.root { &:hover { @media (width >= 600px) { .title {} } } }',
  '.root:hover { .title {} }',
  '.title { .root:hover & { .inner {} } }',
])('reports a state away from the element it changes: %s', async (code) => {
  expect(await countWarnings(code)).toBe(1)
})

it.each([
  '.root { .title {} }',
  '.title + .title {}',
  '.button { &:hover:not(:disabled) {} }',
  '.button { &:not(.isActive, .isOpen)::after {} }',
  '.title { .root:hover & {} }',
  '.title { .root:hover:not(:disabled) & {} }',
  '.title { .root[aria-expanded="true"] & {} }',
  '.title { .root:has(> .icon) & {} }',
  '.preview { &::after { .root:hover &, .root.isActive & {} } }',
  '.preview:before { .root:hover & {} }',
  '.list { .item { &:hover {} } }',
  // Legacy elements
  ':global(.a:hover .b) {}',
  ':global(.legacy) .title {}',
  '.title { :global(.a:hover) & {} }',
  '.root { &:hover { :global(.legacy) {} } }',
  '.root:hover :global(.legacy)::before {}',
  '.root:hover :global(.legacy::before) {}',
  '.root:hover :global(.legacy):hover {}',
  ':is(.root, .legacy) .title {}',
  '.row { .root &:global(.active)::before {} }',
  // Not selectors of elements
  '@keyframes show { from {} 50% {} }',
  '.root:hover { #{$child} {} }',
])('allows %s', async (code) => {
  expect(await countWarnings(code)).toBe(0)
})
