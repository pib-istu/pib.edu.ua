type Direction = 'next' | 'previous'

const DURATION = 700

/** Arguments of `translate()` outside of the frame, by the side that the next slide comes from */
const SIDES = {
  bottom: { next: '0, 100%', previous: '0, -100%' },
  left: { next: '-100%, 0', previous: '100%, 0' },
} as const

interface Options {
  /** Time between slides, in milliseconds */
  readonly interval: number
  readonly easing: string
  /** The previous slide comes from the opposite side */
  readonly nextFrom: keyof typeof SIDES
  readonly onChange?: (index: number) => void
}

/** Moves slides of the `Slider` component inside `root`, which can also have controls */
export class Slider {
  readonly #root: HTMLElement
  readonly #slides: readonly HTMLElement[]
  readonly #options: Options
  readonly #reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  #index = 0
  #isHovered = false
  #timer: ReturnType<typeof setInterval> | undefined

  constructor(root: HTMLElement, options: Options) {
    const frame = root.querySelector<HTMLElement>('[data-slider]')

    this.#root = root
    this.#slides = Array.from(
      root.querySelectorAll<HTMLElement>('[data-slide]'),
    )
    this.#options = options

    this.#slides.forEach((slide, index) =>
      this.#setActive(slide, index === this.#index),
    )
    frame?.toggleAttribute('data-is-started', true)

    // The pointer can be there before the script starts
    this.#isHovered = frame?.matches(':hover') ?? false
    frame?.addEventListener('mouseenter', () => {
      this.#isHovered = true
      this.#stop()
    })
    frame?.addEventListener('mouseleave', () => {
      this.#isHovered = false
      this.play()
    })
    root.addEventListener('focusin', () => {
      if (this.#hasKeyboardFocus) this.#stop()
    })
    root.addEventListener('focusout', () => {
      if (!this.#timer) this.play()
    })
    this.#reducedMotion.addEventListener('change', () => {
      if (this.#reducedMotion.matches)
        this.#animations.forEach((animation) => animation.finish())

      this.play()
    })
  }

  get index() {
    return this.#index
  }

  get isMoving() {
    return this.#animations.length > 0
  }

  get #animations() {
    return this.#slides.flatMap((slide) => slide.getAnimations())
  }

  /** A click focuses a button too, but doesn't make its focus visible */
  get #hasKeyboardFocus() {
    return this.#root.querySelector(':focus-visible') !== null
  }

  /** Starts to count the time until the next slide from the beginning, unless a visitor needs the current one to stay */
  play() {
    this.#stop()

    if (
      this.#isHovered ||
      this.#hasKeyboardFocus ||
      this.#reducedMotion.matches
    )
      return

    this.#timer = setInterval(() => this.next(), this.#options.interval)
  }

  next() {
    this.show((this.#index + 1) % this.#slides.length, 'next')
  }

  previous() {
    const { length } = this.#slides

    this.show((this.#index + length - 1) % length, 'previous')
  }

  /** Choosing the current slide only stops autoplay, so it stays */
  show(index: number, direction: Direction) {
    const entering = this.#slides[index]
    const leaving = this.#slides[this.#index]

    this.#stop()

    if (!entering || !leaving || entering === leaving) return

    const { next, previous } = SIDES[this.#options.nextFrom]
    const [start, end] =
      direction === 'next' ? [next, previous] : [previous, next]

    this.#index = index
    this.#setActive(entering, true)
    this.#setActive(leaving, false)
    this.#move(entering, start, '0, 0')
    this.#move(leaving, '0, 0', end)
    this.#options.onChange?.(index)
    this.play()
  }

  #stop() {
    clearInterval(this.#timer)
    this.#timer = undefined
  }

  #setActive(slide: HTMLElement, isActive: boolean) {
    slide.toggleAttribute('data-is-inactive', !isActive)
    slide.inert = !isActive
    // Browsers from 2022 don't know `inert`, and links stay visible for a moment after their slide
    slide.querySelectorAll('a').forEach((link) => {
      link.tabIndex = isActive ? 0 : -1
    })
  }

  /** Replaces the previous movement of the slide */
  #move(slide: HTMLElement, from: string, to: string) {
    slide.getAnimations().forEach((animation) => animation.cancel())

    if (this.#reducedMotion.matches) return

    slide.animate(
      {
        transform: [`translate(${from})`, `translate(${to})`],
        visibility: ['visible', 'visible'],
      },
      { duration: DURATION, easing: this.#options.easing },
    )
  }
}
