import { useHead } from '@unhead/vue'
import { SITE } from './data'

export function usePageHead({ title, description, path = '/', ld }) {
  const url = SITE + path
  const image = SITE + '/apple-touch-icon.png'
  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Guess Series' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
    link: [{ rel: 'canonical', href: url }],
    script: ld ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(ld) }] : [],
  })
}

export const appLd = (g, play) => ({
  '@type': 'MobileApplication',
  name: g.name,
  description: g.metaDesc,
  applicationCategory: g.category,
  operatingSystem: 'Android',
  url: play(g.id),
  image: SITE + '/apple-touch-icon.png',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Linus Liew' },
})
