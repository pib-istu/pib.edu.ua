type Direction = 'next' | 'previous'

const DURATION = 700

/** Values of `translate` outside of the frame, by the side that the next slide comes from */
const SIDES = {
  bottom: { next: '0 100%', previous: '0 -100%' },
  left: { next: '-100% 0', previous: '100% 0' },
} as const

interface Options {
  /** Time between slides, in milliseconds */
  readonly interval: number
  readonly easing: string
  /** The previous slide comes from the opposite side */
  readonly nextFrom: keyof typeof SIDES
  readonly onChange?: (index: number) => void
}

const isMotionReduced = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches

/** Moves slides of the `Slider` component inside `root`, which can also have controls */
export class Slider {
  readonly #root: HTMLElement
  readonly #slides: readonly HTMLElement[]
  readonly #options: Options
  #index = 0
  #timer: ReturnType<typeof setInterval> | undefined

  constructor(root: HTMLElement, options: Options) {
    const frame = root.querySelector('[data-slider]')

    this.#root = root
    this.#slides = Array.from(
      root.querySelectorAll<HTMLElement>('[data-slide]'),
    )
    this.#options = options

    this.#slides.forEach((slide, index) => {
      slide.inert = index !== this.#index
    })

    frame?.addEventListener('mouseenter', () => this.#stop())
    frame?.addEventListener('mouseleave', () => this.play())
    root.addEventListener('focusin', () => {
      if (this.#hasKeyboardFocus) this.#stop()
    })
    root.addEventListener('focusout', () => {
      if (!this.#timer && !frame?.matches(':hover')) this.play()
    })
  }

  get index() {
    return this.#index
  }

  get isMoving() {
    return this.#slides.some((slide) => slide.getAnimations().length > 0)
  }

  /** A click focuses a button too, but doesn't make its focus visible */
  get #hasKeyboardFocus() {
    return this.#root.querySelector(':focus-visible') !== null
  }

  /** Starts to count the time until the next slide from the beginning */
  play() {
    this.#stop()

    if (isMotionReduced() || this.#hasKeyboardFocus) return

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
    entering.inert = false
    leaving.inert = true
    this.#move(entering, start, '0 0')
    this.#move(leaving, '0 0', end)
    this.#options.onChange?.(index)
    this.play()
  }

  #stop() {
    clearInterval(this.#timer)
    this.#timer = undefined
  }

  /** Replaces the previous movement of the slide */
  #move(slide: HTMLElement, from: string, to: string) {
    slide.getAnimations().forEach((animation) => animation.cancel())

    if (isMotionReduced()) return

    slide.animate(
      { translate: [from, to], visibility: ['visible', 'visible'] },
      { duration: DURATION, easing: this.#options.easing },
    )
  }
}
