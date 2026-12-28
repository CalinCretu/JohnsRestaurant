<script>
import { pending, total } from '../utils/asporto';

// Totale dell'ordine d'asporto, visibile in tutto il sito finché non viene inviato.
export default {
  name: 'TakeawayBar',
  setup() {
    return { pending, total };
  },
  methods: {
    go() {
      const el = this.$route.name === 'takeaway' && document.getElementById('ordine');
      if (el) el.scrollIntoView();
      else this.$router.push({ name: 'takeaway', hash: '#ordine' });
    },
  },
};
</script>

<template>
  <button v-if="pending" type="button" class="bar-total no-print" @click="go">
    <span>{{ $t('asporto.total') }} <strong>{{ total }} €</strong></span>
    <span class="bar-total__go">{{ $t('asporto.go') }}</span>
  </button>
</template>

<style lang="scss" scoped>
.bar-total {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 900;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  padding: 0.9rem 1.2rem calc(0.9rem + env(safe-area-inset-bottom));
  border-top: 1px solid var(--gold);
  background: var(--dark);
  color: #fff;
  font-size: 1.15rem;

  strong { font-size: 1.35rem; font-variant-numeric: lining-nums; }
  &__go { border-bottom: 1px solid var(--gold); }
  &:focus-visible { outline: 2px solid var(--gold); outline-offset: -4px; }
}
</style>
