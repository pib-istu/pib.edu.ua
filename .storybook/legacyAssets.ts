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

export const loadLegacyScripts = async () => {
  if ('MooTools' in window) return

  const scripts = LEGACY_SCRIPTS.map(createScript)
  const loading = Promise.all(scripts.map(waitForLoad))

  document.head.append(...scripts)
  await loading

  // Must match the inline scripts in `src/pages/[...path].astro`
  Object.assign(window, {
    $defined: (value: unknown) => value != undefined,
    $clear: (timer: number) => {
      clearInterval(timer)
      clearTimeout(timer)
    },
    $extend: (target: object, source: object) =>
      Object.assign(target, source, { appended: true }),
  })
  window.jQuery?.noConflict()
}
