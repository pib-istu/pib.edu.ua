import { describe, expect, it } from 'vitest'

import { findPhotos } from './Album.helpers'

const createPreview = (src: string): PreviewImage => ({
  src,
  srcSet: `${src} 1x`,
  width: 162,
  height: 140,
})

describe('findPhotos', () => {
  const urls = {
    originals: { './1.jpg': '/original-1.jpg', './2.jpg': '/original-2.jpg' },
    previews: {
      './1.jpg': createPreview('/preview-1.jpg'),
      './2.jpg': createPreview('/preview-2.jpg'),
    },
  }

  it('keeps the order of names', () => {
    expect(findPhotos('10-military', urls, ['2.jpg', '1.jpg'])).toEqual([
      { original: '/original-2.jpg', preview: createPreview('/preview-2.jpg') },
      { original: '/original-1.jpg', preview: createPreview('/preview-1.jpg') },
    ])
  })

  it.each(['originals', 'previews'] as const)(
    'fails when a photo is not in %s',
    (key) => {
      const { './1.jpg': _url, ...otherUrls } = urls[key]

      expect(() =>
        findPhotos('10-military', { ...urls, [key]: otherUrls }, [
          '1.jpg',
          '2.jpg',
        ]),
      ).toThrow('Photo 1.jpg of album 10-military is missing')
    },
  )

  it('fails when a photo is listed twice', () => {
    expect(() =>
      findPhotos('10-military', urls, ['1.jpg', '2.jpg', '1.jpg']),
    ).toThrow('Photo 1.jpg of album 10-military is listed twice')
  })

  it('fails when a file is not in the list', () => {
    expect(() => findPhotos('10-military', urls, ['1.jpg'])).toThrow(
      'Unlisted files in album 10-military: ./2.jpg',
    )
  })
})
