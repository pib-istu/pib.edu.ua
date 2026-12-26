/** A text that would hide less than this is easier to show whole */
const MIN_HIDDEN_PX = 40

/**
 * Scrolls the page to the start of an opinion on a phone, if it's above the window or under the bar at the top.
 * Otherwise the page stays
 */
export const showStart = (opinion: Element) => {
  const text = opinion.querySelector('[data-opinion-text]')
  // The bar and a gap that is a bit smaller than the one between the start of the opinion and its text.
  // On desktop it's `auto`, and then nothing scrolls
  const { scrollPaddingTop } = getComputedStyle(document.documentElement)

  if (text && text.getBoundingClientRect().top < parseFloat(scrollPaddingTop))
    opinion.scrollIntoView()
}

/**
 * Button of a long opinion that shows only its first lines until a visitor opens it
 *
 * Styles decide how much of a folded text is visible. Where they don't cut it, as on desktop,
 * nothing folds and the button stays hidden.
 */
class OpinionToggle {
  readonly #opinion: HTMLElement
  readonly #button: HTMLElement
  readonly #text: HTMLElement

  constructor(button: HTMLElement) {
    const opinion = button.closest<HTMLElement>('[data-opinion]')
    const text = opinion?.querySelector<HTMLElement>('[data-opinion-text]')

    if (!opinion || !text) throw new Error('No opinion to fold')

    this.#opinion = opinion
    this.#button = button
    this.#text = text

    // Also runs at the start. Paragraphs keep their size when the text around them folds,
    // so only another width, font or text size changes it
    const resizeObserver = new ResizeObserver(() => this.#update())

    text
      .querySelectorAll('p')
      .forEach((paragraph) => resizeObserver.observe(paragraph))
    button.addEventListener('click', () => this.#toggle())
  }

  get #isOpen() {
    return this.#button.getAttribute('aria-expanded') === 'true'
  }

  #setFolded(isFolded: boolean) {
    this.#text.toggleAttribute('data-is-folded', isFolded)
  }

  /** An opened text stays open */
  #update() {
    this.#setFolded(true)

    const { scrollHeight, clientHeight } = this.#text
    const canFold = scrollHeight - clientHeight >= MIN_HIDDEN_PX

    this.#button.hidden = !canFold
    this.#setFolded(canFold && !this.#isOpen)
  }

  #toggle() {
    const isOpen = !this.#isOpen

    this.#button.setAttribute('aria-expanded', String(isOpen))
    this.#setFolded(!isOpen)

    // The button was at the end of a long text, and without it a visitor could end up below the opinion
    if (!isOpen) showStart(this.#opinion)
  }
}

document
  .querySelectorAll<HTMLElement>('[data-opinion-toggle]')
  .forEach((button) => new OpinionToggle(button))
