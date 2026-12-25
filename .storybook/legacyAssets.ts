import globalStylesheet from '../src/global.scss?url'
import { LEGACY_SCRIPTS, LEGACY_STYLESHEETS } from '../src/legacyAssets'

/** Same files as on the CDN, so stories and their tests don't depend on it */
const LOCAL_COPIES: Readonly<Record<string, string>> = {
  'https://ajax.googleapis.com/ajax/libs/jquery/1.6.4/jquery.min.js':
    '/components/com_phocagallery/assets/jquery/jquery-1.6.4.min.js',
}

const waitForLoad = (element: HTMLLinkElement | HTMLScriptElement) =>
  new Promise<void>((resolve, reject) => {
    element.addEventListener('load', () => resolve())
    element.addEventListener('error', () =>
      reject(new Error(`Broken file ${element.outerHTML}`)),
    )
  })

const createStylesheet = (href: string) => {
  const link = document.createElement('link')

  link.rel = 'stylesheet'
  link.href = href
  link.dataset.site = ''
  return link
}

const createScript = (src: string) => {
  const script = document.createElement('script')

  script.src = LOCAL_COPIES[src] ?? src
  // Keeps the order
  script.async = false
  script.dataset.legacy = ''
  return script
}

/** Stylesheets that some pages and stories add next to their content */
export const waitForStylesheets = (root: HTMLElement) =>
  Promise.all(
    Array.from(root.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'))
      .filter((link) => !link.sheet)
      .map(waitForLoad),
  )

/** Stylesheets of the whole site. A URL instead of a usual import lets `removeStylesheets` take them away */
export const loadStylesheets = async () => {
  if (document.querySelector('link[data-site]')) return

  const links = [...LEGACY_STYLESHEETS, globalStylesheet].map(createStylesheet)
  const loading = Promise.all(links.map(waitForLoad))

  // Before styles of components, as on the site
  document.head.prepend(...links)
  await loading
}

export const removeStylesheets = () => {
  document.querySelectorAll('link[data-site]').forEach((link) => link.remove())
}

export const loadLegacyScripts = async () => {
  // The last step below, so it means that everything is ready
  if ('$defined' in window) return

  // A failed attempt leaves some scripts behind, and they can't load twice in the right order
  if (document.querySelector('script[data-legacy]')) {
    location.reload()
    // Nothing should render until the page is gone
    return new Promise<never>(() => {})
  }

  const scripts = LEGACY_SCRIPTS.map(createScript)
  const loading = Promise.all(scripts.map(waitForLoad))

  document.head.append(...scripts)
  await loading

  if (window.jQuery) {
    window.jQuery.noConflict()
    // jQuery tests the browser when it loads. On the site there's no `<body>` yet, and these two results differ.
    // Without them, accordions keep `overflow: hidden` after they open
    Object.assign(window.jQuery.support, {
      boxModel: true,
      shrinkWrapBlocks: false,
    })
  }

  // Must match the inline script in `src/pages/[...path].astro`
  Object.assign(window, {
    $defined: (value: unknown) => value != undefined,
    $clear: (timer: number) => {
      clearInterval(timer)
      clearTimeout(timer)
    },
    $extend: (target: object, source: object) =>
      Object.assign(target, source, { appended: true }),
  })
}
