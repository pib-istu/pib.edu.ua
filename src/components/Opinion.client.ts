/** A text that would hide less than this is easier to show whole */
const MIN_HIDDEN_PX = 40

/**
 * Button of a long opinion that shows only its first lines until a visitor opens it
 *
 * Styles decide how much of a folded text is visible. Where they don't cut it, as on desktop,
 * nothing folds and the button stays hidden.
 */
class OpinionToggle {
  readonly #button: HTMLElement
  readonly #text: HTMLElement

  constructor(button: HTMLElement) {
    const id = button.getAttribute('aria-controls') ?? ''
    const text = document.getElementById(id)

    if (!text) throw new Error(`No element with ID "${id}" to fold`)

    this.#button = button
    this.#text = text

    this.#update()
    // The number of lines changes with the width and with the font
    window.addEventListener('resize', () => this.#update())
    document.fonts.addEventListener('loadingdone', () => this.#update())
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

    // The button was at the end of a long text, whose start can be above the window
    if (!isOpen) this.#text.scrollIntoView({ block: 'nearest' })
  }
}

document
  .querySelectorAll<HTMLElement>('[data-opinion-toggle]')
  .forEach((button) => new OpinionToggle(button))
