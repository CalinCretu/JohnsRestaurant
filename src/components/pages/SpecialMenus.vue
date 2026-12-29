<script>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation, Keyboard, Zoom } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/zoom';

import { srcset } from '../../utils/img';
import specials from '../../data/specials.json';

export default {
  name: 'SpecialMenus',
  components: { Swiper, SwiperSlide },
  data() {
    return {
      specials,
      // Per ogni menu servono anche le dimensioni reali dell'immagine: senza,
      // il browser non sa quanto spazio riservare e la griglia "salta" mentre le
      // foto arrivano. Con w/h l'altezza della cella e' corretta fin da subito.
      // L'alt descrive l'occasione: prima erano tutti "Menù speciale".
      menus: [
        { src: '/imgs/menus/Capodanno2024.webp', w: 694, h: 872, alt: 'Menù di Capodanno 2024', en: "New Year's Eve menu 2024" },
        { src: '/imgs/menus/MenuPasqua.webp', w: 694, h: 872, alt: 'Menù di Pasqua', en: "Easter menu" },
        { src: '/imgs/menus/MenuSanValentino.webp', w: 695, h: 870, alt: 'Menù di San Valentino', en: "Valentine's Day menu" },
        { src: '/imgs/menus/MenuVigilia.webp', w: 697, h: 871, alt: 'Menù della Vigilia di Natale', en: "Christmas Eve menu" },
        { src: '/imgs/menus/PranzoNatale.webp', w: 697, h: 870, alt: 'Pranzo di Natale', en: "Christmas lunch menu" },
        { src: '/imgs/menus/SanVale.webp', w: 695, h: 871, alt: 'Menù di San Valentino, seconda proposta', en: "Valentine's Day menu, second option" },
        { src: '/imgs/menus/CenaCapodanno.webp', w: 871, h: 870, alt: 'Cena di Capodanno', en: "New Year's Eve dinner menu" },
      ],
      lightboxOpen: false,
      activeIndex: 0,
      currentIndex: 0,
      lbModules: [Navigation, Keyboard, Zoom],
    };
  },
  watch: {
    lightboxOpen(open) {
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) window.addEventListener('keydown', this.onKey);
      else window.removeEventListener('keydown', this.onKey);
    },
  },
  unmounted() {
    document.body.style.overflow = '';
    window.removeEventListener('keydown', this.onKey);
  },
  methods: {
    srcset,
    openLightbox(i) {
      this.activeIndex = i;
      this.currentIndex = i;
      this.lightboxOpen = true;
    },
    closeLightbox() {
      this.lightboxOpen = false;
    },
    onSlideChange(swiper) {
      this.currentIndex = swiper.realIndex;
    },
    onKey(e) {
      if (e.key === 'Escape') this.closeLightbox();
    },
  },
};
</script>

<template>
  <section class="special">
    <header class="special__head container-narrow" data-aos="fade-up">
      <p class="eyebrow">{{ $t('speciali.subtitle') }}</p>
      <h1 class="special__title">{{ $t('speciali.title') }}</h1>
      <hr class="rule special__rule" />
      <p class="special__lead">{{ $t('speciali.paragraph') }}</p>
    </header>

    <!-- Menù scritti come testo: le immagini qui sotto non le leggono né Google né gli screen reader -->
    <section class="occasion container" v-for="o in specials" :key="o.key" :id="o.key">
      <h2>{{ o[$i18n.locale].title }}</h2>
      <p class="occasion__text">{{ o[$i18n.locale].text }}</p>
      <div class="occasion__menus">
        <div class="occasion__menu" v-for="m in o.menus" :key="m.it">
          <h3>{{ m[$i18n.locale] }}</h3>
          <ul>
            <li v-for="d in m.dishes" :key="d.it">{{ d[$i18n.locale] }}</li>
          </ul>
          <p v-if="m.price" class="occasion__price">{{ m.price }} &euro; {{ $t('school.price') }}</p>
          <p v-if="m.noteIt" class="occasion__note">{{ $i18n.locale === 'en' ? m.noteEn : m.noteIt }}</p>
        </div>
      </div>
    </section>

    <div class="occasion__cta">
      <p>{{ $t('speciali.changes') }}</p>
      <router-link class="btn btn--solid" :to="{ name: 'contacts' }">{{ $t('buttons.prenotazioni') }}</router-link>
      {{ ' ' }}
      <router-link class="btn btn--ghost" :to="{ name: 'groups' }">{{ $t('gruppi.link') }}</router-link>
    </div>

    <h2 class="special__gallery">{{ $t('speciali.gallery') }}</h2>
    <div class="special__grid container">
      <button
        type="button"
        class="mcard"
        v-for="(menu, i) in menus"
        :key="i"
        @click="openLightbox(i)"
        data-aos="fade-up"
        :data-aos-delay="(i % 3) * 100"
      >
        <img
          :src="menu.src"
          :srcset="srcset(menu.src, menu.w)"
          sizes="(max-width: 900px) 95vw, 400px"
          :alt="$i18n.locale === 'en' ? menu.en : menu.alt"
          :width="menu.w"
          :height="menu.h"
          loading="lazy"
          decoding="async"
        />
        <span class="mcard__zoom"><font-awesome-icon icon="expand" /></span>
      </button>
    </div>

    <!-- Lightbox / carousel -->
    <Teleport to="body">
      <transition name="lb">
        <div v-if="lightboxOpen" class="lightbox">
          <!-- Barra superiore: contatore + chiudi -->
          <div class="lightbox__bar">
            <span class="lightbox__counter">{{ currentIndex + 1 }} / {{ menus.length }}</span>
            <button class="lightbox__close" @click="closeLightbox" :aria-label="$t('a11y.close')">
              <font-awesome-icon icon="xmark" />
            </button>
          </div>

          <Swiper
            class="lightbox__swiper"
            :modules="lbModules"
            :initial-slide="activeIndex"
            :navigation="true"
            :keyboard="{ enabled: true }"
            :zoom="true"
            :loop="true"
            :space-between="40"
            :grab-cursor="true"
            @slide-change="onSlideChange"
          >
            <SwiperSlide v-for="(menu, i) in menus" :key="i">
              <div class="lightbox__slide">
                <div class="swiper-zoom-container">
                  <img :src="menu.src" :alt="$i18n.locale === 'en' ? menu.en : menu.alt" :width="menu.w" :height="menu.h" />
                </div>
              </div>
            </SwiperSlide>
          </Swiper>

          <p class="lightbox__hint">
            <font-awesome-icon icon="expand" /> {{ $t('speciali.zoom_hint') }}
          </p>
        </div>
      </transition>
    </Teleport>
  </section>
