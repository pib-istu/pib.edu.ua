import 'storybook/internal/types'

declare module 'storybook/internal/types' {
  interface Parameters {
    /** Recreates the page around a component. Own key, because Storybook accepts any names outside of it */
    readonly site?: {
      /** Path of the page around the component, as in `PathnameContext` */
      readonly pathname?: string
      /** Imports `<Component>.client.ts`. Legacy scripts load before it, as on the site */
      readonly clientScript?: () => Promise<unknown>
    }
  }
}
