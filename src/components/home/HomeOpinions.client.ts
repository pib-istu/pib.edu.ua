// Size observers run in the order of their creation, and the slider has to measure opinions that are already folded
import { showStart } from '../Opinion.client'
import { Slider } from '../Slider.client'

/** Without a `scroll` event for this long, scrolling is over. The same as in `Slider` */
const SCROLL_END_MS = 150

const root = document.querySelector<HTMLElement>('[data-opinions]')
const frame = root?.querySelector<HTMLElement>('[data-slider-frame]')

if (root && frame) {
  const dots = root.querySelectorAll('[data-opinions-dot]')
  const slides = root.querySelectorAll<HTMLElement>('[data-slide]')
  /** Where the last movement ended */
  let settledIndex = 0
  let scrollTimer: ReturnType<typeof setTimeout> | undefined

  const slider = new Slider(root, {
    intervalMs: 10_000,
    // Sine that ends slowly
    easing: 'cubic-bezier(0.366, 0.579, 0.659, 1)',
    nextFrom: 'left',
    onChange: (current) => {
      dots.forEach((dot, index) =>
        dot.toggleAttribute('data-is-current', index === current),
      )

      // Otherwise a tablet that turns from the desktop layout would seem to be swiped to this opinion
      if (frame.hasAttribute('data-is-started')) settledIndex = current
    },
  })

  settledIndex = slider.index

  /** The opinion that a visitor leaves can be much longer, and then the next one is above the window */
  const settle = () => {
    const slide = slides[slider.index]

    // A finger can also stop between two slides
    if (!slide || Math.abs(frame.scrollLeft - slide.offsetLeft) > 1) return

    // The frame also scrolls when a phone turns
    if (slider.index === settledIndex) return

    // Otherwise the keyboard would still fold the opinion that is gone, and the slider would go back to it
    slides[settledIndex]?.querySelector<HTMLElement>(':focus')?.blur()
    settledIndex = slider.index
    showStart(slide)
  }

  frame.addEventListener(
    'scroll',
    () => {
      clearTimeout(scrollTimer)
      scrollTimer = setTimeout(settle, SCROLL_END_MS)
    },
    { passive: true },
  )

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
