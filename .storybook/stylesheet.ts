import globalStylesheet from '../src/global.scss?url'

/** Styles of the whole site. A URL instead of a usual import lets `removeStylesheet` take them away */
export const loadStylesheet = async () => {
  if (document.querySelector('link[data-site]')) return

  const link = document.createElement('link')

  link.rel = 'stylesheet'
  link.href = globalStylesheet
  link.dataset.site = ''

  const loading = new Promise<void>((resolve, reject) => {
    link.addEventListener('load', () => resolve())
    link.addEventListener('error', () =>
      reject(new Error(`Broken file ${link.href}`)),
    )
  })

  // Before styles of components, as on the site
  document.head.prepend(link)
  await loading
}

export const removeStylesheet = () => {
  document.querySelector('link[data-site]')?.remove()
}
