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

writeFileSync(
  path.join(root, 'Menu.module.scss'),
  `
  .base { top: 0 }
  .root { composes: base; composes: page from './Page.module.scss' }
  .root :global(.legacy) .link { top: 0 }
  :global .old.older { top: 0 }
  .link[href$='.pdf'], .link:not(.isActive) { top: 0 }
  @keyframes move { 50.5% { top: 0 } }
  `,
)
writeFileSync(path.join(root, 'Broken.module.scss'), '.root {')

afterAll(() => rmSync(root, { recursive: true }))

RuleTester.describe = describe
RuleTester.it = it

const IMPORT = `import styles from './Card.module.scss';`

new RuleTester().run('css-module-classes', cssModuleClasses, {
  valid: [
    {
      name: 'needs neither composed nor global classes',
      filename: path.join(root, 'Menu.tsx'),
      code: `import styles from './Menu.module.scss';
        [styles.root, styles.link, styles['isActive']]`,
    },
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
      name: 'uses a class that does not exist by its name in quotes',
      filename: other,
      code: `${IMPORT} [styles['root'], styles['titel']]`,
      errors: [{ message: 'Card.module.scss has no class "titel"' }],
    },
    {
      name: 'uses global classes and parts of attributes',
      filename: other,
      code: `import styles from './Menu.module.scss';
        [styles.legacy, styles.old, styles.older, styles.pdf, styles.page]`,
      errors: 5,
    },
    {
      name: 'imports a file that does not exist',
      filename: other,
      code: `import styles from './Missing.module.scss'; styles.root`,
      errors: [{ message: /^Missing\.module\.scss is unreadable: / }],
    },
    {
      name: 'imports a file with a mistake',
      filename: other,
      code: `import styles from './Broken.module.scss'; styles.root`,
      errors: [{ message: /^Broken\.module\.scss is unreadable: / }],
    },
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
