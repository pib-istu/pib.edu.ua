import { Disclosure } from '../../Disclosure.client'

document
  .querySelectorAll<HTMLElement>('[data-entrance-details]')
  .forEach((button) => {
    const details = new Disclosure(button, 300)

    button.addEventListener('click', () => details.toggle())
  })
