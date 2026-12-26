type Direction = 'next' | 'previous'

const DURATION_MS = 700

/** Without a `scroll` event for this long, scrolling is over. Safari knows `scrollend` only since version 26.2 */
const SCROLL_END_MS = 150

/** Arguments of `translate()` outside of the frame, by the side that the next slide comes from */
const SIDES = {
  bottom: { next: '0, 100%', previous: '0, -100%' },
  left: { next: '-100%, 0', previous: '100%, 0' },
} as const

interface Options {
  /** Time between slides */
  readonly intervalMs: number
  readonly easing: string
  /** The previous slide comes from the opposite side */
  readonly nextFrom: keyof typeof SIDES
  /** Also runs when a visitor scrolls to another slide */
  readonly onChange?: (index: number) => void
}

/**
 * Moves slides of the `Slider` component inside `root`, which can also have controls
 *
 * Where styles make slides snap, visitors scroll them instead: all slides are available,
 * nothing moves by itself, and methods only scroll to a slide.
 */
export class Slider {
  readonly #root: HTMLElement
  readonly #frame: HTMLElement
  readonly #slides: readonly HTMLElement[]
  readonly #dots: NodeListOf<HTMLElement>
  readonly #options: Options
  readonly #reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  #index = 0
  /** Visitors scroll slides, and the script doesn't move them */
  #isScrollable = false
  /** Slides on the way to the chosen one don't become current */
  #isScrollingToChosen = false
  /** Width of the frame when a slide was last put into its place */
  #width = 0
  #isHovered = false
  #timer: ReturnType<typeof setInterval> | undefined
  #scrollTimer: ReturnType<typeof setTimeout> | undefined

  constructor(root: HTMLElement, options: Options) {
    const slider = root.querySelector<HTMLElement>('[data-slider]')
    const frame = slider?.querySelector<HTMLElement>('[data-slider-frame]')

    if (!slider || !frame) throw new Error('No slider to move')

    this.#root = root
    this.#frame = frame
    this.#slides = Array.from(
      frame.querySelectorAll<HTMLElement>('[data-slide]'),
    )
    this.#dots = root.querySelectorAll('[data-slider-dot]')
    this.#options = options

