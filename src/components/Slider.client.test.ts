// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Slider } from './Slider.client'

const INTERVAL_MS = 8_000

/** Enough for the slider to notice that scrolling is over */
const SCROLL_END_MS = 200

const WIDTH = 300
/** From one slide to the next, with the gap between them */
const STEP = WIDTH + 16

/** Heights of slides, in their order */
const HEIGHTS = [100, 200, 150]

let reducedMotion: EventTarget & { matches: boolean }
const animate = vi.fn()
const getAnimations = vi.fn<() => Partial<Animation>[]>(() => [])
const scrollTo = vi.fn()
const onChange = vi.fn()
/** Reports the new size of an element, if anything observes it */
let reportSize: (element: Element | undefined) => void = () => {}

/** Sizes that jsdom doesn't measure, and scrolling that it doesn't do */
const layOut = (frame: HTMLElement) => {
  Object.defineProperty(frame, 'clientWidth', {
    value: WIDTH,
    configurable: true,
  })
  frame.querySelectorAll('[data-slide]').forEach((slide, index) => {
    Object.defineProperties(slide, {
      offsetLeft: { value: index * STEP },
      offsetHeight: { value: HEIGHTS[index], configurable: true },
    })
  })
  frame.scrollTo = scrollTo
}

/** Styles depend on the width of the window */
const applyStyles = (frame: HTMLElement, isScrollable: boolean) => {
  frame.style.scrollSnapType = isScrollable ? 'x mandatory' : 'none'
  // Slides that visitors scroll are fitted here
  frame.style.alignItems = isScrollable ? 'start' : 'stretch'
}

const setScrollable = (frame: HTMLElement, isScrollable: boolean) => {
  applyStyles(frame, isScrollable)
  window.dispatchEvent(new Event('resize'))
}

const scroll = (frame: HTMLElement, left: number) => {
  frame.scrollLeft = left
  frame.dispatchEvent(new Event('scroll'))
}

const createSlider = ({ isScrollable = false, scrollLeft = 0 } = {}) => {
  document.body.innerHTML = `
    <div id="root">
      <button></button>
      <div data-slider>
        <div data-slider-frame>${'<p data-slide><a href="/"></a></p>'.repeat(3)}</div>
      </div>
    </div>`

  const root = document.querySelector<HTMLElement>('#root')
  const area = root?.querySelector('[data-slider]')
  const frame = root?.querySelector<HTMLElement>('[data-slider-frame]')

  if (!root || !area || !frame) throw new Error('No slider')

  layOut(frame)
  applyStyles(frame, isScrollable)
  frame.scrollLeft = scrollLeft

  const slider = new Slider(root, {
    intervalMs: INTERVAL_MS,
    easing: 'linear',
    nextFrom: 'left',
    onChange,
  })

  return {
    slider,
    area,
    frame,
    slides: [...root.querySelectorAll<HTMLElement>('[data-slide]')],
  }
}

