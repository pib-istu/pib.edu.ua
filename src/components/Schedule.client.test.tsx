// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { TopBar } from './layout/TopBar'
import { Files } from './Files'
import { Schedule } from './Schedule'
import { createScheduleServer, SCHEDULE_URL } from './Schedule.fixtures'

const PDF = { name: 'Розклад занять', ext: 'pdf', url: '/media/schedule/1.pdf' }
const XLSX = {
  name: 'Розклад дзвінків',
  ext: 'xlsx',
  url: '/media/schedule/2.xlsx',
}

const stubServer = (
  createResponse: (request: Request) => Response | Promise<Response>,
) => {
  const fetchMock = vi.fn(createScheduleServer(createResponse))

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

  root.innerHTML = renderToStaticMarkup(<Files files={files} />)
  return Array.from(root.querySelectorAll('li'))
}

beforeEach(() => {
  // As on `/other/schedule/`: one list in the popup of the top bar, one on the page
  document.body.innerHTML = renderToStaticMarkup(
    <>
      <TopBar />
      <Schedule />
      <Files id="unrelated" files={[]} />
    </>,
  )
})

afterEach(() => {
  vi.useRealTimers()
})

const findStatuses = () =>
  Array.from(document.querySelectorAll('[role="status"]'))

const expectMessage = (message: string) => {
  expect(findStatuses()).toHaveLength(2)
  for (const status of findStatuses()) {
    const visible = status.querySelectorAll(':scope > :not([hidden])')

    expect(visible).toHaveLength(1)
    expect(visible[0]?.textContent).toContain(message)
  }
}

it('waits for the first opening when only the popup has a schedule', async () => {
  const fetchMock = stubServer(() => Response.json([PDF]))

  document.body.innerHTML = renderToStaticMarkup(<TopBar />)
  await runClientScript()
  expect(fetchMock).not.toHaveBeenCalled()

  const button = document.querySelector('button')

  button?.click()
  // The top bar's click handler still has to reveal the live region.
  expect(findStatuses()[0]?.querySelector(':scope > :not([hidden])')).toBeNull()
  button?.click()
  button?.click()
  await vi.waitFor(() => expect(findLists()[0]?.childElementCount).toBe(1))
  expect(fetchMock).toHaveBeenCalledOnce()
})

it('fills only the schedule lists, with one request', async () => {
  const fetchMock = stubServer(() => Response.json([PDF, XLSX]))

  await runClientScript()
  await vi.waitFor(() => {
    for (const list of findLists())
      expect(Array.from(list.children)).toEqual(renderFiles([PDF, XLSX]))
  })

  document.querySelector('button')?.click()
  expectMessage(PDF.name)
  expect(findLists()).toHaveLength(2)
  expect(document.querySelectorAll('#unrelated li')).toHaveLength(0)
  expect(fetchMock).toHaveBeenCalledOnce()
})

it('requests nothing on a page without a schedule', async () => {
  const fetchMock = stubServer(() => Response.json([PDF]))

  document.body.innerHTML = renderToStaticMarkup(<Files files={[]} />)
  await runClientScript()

  expect(fetchMock).not.toHaveBeenCalled()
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

  await runClientScript()
  await vi.waitFor(() => expectMessage('Розкладу поки немає.'))

  expect(consoleError).not.toHaveBeenCalled()
})

it.each<{ name: string; createResponse: () => Response }>([
  {
    name: 'the response has an error status',
    createResponse: () => Response.json([], { status: 503 }),
  },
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

    expectMessage('Не вдалося завантажити розклад.')
    for (const status of findStatuses())
      expect(
        status.querySelector(':scope > :not([hidden]) button')?.textContent,
      ).toBe('Спробувати ще раз')
    expect(findLists().map((list) => list.childElementCount)).toEqual([0, 0])
  },
)

it('times out at ten seconds and shares one retry across both lists', async () => {
  const consoleError = vi.spyOn(console, 'error').mockReturnValue()
  const fetchMock = stubServer(
    (request) =>
      new Promise((_resolve, reject) => {
        request.signal.addEventListener('abort', () =>
          reject(new DOMException('Aborted', 'AbortError')),
        )
      }),
  )

  vi.useFakeTimers()
  await runClientScript()
  await vi.advanceTimersByTimeAsync(9999)
  expectMessage('Завантажуємо розклад…')
  await vi.advanceTimersByTimeAsync(1)
  expect(consoleError).toHaveBeenCalledOnce()

  fetchMock.mockImplementation(createScheduleServer(() => Response.json([PDF])))
  const retry = findStatuses().at(-1)?.querySelector('button')

  retry?.click()
  retry?.click()
  expectMessage('Завантажуємо розклад…')
  vi.useRealTimers()
  await vi.waitFor(() =>
    expect(findLists().map((list) => list.childElementCount)).toEqual([1, 1]),
  )
  expect(fetchMock).toHaveBeenCalledTimes(2)
})

it('times out when the headers arrive but the response body stalls', async () => {
  const consoleError = vi.spyOn(console, 'error').mockReturnValue()
  const abortError = new DOMException('Aborted', 'AbortError')

  stubServer((request) => {
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        request.signal.addEventListener('abort', () =>
          controller.error(abortError),
        )
      },
    })

    return new Response(body)
  })

  vi.useFakeTimers()
  await runClientScript()
  await vi.advanceTimersByTimeAsync(10_000)

  expectMessage('Не вдалося завантажити розклад.')
  expect(consoleError).toHaveBeenCalledWith(
    'Failed to load the schedule',
    expect.objectContaining({
      message: 'Connection timeout',
      cause: abortError,
    }),
  )
})
