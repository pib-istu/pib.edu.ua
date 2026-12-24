import { Disclosure } from '../Disclosure.client'

const sections = Array.from(
  document.querySelectorAll<HTMLElement>('[data-admission-choice]'),
  (button) => new Disclosure(button, 500),
)

sections.forEach((section) =>
  section.button.addEventListener('click', () => {
    // Only one section is open at a time
    sections
      .filter((other) => other !== section)
      .forEach((other) => other.toggle(false))
    section.toggle()
  }),
)