beforeEach(() => {
  reducedMotion = Object.assign(new EventTarget(), { matches: false })
  animate.mockClear()
  scrollTo.mockClear()
  onChange.mockClear()
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', (query: string) => {
    if (query !== '(prefers-reduced-motion: reduce)')
      throw new Error(`Unknown media query ${query}`)

    return reducedMotion
  })
  // jsdom has neither this observer nor animations
  vi.stubGlobal(
    'ResizeObserver',
    class {
      readonly #observed = new Set<Element>()

      constructor(callback: () => void) {
        reportSize = (element) => {
          if (element && this.#observed.has(element)) callback()
        }
      }

      observe(element: Element) {
        this.#observed.add(element)
      }
    },
  )
  Object.assign(Element.prototype, {
    animate,
    getAnimations,
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  Reflect.deleteProperty(Element.prototype, 'animate')
  Reflect.deleteProperty(Element.prototype, 'getAnimations')
})

describe('Slider', () => {
  it('goes from the last slide to the first and back', () => {
    const { slider } = createSlider()

    slider.previous()
    expect(slider.index).toBe(2)

    slider.next()
    expect(slider.index).toBe(0)
  })

  it('lets visitors reach only the current slide', () => {
    const { slider, slides } = createSlider()

    slider.next()

    expect(slides.map(({ inert }) => inert)).toEqual([true, false, true])
    // For browsers without `inert`
    expect(slides.map((slide) => slide.querySelector('a')?.tabIndex)).toEqual([
      -1, 0, -1,
    ])
  })

  it('counts the time from the last change', () => {
    const { slider } = createSlider()

    slider.play()
    vi.advanceTimersByTime(INTERVAL_MS - 1)
    slider.next()
    vi.advanceTimersByTime(INTERVAL_MS - 1)
    expect(slider.index).toBe(1)

    vi.advanceTimersByTime(1)
    expect(slider.index).toBe(2)
  })

  it('waits while the pointer is over it', () => {
    const { slider, area } = createSlider()

    slider.play()
    area.dispatchEvent(new MouseEvent('mouseenter'))
    vi.advanceTimersByTime(INTERVAL_MS * 2)
    expect(slider.index).toBe(0)

    area.dispatchEvent(new MouseEvent('mouseleave'))
    vi.advanceTimersByTime(INTERVAL_MS)
    expect(slider.index).toBe(1)
  })

  it('waits for a pointer that was there before the script', () => {
    const matches = vi
      .spyOn(Element.prototype, 'matches')
      .mockImplementation((selector) => selector === ':hover')
    const { slider, area } = createSlider()

    matches.mockRestore()
    slider.play()
    vi.advanceTimersByTime(INTERVAL_MS * 2)
    expect(slider.index).toBe(0)

    area.dispatchEvent(new MouseEvent('mouseleave'))
    vi.advanceTimersByTime(INTERVAL_MS)
    expect(slider.index).toBe(1)
  })

  it('waits under the pointer after a click too', () => {
    const { slider, area } = createSlider()

    area.dispatchEvent(new MouseEvent('mouseenter'))
    slider.next()
    vi.advanceTimersByTime(INTERVAL_MS * 2)
    expect(slider.index).toBe(1)

    area.dispatchEvent(new MouseEvent('mouseleave'))
    vi.advanceTimersByTime(INTERVAL_MS)
    expect(slider.index).toBe(2)
  })

  it('stays on the current slide after a visitor chooses it', () => {
    const { slider } = createSlider()

    slider.play()
    slider.show(0, 'next')
    vi.advanceTimersByTime(INTERVAL_MS * 2)

    expect(slider.index).toBe(0)
  })

  it('changes slides only on request and without animations when visitors prefer less motion', () => {
    reducedMotion.matches = true

    const { slider } = createSlider()

    slider.play()
    vi.advanceTimersByTime(INTERVAL_MS * 2)
    expect(slider.index).toBe(0)

    slider.next()
    expect(slider.index).toBe(1)
    expect(animate).not.toHaveBeenCalled()
  })

  it('stops and starts again when visitors change their preference', () => {
    const { slider } = createSlider()
    const change = (isReduced: boolean) => {
      reducedMotion.matches = isReduced
      reducedMotion.dispatchEvent(new Event('change'))
    }

    const finish = vi.fn()

    getAnimations.mockReturnValueOnce([{ finish }])
    slider.play()
    change(true)
    expect(finish).toHaveBeenCalledOnce()
    vi.advanceTimersByTime(INTERVAL_MS * 2)
    expect(slider.index).toBe(0)

    change(false)
    vi.advanceTimersByTime(INTERVAL_MS)
    expect(slider.index).toBe(1)
  })
})

describe('Slider that visitors scroll', () => {
  it('lets visitors reach every slide and plays nothing', () => {
    const { slider, slides } = createSlider({ isScrollable: true })

    slider.play()
    vi.advanceTimersByTime(INTERVAL_MS * 2)

    expect(slider.index).toBe(0)
    expect(slides.map(({ inert }) => inert)).not.toContain(true)
  })

  it('makes the slide that takes most of the frame current', () => {
    const { slider, frame } = createSlider({ isScrollable: true })

    scroll(frame, STEP * 0.4)
    expect(onChange).not.toHaveBeenCalled()

    scroll(frame, STEP * 0.6)
    scroll(frame, STEP)
    // Without the gaps, this would be more than a half of the third slide
    scroll(frame, STEP * 1.45)
    expect(slider.index).toBe(1)
    expect(onChange.mock.calls).toEqual([[1]])
  })

  it('starts from the slide that visitors scrolled to before the script', () => {
    const { slider } = createSlider({ isScrollable: true, scrollLeft: STEP })

    expect(slider.index).toBe(1)
    expect(onChange).toHaveBeenCalledWith(1)
  })

  it('is as high as the current slide after scrolling ends', () => {
    const { frame, slides } = createSlider({ isScrollable: true })

    reportSize(slides[0])
    expect(frame.style.height).toBe('100px')

    scroll(frame, STEP)
    expect(frame.style.height).toBe('100px')

    vi.advanceTimersByTime(SCROLL_END_MS)
    expect(frame.style.height).toBe('200px')
  })

  it('follows the height of every slide while it is current', () => {
    const { frame, slides } = createSlider({ isScrollable: true })

    slides.forEach((slide, index) => {
      scroll(frame, index * STEP)
      vi.advanceTimersByTime(SCROLL_END_MS)
      Object.defineProperty(slide, 'offsetHeight', { value: 300 + index })
      reportSize(slide)

      expect(frame.style.height).toBe(`${300 + index}px`)
    })
  })

  it('keeps a choice that comes before the end of an earlier scroll', () => {
    const { slider, frame } = createSlider({ isScrollable: true })

    scroll(frame, STEP)
    vi.advanceTimersByTime(SCROLL_END_MS / 2)
    slider.show(2, 'next')
    // A browser can also start to scroll late
    vi.advanceTimersByTime(SCROLL_END_MS)
    scroll(frame, STEP * 1.2)
    scroll(frame, STEP * 2)
    vi.advanceTimersByTime(SCROLL_END_MS)

    expect(onChange.mock.calls).toEqual([[1], [2]])
  })

  it('scrolls to the chosen slide past the others', () => {
    const { slider, frame } = createSlider({ isScrollable: true })

    slider.show(2, 'next')
    expect(scrollTo).toHaveBeenLastCalledWith({
      left: STEP * 2,
      behavior: 'smooth',
    })
    scroll(frame, STEP)
    scroll(frame, STEP * 2)
    vi.advanceTimersByTime(SCROLL_END_MS)

    expect(onChange.mock.calls).toEqual([[2]])
    expect(slider.index).toBe(2)
  })

  it('follows a visitor who stops it on the way to the chosen slide', () => {
    const { slider, frame } = createSlider({ isScrollable: true })

    slider.show(2, 'next')
    scroll(frame, STEP)
    vi.advanceTimersByTime(SCROLL_END_MS)

    expect(slider.index).toBe(1)
    expect(onChange).toHaveBeenLastCalledWith(1)
  })

  it('jumps to the chosen slide when visitors prefer less motion', () => {
    reducedMotion.matches = true

    const { slider } = createSlider({ isScrollable: true })

    slider.next()
    expect(scrollTo).toHaveBeenLastCalledWith({
      left: STEP,
      behavior: 'instant',
    })
  })
})

describe('Slider in a window that changes its width', () => {
  it('takes back what it set and stays on its slide when visitors start to scroll', () => {
    const { slider, frame, slides } = createSlider()
    const cancel = vi.fn()

    slider.next()
    getAnimations.mockReturnValueOnce([{ cancel }])
    setScrollable(frame, true)

    expect(cancel).toHaveBeenCalledOnce()
    expect(scrollTo).toHaveBeenLastCalledWith({
      left: STEP,
      behavior: 'instant',
    })
    expect(frame.style.height).toBe('200px')
    expect(frame.hasAttribute('data-is-started')).toBe(false)

    for (const slide of slides) {
      expect(slide.inert).toBe(false)
      expect(slide.hasAttribute('data-is-inactive')).toBe(false)
      expect(slide.querySelector('a')?.hasAttribute('tabindex')).toBe(false)
    }

    vi.advanceTimersByTime(INTERVAL_MS * 2)
    expect(slider.index).toBe(1)
  })

  it('lets visitors scroll when styles come after the script', () => {
    const { slider, frame, slides } = createSlider()

    applyStyles(frame, true)
    reportSize(slides[0])
    slider.play()
    vi.advanceTimersByTime(INTERVAL_MS * 2)

    expect(frame.hasAttribute('data-is-started')).toBe(false)
    expect(slider.index).toBe(0)
  })

  it('stays on its slide when a phone turns', () => {
    const { slider, frame } = createSlider({ isScrollable: true })

    scroll(frame, STEP)
    Object.defineProperty(frame, 'clientWidth', { value: WIDTH / 2 })
    // The browser keeps the distance, which is two slides now
    scroll(frame, STEP)

    expect(slider.index).toBe(1)
    expect(scrollTo).toHaveBeenLastCalledWith({
      left: STEP,
      behavior: 'instant',
    })
  })

  it('moves slides again from the current one when visitors stop to scroll them', () => {
    const { slider, frame, slides } = createSlider({ isScrollable: true })

    scroll(frame, STEP)
    setScrollable(frame, false)
    // The browser reports it after the change
    scroll(frame, 0)

    expect(frame.style.height).toBe('')
    expect(slides.map(({ inert }) => inert)).toEqual([true, false, true])

    vi.advanceTimersByTime(INTERVAL_MS)
    expect(slider.index).toBe(2)
  })
})
