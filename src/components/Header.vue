<script>
export default {
  name: 'Header',
  data() {
    return {
      // Il logo si vede a 68 px nella barra: basta la versione da 320 px
      // (5 KB invece di 28, su ogni pagina).
      logo: '/imgs/logos/Logo_Johns-320.jpg',
      isModalOpen: false,
    };
  },
  watch: {
    // Blocca lo scroll della pagina mentre il menu mobile è aperto
    isModalOpen(open) {
      document.body.style.overflow = open ? 'hidden' : '';
      // Esc chiude il pannello: è quello che ci si aspetta da un pannello a
      // scomparsa, e la lightbox dei menù speciali si comporta già così.
      if (open) window.addEventListener('keydown', this.onKey);
      else window.removeEventListener('keydown', this.onKey);
    },
  },
  computed: {
    // Stessa pagina nell'altra lingua. È un link vero: lo seguono anche i motori di ricerca.
    otherLang() {
      const name = this.$route.name === 'notfound' ? 'home' : this.$route.name || 'home';
      return { name, params: { lang: this.$i18n.locale === 'it' ? 'en' : '' } };
    },
  },
  unmounted() {
    document.body.style.overflow = '';
    window.removeEventListener('keydown', this.onKey);
  },
  methods: {
    openModal() {
      this.isModalOpen = true;
    },
    closeModal() {
      this.isModalOpen = false;
    },
    onKey(e) {
      if (e.key === 'Escape') this.closeModal();
    },
  },
};
</script>

<template>
  <div class="bar">
    <!-- Logo -->
    <div class="bar__logo">
      <router-link :to="{ name: 'home' }">
        <img class="bar__logo-img" :src="logo" alt="John's Restaurant" />
      </router-link>
    </div>

    <!-- Navigazione desktop -->
    <nav class="bar__nav">
      <router-link :to="{ name: 'home' }">{{ $t('header.home') }}</router-link>
      <router-link :to="{ name: 'menu' }">{{ $t('header.menu') }}</router-link>
      <router-link :to="{ name: 'truffle' }">{{ $t('header.tartufo') }}</router-link>
      <router-link :to="{ name: 'vini' }">{{ $t('header.vini') }}</router-link>
      <router-link :to="{ name: 'specialmenus' }">{{ $t('header.speciali') }}</router-link>
      <router-link :to="{ name: 'school' }">{{ $t('header.scuola') }}</router-link>
    </nav>

    <!-- Azioni desktop -->
    <div class="bar__actions">
      <a class="bar__icon" href="https://www.instagram.com/chef.johnpaterson/?hl=en" target="_blank" rel="noopener" aria-label="Instagram">
        <font-awesome-icon icon="fa-brands fa-instagram" />
      </a>
      <a class="bar__icon" href="https://www.facebook.com/johnpatersonchef/" target="_blank" rel="noopener" aria-label="Facebook">
        <font-awesome-icon icon="fa-brands fa-square-facebook" />
      </a>
      <router-link class="bar__lang" :to="otherLang" :hreflang="$i18n.locale === 'it' ? 'en' : 'it'" :aria-label="$i18n.locale === 'it' ? 'ITA, English version' : 'ENG, versione italiana'">{{ $i18n.locale === 'it' ? 'ITA' : 'ENG' }}</router-link>
      <a class="bar__login" href="/admin/index.html" title="Gestione menù (area riservata)">Login</a>
    </div>

    <!-- Burger mobile -->
    <button
      class="bar__burger"
      @click="openModal"
      :aria-label="$t('a11y.open_menu')"
      aria-controls="menu-mobile"
      :aria-expanded="isModalOpen ? 'true' : 'false'"
    >
      <font-awesome-icon icon="bars" />
    </button>

    <!-- Pannello mobile laterale, vetro liquido (Teleport nel body: esce dall'header con backdrop-filter) -->
    <Teleport to="body">
      <div id="menu-mobile" class="m-menu" :class="{ show: isModalOpen }">
        <div class="m-menu__backdrop" @click="closeModal"></div>
        <aside class="m-menu__panel">
          <button class="m-menu__close" @click="closeModal" :aria-label="$t('a11y.close')">
            <font-awesome-icon icon="xmark" />
          </button>
          <nav class="m-menu__nav">
            <router-link :to="{ name: 'home' }" @click="closeModal">{{ $t('header.home') }}</router-link>
            <router-link :to="{ name: 'menu' }" @click="closeModal">{{ $t('header.menu') }}</router-link>
            <router-link :to="{ name: 'truffle' }" @click="closeModal">{{ $t('header.tartufo') }}</router-link>
            <router-link :to="{ name: 'vini' }" @click="closeModal">{{ $t('header.vini') }}</router-link>
            <router-link :to="{ name: 'specialmenus' }" @click="closeModal">{{ $t('header.speciali') }}</router-link>
            <router-link :to="{ name: 'school' }" @click="closeModal">{{ $t('header.scuola_button') }}</router-link>
          </nav>
          <div class="m-menu__footer">
            <router-link class="m-menu__cta" :to="{ name: 'contacts' }" @click="closeModal">
              {{ $t('buttons.prenotazioni') }}
            </router-link>
            <router-link class="m-menu__lang" :to="otherLang" :hreflang="$i18n.locale === 'it' ? 'en' : 'it'" :aria-label="$i18n.locale === 'it' ? 'ITALIANO, English version' : 'ENGLISH, versione italiana'">{{ $i18n.locale === 'it' ? 'ITALIANO' : 'ENGLISH' }}</router-link>
            <a class="m-menu__login" href="/admin/index.html" @click="closeModal">Login</a>
          </div>
        </aside>
      </div>
    </Teleport>
  </div>
</template>

<style lang="scss" scoped>
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  width: min(1240px, 100% - 2.5rem);
  margin-inline: auto;
  padding: 0.9rem 0;

  &__logo-img {
    width: 70px;
    height: 70px;
    object-fit: cover;
    border-radius: 50%;
    border: 1px solid var(--gold);
    transition: width 0.3s var(--ease), height 0.3s var(--ease);
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: 2rem;
    font-family: var(--font-ui);
    text-transform: uppercase;
    letter-spacing: 0.16em;
    font-size: 0.78rem;
    font-weight: 400;

    a {
      color: var(--ink);
      position: relative;
      padding-bottom: 4px;

      &::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: 0;
        width: 0;
        height: 1px;
        background: var(--gold);
        transition: width 0.35s var(--ease);
      }

      &:hover,
      &.router-link-exact-active {
        color: var(--gold-dark);

        &::after {
          width: 100%;
        }
      }
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 1.2rem;
  }

  &__icon {
    color: var(--ink);
    font-size: 1.2rem;

    &:hover {
      color: var(--gold);
    }
  }

  &__lang {
    font-family: var(--font-ui);
    font-size: 0.78rem;
    letter-spacing: 0.12em;
    color: var(--ink);

    &:hover {
      color: var(--gold);
    }
  }

  &__login {
    font-family: var(--font-ui);
    text-transform: uppercase;
    letter-spacing: 0.16em;
    font-size: 0.72rem;
    color: var(--ink);
    border: 1px solid var(--gold);
    border-radius: 2px;
    padding: 0.5rem 1.1rem;
    transition: all 0.3s var(--ease);

    &:hover {
      background: var(--gold);
      color: #fff;
    }
  }

  &__burger {
    display: none;
    font-size: 1.6rem;
    color: var(--ink);
  }
}

