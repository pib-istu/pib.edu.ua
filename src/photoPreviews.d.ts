// Imports that `vite/photoPreviews.ts` handles

/** Attributes of an `<img>`. Browsers choose the file of `srcSet` that suits the screen */
interface PreviewImage {
  readonly src: string
  readonly srcSet: string
  readonly width: number
  readonly height: number
}

declare module '*?preview' {
  const preview: PreviewImage
  export default preview
}

declare module '*?whole-preview' {
  const preview: PreviewImage
  export default preview
}

declare module '*?square-preview' {
  const preview: PreviewImage
  export default preview
}

declare module '*?wide-poster-preview' {
  const preview: PreviewImage
  export default preview
}

declare module '*?poster-preview' {
  const preview: PreviewImage
  export default preview
}
