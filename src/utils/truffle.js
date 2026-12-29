import menu from '../data/menu.json'
import faq from '../data/faq-tartufo.json'
import { parsePrice } from './price'

// I piatti al tartufo si prendono dal menù: se il menù cambia dal pannello,
// la pagina /tartufo si aggiorna da sola alla pubblicazione successiva.
export const truffleDishes = () =>
  Object.values(menu)
    .flat()
    .filter((d) => /tartuf/i.test(d.it))
    .map((d) => ({ it: d.it.trim(), en: (d.en || d.it).trim(), price: parsePrice(d.price) }))

// Le risposte sui prezzi si calcolano dal menù, così non restano mai vecchie.
export const truffleFaq = () => {
  const prices = truffleDishes().map((d) => d.price).filter((p) => p !== null)
  const fill = (t) => t.replace('{min}', Math.min(...prices)).replace('{max}', Math.max(...prices))
  return Object.fromEntries(Object.entries(faq).map(([l, items]) => [l, items.filter((f) => prices.length || !f.a.includes('{min}')).map((f) => ({ q: f.q, a: fill(f.a) }))]))
}
