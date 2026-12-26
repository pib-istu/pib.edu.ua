import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import { changeAutoplay, NEVER, waitUntilShown } from '../../../.storybook/play'
import admission2025Image from './assets/HomeTeaserSlider/admission-2025.png?url'
import admission2025StepsImage from './assets/HomeTeaserSlider/admission-2025-steps.png?url'
import military2023Image from './assets/HomeTeaserSlider/military-2023.png?url'
import headerStyles from '../layout/SiteHeader.module.scss'
import { HomeTeaserSlider } from './HomeTeaserSlider'

const meta = {
  component: HomeTeaserSlider,
  decorators: [
    // The home page positions the slider inside its header
    (Story) => (
      <div className={`${headerStyles.root} ${headerStyles.hasTeaser}`}>
        <div className={headerStyles.wrapper}>
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    site: { hasClientScript: true },
    docs: { story: { height: '700px' } },
  },
} satisfies Meta<typeof HomeTeaserSlider>

export default meta

type Story = StoryObj<typeof meta>

/** The script would run only once per page, so only its mark is here. `Slider` has a story that scrolls */
export const Phone: Story = {
  beforeEach: () => {
    document.documentElement.dataset.hasClientScript = ''

    return () => {
      delete document.documentElement.dataset.hasClientScript
    }
  },
  parameters: { site: { hasClientScript: false } },
  globals: { viewport: { value: 'mobile1' } },
}

export const Default: Story = {
  beforeEach: () => {
    changeAutoplay(2_000)
  },
  play: async ({ canvas }) => {
    /** Every teaser has a slide and a button in the list next to it */
    const findTeaser = (name: string) => ({
      button: canvas.getByRole('button', { name }),
      slide: canvas.getByText(name, { selector: 'h3' }),
    })

    /** The picture of the current slide and the text on it link to the same place */
    const checkLinks = async (name: string, href: string) => {
      const links = canvas.getAllByRole('link', {
        name: new RegExp(`^${name}`),
      })

      await expect(links).toHaveLength(2)

      for (const link of links) await expect(link).toHaveAttribute('href', href)
    }

    /** Waits for the slide, and checks that only its button is highlighted */
    const waitForTeaser = async (name: string) => {
      const { button, slide } = findTeaser(name)

      await waitUntilShown(slide)

      const { color } = getComputedStyle(button)
      const sameButtons = canvas
        .getAllByRole('button')
        .filter((item) => getComputedStyle(item).color === color)

      await expect(sameButtons).toEqual([button])
      await expect(button).toHaveAttribute('aria-current', 'true')
    }

    const choose = async (name: string) => {
      await userEvent.click(findTeaser(name).button)
      await waitForTeaser(name)
    }

    // The slider moves on before any click, but only once. Otherwise a slow browser could miss the slide,
    // and autoplay could show a slide instead of a click
    changeAutoplay(NEVER)
    await waitForTeaser('6 кроків для вступу')

    await choose('Військова кафедра')
    await checkLinks('Військова кафедра', military2023Image)

    await choose('Полтавський бізнес-коледж')
    await checkLinks('Полтавський бізнес-коледж', '/business-college/about')

    await choose('Вступ без ЗНО')
    await checkLinks(
      'Вступ без ЗНО',
      '/images/hero/ФПБК%20ВСТУП%20БЕЗ%20%20ЗНО.doc',
    )

    // These open their picture in full size, like the first one above
    await choose('6 кроків для вступу')
    await checkLinks('6 кроків для вступу', admission2025StepsImage)

    await choose('Вступ 2025')
    await checkLinks('Вступ 2025', admission2025Image)

    // Moves on after a click too, from the last slide to the first
    changeAutoplay(2_000)
    await choose('Військова кафедра')
    // Focus from a script looks like focus from a keyboard, which stops the slider
    findTeaser('Військова кафедра').button.blur()
    changeAutoplay(NEVER)
    await waitForTeaser('Вступ 2025')

    // Visitors who use a keyboard have time to read
    changeAutoplay(2_000)
    findTeaser('Вступ 2025').button.focus()
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')
    await waitForTeaser('6 кроків для вступу')
    await new Promise((resolve) => setTimeout(resolve, 3_000))
    await expect(findTeaser('6 кроків для вступу').slide).toBeVisible()
  },
}
