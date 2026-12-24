import { Disclosure } from '../Disclosure.client'

const button = document.querySelector<HTMLElement>('[data-schedule-button]')

if (button) {
  const popup = new Disclosure(button, 300)

  button.addEventListener('click', () => popup.toggle())

  const closeFromOutside = ({ target }: Event) => {
    const isInside =
      target instanceof Node &&
      (button.contains(target) || popup.content.contains(target))

    if (!isInside) popup.toggle(false)
  }

  document.addEventListener('click', closeFromOutside)
  document.addEventListener('focusin', closeFromOutside)

  document.addEventListener('keydown', ({ key }) => {
    if (key !== 'Escape' || !popup.isOpen) return

    popup.toggle(false)
    button.focus()
  })
}
