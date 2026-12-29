// Titolo, descrizione, canonical, lingue alternative e tag social di ogni pagina.
// Usato sia durante la build (l'HTML nasce già completo) sia nel browser a ogni
// cambio pagina o lingua.

export const SITE_URL = 'https://johnpatersontodi.com'

// Pagine da generare durante la build. "index: false" = fuori da sitemap e motori.
export const PAGES = [
  { path: '/' },
  { path: '/menu' },
  { path: '/vini' },
  { path: '/specialmenus' },
  { path: '/tartufo' },
  { path: '/school' },
  { path: '/gruppi' },
  { path: '/contacts' },
  { path: '/asporto', index: false },
]

export const localizedPath = (path, locale) =>
  locale === 'en' ? '/en' + (path === '/' ? '' : path) : path

export function headData(route, t, locale) {
  const base = route.path.replace(/^\/en(?=\/|$)/, '').replace(/\/$/, '') || '/'
  const found = route.name !== 'notfound'
  return {
    locale,
    title: t(route.meta?.titleKey || 'seo.home_title'),
    description: t(route.meta?.descKey || 'seo.home_desc'),
    // La 404 e le pagine temporanee non devono finire nell'indice.
    robots: route.meta?.noindex ? 'noindex, follow' : 'index, follow',
    url: SITE_URL + localizedPath(base, locale),
    image: SITE_URL + '/imgs/' + (route.meta?.image || 'og-image.jpg'),
    ogLocale: locale === 'it' ? 'it_IT' : 'en_GB',
    alternates: found
      ? [
          { lang: 'it', href: SITE_URL + localizedPath(base, 'it') },
          { lang: 'en', href: SITE_URL + localizedPath(base, 'en') },
          { lang: 'x-default', href: SITE_URL + localizedPath(base, 'it') },
        ]
      : [],
  }
}

/** Elenco dei tag: [nome del tag, attributi]. */
export function headTags(h) {
  const meta = (key, name, content) => ['meta', { [key]: name, content }]
  return [
    meta('name', 'description', h.description),
    meta('name', 'robots', h.robots),
    // La 404 non ha un indirizzo proprio: niente canonical.
    ...(h.alternates.length ? [['link', { rel: 'canonical', href: h.url }]] : []),
    ...h.alternates.map((a) => ['link', { rel: 'alternate', hreflang: a.lang, href: a.href }]),
    meta('property', 'og:title', h.title),
    meta('property', 'og:description', h.description),
    meta('property', 'og:url', h.url),
    meta('property', 'og:locale', h.ogLocale),
    meta('property', 'og:image', h.image),
    meta('name', 'twitter:image', h.image),
    meta('name', 'twitter:title', h.title),
    meta('name', 'twitter:description', h.description),
  ]
}

export function updateHead(route, t, locale) {
  const h = headData(route, t, locale)
  document.title = h.title
  document.documentElement.setAttribute('lang', locale)
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
  headTags(h).forEach(([tag, attrs]) => {
    const el = document.createElement(tag)
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
    el.setAttribute('data-seo', '')
    document.head.appendChild(el)
  })
}
