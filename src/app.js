import { createMemoryHistory, createWebHistory } from 'vue-router'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faExpand, faCalendarDays, faPhone, faLocationDot, faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { faInstagram, faSquareFacebook } from '@fortawesome/free-brands-svg-icons'
import App from './App.vue'
import { createSiteI18n } from './i18n'
import { createSiteRouter } from './router'

library.add(faExpand, faCalendarDays, faPhone, faLocationDot, faBars, faXmark, faInstagram, faSquareFacebook)

// Stessa applicazione per il browser (main.js) e per la generazione
// dell'HTML durante la build (entry-server.js).
export function createSite(factory) {
  const i18n = createSiteI18n()
  const router = createSiteRouter(import.meta.env.SSR ? createMemoryHistory() : createWebHistory())
  // La lingua dipende dall'indirizzo: /menu è italiano, /en/menu è inglese.
  router.beforeEach((to) => {
    // /menu.html e /index.html sono gli stessi file di /menu e /
    if (/\.html$/.test(to.path)) return { path: to.path.replace(/(\/index)?\.html$/, '') || '/', replace: true }
    i18n.global.locale = /^\/en(\/|$)/.test(to.path) ? 'en' : 'it'
  })
  const app = factory(App).use(router).use(i18n).component('font-awesome-icon', FontAwesomeIcon)
  return { app, router, i18n }
}
