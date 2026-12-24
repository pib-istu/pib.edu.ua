// Steps for `play` functions. They rely on what a visitor sees, not on how a component is built
import { expect, spyOn, waitFor } from 'storybook/test'

type State = ':hover' | ':active'

/** Animations take less than a second, but CI and busy computers are slow */
const TIMEOUT = 10_000

const repeatRules = (
  parent: CSSStyleSheet | CSSGroupingRule,
  state: State,
  className: string,
) => {
  // From the end, because every copy moves the rules after it
  for (const [index, rule] of [...parent.cssRules]
    .entries()
    .toArray()
    .reverse()) {
    if (rule instanceof CSSStyleRule) {
      if (rule.selectorText.includes(state))
        parent.insertRule(
          rule.cssText.replaceAll(state, `.${className}`),
          index + 1,
        )
    }
    // Layers and media queries
    else if (rule instanceof CSSGroupingRule)
      repeatRules(rule, state, className)
  }
}

/** Not replaced by `changeAutoplay`, so that can run more than once */
const startInterval = globalThis.setInterval.bind(globalThis)

/** Longer than any test */
export const NEVER = 3_600_000

/**
 * Sliders wait 8 or 10 seconds between slides, which is long for a test.
 * They keep the interval that they started with until the next slide
 */
export const changeAutoplay = (interval: number) => {
  spyOn(globalThis, 'setInterval').mockImplementation((handler, delay = 0) =>
    // Shorter ones belong to animations and to `waitFor`
    startInterval(handler, delay < 5_000 ? delay : interval),
  )
}

// Simulated pointer events do not set these browser states. Repeat their
// rules for a class on the target and its ancestors, preserving cascade order.
const forceState = (element: Element, state: State) => {
  const className = state === ':hover' ? 'is-hovered' : 'is-pressed'

  for (const sheet of document.styleSheets) repeatRules(sheet, state, className)

  for (let node: Element | null = element; node; node = node.parentElement)
    node.classList.add(className)
}

export const forceHover = (element: Element) => forceState(element, ':hover')
export const forceActive = (element: Element) => forceState(element, ':active')

/** Shows everything that waits for a click, without the scripts that open it */
export const showHidden = (root: HTMLElement) => {
  root.querySelectorAll<HTMLElement>('[hidden]').forEach((element) => {
    element.hidden = false
  })
}

/** Sizes and positions of everything around the element, which change while a slide moves or a section opens */
const measure = (element: HTMLElement) => {
  const result: number[] = []

  for (
    let node: HTMLElement | null = element;
    node;
    node = node.parentElement
  ) {
    const { x, y, width, height } = node.getBoundingClientRect()

    result.push(x, y, width, height)
  }

  return result
}

const isAnimated = (element: HTMLElement) => {
  for (
    let node: HTMLElement | null = element;
    node;
    node = node.parentElement
  ) {
    if (node.getAnimations().length > 0) return true
  }

  return false
}

/** Waits until a visitor can see the element and animations around it are over */
export const waitUntilShown = (element: HTMLElement) =>
  waitFor(
    async () => {
      await expect(element).toBeVisible()

      // `scrollIntoView` would also scroll the frames of sliders
      window.scrollBy({
        top: element.getBoundingClientRect().top - window.innerHeight / 2,
        behavior: 'instant',
      })

      // A busy browser can draw nothing between two measurements, so a moving element seems to stand still
      await expect(isAnimated(element)).toBe(false)

      const before = measure(element)

      await new Promise((resolve) => setTimeout(resolve, 100))
      await expect(measure(element)).toEqual(before)

      // Only the first line, because the middle of a link on two lines can be the gap between them
      const [line] = element.getClientRects()
      const { x, y, width, height } = line ?? element.getBoundingClientRect()
      const visibleElement = document.elementFromPoint(
        x + width / 2,
        y + height / 2,
      )

      // Something else is there when the element is cut off or covered, like slides outside of their frame
      await expect(element.contains(visibleElement)).toBe(true)
    },
    { timeout: TIMEOUT },
  )

export const waitUntilHidden = (element: HTMLElement) =>
  waitFor(() => expect(element).not.toBeVisible(), {
    timeout: TIMEOUT,
  })
