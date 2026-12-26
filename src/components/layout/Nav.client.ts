/** The same lists are a panel on phones and drop-down menus on desktop. */
class Nav {
  readonly #bar: HTMLElement
  readonly #button: HTMLElement
  readonly #panel: HTMLElement
  readonly #list: HTMLElement
  readonly #backdrop: HTMLElement
  readonly #toggles: NodeListOf<HTMLElement>
  readonly #background: HTMLElement[] = []
  #isMobile = false
  #isTouched = false
  /** The title under a finger, and whether its submenu was open before the browser emulated hover */
  #pressed: { toggle: HTMLElement; isShown: boolean } | null = null

  constructor(
    bar: HTMLElement,
    button: HTMLElement,
    panel: HTMLElement,
    list: HTMLElement,
    backdrop: HTMLElement,
  ) {
    this.#bar = bar
    this.#button = button
    this.#panel = panel
    this.#list = list
    this.#backdrop = backdrop
    this.#toggles = panel.querySelectorAll('[data-nav-toggle]')

    // A screen reader can click on a touch screen without any pointer
    this.#setTouched(matchMedia('(hover: none)').matches)
    this.#updateLayout()
    new ResizeObserver(() => this.#updateLayout()).observe(bar)
    button.addEventListener('click', () => {
      if (panel.hidden) this.#open()
      else this.#close()
    })
    backdrop.addEventListener('click', () => this.#close())
    // Back can restore the page with its menu open and the rest of the page inert.
    window.addEventListener('pagehide', () => {
      this.#pressed = null

      if (!this.#isMobile) this.#expandPath(null)
      else if (!panel.hidden) this.#close()
    })
    for (const toggle of this.#toggles) {
      toggle.addEventListener('click', () => this.#toggle(toggle))
    }
    document.addEventListener('keydown', (event) => this.#onKeyDown(event))
    document.addEventListener('pointerdown', (event) => this.#onPress(event))
    for (const type of ['pointercancel', 'contextmenu'])
      document.addEventListener(type, () => (this.#pressed = null))
    panel.addEventListener('pointerover', ({ pointerType }) => {
      if (pointerType !== 'mouse' || !this.#isTouched) return

      this.#setTouched(false)

      if (!this.#isMobile) this.#expandPath(null)
    })
    panel.addEventListener('click', (event) => this.#onLinkClick(event))
    for (const type of ['click', 'focusin'])
      document.addEventListener(type, ({ target }) => this.#leave(target))
    // Everything that opens or closes desktop submenus, also without the script
    for (const type of ['click', 'focusin', 'focusout', 'keyup', 'pointerover'])
      document.addEventListener(type, () => this.#describeLinks())
  }

  #updateLayout() {
    const isMobile = this.#bar.offsetWidth > 0

    if (this.#isMobile && !isMobile && !this.#panel.hidden) this.#close()

    if (isMobile !== this.#isMobile) this.#expandPath(null)

    this.#isMobile = isMobile
    this.#panel.hidden = isMobile && this.#backdrop.hidden
    this.#describeLinks()
  }

  // Only the lists around the destination stay open. The destination itself can be a toggle.
  #expandPath(destination: Element | null) {
    for (const toggle of this.#toggles) {
      const list = document.getElementById(
        toggle.getAttribute('aria-controls') ?? '',
      )
      const isExpanded =
        toggle === destination || list?.contains(destination) === true

      toggle.setAttribute('aria-expanded', String(isExpanded))
    }
  }

  #toggle(toggle: HTMLElement) {
    const isOpening = toggle.getAttribute('aria-expanded') !== 'true'

    this.#expandPath(isOpening ? toggle : toggle.parentElement)

    if (!this.#isMobile) return

    const section = toggle.closest('[data-nav-section]')

    this.#scrollTo(
      isOpening && toggle.parentElement !== section ? section : null,
    )
  }

  #findToggle(target: EventTarget | null) {
    const link =
      target instanceof Element ? target.closest('[data-nav-link]') : null

    return link?.parentElement?.querySelector<HTMLElement>(
      ':scope > [data-nav-toggle]:not([data-nav-panel-only])',
    )
  }

  /** Repeats the styles of desktop. A computed style is late, because submenus fade */
  #isShown(toggle: HTMLElement) {
    const item = toggle.parentElement

    return (
      toggle.getAttribute('aria-expanded') === 'true' ||
      (!this.#isTouched && item?.matches(':hover') === true) ||
      Boolean(item?.querySelector(':focus-visible'))
    )
  }

  #onPress({ pointerType, target }: PointerEvent) {
    const isTouch = pointerType !== 'mouse'
    const toggle = this.#findToggle(target)

    this.#pressed =
      isTouch && toggle ? { toggle, isShown: this.#isShown(toggle) } : null
    this.#setTouched(isTouch)
  }

  /** A click on a title opens its submenu if it isn't visible yet, and follows the link otherwise */
  #onLinkClick(event: MouseEvent) {
    const toggle = this.#findToggle(event.target)
    const pressed = this.#pressed

    this.#pressed = null

    if (
      this.#isMobile ||
      !toggle ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return

    const isShown =
      pressed?.toggle === toggle ? pressed.isShown : this.#isShown(toggle)
    const hasPage = toggle.previousElementSibling?.getAttribute('href') !== '#'

    if (isShown && hasPage) return

    // The click only opens the submenu, and a title without a page never leads anywhere.
    event.preventDefault()

    // Hover and focus keep it open anyway
    if (!isShown || toggle.getAttribute('aria-expanded') === 'true')
      this.#toggle(toggle)
  }

  /** The panel has separate buttons for this */
  #describeLinks() {
    for (const toggle of this.#toggles) {
      const link = toggle.previousElementSibling

      if (this.#isMobile) {
        link?.removeAttribute('aria-expanded')
        link?.removeAttribute('aria-controls')
      } else if (this.#findToggle(link)) {
        link?.setAttribute('aria-expanded', String(this.#isShown(toggle)))
        link?.setAttribute(
          'aria-controls',
          toggle.getAttribute('aria-controls') ?? '',
        )
      }
    }
  }

  // The styles open submenus on hover only without this attribute.
  #setTouched(isTouched: boolean) {
    this.#isTouched = isTouched
    for (const { parentElement } of this.#toggles)
      parentElement?.toggleAttribute('data-is-touched', isTouched)
  }

  #leave(target: EventTarget | null) {
    if (this.#isMobile || !(target instanceof Node)) return

    const section = this.#list
      .querySelector('[data-nav-toggle][aria-expanded="true"]')
      ?.closest('[data-nav-section]')

    if (section && !section.contains(target)) this.#expandPath(null)
  }

  #scrollTo(section: Element | null) {
    // In a short window the panel scrolls as a whole, including the phone number.
    const scroller =
      getComputedStyle(this.#list).overflowY === 'auto'
        ? this.#list
        : this.#panel

    // Align the row itself, leaving the seam above it outside the panel.
    const row = section?.querySelector('[data-nav-toggle]') ?? section

    scroller.scrollTop = row
      ? scroller.scrollTop +
        row.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top
      : 0
  }

  #open() {
    this.#panel.hidden = false
    this.#backdrop.hidden = false
    this.#button.setAttribute('aria-expanded', 'true')
    this.#button.setAttribute('aria-label', 'Закрити меню')

    // Include the teaser in the header, as well as content outside the header.
    let branch = this.#panel

    while (branch.parentElement) {
      for (const sibling of branch.parentElement.children) {
        if (
          sibling instanceof HTMLElement &&
          sibling !== branch &&
          sibling !== this.#bar &&
          sibling !== this.#backdrop &&
          !sibling.inert
        ) {
          this.#background.push(sibling)
          sibling.inert = true
        }
      }

      if (branch.parentElement === document.body) break

      branch = branch.parentElement
    }

    // Articles and albums have a link to their parent, but none to the page itself.
    const page = this.#list.querySelector<HTMLElement>('[aria-current="page"]')
    const parent = Array.from(
      this.#list.querySelectorAll<HTMLElement>('[data-nav-parent]'),
    ).at(-1)
    const current =
      page ?? parent ?? this.#list.querySelector<HTMLElement>('[data-nav-link]')
    const section = current?.closest('[data-nav-section]') ?? null

    this.#expandPath(
      !page && parent?.parentElement === section
        ? (section?.querySelector('[data-nav-toggle]') ?? null)
        : current,
    )
    this.#scrollTo(section)
    current?.focus({ preventScroll: true })
  }

  #close() {
    this.#panel.hidden = true
    this.#backdrop.hidden = true
    this.#button.setAttribute('aria-expanded', 'false')
    this.#button.setAttribute('aria-label', 'Відкрити меню')
    for (const element of this.#background) element.inert = false
    this.#background.length = 0
    this.#button.focus({ preventScroll: true })
  }

  #onKeyDown(event: KeyboardEvent) {
    if (this.#panel.hidden) return

    if (event.key === 'Escape') {
      if (this.#isMobile) this.#close()
      else {
        this.#expandPath(null)

        // The key makes focus of the tapped link visible, which would keep its submenu open.
        if (
          this.#isTouched &&
          document.activeElement instanceof HTMLElement &&
          this.#panel.contains(document.activeElement)
        )
          document.activeElement.blur()
      }
    }

    if (!this.#isMobile || event.key !== 'Tab') return

    const first = this.#bar.querySelector<HTMLElement>('[data-mobile-home]')
    const last = this.#panel.querySelector<HTMLElement>('[data-nav-call]')

    if (document.activeElement !== (event.shiftKey ? first : last)) return

    // Keep Tab inside the bar and panel instead of moving it into the browser toolbar.
    event.preventDefault()
    const destination = event.shiftKey ? last : first

    destination?.focus()
  }
}

const bar = document.querySelector<HTMLElement>('[data-mobile-bar]')
const button = bar?.querySelector<HTMLElement>('[data-menu-button]')
const panel = document.querySelector<HTMLElement>('[data-nav]')
const list = panel?.querySelector<HTMLElement>('[data-nav-list]')
const backdrop = document.querySelector<HTMLElement>('[data-nav-backdrop]')

if (bar && button && panel && list && backdrop)
  new Nav(bar, button, panel, list, backdrop)
