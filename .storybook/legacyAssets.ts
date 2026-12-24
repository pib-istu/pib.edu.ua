import { LEGACY_SCRIPTS, LEGACY_STYLESHEETS } from '../src/legacyAssets'

const waitForLoad = (element: HTMLLinkElement | HTMLScriptElement) =>
  new Promise<void>((resolve, reject) => {
    element.addEventListener('load', () => resolve())
    element.addEventListener('error', () =>
      reject(new Error(`Failed to load ${element.outerHTML}`)),
    )
  })

const createStylesheet = (href: string) => {
  const link = document.createElement('link')

  link.rel = 'stylesheet'
  link.href = href
  link.dataset.legacy = ''
  return link
}

const createScript = (src: string) => {
  const script = document.createElement('script')

  script.src = src
  // Keeps the order
  script.async = false
  script.dataset.legacy = ''
  return script
}

export const loadLegacyStylesheets = async () => {
  if (document.querySelector('link[data-legacy]')) return

  const links = LEGACY_STYLESHEETS.map(createStylesheet)
  const loading = Promise.all(links.map(waitForLoad))

  // Before styles of components, as on the site
  document.head.prepend(...links)
  await loading
}

export const removeLegacyStylesheets = () => {
  document
    .querySelectorAll('link[data-legacy]')
    .forEach((link) => link.remove())
}

/** Like on the site, components have to work without scripts from a CDN */
const waitForScript = async (script: HTMLScriptElement) => {
  try {
    await waitForLoad(script)
  } catch (error) {
    if (new URL(script.src).origin === location.origin) throw error

    console.warn(error)
  }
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
  const loading = Promise.all(scripts.map(waitForScript))

  document.head.append(...scripts)
  await loading

  window.jQuery?.noConflict()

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
