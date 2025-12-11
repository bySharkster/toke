import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    theme_color: '#8936FF',
    background_color: '#2EC6FE',
    icons: [
      {
        purpose: 'maskable',
        sizes: '512x512',
        src: 'icon512_maskable.png',
        type: 'image/png',
      },
      {
        purpose: 'any',
        sizes: '512x512',
        src: 'icon512_rounded.png',
        type: 'image/png',
      },
    ],
    orientation: 'any',
    display: 'standalone',
    dir: 'auto',
    lang: 'es-419',
    name: 'Toke',
    short_name: 'Toke',
    scope: `${process.env.NEXT_PUBLIC_SITE_URL}/`,
    start_url: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard/`,
    description:
      'Toke es una app ultrarrápida construida por un ingeniero en automatización y software que prioriza la sencillez y la fiabilidad offline, enfocándose en la tranquilidad personal en lugar de la productividad agresiva.',
    id: `${process.env.NEXT_PUBLIC_SITE_URL}`,
  }
}

