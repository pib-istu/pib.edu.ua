import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent } from 'storybook/test'

import {
  forceHover,
  waitUntilHidden,
  waitUntilShown,
} from '../../../.storybook/play'
import { withContent } from '../../../.storybook/decorators'
import {
  AdmissionChoice,
  AdmissionChoiceGroup,
  AdmissionChoices,
} from './AdmissionChoices'
import { AdmissionDetails } from './AdmissionDetails'
import { AdmissionSection } from './AdmissionSection'
import { AdmissionStepHeader } from './AdmissionStep'
import { AdmissionTerms } from './AdmissionTerms'

const meta = {
  component: AdmissionChoices,
  decorators: [
    (Story) => (
      <AdmissionChoiceGroup>
        <AdmissionStepHeader number={1} title="Випускником чого Ви є:" />
        <Story />
        <AdmissionSection id="entrance-item1">
          <AdmissionTerms>Вступ після школи</AdmissionTerms>
        </AdmissionSection>
        <AdmissionSection id="entrance-item2">
          <AdmissionTerms>
            <p>Вступ після коледжу</p>
            <AdmissionDetails id="entrance-spec" title="Споріднені професії">
              <p>Перелік професій</p>
            </AdmissionDetails>
          </AdmissionTerms>
        </AdmissionSection>
      </AdmissionChoiceGroup>
    ),
    withContent,
  ],
  args: {
    children: (
      <>
        <AdmissionChoice sectionId="entrance-item1">
          Середніх загальноосвітніх навчальних закладів
        </AdmissionChoice>
        <AdmissionChoice
          sectionId="entrance-item2"
          note="для продовження навчання за спорідненими спеціальностями"
        >
          Вищих навчальних закладів
        </AdmissionChoice>
      </>
    ),
  },
} satisfies Meta<typeof AdmissionChoices>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Hover: Story = {
  play: ({ canvas }) =>
    forceHover(
      canvas.getByRole('button', { name: /для продовження навчання/ }),
    ),
}

export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
}

/** On phones the chosen row stays alone until it's clicked again */
export const PhoneChosen: Story = {
  globals: { viewport: { value: 'mobile1' } },
  parameters: { site: { hasClientScript: true } },
  play: async ({ canvas }) => {
    const school = canvas.getByRole('button', { name: /^Середніх/ })
    const college = canvas.getByRole('button', { name: /^Вищих/ })
    const steps = canvas.getByText('Вступ після коледжу')
    const list = canvas.getByText('Перелік професій')

    await expect(college).not.toHaveAccessibleName(/Змінити/)

    await userEvent.click(college)
    await waitUntilShown(steps)
    await expect(school).not.toBeVisible()
    await expect(college).toHaveAccessibleName(/спеціальностями Змінити$/)

    await userEvent.click(canvas.getByRole('button', { name: /^Споріднені/ }))
    await waitUntilShown(list)

    await userEvent.click(college)
    await expect(school).toBeVisible()
    await expect(college).toHaveFocus()
    await expect(college).not.toHaveAccessibleName(/Змінити/)
    await waitUntilHidden(steps)

    // The steps open from their start
    await userEvent.click(college)
    await waitUntilShown(steps)
    await expect(list).not.toBeVisible()
  },
}