// Header ridotto allo scroll (la classe .small è sul wrapper in App.vue)
.header.small .bar {
  padding: 0.5rem 0;

  .bar__logo-img {
    width: 52px;
    height: 52px;
  }
}

// ---------- Menu mobile ----------
.m-menu {
  position: fixed;
  inset: 0;
  z-index: 1050;
  visibility: hidden;
  transition: visibility 0s linear 0.45s;

  &.show {
    visibility: visible;
    transition-delay: 0s;
  }

  // Velo scuro dietro al pannello
  &__backdrop {
    position: absolute;
    inset: 0;
    background: rgba(20, 17, 13, 0.3);
    -webkit-backdrop-filter: blur(2px);
    backdrop-filter: blur(2px);
    opacity: 0;
    transition: opacity 0.45s var(--ease);
  }

  &.show &__backdrop {
    opacity: 1;
  }

  // Pannello laterale in vetro liquido (frosted glass stile iOS)
  &__panel {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(80vw, 360px);
    padding: clamp(3.8rem, 9vh, 5rem) 2rem clamp(1.2rem, 4vh, 2.5rem);
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: clamp(1.2rem, 3.5vh, 2.5rem);

    background: rgba(250, 246, 236, 0.6);
    -webkit-backdrop-filter: blur(26px) saturate(180%);
    backdrop-filter: blur(26px) saturate(180%);
    border-left: 1px solid rgba(255, 255, 255, 0.5);
    box-shadow: -24px 0 60px -24px rgba(0, 0, 0, 0.45);

    transform: translateX(100%);
    transition: transform 0.45s var(--ease);
  }

  &.show &__panel {
    transform: translateX(0);
  }

  &__close {
    position: absolute;
    top: 1.3rem;
    right: 1.4rem;
    font-size: 1.7rem;
    color: var(--ink);
  }

  &__nav {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: clamp(0.6rem, 2vh, 1.4rem);
    margin-top: 0.5rem;

    a {
      font-family: var(--font-display);
      font-size: 1.9rem;
      color: var(--ink);

      &:hover,
      &.router-link-exact-active {
        color: var(--gold-dark);
      }
    }
  }

  &__footer {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.2rem;
  }

  &__cta {
    font-family: var(--font-ui);
    text-transform: uppercase;
    letter-spacing: 0.18em;
    font-size: 0.82rem;
    color: #fff;
    background: var(--gold);
    border-radius: 2px;
    padding: 0.9rem 2.4rem;
    transition: background 0.3s var(--ease);

    &:hover {
      background: var(--gold-dark);
    }
  }

  &__lang {
    font-family: var(--font-ui);
    letter-spacing: 0.2em;
    font-size: 0.8rem;
    color: var(--muted);
  }

  &__login {
    font-family: var(--font-ui);
    text-transform: uppercase;
    letter-spacing: 0.18em;
    font-size: 0.78rem;
    color: var(--ink);
    border: 1px solid var(--gold);
    border-radius: 2px;
    padding: 0.7rem 1.8rem;

    &:hover {
      background: var(--gold);
      color: #fff;
    }
  }
}

@media screen and (min-width: 901px) and (max-width: 1150px) {
  .bar__nav {
    gap: 1.1rem;
    letter-spacing: 0.08em;
    white-space: nowrap;
  }
}

@media screen and (max-width: 900px) {
  .bar {
    padding: 0.55rem 0;
  }

  .bar__logo-img {
    width: 52px;
    height: 52px;
  }

  .bar__nav {
    display: none;
  }

  .bar__actions {
    display: none;
  }

  .bar__burger {
    display: block;
  }
}
</style>
