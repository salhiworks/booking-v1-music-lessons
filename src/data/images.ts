import { asset } from '@/lib/asset'

/**
 * Every photo on the site, in one place. Replace a file in public/images to change it everywhere.
 * Use square photos in any colors: the site prints them in two inks (petrol and salmon) by itself.
 * All photos: Unsplash License (free for commercial use). Credits: README.md → "Photography".
 */
export interface SiteImage {
  src: string
  srcSet?: string
  sizes?: string
  /** Width and height of the file in pixels. */
  size: number
  alt: string
}

export const images = {
  hero: {
    src: asset('/images/hero.webp'),
    srcSet: `${asset('/images/hero-720.webp')} 720w, ${asset('/images/hero.webp')} 1100w`,
    sizes: '(min-width: 1024px) 42vw, 85vw',
    size: 1100,
    alt: 'A hand playing piano keys, with light falling along the curve of the piano',
  },
  firstLesson: {
    src: asset('/images/first-lesson.webp'),
    size: 900,
    alt: 'Two people’s hands on the same piano keyboard',
  },
  guitar: {
    src: asset('/images/guitar.webp'),
    size: 900,
    alt: 'Hands playing an acoustic guitar',
  },
  room: {
    src: asset('/images/room.webp'),
    size: 1000,
    alt: 'An upright piano with a bench, sheet music and a trailing plant',
  },
} satisfies Record<string, SiteImage>
