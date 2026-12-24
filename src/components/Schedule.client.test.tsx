// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, expect, it, vi } from 'vitest'

import { Files } from './Files'
import Schedule from './Schedule'

const SCHEDULE_URL = 'https://pib.edu.ua/api/schedule-files/'

const PDF = { name: 'Розклад занять', ext: 'pdf', url: '/media/schedule/1.pdf' }
const XLSX = {
  name: 'Розклад дзвінків',
  ext: 'xlsx',
  url: '/media/schedule/2.xlsx',
}

/** Answers only the request that the server supports */
const stubServer = (createResponse: () => Response) => {
  const fetchMock = vi.fn<typeof fetch>(
    (input, init) =>
      // Errors thrown here become rejections, as in the real `fetch`
      new Promise((resolve) => {
        const { method, url } = new Request(input, init)

        if (method !== 'GET' || url !== SCHEDULE_URL)
          throw new TypeError(`Unexpected request: ${method} ${url}`)

        resolve(createResponse())
      }),
  )

  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

/** The script starts as soon as it's imported, so every test needs a fresh copy */
const runClientScript = async () => {
  vi.resetModules()
  await import('./Schedule.client')
}

const findLists = () =>
  Array.from(document.querySelectorAll('ul:not(#unrelated ul)'))

/** The list as React would render it, because both have to look the same */
const renderFiles = (files: readonly (typeof PDF)[]) => {
  const root = document.createElement('div')

  root.innerHTML = renderToStaticMarkup(
    <Files files={files.map((file) => ({ type: 'file', ...file }))} />,
  )
  return Array.from(root.querySelectorAll('li'))
}

beforeEach(() => {
  // As on `/other/schedule/`: one list in the popup of the top bar, one on the page
  document.body.innerHTML = renderToStaticMarkup(
    <>
      <Schedule />
      <Schedule />
      <Files id="unrelated" files={[]} />
    </>,
  )
})

it('fills only the schedule lists, with one request', async () => {
  const fetchMock = stubServer(() => Response.json([PDF, XLSX]))

  await runClientScript()
  await vi.waitFor(() => {
    for (const list of findLists())
      expect(Array.from(list.children)).toEqual(renderFiles([PDF, XLSX]))
  })

  expect(findLists()).toHaveLength(2)
  expect(document.querySelectorAll('#unrelated li')).toHaveLength(0)
  expect(fetchMock).toHaveBeenCalledOnce()
})

it('asks the server for changes instead of trusting a cached list', async () => {
  const fetchMock = stubServer(() => Response.json([PDF]))

  await runClientScript()

  expect(fetchMock).toHaveBeenCalledWith(
    SCHEDULE_URL,
    expect.objectContaining({ cache: 'no-cache' }),
  )
})

it('shows files without an extension as files of unknown type', async () => {
  const { ext: _ext, ...fileWithoutExt } = PDF

  stubServer(() => Response.json([fileWithoutExt]))

  await runClientScript()
  await vi.waitFor(() =>
    expect(Array.from(findLists()[0]?.children ?? [])).toEqual(
      renderFiles([{ ...PDF, ext: '' }]),
    ),
  )
})

it('accepts an empty list without an error', async () => {
  const consoleError = vi.spyOn(console, 'error').mockReturnValue()

  stubServer(() => Response.json([]))
  // Something to remove, so it's visible when the script is done
  findLists().forEach((list) => list.append(document.createElement('li')))

  await runClientScript()
  await vi.waitFor(() =>
    expect(findLists().map((list) => list.childElementCount)).toEqual([0, 0]),
  )

  expect(consoleError).not.toHaveBeenCalled()
})

it.each<{ name: string; createResponse: () => Response }>([
  {
    name: 'the server has no schedule folder',
    createResponse: () => Response.json(null),
  },
  {
    name: 'a file has no URL',
    createResponse: () => Response.json([PDF, { name: 'Без адреси' }]),
  },
  {
    name: 'the response is not a list',
    createResponse: () => Response.json({ files: [PDF] }),
  },
  {
    name: 'the network fails',
    createResponse: () => {
      throw new TypeError('Failed to fetch')
    },
  },
])(
  'logs an error and keeps the lists empty when $name',
  async ({ createResponse }) => {
    const consoleError = vi.spyOn(console, 'error').mockReturnValue()

    stubServer(createResponse)

    await runClientScript()
    await vi.waitFor(() => expect(consoleError).toHaveBeenCalledOnce())

    expect(findLists().map((list) => list.childElementCount)).toEqual([0, 0])
  },
)
