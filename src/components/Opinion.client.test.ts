// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest'

/** How much of a folded text is visible */
const FOLDED_HEIGHT = 188

/** Height of the whole text. Depends on its width and font */
let textHeight = 0
/** On desktop styles never cut a text */
let canStylesFold = true
let fonts = new EventTarget()
const scrollIntoView = vi.fn()

const load = async (height: number) => {
  textHeight = height
  document.body.innerHTML = `
    <div id="text"></div>
    <button hidden aria-expanded="false" aria-controls="text" data-opinion-toggle></button>`

  const text = document.querySelector<HTMLElement>('#text')
  const button = document.querySelector('button')

  if (!text || !button) throw new Error('No opinion')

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
  text.scrollIntoView = scrollIntoView

  vi.resetModules()
  await import('./Opinion.client')

  return { button, isFolded: () => text.clientHeight < textHeight }
}

const resize = (height: number) => {
  textHeight = height
  window.dispatchEvent(new Event('resize'))
}

beforeEach(() => {
  canStylesFold = true
  fonts = new EventTarget()
  Object.defineProperty(document, 'fonts', { value: fonts, configurable: true })
  scrollIntoView.mockClear()
})

describe('long opinion', () => {
  it('folds, and its button opens and folds it', async () => {
    const { button, isFolded } = await load(600)

    expect(button.hidden).toBe(false)
    expect(isFolded()).toBe(true)

    button.click()
    expect(button.getAttribute('aria-expanded')).toBe('true')
    expect(isFolded()).toBe(false)
    expect(scrollIntoView).not.toHaveBeenCalled()

    button.click()
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(isFolded()).toBe(true)
    // Otherwise a visitor could end up below the opinion
    expect(scrollIntoView).toHaveBeenCalledOnce()
  })

  it.each([
    { hidden: 39, isLong: false },
    { hidden: 40, isLong: true },
  ])('folds only when it hides enough: $hidden px', async (example) => {
    const { button, isFolded } = await load(FOLDED_HEIGHT + example.hidden)

    expect(button.hidden).toBe(!example.isLong)
    expect(isFolded()).toBe(example.isLong)
  })

  it('is measured again when the width or the font changes', async () => {
    const { button, isFolded } = await load(150)

    resize(600)
    expect(button.hidden).toBe(false)
    expect(isFolded()).toBe(true)

    textHeight = 200
    fonts.dispatchEvent(new Event('loadingdone'))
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
