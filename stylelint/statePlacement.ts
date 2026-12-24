import parser from 'postcss-selector-parser'
import stylelint from 'stylelint'
import type { Rule as StylelintRule } from 'stylelint'

type StyleRoot = Parameters<ReturnType<StylelintRule>>[0]
type StyleNode = StyleRoot['nodes'][number]
type StyleRule = Extract<StyleNode, { type: 'rule' }>

const RULE_NAME = 'pib/state-placement'

const MESSAGES = stylelint.utils.ruleMessages(RULE_NAME, {
  rejected: (selector: string) =>
    `Expected "${selector}" to be inside the element it changes, as \`.parent… &\``,
})

/** They stand for an element, not for its state */
const ELEMENT_PSEUDO_CLASSES = [':global', ':local', ':is', ':where', ':root']

/** Splits `.root:hover > &` into the parts that match one element each */
const splitIntoCompounds = (selector: parser.Selector) =>
  selector
    .split((node) => node.type === 'combinator')
    .map((nodes) => nodes.filter((node) => node.type !== 'combinator'))
    .filter((nodes) => nodes.length > 0)

const isElementPseudoClass = (node: parser.Node) =>
  parser.isPseudoClass(node) && ELEMENT_PSEUDO_CLASSES.includes(node.value)

/** `.button:hover`, `.button[disabled]` and `.button.isActive`, but not `.button` */
const hasState = (compound: parser.Node[]): boolean =>
  compound.some(
    (node) =>
      node.type === 'attribute' ||
      (parser.isPseudoClass(node) && !isElementPseudoClass(node)) ||
      (parser.isPseudoClass(node) &&
        [':is', ':where'].includes(node.value) &&
        node.nodes.some((inner) => splitIntoCompounds(inner).some(hasState))),
  ) ||
  compound.filter(
    (node) =>
      ['class', 'id', 'nesting'].includes(node.type) ||
      isElementPseudoClass(node),
  ).length > 1

/** Whether the selector ends with the element of the rule around it, or with a legacy one that has no styles of its own */
const isInPlace = (compound: parser.Node[]) =>
  compound.some((node) => node.type === 'nesting') ||
  (compound.some((node) => node.value === ':global') &&
    compound.every((node) => node.type === 'pseudo'))

/** Interpolated selectors are known only after Sass runs */
const parseSelectors = ({ selector }: StyleRule) =>
  selector.includes('#{') ? [] : parser().astSync(selector).nodes

const findMisplacedStates = (
  nodes: StyleNode[],
  isInsideState = false,
): { node: StyleRule; selector: string }[] =>
  nodes.flatMap((node) => {
    if (node.type === 'atrule' && !node.name.endsWith('keyframes'))
      return findMisplacedStates(node.nodes ?? [], isInsideState)

    if (node.type !== 'rule') return []

    const selectors = parseSelectors(node)
    const misplaced = selectors.filter((selector) => {
      const compounds = splitIntoCompounds(selector)
      const target = compounds.pop()

      return (
        target &&
        !isInPlace(target) &&
        (isInsideState || compounds.some(hasState))
      )
    })

    return [
      ...misplaced.map((selector) => ({
        node,
        selector: selector.toString().trim(),
      })),
      ...findMisplacedStates(
        node.nodes,
        isInsideState ||
          selectors.some((selector) =>
            splitIntoCompounds(selector).some(hasState),
          ),
      ),
    ]
  })

/**
 * Reports a state that changes another element: `&:hover .title` inside `.root`,
 * also when it's split into nested rules
 */
const rule: StylelintRule<true> = (isEnabled) => (root, result) => {
  if (!isEnabled) return

  for (const { node, selector } of findMisplacedStates(root.nodes)) {
    stylelint.utils.report({
      result,
      ruleName: RULE_NAME,
      message: MESSAGES.rejected(selector),
      node,
      word: selector,
    })
  }
}

rule.ruleName = RULE_NAME
rule.messages = MESSAGES

export default stylelint.createPlugin(RULE_NAME, rule)
