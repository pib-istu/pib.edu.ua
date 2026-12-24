import { describe, expect, it } from 'vitest'

import { findPhotos } from './Album.helpers'

describe('findPhotos', () => {
  const urls = {
    './large/1.jpg': '/large-1.jpg',
    './large/2.jpg': '/large-2.jpg',
    './medium/1.jpg': '/medium-1.jpg',
    './medium/2.jpg': '/medium-2.jpg',
  }

  it('keeps the order of names', () => {
    expect(findPhotos('10-military', urls, ['2.jpg', '1.jpg'])).toEqual([
      { large: '/large-2.jpg', medium: '/medium-2.jpg' },
      { large: '/large-1.jpg', medium: '/medium-1.jpg' },
    ])
  })

  it.each(['./large/1.jpg', './medium/1.jpg'] as const)(
    'fails without %s',
    (path) => {
      const { [path]: _url, ...otherUrls } = urls

      expect(() =>
        findPhotos('10-military', otherUrls, ['1.jpg', '2.jpg']),
      ).toThrow(`Photo ${path} of album 10-military is missing`)
    },
  )

  it('fails when a photo is listed twice', () => {
    expect(() =>
      findPhotos('10-military', urls, ['1.jpg', '2.jpg', '1.jpg']),
    ).toThrow('Photo ./large/1.jpg of album 10-military is listed twice')
  })

  it('fails when a file is not in the list', () => {
    expect(() => findPhotos('10-military', urls, ['1.jpg'])).toThrow(
      'Unlisted files in album 10-military: ./large/2.jpg, ./medium/2.jpg',
    )
  })
})
