<script>
export default {
  name: 'Place',
};
</script>

<template>
  <section class="place">
    <div class="container-narrow" data-aos="fade-up">
      <p class="eyebrow">{{ $t('place.eyebrow') }}</p>
      <h2 class="section-title">{{ $t('place.title') }}</h2>
      <hr class="rule place__rule" />
      <p class="place__text">{{ $t('place.p1') }}</p>
      <p class="place__text">{{ $t('place.p2') }}</p>
      <p class="place__text">{{ $t('place.p3') }}</p>
      <div class="place__links">
        <router-link class="btn btn--solid" :to="{ name: 'contacts' }">{{ $t('buttons.prenotazioni') }}</router-link>
        <router-link class="btn btn--ghost" :to="{ name: 'truffle' }">{{ $t('place.truffle') }}</router-link>
        <router-link class="btn btn--ghost" :to="{ name: 'school' }">{{ $t('place.school') }}</router-link>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.place {
  padding: clamp(4rem, 9vw, 7rem) 1.5rem clamp(1rem, 3vw, 2rem);
  text-align: center;

  .section-title {
    text-wrap: balance;
  }

  &__rule {
    margin: 1.5rem auto 2rem;
  }

  &__text {
    margin: 0 auto 1.2rem;
    max-width: 720px;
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
