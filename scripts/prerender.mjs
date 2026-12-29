// Dopo "vite build": scrive un file HTML completo per ogni pagina e lingua, più
// 404.html, sitemap.xml e llms.txt. Così i contenuti si leggono senza JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const { render, llmsText, SITE_URL, PAGES } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')))
const template = readFileSync(resolve(dist, 'index.html'), 'utf8')
const manifest = JSON.parse(readFileSync(resolve(dist, 'manifest.json'), 'utf8'))

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const COMPONENT = { '/menu': 'Menu', '/vini': 'Vini', '/specialmenus': 'SpecialMenus', '/tartufo': 'Truffle', '/school': 'School', '/gruppi': 'Groups', '/contacts': 'Contacts', '/asporto': 'Takeaway', 404: 'NotFound' }

// Il CSS delle pagine interne è separato: va richiamato subito, altrimenti il testo
// comparirebbe per un attimo senza stile.
function pageCss(path) {
  const seen = new Set()
  const css = new Set()
  const walk = (key) => {
    if (seen.has(key) || !manifest[key] || manifest[key].isEntry) return
    seen.add(key)
    manifest[key].css?.forEach((f) => css.add(f))
    manifest[key].imports?.forEach(walk)
  }
  if (COMPONENT[path]) walk(`src/components/pages/${COMPONENT[path]}.vue`)
  return [...css].map((f) => `<link rel="stylesheet" href="/${f}">`).join('\n  ')
}

function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error('Segnaposto mancante in index.html: ' + pattern)
  return html.replace(pattern, () => value)
}

async function write(file, url, path) {
  const { html, head, schema } = await render(url)
  const { headTags } = head
  const tags = headTags.map(([tag, attrs]) =>
    `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')} data-seo>`).join('\n  ')
  let out = swap(template, /<html lang="it">/, `<html lang="${head.locale}">`)
  out = swap(out, /<!--seo-->[\s\S]*<!--\/seo-->/, `<title>${esc(head.title)}</title>\n  ${tags}`)
  out = swap(out, /<\/head>/, `  ${pageCss(path)}\n  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n</head>`)
  out = swap(out, /<div id="app"><\/div>/, `<div id="app">${html}</div>`)
  const target = resolve(dist, file)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, out)
}

for (const { path } of PAGES) {
  await write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, path, path)
  await write(path === '/' ? 'en.html' : `en/${path.slice(1)}.html`, path === '/' ? '/en' : '/en' + path, path)
}
await write('404.html', '/pagina-non-trovata', '404')

const urls = PAGES.filter((p) => p.index !== false).flatMap(({ path }) => {
  const it = SITE_URL + path
  const en = SITE_URL + '/en' + (path === '/' ? '' : path)
  const alt = [['it', it], ['en', en], ['x-default', it]].map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join('')
  return [it, en].map((u) => `  <url><loc>${u}</loc>${alt}</url>`)
})
writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`)
writeFileSync(resolve(dist, 'llms.txt'), llmsText())
rmSync(resolve(dist, 'manifest.json'))
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerender: ${PAGES.length * 2} pagine + 404, sitemap e llms.txt`)
