import { Slider } from '../Slider.client'

const root = document.querySelector<HTMLElement>('[data-opinions]')

if (root) {
  const dots = root.querySelectorAll('[data-opinions-dot]')

  const slider = new Slider(root, {
    intervalMs: 10_000,
    // Sine that ends slowly
    easing: 'cubic-bezier(0.366, 0.579, 0.659, 1)',
    nextFrom: 'left',
    onChange: (current) =>
      dots.forEach((dot, index) =>
        dot.toggleAttribute('data-is-current', index === current),
      ),
  })

  root.querySelector('[data-opinions-controls]')?.removeAttribute('hidden')

  // Clicks while an opinion moves are ignored
  root.querySelector('[data-opinions-next]')?.addEventListener('click', () => {
    if (!slider.isMoving) slider.next()
  })
  root
    .querySelector('[data-opinions-previous]')
    ?.addEventListener('click', () => {
      if (!slider.isMoving) slider.previous()
    })
  slider.play()
}
