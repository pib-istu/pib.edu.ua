export interface Photo {
  readonly large: string
  readonly medium: string
}

/**
 * Fails the build when the files of an album and its list differ
 *
 * @param album Name of the album's folder, for errors
 * @param urls Result of `import.meta.glob` for the `large` and `medium` folders of the album
 * @param names File names in the order of the album
 */
export const findPhotos = (
  album: string,
  urls: Readonly<Record<string, string>>,
  names: readonly string[],
): Photo[] => {
  const unlisted = new Map(Object.entries(urls))

  const takeUrl = (path: string) => {
    const url = unlisted.get(path)

    if (!url)
      throw new Error(
        `Failed to build album ${album}: ${path} is ${path in urls ? 'listed twice' : 'missing'}`,
      )

    unlisted.delete(path)
    return url
  }

  const photos = names.map((name) => ({
    large: takeUrl(`./large/${name}`),
    medium: takeUrl(`./medium/${name}`),
  }))

  if (unlisted.size > 0)
    throw new Error(
      `Failed to build album ${album}: unlisted files ${Array.from(unlisted.keys()).join(', ')}`,
    )

  return photos
}
