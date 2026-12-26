// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

/** Enough for the script to notice that scrolling is over */
const SCROLL_END_MS = 200

const WIDTH = 300
const BAR_HEIGHT = 76

/** Where opinions start in the window */
let top = 0
const scrollIntoView = vi.fn<(slide: Element) => void>()

const load = async ({ isPhone = true } = {}) => {
  document.body.innerHTML = `
    <div data-opinions>
      <button data-opinions-next></button>
      <div data-slider>
        <div data-slider-frame>${'<div data-slide><div data-opinion-text></div><button></button></div>'.repeat(3)}</div>
      </div>
    </div>`

  const frame = document.querySelector<HTMLElement>('[data-slider-frame]')
  const next = document.querySelector<HTMLElement>('[data-opinions-next]')

  if (!frame || !next) throw new Error('No opinions')

  const slides = [...frame.querySelectorAll<HTMLElement>('[data-slide]')]

  // jsdom doesn't measure
  Object.defineProperty(frame, 'clientWidth', { value: WIDTH })
  slides.forEach((slide, index) => {
    Object.defineProperty(slide, 'offsetLeft', { value: index * WIDTH })
  })
  frame.scrollTo = vi.fn()

  const setPhone = (value: boolean) => {
    frame.style.scrollSnapType = value ? 'x mandatory' : 'none'
    document.documentElement.style.scrollPaddingTop = value
      ? `${BAR_HEIGHT}px`
      : 'auto'
    window.dispatchEvent(new Event('resize'))
  }

  setPhone(isPhone)

  vi.resetModules()
  await import('./HomeOpinions.client')

  return {
    next,
    setPhone,
    slides,
    buttons: slides.map((slide) => slide.querySelector('button')),
    swipe: (left: number) => {
      frame.scrollLeft = left
      frame.dispatchEvent(new Event('scroll'))
    },
  }
}

beforeEach(() => {
  top = -500
  scrollIntoView.mockClear()
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () =>
    Object.assign(new EventTarget(), { matches: false }),
  )
  // Nothing changes its size here
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
    },
  )
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
    () => new DOMRect(0, top),
  )
  Object.assign(Element.prototype, {
    animate: vi.fn(),
    getAnimations: () => [],
    scrollIntoView(this: Element) {
      scrollIntoView(this)
    },
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  Reflect.deleteProperty(Element.prototype, 'animate')
  Reflect.deleteProperty(Element.prototype, 'getAnimations')
  Reflect.deleteProperty(Element.prototype, 'scrollIntoView')
})

describe('opinions of the home page', () => {
  it('shows the start of the next opinion after a swipe', async () => {
    const { slides, swipe } = await load()

    swipe(WIDTH)
    expect(scrollIntoView).not.toHaveBeenCalled()

    vi.advanceTimersByTime(SCROLL_END_MS)
    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith(slides[1])
  })

  it('keeps the page in place when the start is in view', async () => {
    const { swipe } = await load()

    top = BAR_HEIGHT
    swipe(WIDTH)
    vi.advanceTimersByTime(SCROLL_END_MS)

    expect(scrollIntoView).not.toHaveBeenCalled()
  })

  it('waits for the end of the last swipe', async () => {
    const { slides, swipe } = await load()

    swipe(WIDTH)
    vi.advanceTimersByTime(SCROLL_END_MS / 2)
    swipe(WIDTH * 2)
    vi.advanceTimersByTime(SCROLL_END_MS / 2)
    expect(scrollIntoView).not.toHaveBeenCalled()

    vi.advanceTimersByTime(SCROLL_END_MS)
    expect(scrollIntoView).toHaveBeenCalledExactlyOnceWith(slides[2])
  })

  it('ignores a swipe that returns to the same opinion', async () => {
    const { buttons, swipe } = await load()

    buttons[0]?.focus()
    swipe(WIDTH * 0.7)
    swipe(0)
    vi.advanceTimersByTime(SCROLL_END_MS)

    expect(scrollIntoView).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(buttons[0])
  })

  it('takes the focus only from the opinion that is gone', async () => {
    const { buttons, swipe } = await load()

    buttons[0]?.focus()
    swipe(WIDTH)
    vi.advanceTimersByTime(SCROLL_END_MS)
    expect(document.activeElement).toBe(document.body)

    // The Tab key moves the focus first, and browsers scroll to it
    buttons[2]?.focus()
    swipe(WIDTH * 2)
    vi.advanceTimersByTime(SCROLL_END_MS)
    expect(document.activeElement).toBe(buttons[2])
  })

  it('never scrolls the page on desktop', async () => {
    const { next } = await load({ isPhone: false })

    next.click()
    vi.advanceTimersByTime(60_000)

    expect(scrollIntoView).not.toHaveBeenCalled()
  })

  it('keeps the page in place when a tablet turns to the phone layout', async () => {
    const { next, setPhone, swipe } = await load({ isPhone: false })

    next.click()
    setPhone(true)
    // The slider scrolls to the opinion that was visible
    swipe(WIDTH)
    vi.advanceTimersByTime(SCROLL_END_MS)

    expect(scrollIntoView).not.toHaveBeenCalled()
  })
})
