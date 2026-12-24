import type { ComponentType } from 'react'

interface View {
  readonly default: ComponentType
  readonly title: string
}

/**
 * The file path in `views/` is the URL: `views/pib/about.tsx` is `/pib/about/`.
 * Without the exclusions, stories and tests would become public pages.
 */
export const ROUTES = Object.entries(
  import.meta.glob<View>(
    ['./views/**/*.tsx', '!./views/**/*.{stories,test}.tsx'],
    // With lazy loading, the build puts styles of some views before those of components they use
    { eager: true },
  ),
)
  .map(([file, view]) => ({
    file: file.replace(/^\.\/views\/|\.tsx$/g, ''),
    view,
  }))
  .sort((a, b) => (a.file < b.file ? -1 : 1))
  .map(({ file, view }) => {
    // Types can't check it, because the glob trusts the type it's given
    if (!view.title?.trim()) throw new Error(`View ${file}.tsx has no title`)

    const path = file.replace(/(?:^|\/)index$/, '')

    // Menus compare `pathname` with their links, which have no trailing slash
    return { file, path, pathname: `/${path}`, view }
  })

for (const { file, pathname } of ROUTES) {
  const other = ROUTES.find(
    (route) => route.pathname === pathname && route.file !== file,
  )

  // Otherwise one of them silently disappears from the site
  if (other)
    throw new Error(
      `Two views have the URL ${pathname}: views/${file}.tsx and views/${other.file}.tsx`,
    )
}
