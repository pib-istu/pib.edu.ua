import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import { changeAutoplay, NEVER, waitUntilShown } from '../../.storybook/play'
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

export const Default: Story = {
  beforeEach: () => {
    changeAutoplay(2_000)
  },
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

    /** Waits for the slide, and checks that only its item in the list is highlighted */
    const waitForTeaser = async (name: string) => {
      const { navItem, slide } = findTeaser(name)

      await waitUntilShown(slide)

      const { color } = getComputedStyle(navItem)
      const sameItems = canvas
        .getAllByRole('heading', { level: 4 })
        .filter((item) => getComputedStyle(item).color === color)

      await expect(sameItems).toEqual([navItem])
    }

    const choose = async (name: string) => {
      await userEvent.click(findTeaser(name).navItem)
      await waitForTeaser(name)
    }

    // The slider moves on before any click
    await waitForTeaser('6 кроків для вступу')

    // Otherwise autoplay could show a slide instead of the click. This click still can't tell, so the last item comes again below
    changeAutoplay(NEVER)
    await choose('Військова кафедра')

    await choose('Полтавський бізнес-коледж')
    await choose('Вступ без ЗНО')
    await choose('6 кроків для вступу')
    await choose('Вступ 2025')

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

    // Moves on after a click too, from the last slide to the first
    changeAutoplay(2_000)
    await choose('Військова кафедра')
    await waitForTeaser('Вступ 2025')

    // Not the first item, so screenshots show how the highlight looks elsewhere
    changeAutoplay(NEVER)
    await choose('Вступ без ЗНО')
  },
}
