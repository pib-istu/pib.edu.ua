import { basename, dirname, resolve } from 'node:path'
import type { Rule } from 'eslint'
import { compile } from 'sass'

const EXTENSION = '.module.scss'

const findClasses = (file: string) =>
  new Set(
    Array.from(compile(file).css.matchAll(/[^{};]+(?=\{)/g), ([selector]) =>
      Array.from(
        selector.matchAll(/\.([a-z_][\w-]*)/gi),
        ([, name = '']) => name,
      ),
    ).flat(),
  )

interface Styles {
  readonly classes: ReadonlySet<string>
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

        modules.set(variable.name, {
          // `components/*` in `tsconfig.base.json` is the only alias
          classes: findClasses(
            source.startsWith('.')
              ? resolve(dirname(context.filename), source)
              : resolve('src', source),
          ),
          file: basename(source),
          node,
          referenceCount: variable.references.length,
          usedClasses: [],
        })
      },

      MemberExpression({ object, property, computed }) {
        const styles =
          object.type === 'Identifier' ? modules.get(object.name) : undefined

        // The value of `styles[size]` is unknown here
        if (!styles || computed || property.type !== 'Identifier') return

        const { classes, file, usedClasses } = styles
        const { name } = property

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
          const { classes, file, node, referenceCount, usedClasses } = styles
          const isOwn =
            basename(context.filename, '.tsx') === basename(file, EXTENSION)

          // Uses such as `styles[size]` can need any class
          if (!isOwn || referenceCount !== usedClasses.length) continue

          const unused = [...classes].filter(
            (name) => !usedClasses.includes(name),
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
