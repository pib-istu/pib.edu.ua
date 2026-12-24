import stylelint from 'stylelint'
import type { Rule } from 'stylelint'

const RULE_NAME = 'pib/mobile-first'

const MESSAGES = stylelint.utils.ruleMessages(RULE_NAME, {
  rejected: (query: string) =>
    `Expected "${query}" to start from a width, as \`width >= 600px\``,
})

/** `max-width: 600px`, `width < 600px` and `600px > width`, but not variables such as `$max-width` */
const MAX_WIDTH_REGEX =
  /(?<![\w$-])(?:max-width\s*:|width\s*<)|>=?\s*width(?![\w-])/

/**
 * Reports media queries for screens up to some width.
 * `media-feature-name-disallowed-list` can't find them in the range notation.
 */
const rule: Rule<true> = (isEnabled) => (root, result) => {
  if (!isEnabled) return

  root.walkAtRules('media', (node) => {
    if (!MAX_WIDTH_REGEX.test(node.params)) return

    stylelint.utils.report({
      result,
      ruleName: RULE_NAME,
      message: MESSAGES.rejected(node.params),
      node,
      word: node.params,
    })
  })
}

rule.ruleName = RULE_NAME
rule.messages = MESSAGES

export default stylelint.createPlugin(RULE_NAME, rule)
