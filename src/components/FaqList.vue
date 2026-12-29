<script>
export default {
  name: 'FaqList',
  props: { items: { type: Array, required: true } },
};
</script>

<template>
  <div class="faq">
    <h2>{{ $t('contatti.faq') }}</h2>
    <section v-for="f in items" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.faq {
  width: min(760px, 100% - 3rem);
  margin: 0 auto;

  > h2 { font-size: clamp(2rem, 5vw, 2.8rem); text-align: center; margin-bottom: 1rem; }
  section { padding: 1.1rem 0; border-top: 1px solid var(--line); }
  h3 { font-size: 1.5rem; margin-bottom: 0.3rem; }
}
</style>