</template>

<style lang="scss" scoped>
.occasion {
  margin-bottom: 3.5rem;
  scroll-margin-top: 110px;
  text-align: center;

  h2 { font-size: clamp(2rem, 5vw, 2.8rem); text-wrap: balance; }

  &__text { color: var(--muted); margin: 0.4rem 0 1.5rem; }

  &__menus {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1.5rem;
  }

  &__menu {
    flex: 1 1 320px;
    max-width: 560px;
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 3px;
    padding: 2rem 1.5rem;

    h3 { font-size: 1.5rem; color: var(--gold-dark); margin-bottom: 1rem; }
    ul { list-style: none; padding: 0; }
    li { padding: 0.45rem 0; line-height: 1.4; text-wrap: balance; }
  }

  &__price { font-family: var(--font-display); font-size: 1.6rem; margin-top: 1rem; }
  &__note { color: var(--muted); font-style: italic; }

  &__cta {
    text-align: center;
    padding: 0 1.5rem;
    margin-bottom: 4rem;

    p { margin-bottom: 1.2rem; color: var(--muted); }
  }
}

.special__gallery {
  text-align: center;
  font-size: clamp(2rem, 5vw, 2.8rem);
  margin-bottom: 2rem;
}

.special {
  background: var(--bg);
  padding: clamp(2.5rem, 6vw, 5rem) 0 5rem;

  &__head {
    text-align: center;
    margin-bottom: 3rem;
  }

  &__title {
    font-family: var(--font-display);
    font-size: clamp(3rem, 8vw, 5rem);
    font-weight: 500;
    margin-top: 0.4rem;
  }

  &__rule {
    margin: 1.4rem auto;
  }

  &__lead {
    color: var(--muted);
    font-size: 1.12rem;
    line-height: 1.8;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.6rem;
  }
}

.mcard {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  border-radius: 2px;
  box-shadow: var(--shadow-sm);
  background: #fff;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1s var(--ease);
  }

  &__zoom {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(20, 17, 13, 0.45);
    color: #fff;
    font-size: 1.6rem;
    opacity: 0;
    transition: opacity 0.4s var(--ease);
  }

  &:hover {
    img {
      transform: scale(1.05);
    }

    .mcard__zoom {
      opacity: 1;
    }
  }
}

// ---------- Lightbox ----------
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(18, 15, 11, 0.85);
  -webkit-backdrop-filter: blur(10px) saturate(160%);
  backdrop-filter: blur(10px) saturate(160%);

  &__bar {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1.2rem;
    flex-shrink: 0;
  }

  &__counter {
    font-family: var(--font-ui);
    letter-spacing: 0.16em;
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.8);
  }

  &__close {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
    color: #fff;
    font-size: 1.4rem;
    transition: background 0.3s var(--ease), transform 0.3s var(--ease);

    &:hover {
      background: rgba(255, 255, 255, 0.22);
      transform: rotate(90deg);
    }
  }

  &__swiper {
    width: min(920px, 96vw);
    flex: 1;
    min-height: 0;
  }

  &__slide {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .swiper-zoom-container {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__slide img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: 4px;
    box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.8);
  }

  &__hint {
    flex-shrink: 0;
    padding: 0.9rem 1rem 1.4rem;
    font-family: var(--font-ui);
    text-transform: uppercase;
    letter-spacing: 0.18em;
    font-size: 0.66rem;
    color: rgba(255, 255, 255, 0.55);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  // Frecce di navigazione Swiper (iniettate a runtime → :deep)
  :deep(.swiper-button-next),
  :deep(.swiper-button-prev) {
    color: #fff;
    transition: color 0.3s var(--ease);

    &::after {
      font-size: 1.8rem;
      font-weight: 700;
    }

    &:hover {
      color: var(--gold);
    }
  }
}

// Transizione apertura/chiusura
.lb-enter-active,
.lb-leave-active {
  transition: opacity 0.35s var(--ease);
}

.lb-enter-from,
.lb-leave-to {
  opacity: 0;
}

@media screen and (max-width: 768px) {
  .special__grid {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .lightbox__swiper {
    width: 100vw;
  }

  .lightbox :deep(.swiper-button-next),
  .lightbox :deep(.swiper-button-prev) {
    display: none; // su mobile si scorre con lo swipe
  }
}

@media screen and (max-width: 480px) {
  .special__grid {
    grid-template-columns: 1fr;
    max-width: 380px;
    margin-inline: auto;
  }
}
</style>
