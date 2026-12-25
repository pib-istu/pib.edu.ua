import { copyFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { runnerImport } from 'vite'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { GET } from './pages/sitemap.xml'
import { ROUTES } from './routes'

describe('ROUTES', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'pib-routes-'))
    await copyFile(
      path.join(import.meta.dirname, 'routes.ts'),
      path.join(root, 'routes.ts'),
    )
  })

  afterEach(() => rm(root, { recursive: true }))

  /** Vite resolves the glob in `routes.ts` against real files, so each case gets its own folder with views */
  const findPathnames = async (
    views: readonly string[],
    code = `export const title = 'Title'
      export default () => null`,
  ) => {
    for (const view of views) {
      const file = path.join(root, 'views', view)

      await mkdir(path.dirname(file), { recursive: true })
      await writeFile(file, code)
    }

    const { module } = await runnerImport<{ readonly ROUTES: typeof ROUTES }>(
      path.join(root, 'routes.ts'),
      { root, configFile: false, logLevel: 'error' },
    )

    return module.ROUTES.map(({ pathname }) => pathname)
  }

  it('turns file paths into page paths without a trailing slash', async () => {
    expect(
      await findPathnames([
        'index.tsx',
        'pib.tsx',
        'pib/about.tsx',
        'courses/index.tsx',
      ]),
    ).toEqual(['/courses', '/', '/pib', '/pib/about'])
  })

  it('ignores stories and tests', async () => {
    expect(
      await findPathnames([
        'pib.tsx',
        'pib.stories.tsx',
        'pib.test.tsx',
        'pib/about.stories.tsx',
        'pib/about.test.tsx',
      ]),
    ).toEqual(['/pib'])
  })

  it('names both views that have the same URL', async () => {
    await expect(
      findPathnames(['pib/about.tsx', 'pib/about/index.tsx']),
    ).rejects.toThrow(
      'Two views have the URL /pib/about: views/pib/about.tsx and views/pib/about/index.tsx',
    )
  })

  it.each(['', "export const title = ' '"])(
    'names a view that has no title with "%s"',
    async (code) => {
      await expect(
        findPathnames(['pib/about.tsx'], `${code}\nexport default () => null`),
      ).rejects.toThrow('View pib/about.tsx has no title')
    },
  )

  it('has a different title for every page', () => {
    const titles = ROUTES.map(({ view }) => view.title)

    expect(titles.filter((title, i) => titles.indexOf(title) !== i)).toEqual([])
  })
})

describe('sitemap', () => {
  const findLocations = async () => {
    const xml = await GET().text()

    return Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), ([, loc]) => loc)
  }

  it('lists pages with a trailing slash', async () => {
    const locations = await findLocations()

    expect(locations).toEqual(expect.arrayContaining(['/', '/pib/about/']))
    expect(
      locations.filter((loc) => !/^\/(?:[\w-]+\/)*$/.test(loc ?? '')),
    ).toEqual([])
  })

  it('lists every page except 404 once', async () => {
    const locations = await findLocations()
    const pages = ROUTES.filter(({ path }) => path !== '404').map(({ path }) =>
      path === '' ? '/' : `/${path}/`,
    )

    expect(locations.sort()).toEqual(pages.sort())
  })
})
