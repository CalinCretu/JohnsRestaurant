// Dati strutturati Schema.org: descrivono il ristorante a Google e alle AI.
import business from '../data/business.json'
import faq from '../data/faq.json'
import faqGroups from '../data/faq-gruppi.json'
import faqSchool from '../data/faq-scuola.json'
import menu from '../data/menu.json'
import { truffleDishes, truffleFaq } from './truffle'
import { parsePrice } from './price'
import { SITE_URL, localizedPath } from './head'

const ID = SITE_URL + '/#restaurant'
const abs = (path, locale) => SITE_URL + localizedPath(path, locale)

const restaurant = (locale) => ({
  '@type': 'Restaurant',
  '@id': ID,
  name: business.name,
  alternateName: "John's Restaurant Todi",
  description:
    locale === 'en'
      ? 'Umbrian and Italian restaurant and cooking school in Todi, Umbria, run by Chef John Paterson.'
      : "Ristorante di cucina umbra e italiana e scuola di cucina a Todi, in Umbria, dello chef John Paterson.",
  url: SITE_URL + '/',
  image: [SITE_URL + '/imgs/og-image.jpg', SITE_URL + '/imgs/photos/RestaurantFoto.webp'],
  logo: SITE_URL + '/imgs/logos/Logo_Johns.jpg',
  telephone: business.phone,
  email: business.email,
  priceRange: '€€',
  servesCuisine: ['Umbrian', 'Italian', 'Truffle'],
  acceptsReservations: true,
  hasMenu: abs('/menu', locale),
  hasMap: 'https://www.google.com/maps?cid=12358148357107567158',
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.street,
    postalCode: business.postalCode,
    addressLocality: business.city,
    addressRegion: business.province,
    addressCountry: 'IT',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 42.7835275, longitude: 12.4260127 },
  openingHoursSpecification: [['12:30', '14:30'], ['19:30', '21:30']].map(([opens, closes]) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens,
    closes,
  })),
  founder: { '@type': 'Person', name: 'John Paterson', jobTitle: 'Chef', knowsLanguage: ['en', 'it'] },
  contactPoint: { '@type': 'ContactPoint', contactType: 'reservations', telephone: business.phone, availableLanguage: ['Italian', 'English'] },
  sameAs: ['https://www.instagram.com/chef.johnpaterson/', 'https://www.facebook.com/johnpatersonchef/'],
})

const offer = (price) => (parsePrice(price) === null ? {} : { offers: { '@type': 'Offer', price: parsePrice(price), priceCurrency: 'EUR' } })

const faqPage = (items, locale) => ({
  '@type': 'FAQPage',
  inLanguage: locale,
  mainEntity: items[locale].map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

const COURSES = [
  { it: 'Antipasti', en: 'Starters', key: 'antipasti' },
  { it: 'Primi piatti', en: 'First courses', key: 'primi' },
  { it: 'Secondi piatti', en: 'Main courses', key: 'secondi' },
  { it: 'Contorni', en: 'Side dishes', key: 'contorni' },
  { it: 'Dolci', en: 'Desserts', key: 'dolci' },
]

const CLASSES = [
  { it: 'Giornata di cucina per gruppi', en: 'Group cooking day', price: 100 },
  { it: 'Corso di cucina esclusivo per 1 o 2 persone', en: 'Exclusive cooking class for 1 or 2 people', price: 150 },
  { it: 'Pranzo con amici, minimo 4 persone', en: 'Lunch with friends, minimum 4 people', price: 200 },
]

export function pageSchema(page, locale) {
  const graph = [restaurant(locale)]
  if (page === 'home') {
    graph.push({ '@type': 'WebSite', '@id': SITE_URL + '/#website', url: SITE_URL + '/', name: business.name, inLanguage: ['it', 'en'], publisher: { '@id': ID } })
  }
  if (page === 'menu') {
    graph.push({
      '@type': 'Menu',
      name: "John's Restaurant Todi – Menu",
      url: abs('/menu', locale),
      inLanguage: locale,
      hasMenuSection: COURSES.filter((c) => menu[c.key]?.length).map((c) => ({
        '@type': 'MenuSection',
        name: c[locale],
        hasMenuItem: (menu[c.key] || []).map((d) => ({
          '@type': 'MenuItem',
          name: (d[locale] || d.it).trim(),
          ...offer(d.price),
        })),
      })),
    })
  }
  if (page === 'school') {
    CLASSES.forEach((c) => graph.push({
      '@type': 'Service',
      serviceType: locale === 'en' ? 'Cooking class' : 'Corso di cucina',
      name: c[locale],
      url: abs('/school', locale),
      areaServed: 'Todi, Umbria',
      provider: { '@id': ID },
      availableChannel: { '@type': 'ServiceChannel', availableLanguage: ['Italian', 'English'] },
      offers: { '@type': 'Offer', price: c.price, priceCurrency: 'EUR' },
    }))
  }
  if (page === 'school') graph.push(faqPage(faqSchool, locale))
  if (page === 'groups') graph.push(faqPage(faqGroups, locale))
  if (page === 'truffle') {
    graph.push({
      '@type': 'Menu',
      name: locale === 'en' ? 'Truffle dishes' : 'Piatti al tartufo',
      url: abs('/tartufo', locale),
      inLanguage: locale,
      hasMenuItem: truffleDishes().map((d) => ({
        '@type': 'MenuItem',
        name: d[locale],
        ...offer(d.price),
      })),
    })
    graph.push(faqPage(truffleFaq(), locale))
  }
  if (page === 'contacts') {
    graph.push(faqPage(faq, locale))
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
