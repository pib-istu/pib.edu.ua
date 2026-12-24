// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

import { HomeNews } from './HomeNews'

vi.mock(import('../articles'), async (importOriginal) => ({
  ...(await importOriginal()),
  NEWS: [
    ...[8, 9, 10, 11, 12].map((number) => ({
      href: `/home/news/${number}-news` as const,
      date: '2020-07-19',
      title: `News ${number}`,
    })),
    {
      href: '/home/news/7-news' as const,
      date: '2020-01-01',
      title: 'a'.repeat(101),
    },
    {
      href: '/home/news/6-news' as const,
      date: '2019-01-01',
      title: 'Old news',
    },
  ],
  EVENTS: [
    {
      href: '/home/events/1-event' as const,
      date: '2013-12-11',
      title: 'b'.repeat(100),
    },
  ],
}))

describe('HomeNews', () => {
  const root = document.createElement('div')

  root.innerHTML = renderToStaticMarkup(<HomeNews />)

  const findTitles = (section: string) =>
    Array.from(
      root.querySelectorAll(`li a[href^="/home/${section}/"]`),
      (link) => link.textContent,
    )

  it('shows six news with the highest numbers', () => {
    expect(findTitles('news').slice(0, 5)).toEqual([
      'News 12',
      'News 11',
      'News 10',
      'News 9',
      'News 8',
    ])
    expect(findTitles('news')).toHaveLength(6)
  })

  it('cuts titles longer than 100 characters', () => {
    expect(findTitles('news').at(-1)).toBe(`${'a'.repeat(100)}...`)
    expect(findTitles('events')).toEqual(['b'.repeat(100)])
  })
})
