import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import { withPage } from '../../../.storybook/decorators'
import { waitUntilHidden, waitUntilShown } from '../../../.storybook/play'
import Entrance from './entrance'

const meta = {
  component: Entrance,
  decorators: [withPage],
  parameters: {
    site: {
      pathname: '/entrant/entrance',
      hasClientScript: true,
    },
  },
} satisfies Meta<typeof Entrance>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    const findTrigger = (name: string | RegExp) =>
      canvas.getByRole('button', { name })

    const school = canvas.getByText(/^Особи, які здобули повну загальну/)
    const college = canvas.getByText(/^Випускники вищих .* І-ІІ рівня/)
    const university = canvas.getByText(/^ПІБ МНТУ приймає на третій курс/)
    const specialties = canvas.getByText(/^Даний перелік містить напрями/)
    // Every section has the same list, and this one belongs to the first section
    const [benefits] = canvas.getAllByText(/«Про статус ветеранів/)

    if (!benefits) throw new Error('The first section needs a nested list')

    await waitUntilHidden(school)
    await waitUntilHidden(college)
    await waitUntilHidden(university)

    await userEvent.click(findTrigger(/^Середніх загальноосвітніх/))
    await waitUntilShown(school)
    await waitUntilHidden(benefits)

    await userEvent.click(findTrigger(/^Перелік осіб/))
    await waitUntilShown(benefits)

    await userEvent.click(findTrigger(/^Перелік осіб/))
    await waitUntilHidden(benefits)
    await waitUntilShown(school)

    await userEvent.click(findTrigger(/І-ІІ рівня акредитації/))
    await waitUntilShown(college)
    await waitUntilHidden(school)

    await userEvent.click(findTrigger(/І-ІІ рівня акредитації/))
    await waitUntilHidden(college)

    await userEvent.click(findTrigger(/III-IV рівня акредитації/))
    await waitUntilShown(university)

    // The second click comes while the first section still opens
    await userEvent.click(findTrigger(/^Середніх загальноосвітніх/))
    await userEvent.click(findTrigger(/III-IV рівня акредитації/))
    await waitUntilShown(university)
    await waitUntilHidden(school)

    // The story ends with both levels open, so screenshots show their active items
    await userEvent.click(findTrigger(/І-ІІ рівня акредитації/))
    await waitUntilShown(college)
    await waitUntilHidden(specialties)

    await userEvent.click(findTrigger(/^Споріднені спеціальності/))
    await waitUntilShown(specialties)
  },
}
