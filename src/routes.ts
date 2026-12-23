import type { ComponentType } from 'react'

interface View {
  readonly default: ComponentType
  /** Defaults to the title of the home page */
  readonly title?: string
  /** Extra elements for the document's `<head>` */
  readonly Head?: ComponentType
}

/** The file path in `views/` is the URL: `views/pib/about.tsx` is `/pib/about/` */
export const ROUTES = Object.entries(import.meta.glob<View>('./views/**/*.tsx', { eager: true }))
  .map(([file, view]) => ({ file: file.replace(/^\.\/views\/|\.tsx$/g, ''), view }))
  .sort((a, b) => (a.file < b.file ? -1 : 1))
  .map(({ file, view }) => {
    const path = file.replace(/(^|\/)index$/, '')
    return { path, pathname: path === '' ? '/' : `/${path}/`, view }
  })
