import { Disclosure } from '../Disclosure.client'

export const choices = Array.from(
  document.querySelectorAll<HTMLElement>('[data-admission-choice]'),
  (button) => new Disclosure(button, 500),
)

choices.forEach((choice) =>
  choice.button.addEventListener('click', () => {
    // Only one section is open at a time
    choices
      .filter((other) => other !== choice)
      .forEach((other) => other.toggle(false))
    choice.toggle()

    // Displayed only when the other choices have folded away. Without them the chosen one could be outside of the window
    const change = choice.button.querySelector<HTMLElement>(
      '[data-admission-change]',
    )

    if (change && change.offsetWidth > 0)
      choice.button.closest('[data-admission-choice-group]')?.scrollIntoView()
  }),
)
