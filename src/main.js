import { createApp } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { createSite } from './app'

// Animazioni allo scroll (fade/slide-up eleganti)
// Disattivate se l'utente preferisce ridurre il movimento (accessibilità)
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80,
  disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
});

const { app, router } = createSite(createApp)

// Dopo una pubblicazione, chi ha ancora la pagina vecchia aperta non trova più i
// file delle altre pagine: in quel caso si ricarica direttamente l'indirizzo scelto.
router.onError((err, to) => {
  if (!/dynamically imported module|Importing a module script|preload CSS/i.test(err?.message || '')) return
  const key = 'reload:' + to.fullPath
  try {
    if (Date.now() - Number(sessionStorage.getItem(key) || 0) < 10000) return
    sessionStorage.setItem(key, Date.now())
  } catch { return }
  window.location.assign(to.fullPath)
})

// Le pagine si caricano su richiesta (vedi router.js). Montando subito, comparirebbero
// prima header e footer e solo dopo il contenuto, con un salto visibile della pagina.
// Aspettando che il router abbia risolto la rotta iniziale, tutto appare insieme.
router.isReady().then(() => app.mount('#app'))
