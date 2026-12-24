import { basename, dirname, resolve } from 'node:path'
import type { Rule } from 'eslint'
import parser from 'postcss-selector-parser'
import { compile } from 'sass'

const EXTENSION = '.module.scss'

/** Selectors of at-rules and keyframes have no classes */
const OTHER_SELECTOR_REGEX = /^\s*(?:@|[\d.]+%)/

/** Classes inside `:global(…)` and after `:global` keep their names and aren't in the module */
const findLocalClasses = (
  nodes: readonly parser.Node[],
  isGlobal = false,
): string[] => {
  let isGlobalHere = isGlobal

  return nodes.flatMap((node) => {
    if (parser.isClassName(node)) return isGlobalHere ? [] : [node.value]

    if (!parser.isContainer(node)) return []

    if (node.value !== ':global' && node.value !== ':local')
      return findLocalClasses(node.nodes, isGlobalHere)

    if (node.nodes.length > 0)
      return findLocalClasses(node.nodes, node.value === ':global')

    isGlobalHere = node.value === ':global'
    return []
  })
}

const findClasses = (file: string) => {
  const { css } = compile(file, { style: 'compressed', charset: false })
  const classes = Array.from(
    css.matchAll(/[^{};]+(?=\{)/g),
    ([selector]) => selector,
  )
    .filter((selector) => !OTHER_SELECTOR_REGEX.test(selector))
    .flatMap((selector) => findLocalClasses(parser().astSync(selector).nodes))
  const composedClasses = Array.from(
    css.matchAll(/[{;]composes:([^;}]+)/g),
    ([, names = '']) => names,
  )
    // Classes of other files
    .filter((names) => !/\sfrom\s/.test(names))
    .flatMap((names) => names.split(/[\s,]+/))

  return { classes: new Set(classes), composedClasses }
}

interface Styles {
  readonly classes: ReadonlySet<string>
  /** Used by other classes of the module */
  readonly composedClasses: readonly string[]
  readonly file: string
  readonly node: Rule.Node
  readonly referenceCount: number
  readonly usedClasses: string[]
}

/**
 * Reports `styles.foo` when the SCSS module has no class `foo`, and classes that the component
 * with the same name never uses. Types can't do it, because Vite declares any class as existing.
 */
export const cssModuleClasses: Rule.RuleModule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      unreadable: '{{file}} is unreadable: {{reason}}',
      unknown: '{{file}} has no class "{{name}}"',
      unused: 'Unused classes in {{file}}: {{names}}',
    },
  },
  create: (context) => {
    /** By the name of the import */
    const modules = new Map<string, Styles>()

    return {
      ImportDeclaration(node) {
        const source = String(node.source.value)
        const [variable] = context.sourceCode.getDeclaredVariables(node)

        if (!source.endsWith(EXTENSION) || !variable) return

        const file = basename(source)

        try {
          modules.set(variable.name, {
            // `components/*` in `tsconfig.base.json` is the only alias
            ...findClasses(
              source.startsWith('.')
                ? resolve(dirname(context.filename), source)
                : resolve('src', source),
            ),
            file,
            node,
            referenceCount: variable.references.length,
            usedClasses: [],
          })
        } catch (error) {
          // The file is missing or has a mistake. Without this, ESLint would crash
          context.report({
            node,
            messageId: 'unreadable',
            data: { file, reason: String(error) },
          })
        }
      },

      MemberExpression({ object, property, computed }) {
        const styles =
          object.type === 'Identifier' ? modules.get(object.name) : undefined

        if (!styles) return

        // `styles.foo` and `styles['foo']`. The value of `styles[size]` is unknown here
        const name =
          property.type === 'Literal'
            ? property.value
            : !computed && property.type === 'Identifier' && property.name

        if (typeof name !== 'string') return

        const { classes, file, usedClasses } = styles

        usedClasses.push(name)

        if (!classes.has(name))
          context.report({
            node: property,
            messageId: 'unknown',
            data: { file, name },
          })
      },

      'Program:exit'() {
        for (const styles of modules.values()) {
          const { classes, composedClasses, file, node } = styles
          const { referenceCount, usedClasses } = styles
          const isOwn =
            basename(context.filename, '.tsx') === basename(file, EXTENSION)

          // Uses such as `styles[size]` can need any class
          if (!isOwn || referenceCount !== usedClasses.length) continue

          const unused = [...classes].filter(
            (name) =>
              !usedClasses.includes(name) && !composedClasses.includes(name),
          )

          if (unused.length > 0)
            context.report({
              node,
              messageId: 'unused',
              data: { file, names: unused.join(', ') },
            })
        }
      },
    }
  },
}
