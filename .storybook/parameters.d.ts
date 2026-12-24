import 'storybook/internal/types'

declare module 'storybook/internal/types' {
  interface Parameters {
    /** Recreates the page around a component. Own key, because Storybook accepts any names outside of it */
    readonly site?: {
      /** Path of the page around the component, as in `PathnameContext` */
      readonly pathname?: string
      /** Runs `src/client.ts` after the component renders, with legacy scripts before it, as on the site */
      readonly hasClientScript?: boolean
    }
  }
}
