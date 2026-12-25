import { Disclosure } from '../Disclosure.client'
import { details } from './AdmissionDetails.client'

export const choices = Array.from(
  document.querySelectorAll<HTMLElement>('[data-admission-choice]'),
  (button) => new Disclosure(button, 500),
)

choices.forEach((choice) =>
  choice.button.addEventListener('click', () => {
    const group = choice.button.closest('[data-admission-choice-group]')
    // Only phones have the choices in a column with the sections, and the others fold away there
    const isRow = group !== null && getComputedStyle(group).display === 'flex'

    // On phones the steps always open from their start. Has to come before the animation measures them
    if (isRow && !choice.isOpen)
      details
        .filter(({ content }) => choice.content.contains(content))
        .forEach((item) => item.setOpen(false))

    // Only one section is open at a time
    choices
      .filter((other) => other !== choice)
      .forEach((other) => other.toggle(false))
    choice.toggle()

    if (!isRow) return

    // Safari doesn't focus buttons on a tap
    choice.button.focus({ preventScroll: true })

    // Without the rows above it, the chosen one could be outside of the window
    if (choice.isOpen) group.scrollIntoView()
  }),
)
