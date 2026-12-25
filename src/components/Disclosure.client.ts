type Size = Partial<Record<'height' | 'paddingTop' | 'paddingBottom', string>>

const CLOSED: Size = {
  height: '0px',
  paddingTop: '0px',
  paddingBottom: '0px',
}

/** Sine that starts and ends slowly */
const EASING = 'cubic-bezier(0.364, 0, 0.636, 1)'

const measure = (element: Element): Size => {
  const { height, paddingTop, paddingBottom } = getComputedStyle(element)

  return { height, paddingTop, paddingBottom }
}

/**
 * Content that slides open and closed under its button
 *
 * The button names the content in `aria-controls` and shows the state in `aria-expanded`.
 * Closed content is `hidden`.
 */
export class Disclosure {
  readonly button: HTMLElement
  readonly content: HTMLElement
  readonly #durationMs: number
  #animation: Animation | null = null

  constructor(button: HTMLElement, durationMs: number) {
    const id = button.getAttribute('aria-controls') ?? ''
    const content = document.getElementById(id)

    if (!content) throw new Error(`No element with ID "${id}" to open`)

    this.button = button
    this.content = content
    this.#durationMs = durationMs

    // Not in the markup, because without the script the content is open
    button.setAttribute('aria-expanded', String(!content.hidden))
  }

  get isOpen() {
    return this.button.getAttribute('aria-expanded') === 'true'
  }

  /** Opens or closes it at once, without the animation */
  setOpen(isOpen: boolean) {
    this.#animation?.cancel()
    this.button.setAttribute('aria-expanded', String(isOpen))
    this.content.hidden = !isOpen
    this.content.inert = !isOpen
  }

  toggle(isOpen = !this.isOpen) {
    if (isOpen === this.isOpen) return

    // The previous animation can still run, so this one starts where it stopped
    const from = this.content.hidden ? CLOSED : measure(this.content)

    this.#animation?.cancel()
    this.button.setAttribute('aria-expanded', String(isOpen))

    // Browsers from 2022 can't keep focus out of content that is still closing
    if (!isOpen && !('inert' in HTMLElement.prototype)) {
      this.setOpen(false)
      return
    }

    this.content.hidden = false
    // Otherwise focus could move into content that is about to disappear
    this.content.inert = !isOpen

    const to = isOpen ? measure(this.content) : CLOSED
    const isMotionReduced = matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const animation = this.content.animate(
      [
        { ...from, overflow: 'hidden' },
        { ...to, overflow: 'hidden' },
      ],
      {
        duration: isMotionReduced ? 0 : this.#durationMs,
        easing: EASING,
        // Until the handler below runs
        fill: 'forwards',
      },
    )

    // Doesn't run for canceled animations
    animation.onfinish = () => {
      this.content.hidden = !isOpen
      animation.cancel()
    }
    this.#animation = animation
  }
}
