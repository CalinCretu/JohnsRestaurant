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

// Le pagine si caricano su richiesta (vedi router.js). Montando subito, comparirebbero
// prima header e footer e solo dopo il contenuto, con un salto visibile della pagina.
// Aspettando che il router abbia risolto la rotta iniziale, tutto appare insieme.
router.isReady().then(() => app.mount('#app'))
