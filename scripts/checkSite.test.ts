import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, expect, it } from 'vitest'

import { findProblems } from './checkSite'

let root: string

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), 'pib-site-'))
  await mkdir(path.join(root, 'about'))
  await writeFile(
    path.join(root, 'about/index.html'),
    '<h2 id="історія">Історія</h2><a name="old"></a><input name="email">',
  )
  await writeFile(path.join(root, 'Правила прийому.PDF'), '')
  await mkdir(path.join(root, 'docs'))
})

afterEach(() => rm(root, { recursive: true }))

const findProblemsOf = async (html: string) => {
  await writeFile(path.join(root, 'index.html'), html)

  return Array.from(await findProblems(root), ([problem, pages]) => [
    problem,
    ...pages,
  ])
}

it.each([
  '/about',
  '/about/',
  'about/#історія',
  '/about#%D1%96%D1%81%D1%82%D0%BE%D1%80%D1%96%D1%8F',
  '/about/#old',
  '/Правила прийому.PDF',
  '/%D0%9F%D1%80%D0%B0%D0%B2%D0%B8%D0%BB%D0%B0%20%D0%BF%D1%80%D0%B8%D0%B9%D0%BE%D0%BC%D1%83.PDF?v=2',
  'https://pib.edu.ua/about/',
  '#',
  '#top',
  'https://example.com/missing',
  '//example.com/missing',
  'mailto:info@pib.edu.ua',
  'tel:+380501557774',
])('accepts %s', async (href) => {
  expect(await findProblemsOf(`<a href="${href}">Link</a>`)).toEqual([])
})

it.each([
  '/missing',
  'missing.pdf',
  '/about/missing/',
  // Folders without a page
  '/docs',
  '/docs/',
  'https://pib.edu.ua/missing',
  // Works on macOS, but not on the server
  '/About',
  '/Правила прийому.pdf',
  '/100%',
  'http://',
])('reports the broken link %s', async (href) => {
  expect(await findProblemsOf(`<a href="${href}">Link</a>`)).toEqual([
    [`Broken link ${href}`, '/'],
  ])
})

it.each(['#missing', '/about/#missing', '/about/#email'])(
  'reports the missing section %s',
  async (href) => {
    expect(await findProblemsOf(`<a href="${href}">Link</a>`)).toEqual([
      [`Link to a missing section ${href}`, '/'],
    ])
  },
)

it('reports missing images', async () => {
  expect(await findProblemsOf('<img src="/missing.png">')).toEqual([
    ['Broken link /missing.png', '/'],
  ])
})

it('reports the class "undefined", but not the word', async () => {
  expect(
    await findProblemsOf(
      '<p class="isUndefined">undefined</p><p class="text undefined"></p>',
    ),
  ).toEqual([['Class "undefined" in <p class="text undefined">', '/']])
})

it('lists every page with the same problem', async () => {
  await writeFile(
    path.join(root, 'about/index.html'),
    '<a href="/missing">Link</a>',
  )

  expect(await findProblemsOf('<a href="/missing">Link</a>')).toEqual([
    ['Broken link /missing', '/about/', '/'],
  ])
})
