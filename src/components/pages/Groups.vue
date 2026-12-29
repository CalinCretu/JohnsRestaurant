<script>
import { srcset } from '../../utils/img';
import business from '../../data/business.json';
import faq from '../../data/faq-gruppi.json';
import FaqList from '../FaqList.vue';

export default {
  name: 'Groups',
  components: { FaqList },
  data() {
    return { faq };
  },
  computed: {
    askUrl() {
      const phone = business.phone.replace(/\D/g, '');
      return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(this.$t('gruppi.msg'))}`;
    },
  },
  methods: { srcset },
};
</script>

<template>
  <article class="groups">
    <header class="groups__head container-narrow">
      <p class="eyebrow">John's Restaurant</p>
      <h1 class="groups__title">{{ $t('gruppi.title') }}</h1>
      <hr class="rule groups__rule" />
      <p class="groups__lead">{{ $t('gruppi.lead') }}</p>
    </header>

    <img
      class="groups__img"
      src="/imgs/scuola/ScuolaGruppi8Persone.webp"
      :srcset="srcset('/imgs/scuola/ScuolaGruppi8Persone.webp', 1530)"
      sizes="(max-width: 860px) 95vw, 820px"
      width="1530"
      height="1147"
      :alt="$t('gruppi.img')"
      decoding="async"
    />

    <section class="groups__body container-narrow">
      <h2>{{ $t('gruppi.spaces') }}</h2>
      <ul class="groups__seats">
        <li><strong>30</strong> {{ $t('gruppi.room') }}</li>
        <li><strong>20</strong> {{ $t('gruppi.veranda') }}</li>
        <li><strong>40</strong> {{ $t('gruppi.outside') }}</li>
      </ul>

      <h2>{{ $t('gruppi.how') }}</h2>
      <p>{{ $t('gruppi.p1') }}</p>
      <p>{{ $t('gruppi.p2') }}</p>

      <div class="groups__links">
        <a class="btn btn--solid" :href="askUrl" target="_blank" rel="noopener">{{ $t('gruppi.ask') }}</a>
        <router-link class="btn btn--ghost" :to="{ name: 'specialmenus' }">{{ $t('gruppi.menus') }}</router-link>
        <router-link class="btn btn--ghost" :to="{ name: 'school' }">{{ $t('place.school') }}</router-link>
      </div>
    </section>

    <FaqList :items="faq[$i18n.locale]" />
  </article>
</template>

<style lang="scss" scoped>
.groups {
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

  &__seats {
    list-style: none;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1rem;

    li {
      flex: 1 1 180px;
      text-align: center;
      background: #fff;
      border: 1px solid var(--line);
      border-radius: 3px;
      padding: 1.3rem 1rem;
    }

    strong { display: block; font-family: var(--font-display); font-size: 2.8rem; font-weight: 500; line-height: 1; color: var(--gold-dark); }
  }

  &__links {
    text-align: center;
    margin-top: 2.2rem;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
  }
}
</style>
