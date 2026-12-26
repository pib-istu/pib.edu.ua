import { Disclosure } from '../Disclosure.client'

export const details = Array.from(
  document.querySelectorAll<HTMLElement>('[data-admission-details]'),
  (button) => new Disclosure(button, 300),
)

details.forEach((item) =>
  item.button.addEventListener('click', () => item.toggle()),
)
