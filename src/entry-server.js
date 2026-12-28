// Usato solo dalla build (scripts/prerender.mjs): produce l'HTML di ogni pagina,
// così motori di ricerca, AI e anteprime dei link leggono i testi senza JavaScript.
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createSite } from './app'
import { headData, headTags } from './utils/head'
import { pageSchema } from './utils/schema'

export { llmsText } from './utils/llms'
export { SITE_URL, PAGES } from './utils/head'

export async function render(url) {
  const { app, router, i18n } = createSite(createSSRApp)
  await router.push(url)
  await router.isReady()
  const route = router.currentRoute.value
  const locale = i18n.global.locale
  const html = await renderToString(app)
  const head = headData(route, i18n.global.t, locale)
  return { html, head: { ...head, headTags: headTags(head) }, schema: pageSchema(route.name, locale) }
}
