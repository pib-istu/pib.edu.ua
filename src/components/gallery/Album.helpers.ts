/** What the page of an album and its card in the gallery share */
export interface AlbumData {
  readonly title: string
  readonly cover: PreviewImage
  /** Files of the album's folder in the order of the album */
  readonly photoNames: readonly string[]
}

export interface PhotoUrls {
  readonly original: string
  readonly preview: PreviewImage
}

interface AlbumUrls {
  readonly originals: Readonly<Record<string, string>>
  readonly previews: Readonly<Record<string, PreviewImage>>
}

/**
 * Fails the build when the files of an album and its list differ
 *
 * @param album Name of the album's folder, for errors
 * @param urls Results of `import.meta.glob` for the album's folder, with `?url` and a preview
 * @param names File names in the order of the album
 */
export const findPhotos = (
  album: string,
  { originals, previews }: AlbumUrls,
  names: readonly string[],
): PhotoUrls[] => {
  const unlisted = new Set(Object.keys(originals))

  const photos = names.map((name) => {
    const path = `./${name}`
    const original = originals[path]
    const preview = previews[path]

    if (!original || !preview)
      throw new Error(`Photo ${name} of album ${album} is missing`)

    if (!unlisted.delete(path))
      throw new Error(`Photo ${name} of album ${album} is listed twice`)

    return { original, preview }
  })

  if (unlisted.size > 0)
    throw new Error(
      `Unlisted files in album ${album}: ${Array.from(unlisted).join(', ')}`,
    )

  return photos
}
