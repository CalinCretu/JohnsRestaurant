<script>
import { ordersClosed } from '../utils/asporto';

export default {
  name: 'TakeawayNotice',
  data() {
    // Scaduto il termine degli ordini l'avviso sparisce da solo.
    // Nell'HTML generato non c'è: resterebbe visibile ai motori anche dopo la scadenza.
    return { visible: !import.meta.env.SSR && !ordersClosed() };
  },
};
</script>

<template>
  <router-link v-if="visible" class="notice" :to="{ name: 'takeaway' }">
    <span class="notice__text">
      <strong>{{ $t('asporto.notice_title') }}</strong>
      <span>{{ $t('asporto.deadline') }}</span>
    </span>
    <span class="notice__cta">{{ $t('asporto.notice_cta') }}</span>
  </router-link>
</template>

<style lang="scss" scoped>
.notice {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.8rem 2.2rem;
  padding: 1rem 1.5rem;
  background: var(--wine);
  color: #fff;
  text-align: center;

  &__text { display: flex; flex-direction: column; line-height: 1.3; }

  strong {
    font-family: var(--font-display);
    font-size: 1.6rem;
    font-weight: 500;
  }

  &__cta {
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    padding: 0.8rem 1.6rem;
    border-radius: 2px;
    background: var(--bg);
    color: var(--wine);
  }

  &:focus-visible { outline: 2px solid var(--gold); outline-offset: -4px; }
}
</style>
