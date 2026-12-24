import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, spyOn, userEvent } from 'storybook/test'

import { waitUntilShown } from '../../.storybook/play'
import headerStyles from './FrontHeader.module.scss'
import FrontTeaser from './FrontTeaser'

const meta = {
  component: FrontTeaser,
  decorators: [
    // The home page adds this stylesheet and positions the slider inside its header
    (Story) => (
      <>
        <link
          rel="stylesheet"
          href="/modules/mod_icetabs/themes/default-black/assets/style.css"
        />
        <div className={headerStyles.root}>
          <div className={headerStyles.wrapper}>
            <Story />
          </div>
        </div>
      </>
    ),
  ],
  parameters: {
    site: { hasClientScript: true },
    docs: { story: { height: '700px' } },
  },
} satisfies Meta<typeof FrontTeaser>

export default meta

type Story = StoryObj<typeof meta>

/** The slider changes slides every 8 seconds, which is long for a test */
const shortenIntervals = () => {
  const startInterval = globalThis.setInterval.bind(globalThis)

  return spyOn(globalThis, 'setInterval').mockImplementation(
    (handler, delay = 0) => startInterval(handler, Math.min(delay, 2_000)),
  )
}

export const Default: Story = {
  play: async ({ canvas }) => {
    /** Every teaser has a slide and an item in the list next to it */
    const findTeaser = (name: string) => ({
      navItem: canvas.getByRole('heading', { name, level: 4 }),
      slide: canvas.getByRole('heading', { name, level: 3, hidden: true }),
    })

    /** The picture of a slide and the text on it link to the same place */
    const checkLinks = async (name: string, href: string) => {
      const links = canvas.getAllByRole('link', {
        name: new RegExp(`^${name}`),
      })

      await expect(links).toHaveLength(2)

      for (const link of links) await expect(link).toHaveAttribute('href', href)
    }

    const findPictureUrl = (name: string) =>
      canvas.getByTitle(name).querySelector('img')?.getAttribute('src') ?? ''

    const first = findTeaser('Вступ 2025')
    const last = findTeaser('Військова кафедра')

    // Until the slider starts, its last slide covers the first one
    await waitUntilShown(first.slide)

    // Never the next one in the list, because autoplay could show it instead of the click
    for (const name of [
      'Вступ без ЗНО',
      'Військова кафедра',
      '6 кроків для вступу',
      'Полтавський бізнес-коледж',
      'Вступ 2025',
    ]) {
      const { navItem, slide } = findTeaser(name)

      await userEvent.click(navItem)
      await waitUntilShown(slide)
    }

    // These open their picture in full size
    for (const name of [
      'Вступ 2025',
      '6 кроків для вступу',
      'Військова кафедра',
    ])
      await checkLinks(name, findPictureUrl(name))

    await checkLinks(
      'Вступ без ЗНО',
      '/images/hero/ФПБК%20ВСТУП%20БЕЗ%20%20ЗНО.doc',
    )
    await checkLinks('Полтавський бізнес-коледж', '/business-college/about')

    // After the last slide the first one comes on its own
    const intervals = shortenIntervals()

    await userEvent.click(last.navItem)
    await waitUntilShown(last.slide)
    await waitUntilShown(first.slide)

    // The click starts the usual interval again, so the story ends on the first slide
    intervals.mockRestore()
    await userEvent.click(first.navItem)
    await waitUntilShown(first.slide)
  },
}
