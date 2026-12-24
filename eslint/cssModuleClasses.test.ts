import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { RuleTester } from 'eslint'
import { afterAll, describe, it } from 'vitest'

import { cssModuleClasses } from './cssModuleClasses'

const root = mkdtempSync(path.join(tmpdir(), 'pib-classes-'))
const own = path.join(root, 'Card.tsx')
const other = path.join(root, 'Page.tsx')

writeFileSync(
  path.join(root, 'Card.module.scss'),
  `
  @use 'sass:math';

  // .commented
  .root {
    background: url('./photo.png');

    .root:hover &,
    &.isActive {
      width: math.div(1px, 2);
    }

    @media (width >= 1.5px) {
      .title::after {
        content: '';
      }
    }
  }
  `,
)

afterAll(() => rmSync(root, { recursive: true }))

RuleTester.describe = describe
RuleTester.it = it

const IMPORT = `import styles from './Card.module.scss';`

new RuleTester().run('css-module-classes', cssModuleClasses, {
  valid: [
    {
      name: 'uses every class',
      filename: own,
      code: `${IMPORT} [styles.root, styles.isActive, styles.title]`,
    },
    {
      name: 'can use any class by a computed name',
      filename: own,
      code: `${IMPORT} [styles.root, styles[size]]`,
    },
    {
      name: 'uses some classes of another component',
      filename: other,
      code: `${IMPORT} styles.root`,
    },
    {
      name: 'has an object with the same keys',
      filename: other,
      code: `import styles from './styles'; styles.missing`,
    },
  ],
  invalid: [
    {
      name: 'uses a class that does not exist',
      filename: other,
      code: `${IMPORT} styles.titel`,
      errors: [{ message: 'Card.module.scss has no class "titel"' }],
    },
    {
      name: 'takes neither comments nor file names for classes',
      filename: other,
      code: `${IMPORT} [styles.commented, styles.png]`,
      errors: 2,
    },
    {
      name: 'never uses some of its own classes',
      filename: own,
      code: `${IMPORT} styles.root`,
      errors: [
        { message: 'Unused classes in Card.module.scss: isActive, title' },
      ],
    },
  ],
})
