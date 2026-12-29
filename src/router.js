import { createRouter } from "vue-router";
import Home from './components/Home.vue';
// Le pagine interne si caricano solo quando servono: chi apre la home non
// scarica anche menu, vini, scuola e la galleria dei menu speciali.
const Menu = () => import('./components/pages/Menu.vue');
const Vini = () => import('./components/pages/Vini.vue');
const SpecialMenus = () => import('./components/pages/SpecialMenus.vue');
const Truffle = () => import('./components/pages/Truffle.vue');
const School = () => import('./components/pages/School.vue');
const Groups = () => import('./components/pages/Groups.vue');
const Contacts = () => import('./components/pages/Contacts.vue');
const Takeaway = () => import('./components/pages/Takeaway.vue');
const NotFound = () => import('./components/pages/NotFound.vue');


const createSiteRouter = (history) => createRouter({
  history,
  routes: [
    {
      // Prefisso facoltativo: /menu in italiano, /en/menu in inglese.
      // I link per nome ({ name: 'menu' }) mantengono da soli la lingua corrente.
      path: '/:lang(en)?',
      children: [
        {
          path: '',
          name: 'home',
          component: Home,
          meta: { titleKey: 'seo.home_title', descKey: 'seo.home_desc', image: 'og-scuola.jpg' },
        },
        {
          path: 'menu',
          name: 'menu',
          component: Menu,
          meta: { titleKey: 'seo.menu_title', descKey: 'seo.menu_desc' },
        },
        {
          path: 'vini',
          name: 'vini',
          component: Vini,
          meta: { titleKey: 'seo.vini_title', descKey: 'seo.vini_desc' },
        },
        {
          path: 'specialmenus',
          name: 'specialmenus',
          component: SpecialMenus,
          meta: { titleKey: 'seo.speciali_title', descKey: 'seo.speciali_desc' },
        },
        {
          path: 'tartufo',
          name: 'truffle',
          component: Truffle,
          meta: { titleKey: 'seo.tartufo_title', descKey: 'seo.tartufo_desc', image: 'og-tartufo.jpg' },
        },
        {
          path: 'school',
          name: 'school',
          component: School,
          meta: { titleKey: 'seo.school_title', descKey: 'seo.school_desc', image: 'og-scuola.jpg' },
        },
        {
          path: 'gruppi',
          name: 'groups',
          component: Groups,
          meta: { titleKey: 'seo.gruppi_title', descKey: 'seo.gruppi_desc', image: 'og-gruppi.jpg' },
        },
        {
          path: 'contacts',
          name: 'contacts',
          component: Contacts,
          meta: { titleKey: 'seo.contacts_title', descKey: 'seo.contacts_desc' },
        },
        {
          // Pagina temporanea per Capodanno 2026: raggiunta da link diretto, non indicizzata.
          path: 'asporto',
          name: 'takeaway',
          component: Takeaway,
          meta: { titleKey: 'seo.asporto_title', descKey: 'seo.asporto_desc', noindex: true },
        },
      ],
    },
    {
      // Catch-all: pagina 404
      path: '/:pathMatch(.*)*',
      name: 'notfound',
      component: NotFound,
      meta: { titleKey: 'seo.notfound_title', descKey: 'seo.notfound_desc', noindex: true },
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      // If savedPosition is available, return to that position
      return savedPosition;
    } else if (to.hash) {
      return { el: to.hash, top: 100 };
    } else {
      // Otherwise, scroll to the top of the page
      return { top: 0 };
    }
  }
})

export { createSiteRouter };
