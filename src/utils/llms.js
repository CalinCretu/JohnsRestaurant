// Riassunto in testo semplice per gli assistenti AI, pubblicato come /llms.txt.
import business from '../data/business.json'
import faq from '../data/faq.json'
import menu from '../data/menu.json'
import { SITE_URL } from './head'

export const llmsText = () => [
  "# John's Restaurant Todi",
  '',
  '> Umbrian and Italian restaurant and cooking school in Todi, Umbria (Italy), run by Chef John Paterson.',
  '',
  `- Address: ${business.street}, ${business.postalCode} ${business.city} (${business.province}), Italy`,
  `- Phone / WhatsApp: ${business.phone}`,
  `- Email: ${business.email}`,
  '',
  '## Pages',
  '',
  ...[['Home', ''], ['Menu', '/menu'], ['Wine list', '/vini'], ['Cooking classes', '/school'], ['Booking, hours and FAQ', '/contacts']]
    .map(([n, p]) => `- [${n}](${SITE_URL}/en${p}) ([italiano](${SITE_URL}${p || '/'}))`),
  '',
  '## FAQ',
  '',
  ...faq.en.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
  '## Menu',
  '',
  ...Object.values(menu).flat().map((d) => `- ${d.it.trim()} (${(d.en || '').trim()}): €${d.price}`),
  '',
].join('\n')
