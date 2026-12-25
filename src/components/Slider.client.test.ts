// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Slider } from './Slider.client'

const INTERVAL_MS = 8_000

let reducedMotion: EventTarget & { matches: boolean }
const animate = vi.fn()
const getAnimations = vi.fn<() => Pick<Animation, 'finish'>[]>(() => [])

const createSlider = () => {
  document.body.innerHTML = `
    <div id="root">
      <button></button>
      <div data-slider>${'<p data-slide><a href="/"></a></p>'.repeat(3)}</div>
    </div>`

  const root = document.querySelector<HTMLElement>('#root')
  const frame = root?.querySelector('[data-slider]')

  if (!root || !frame) throw new Error('No slider')

  const slider = new Slider(root, {
    intervalMs: INTERVAL_MS,
    easing: 'linear',
    nextFrom: 'left',
  })

  return {
    slider,
    frame,
    slides: [...root.querySelectorAll<HTMLElement>('[data-slide]')],
  }
}

beforeEach(() => {
  reducedMotion = Object.assign(new EventTarget(), { matches: false })
  animate.mockClear()
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', (query: string) => {
    if (query !== '(prefers-reduced-motion: reduce)')
      throw new Error(`Unknown media query ${query}`)

    return reducedMotion
  })
  // jsdom has no animations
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
    const { slider, frame } = createSlider()

    slider.play()
    frame.dispatchEvent(new MouseEvent('mouseenter'))
    vi.advanceTimersByTime(INTERVAL_MS * 2)
    expect(slider.index).toBe(0)

    frame.dispatchEvent(new MouseEvent('mouseleave'))
    vi.advanceTimersByTime(INTERVAL_MS)
    expect(slider.index).toBe(1)
  })

  it('waits for a pointer that was there before the script', () => {
    const matches = vi
      .spyOn(Element.prototype, 'matches')
      .mockImplementation((selector) => selector === ':hover')
    const { slider, frame } = createSlider()

    matches.mockRestore()
    slider.play()
    vi.advanceTimersByTime(INTERVAL_MS * 2)
    expect(slider.index).toBe(0)

    frame.dispatchEvent(new MouseEvent('mouseleave'))
    vi.advanceTimersByTime(INTERVAL_MS)
    expect(slider.index).toBe(1)
  })

  it('waits under the pointer after a click too', () => {
    const { slider, frame } = createSlider()

    frame.dispatchEvent(new MouseEvent('mouseenter'))
    slider.next()
    vi.advanceTimersByTime(INTERVAL_MS * 2)
    expect(slider.index).toBe(1)

    frame.dispatchEvent(new MouseEvent('mouseleave'))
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
