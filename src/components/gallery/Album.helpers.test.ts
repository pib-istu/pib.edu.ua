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
    expect(findPhotos(urls, ['2.jpg', '1.jpg'])).toEqual([
      { large: '/large-2.jpg', medium: '/medium-2.jpg' },
      { large: '/large-1.jpg', medium: '/medium-1.jpg' },
    ])
  })

  it.each(['large', 'medium'])('fails without the %s photo', (size) => {
    expect(() =>
      findPhotos({ ...urls, [`./${size}/1.jpg`]: '' }, ['1.jpg']),
    ).toThrow(`./${size}/1.jpg`)
  })
})