    if (this.#canScroll) {
      this.#isScrollable = true
      this.#width = frame.clientWidth
      // Visitors can scroll before the script starts
      this.#setCurrent(this.#nearestIndex)

      // Slides are measured later, and until then the frame would grow to the highest one
      if (this.#isFitted) frame.style.height = `${frame.offsetHeight}px`
    } else this.#start()

    root
      .querySelector('[data-slider-next]')
      ?.addEventListener('click', () => this.#showNeighbour('next'))
    root
      .querySelector('[data-slider-previous]')
      ?.addEventListener('click', () => this.#showNeighbour('previous'))
    this.#dots.forEach((dot, index) =>
      dot.addEventListener('click', () => this.show(index, 'next')),
    )

    // Styles change with the width of the window
    window.addEventListener('resize', () => this.#updateLayout())
    frame.addEventListener('scroll', () => this.#onScroll(), { passive: true })

    // Only slides, because the frame changes its height itself
    const resizeObserver = new ResizeObserver(() => {
      // Safari can run the script before it has the styles
      this.#updateLayout()
      this.#fitHeight()
    })

    this.#slides.forEach((slide) => resizeObserver.observe(slide))

    // The pointer can be there before the script starts
    this.#isHovered = slider.matches(':hover')
    slider.addEventListener('mouseenter', () => {
      this.#isHovered = true
      this.#stop()
    })
    slider.addEventListener('mouseleave', () => {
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

  get #animations() {
    return this.#slides.flatMap((slide) => slide.getAnimations())
  }

  get #canScroll() {
    return getComputedStyle(this.#frame).scrollSnapType.startsWith('x')
  }

  /** The frame is as high as the current slide, not as the highest one */
  get #isFitted() {
    return getComputedStyle(this.#frame).alignItems === 'start'
  }

  /** The slide that takes most of the frame. All slides are as wide as the frame, with the same gap between them */
  get #nearestIndex() {
    const [, second] = this.#slides

    return second ? Math.round(this.#frame.scrollLeft / second.offsetLeft) : 0
  }

  /** A click focuses a button too, but doesn't make its focus visible */
  get #hasKeyboardFocus() {
    return this.#root.querySelector(':focus-visible') !== null
  }

  /** Starts to count the time until the next slide from the beginning, unless a visitor needs the current one to stay */
  play() {
    this.#stop()

    if (
      this.#isScrollable ||
      this.#isHovered ||
      this.#hasKeyboardFocus ||
      this.#reducedMotion.matches
    )
      return

    this.#timer = setInterval(() => this.next(), this.#options.intervalMs)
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

    if (this.#isScrollable) {
      // The end of an earlier scroll would override this choice. Only `scroll` events start the timer again,
      // because browsers can start to scroll later than it runs out
      clearTimeout(this.#scrollTimer)
      this.#isScrollingToChosen = true
      this.#scrollTo(
        entering,
        this.#reducedMotion.matches ? 'instant' : 'smooth',
      )
      this.#setCurrent(index)

      return
    }

    const { next, previous } = SIDES[this.#options.nextFrom]
    const [start, end] =
      direction === 'next' ? [next, previous] : [previous, next]

    this.#setActive(entering, true)
    this.#setActive(leaving, false)
    this.#move(entering, start, '0, 0')
    this.#move(leaving, '0, 0', end)
    this.#changeIndex(index)
    this.play()
  }

  /** For arrows. Clicks while a slide moves are ignored */
  #showNeighbour(direction: Direction) {
    if (this.#animations.length > 0) return

    if (direction === 'next') this.next()
    else this.previous()
  }

  #changeIndex(index: number) {
    this.#index = index
    this.#dots.forEach((dot, dotIndex) =>
      dot.setAttribute('aria-current', String(dotIndex === index)),
    )
    this.#options.onChange?.(index)
  }

  // Slides that visitors scroll
  // ---------------------------

  #updateLayout() {
    if (this.#canScroll === this.#isScrollable) {
      this.#keepCurrent()

      return
    }

    this.#isScrollable = !this.#isScrollable

    if (this.#isScrollable) this.#release()
    else {
      this.#start()
      this.play()
    }
  }

  /** Takes back everything that `#start` and movements set */
  #release() {
    this.#stop()
    this.#animations.forEach((animation) => animation.cancel())
    this.#frame.removeAttribute('data-is-started')
    this.#slides.forEach((slide) => this.#setActive(slide, true))

    this.#scrollToCurrent()
    this.#fitHeight()
  }

  #scrollToCurrent() {
    const current = this.#slides[this.#index]

    this.#width = this.#frame.clientWidth

    if (current) this.#scrollTo(current, 'instant')
  }

  /** When a phone turns, some browsers leave the frame at another slide. Tells whether it had to scroll back */
  #keepCurrent() {
    if (!this.#isScrollable || this.#frame.clientWidth === this.#width)
      return false

    this.#scrollToCurrent()

    return true
  }

  #onScroll() {
    // Browsers can report the scrolling before the new size
    if (!this.#isScrollable || this.#keepCurrent()) return

    if (!this.#isScrollingToChosen) this.#setCurrent(this.#nearestIndex)

    this.#waitForScrollEnd()
  }

  /** The height changes only after scrolling, because browsers can stop it when the frame changes */
  #waitForScrollEnd() {
    clearTimeout(this.#scrollTimer)
    this.#scrollTimer = setTimeout(() => {
      this.#isScrollingToChosen = false
      // A visitor can stop on the way to the chosen slide
      this.#setCurrent(this.#nearestIndex)

      // Focus in a slide that is higher than the frame scrolls down to it
      if (this.#frame.scrollTop > 0) this.#frame.scrollTop = 0

      this.#fitHeight()
    }, SCROLL_END_MS)
  }

  #setCurrent(index: number) {
    if (index !== this.#index) this.#changeIndex(index)
  }

  #scrollTo(slide: HTMLElement, behavior: ScrollBehavior) {
    this.#frame.scrollTo({ left: slide.offsetLeft, behavior })
  }

  #fitHeight() {
    const current = this.#slides[this.#index]

    if (this.#isScrollable && this.#isFitted && current)
      this.#frame.style.height = `${current.offsetHeight}px`
  }

  // Slides that the script moves
  // ----------------------------

  /** Takes back everything that scrolling set */
  #start() {
    clearTimeout(this.#scrollTimer)
    this.#isScrollingToChosen = false
    this.#frame.style.height = ''
    this.#frame.scrollTo({ left: 0, behavior: 'instant' })
    this.#slides.forEach((slide, index) =>
      this.#setActive(slide, index === this.#index),
    )
    this.#frame.toggleAttribute('data-is-started', true)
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
      if (isActive) link.removeAttribute('tabindex')
      else link.tabIndex = -1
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
      { duration: DURATION_MS, easing: this.#options.easing },
    )
  }
}
