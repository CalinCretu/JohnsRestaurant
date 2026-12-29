<script>
import { srcset } from '../../utils/img';
import { truffleDishes, truffleFaq } from '../../utils/truffle';
import FaqList from '../FaqList.vue';

export default {
  name: 'Truffle',
  components: { FaqList },
  data() {
    return { faq: truffleFaq(), dishes: truffleDishes() };
  },
  methods: { srcset },
};
</script>

<template>
  <article class="truffle">
    <header class="truffle__head container-narrow">
      <p class="eyebrow">John's Restaurant</p>
      <h1 class="truffle__title">{{ $t('tartufo.title') }}</h1>
      <hr class="rule truffle__rule" />
      <p class="truffle__lead">{{ $t('tartufo.lead') }}</p>
    </header>

    <img
      class="truffle__img"
      src="/imgs/photos/RavioliTartufo.webp"
      :srcset="srcset('/imgs/photos/RavioliTartufo.webp', 1163)"
      sizes="(max-width: 860px) 95vw, 820px"
      width="1163"
      height="676"
      :alt="$t('tartufo.img')"
      decoding="async"
    />

    <section class="truffle__body container-narrow">
      <h2>{{ $t('tartufo.dishes') }}</h2>
      <ul class="truffle__list">
        <li v-for="d in dishes" :key="d.it">
          <div>
            <h3>{{ $i18n.locale === 'en' ? d.en : d.it }}</h3>
            <p v-if="$i18n.locale === 'en'">{{ d.it }}</p>
          </div>
          <span v-if="d.price !== null">{{ d.price }} &euro;</span>
        </li>
      </ul>
      <p class="truffle__note">{{ $t('tartufo.note') }}</p>

      <h2>{{ $t('tartufo.why') }}</h2>
      <p>{{ $t('tartufo.p1') }}</p>
      <p>{{ $t('tartufo.p2') }}</p>

      <div class="truffle__links">
        <router-link class="btn btn--solid" :to="{ name: 'contacts' }">{{ $t('buttons.prenotazioni') }}</router-link>
        <router-link class="btn btn--ghost" :to="{ name: 'menu' }">{{ $t('tartufo.menu') }}</router-link>
      </div>
    </section>

    <FaqList :items="faq[$i18n.locale]" />
  </article>
</template>

<style lang="scss" scoped>
.truffle {
  background: var(--bg);
  padding: clamp(2.5rem, 6vw, 5rem) 0 5rem;

  &__head { text-align: center; }

  &__title {
    font-family: var(--font-display);
    font-size: clamp(2.8rem, 7vw, 4.6rem);
    font-weight: 500;
    line-height: 1.05;
    margin-top: 0.6rem;
    text-wrap: balance;
  }

  &__rule { margin: 1.4rem auto; }

  &__lead {
    color: var(--muted);
    font-size: 1.12rem;
    line-height: 1.8;
  }

  &__img {
    display: block;
    width: min(820px, 100% - 3rem);
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    margin: 2.5rem auto 0;
    border-radius: 3px;
    box-shadow: var(--shadow);
  }

  &__body {
    padding-top: 3rem;
    padding-bottom: 3.5rem;

    h2 {
      font-size: clamp(2rem, 5vw, 2.8rem);
      text-align: center;
      margin: 1.5rem 0 1rem;
      text-wrap: balance;
    }

    > p { margin-bottom: 1rem; }
  }

  &__list {
    list-style: none;
    padding: 0;

    li {
      display: flex;
      justify-content: space-between;
      gap: 1.5rem;
      padding: 1rem 0;
      border-top: 1px solid var(--line);
    }

    h3 { font-size: 1.45rem; }
    p { color: var(--muted); font-style: italic; }
    span { color: var(--gold-dark); white-space: nowrap; font-size: 1.15rem; }
  }

  &__note {
    color: var(--muted);
    font-style: italic;
    text-align: center;
  }

  &__links {
    margin-top: 2.2rem;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
  }
}
</style>
