import { Slider } from '../Slider.client'

const root = document.querySelector<HTMLElement>('[data-teaser]')

if (root) {
  const buttons = root.querySelectorAll('[data-teaser-button]')

  const slider = new Slider(root, {
    intervalMs: 8_000,
    // Sine that starts and ends slowly
    easing: 'cubic-bezier(0.364, 0, 0.636, 1)',
    nextFrom: 'bottom',
    onChange: (current) =>
      buttons.forEach((button, index) => {
        button.setAttribute('aria-current', String(index === current))
      }),
  })

  buttons.forEach((button, index) =>
    button.addEventListener('click', () =>
      slider.show(index, index === slider.index - 1 ? 'previous' : 'next'),
    ),
  )
  slider.play()

  // Posters of the other slides wait for the rest of the page, but have to be there before their slide moves in
  window.addEventListener('load', () =>
    root
      .querySelectorAll<HTMLImageElement>('[data-teaser-poster]')
      .forEach((poster) => {
        poster.loading = 'eager'
      }),
  )
}
