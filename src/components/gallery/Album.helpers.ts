export interface Photo {
  readonly large: string
  readonly medium: string
}

/**
 * @param urls Result of `import.meta.glob` for the `large` and `medium` folders of an album
 * @param names File names in the order of the album
 */
export const findPhotos = (
  urls: Readonly<Record<string, string>>,
  names: readonly string[],
): Photo[] => {
  // `import.meta.glob` skips what it can't find, so without the error a wrong name would only show up as a broken image
  const findUrl = (path: string) => {
    const url = urls[path]

    if (!url) throw new Error(`Failed to find photo ${path} of an album`)

    return url
  }

  return names.map((name) => ({
    large: findUrl(`./large/${name}`),
    medium: findUrl(`./medium/${name}`),
  }))
}
