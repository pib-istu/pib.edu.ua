// Steps for `play` functions. They rely on what a visitor sees, not on how a component is built
import { expect, waitFor } from 'storybook/test'

const HOVER_CLASS = 'is-hovered'

/** Animations take less than a second and the teaser starts after two, but CI and busy computers are slow */
const TIMEOUT = 10_000

const repeatHoverRules = (parent: CSSStyleSheet | CSSGroupingRule) => {
  // From the end, because every copy moves the rules after it
  for (const [index, rule] of [...parent.cssRules]
    .entries()
    .toArray()
    .reverse()) {
    if (rule instanceof CSSStyleRule) {
      if (rule.selectorText.includes(':hover'))
        parent.insertRule(
          rule.cssText.replaceAll(':hover', `.${HOVER_CLASS}`),
          index + 1,
        )
    }
    // Layers and media queries
    else if (rule instanceof CSSGroupingRule) repeatHoverRules(rule)
  }
}

/**
 * Shows the styles of `:hover`. Events from `userEvent.hover` don't turn it on,
 * so its rules are repeated for a class. As in a browser, everything around the element is hovered too
 */
export const forceHover = (element: Element) => {
  for (const sheet of document.styleSheets) repeatHoverRules(sheet)

  for (let node: Element | null = element; node; node = node.parentElement)
    node.classList.add(HOVER_CLASS)
}

/** Shows everything that waits for a click, without the scripts that open it */
export const showHidden = (root: HTMLElement) => {
  root.querySelectorAll<HTMLElement>('[style]').forEach((element) => {
    if (element.style.display === 'none') element.style.display = ''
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

      const before = measure(element)

      await new Promise((resolve) => setTimeout(resolve, 100))
      await expect(measure(element)).toEqual(before)

      const { x, y, width, height } = element.getBoundingClientRect()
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
