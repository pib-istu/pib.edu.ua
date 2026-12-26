// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'

import { RelatedCourses, type RelatedCoursesProps } from './RelatedCourses'

const renderTable = (duration: RelatedCoursesProps['duration']) => {
  const page = document.createElement('div')

  page.innerHTML = renderToStaticMarkup(
    <RelatedCourses
      sourceHeading="Професії"
      targetHeading="Спеціальності"
      year={2}
      duration={duration}
      groups={[
        {
          targets: [
            { code: '01', name: 'Музика' },
            { code: '02', name: 'Спів' },
          ],
          sources: [{ code: '11', name: 'Піаніст' }, { name: 'Хорист' }],
        },
      ]}
    />,
  )

  return page
}

it('shares one target header across coded and uncoded sources', () => {
  const page = renderTable({ fullTime: '3', partTime: '4' })
  const target = page.querySelector<HTMLTableCellElement>(
    'th[scope="rowgroup"]',
  )
  const sources = page.querySelectorAll(
    'tbody tr:not([aria-hidden]) td:first-child',
  )

  expect(Array.from(sources, (cell) => cell.textContent)).toEqual([
    '11 Піаніст',
    'Хорист',
  ])
  expect(target?.rowSpan).toBe(2)
  expect(
    Array.from(target?.children ?? [], (course) => course.textContent),
  ).toEqual(['01 Музика', '02 Спів'])
})

it('pairs each duration with its study mode', () => {
  const page = renderTable({ fullTime: '3', partTime: '4' })
  const duration = page.querySelector('tbody td[rowspan]:last-child')

  expect(duration?.textContent).toContain('денна форма 3')
  expect(duration?.textContent).toContain('заочна форма 4')
})

it('shows years and months together without study modes', () => {
  const page = renderTable({ years: '1 рік', months: '6 місяців' })
  const duration = page.querySelector('tbody td[rowspan]:last-child')

  expect(duration?.textContent).toContain('1 рік')
  expect(duration?.textContent).toContain('6 місяців')
  expect(page.textContent).not.toContain('форма')
})
