// Globals of the scripts in `public/`, limited to what `*.client.ts` files use

interface LegacyJQuery {
  ready(callback: () => void): LegacyJQuery
  bind(event: string, handler: (this: Element) => void): LegacyJQuery
  hasClass(name: string): boolean
  addClass(name: string): LegacyJQuery
  removeClass(name: string): LegacyJQuery
  /** `assets/pib/js/showHide.js` */
  showHide(options: {
    speed: number
    easing: string
    changeText: 0 | 1
  }): LegacyJQuery
}

interface LegacyJQueryStatic {
  (target: string | Element | Document): LegacyJQuery
  /** What jQuery found out about the browser */
  readonly support: Record<string, boolean>
  /** Gives `$` back to MooTools */
  noConflict(): void
}

interface Window {
  /** Comes from a CDN, so it can be missing */
  readonly jQuery?: LegacyJQueryStatic
}

interface MooToolsElement extends HTMLElement {
  getElement(selector: string): MooToolsElement | null
}

/** MooTools, because jQuery runs in `noConflict` mode. Takes an ID, not a selector */
declare const $: (id: string) => MooToolsElement | null

declare const Fx: {
  readonly Transitions: {
    readonly Sine: Readonly<Record<'easeInOut' | 'easeOut', unknown>>
  }
}

/** `modules/mod_icetabs/assets/script_16.js` */
declare class IceSlideShow {
  constructor(
    main: MooToolsElement | null,
    navigator: MooToolsElement | null,
    navigatorOuter: MooToolsElement | null,
    options: Readonly<Record<string, unknown>>,
  )
  registerButtonsControl(
    event: string,
    buttons: Readonly<Record<'next' | 'previous', MooToolsElement | null>>,
  ): this
  start(isStart: 0 | 1, preloader: MooToolsElement | null): void
}
