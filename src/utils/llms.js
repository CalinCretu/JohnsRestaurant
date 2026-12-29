// Riassunto in testo semplice per gli assistenti AI, pubblicato come /llms.txt.
import business from '../data/business.json'
import faq from '../data/faq.json'
import faqGroups from '../data/faq-gruppi.json'
import faqSchool from '../data/faq-scuola.json'
import menu from '../data/menu.json'
import specials from '../data/specials.json'
import { truffleFaq } from './truffle'
import { SITE_URL } from './head'

export const llmsText = () => [
  "# John's Restaurant Todi",
  '',
  '> Umbrian and Italian restaurant and cooking school in Todi, Umbria (Italy), run by Chef John Paterson.',
  '',
  `- Address: ${business.street}, ${business.postalCode} ${business.city} (${business.province}), Italy`,
  `- Phone / WhatsApp: ${business.phone}`,
  `- Landline: ${business.phone2}`,
  `- Email: ${business.email}`,
  '- Languages: Italian and English',
  '',
  '## Pages',
  '',
  ...[['Home', ''], ['Menu', '/menu'], ['Truffle dishes', '/tartufo'], ['Wine list', '/vini'], ['Christmas, New Year and Easter menus', '/specialmenus'], ['Cooking classes', '/school'], ['Groups and events', '/gruppi'], ['Booking, hours and FAQ', '/contacts']]
    .map(([n, p]) => `- [${n}](${SITE_URL}/en${p}) ([italiano](${SITE_URL}${p || '/'}))`),
  '',
  '## FAQ',
  '',
  ...[...faq.en, ...truffleFaq().en, ...faqSchool.en, ...faqGroups.en.slice(1, 2)].flatMap((f) => [`### ${f.q}`, '', f.a.replace(/on this page/g, 'on the relevant page listed above'), '']),
  // Solo i menù con un prezzo sono proposte attuali; gli altri sono esempi passati.
  '## Holiday menus 2026',
  '',
  ...specials.flatMap((o) => o.menus).filter((m) => m.price).flatMap((m) => [`### ${m.en}: €${m.price} per person`, '', ...(m.noteEn ? [m.noteEn, ''] : []), ...m.dishes.map((d) => `- ${d.en}`), '']),
  '## Menu',
  '',
  ...Object.values(menu).flat().map((d) => `- ${d.it.trim()} (${(d.en || '').trim()}): €${d.price}`),
  '',
].join('\n')
