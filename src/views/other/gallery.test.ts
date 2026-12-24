import { expect, it } from 'vitest'

import type { AlbumData } from 'components/gallery/Album.helpers'

it('has a cover from the album itself on every card', () => {
  const albums = Object.entries(
    import.meta.glob<AlbumData>('./gallery/category/*.album.ts', {
      import: 'ALBUM',
      eager: true,
    }),
  )
  const isOwnCover = ([file, { coverSrc }]: (typeof albums)[number]) => {
    const folder = file.replace(/^.*\/|\.album\.ts$/g, '')

    return coverSrc.includes(`/assets/gallery/${folder}/`)
  }

  expect(albums).not.toEqual([])
  expect(
    albums.filter((album) => !isOwnCover(album)).map(([file]) => file),
  ).toEqual([])
})
