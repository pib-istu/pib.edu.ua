import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { JSDOM } from 'jsdom'

const ORIGIN = 'https://pib.edu.ua'
const HOSTNAMES = ['pib.edu.ua', 'www.pib.edu.ua']
const URL_ATTRIBUTES = ['href', 'src', 'poster', 'data', 'action']

/** In messages, because a mistake in the menu is on every page */
const MAX_LISTED_PAGES = 3

const findUrls = (document: Document) =>
  URL_ATTRIBUTES.flatMap((attribute) =>
    Array.from(
      document.querySelectorAll(`[${attribute}]`),
      (element) => element.getAttribute(attribute) ?? '',
    ),
  )

/** Broken encoding, such as `100%`, can't match a file or an ID either */
const decode = (text: string) => {
  try {
    return decodeURIComponent(text)
  } catch {
    return text
  }
}

/** Finds broken local links and misspelled classes in a built site, with pages where they are */
export const findProblems = async (folder: string) => {
  // Compared with this list and not with the disk, because macOS ignores case and the server doesn't
  const files = new Set(
    (await readdir(folder, { recursive: true, withFileTypes: true }))
      // The server doesn't show folders without `index.html`
      .filter((entry) => !entry.isDirectory())
      .map(({ parentPath, name }) => {
        const file = path.relative(folder, path.join(parentPath, name))

        return `/${file.split(path.sep).join('/')}`
      })
      .sort(),
  )
  const documents = new Map<string, Document>()

  for (const file of files) {
    if (!file.endsWith('.html')) continue

    const html = await readFile(path.join(folder, file), 'utf8')

    documents.set(file, new JSDOM(html).window.document)
  }

  const findFile = (pathname: string) =>
    [`${pathname.replace(/\/$/, '')}/index.html`, pathname].find((file) =>
      files.has(file),
    )

  const findProblem = (href: string, page: string) => {
    const url = URL.parse(href, `${ORIGIN}${page}`)

    if (!url) return `Broken link ${href}`

    if (!HOSTNAMES.includes(url.hostname)) return null

    const file = findFile(decode(url.pathname))

    if (!file) return `Broken link ${href}`

    const id = decode(url.hash.slice(1))
    const target = documents.get(file)

    // Browsers scroll to the start of the page without an element for `#top`
    if (!target || id === '' || id === 'top') return null

    const hasSection =
      target.getElementById(id) !== null ||
      Array.from(target.querySelectorAll('a[name]')).some(
        (anchor) => anchor.getAttribute('name') === id,
      )

    return hasSection ? null : `Link to a missing section ${href}`
  }

  const problems = new Map<string, Set<string>>()

  for (const [file, document] of documents) {
    const page = file.replace(/index\.html$/, '')
    const found = [
      ...findUrls(document).map((href) => findProblem(href, page)),
      ...Array.from(
        document.querySelectorAll('.undefined'),
        ({ localName, className }) =>
          `Class "undefined" in <${localName} class="${className}">`,
      ),
    ]

    for (const problem of found) {
      if (!problem) continue

      problems.set(problem, (problems.get(problem) ?? new Set()).add(page))
    }
  }

  return problems
}

if (import.meta.main) {
  const problems = await findProblems('dist')

  for (const [problem, pages] of problems) {
    const listed = [...pages].slice(0, MAX_LISTED_PAGES).join(', ')
    const rest = pages.size - MAX_LISTED_PAGES

    console.error(
      `${problem} on ${listed}${rest > 0 ? ` and ${rest} more` : ''}`,
    )
  }

  if (problems.size > 0) process.exitCode = 1
}
