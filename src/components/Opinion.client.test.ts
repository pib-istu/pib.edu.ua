// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

/** How much of a folded text is visible */
const FOLDED_HEIGHT = 188

const BAR_HEIGHT = 76

/** Height of the whole text. Depends on its width and font */
let textHeight = 0
/** On desktop styles never cut a text */
let canStylesFold = true
/** Where the text starts in the window */
let textTop = 0
let reportSize = () => {}
const scrollIntoView = vi.fn()

const load = async (height: number) => {
  textHeight = height
  document.body.innerHTML = `
    <div data-opinion>
      <div data-opinion-text><p></p></div>
      <button hidden aria-expanded="false" data-opinion-toggle></button>
    </div>`

  const opinion = document.querySelector('[data-opinion]')
  const text = document.querySelector<HTMLElement>('[data-opinion-text]')
  const button = document.querySelector('button')

  if (!opinion || !text || !button) throw new Error('No opinion')

  // jsdom doesn't measure
  Object.defineProperties(text, {
    scrollHeight: { get: () => textHeight },
    clientHeight: {
      get: () =>
        canStylesFold && text.hasAttribute('data-is-folded')
          ? Math.min(textHeight, FOLDED_HEIGHT)
          : textHeight,
    },
  })
  text.getBoundingClientRect = () => new DOMRect(0, textTop)
  opinion.scrollIntoView = scrollIntoView

  vi.resetModules()
  await import('./Opinion.client')
  // Browsers report the first size too
  reportSize()

  return { button, isFolded: () => text.clientHeight < textHeight }
}

const resize = (height: number) => {
  textHeight = height
  reportSize()
}

beforeEach(() => {
  canStylesFold = true
  textTop = BAR_HEIGHT
  document.documentElement.style.scrollPaddingTop = `${BAR_HEIGHT}px`
  scrollIntoView.mockClear()
  // jsdom doesn't have it
  vi.stubGlobal(
    'ResizeObserver',
    class {
      readonly #observed = new Set<Element>()

      constructor(callback: () => void) {
        reportSize = () => {
          // The text itself changes its size when it folds, which would run the callback again
          if ([...this.#observed].some((element) => element.matches('p')))
            callback()
        }
      }

      observe(element: Element) {
        this.#observed.add(element)
      }
    },
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('long opinion', () => {
  it('folds, and its button opens and folds it', async () => {
    const { button, isFolded } = await load(600)

    expect(button.hidden).toBe(false)
    expect(isFolded()).toBe(true)

    button.click()
    expect(button.getAttribute('aria-expanded')).toBe('true')
    expect(isFolded()).toBe(false)

    button.click()
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(isFolded()).toBe(true)
  })

  it.each([
    { place: 'under the bar', top: BAR_HEIGHT - 1, shouldScroll: true },
    { place: 'in view', top: BAR_HEIGHT, shouldScroll: false },
  ])('folds when its start is $place', async ({ top, shouldScroll }) => {
    const { button } = await load(600)

    button.click()
    textTop = top
    button.click()

    // Otherwise a visitor could end up below the opinion
    expect(scrollIntoView).toHaveBeenCalledTimes(shouldScroll ? 1 : 0)
  })

  it.each([
    { hidden: 39, isLong: false },
    { hidden: 40, isLong: true },
  ])('folds only when it hides enough: $hidden px', async (example) => {
    const { button, isFolded } = await load(FOLDED_HEIGHT + example.hidden)

    expect(button.hidden).toBe(!example.isLong)
    expect(isFolded()).toBe(example.isLong)
  })

  it('is measured again when the size of its paragraphs changes', async () => {
    const { button, isFolded } = await load(150)

    resize(600)
    expect(button.hidden).toBe(false)
    expect(isFolded()).toBe(true)

    resize(200)
    expect(button.hidden).toBe(true)
    expect(isFolded()).toBe(false)
  })

  it('stays open when the width changes', async () => {
    const { button, isFolded } = await load(600)

    button.click()
    resize(500)

    expect(button.hidden).toBe(false)
    expect(isFolded()).toBe(false)
  })

  it('is whole and has no button where styles do not cut it', async () => {
    const { button } = await load(600)

    canStylesFold = false
    resize(600)
    expect(button.hidden).toBe(true)

    canStylesFold = true
    resize(600)
    expect(button.hidden).toBe(false)
  })
})
