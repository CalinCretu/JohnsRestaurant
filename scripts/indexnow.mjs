// Avvisa Bing e gli altri motori che usano IndexNow che le pagine sono cambiate.
// Da lanciare DOPO la pubblicazione: npm run indexnow
// (Google non usa IndexNow: per Google serve Search Console.)
const HOST = 'johnpatersontodi.com'
const KEY = 'f8b260adfdec6a5df152ef52585ae3f6' // stesso valore del file public/<KEY>.txt

const page = await fetch(`https://${HOST}/sitemap.xml`)
if (!page.ok) throw new Error(`Sitemap non raggiungibile: ${page.status}`)
const sitemap = await page.text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)/g)].map((m) => m[1])
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, urlList }),
})
if (!urlList.length || !res.ok) process.exitCode = 1
console.log(`IndexNow: ${urlList.length} pagine, risposta ${res.status}`)
