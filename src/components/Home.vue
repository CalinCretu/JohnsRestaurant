<script>
import TakeawayNotice from './TakeawayNotice.vue';
import Hero from './Hero.vue';
import Cards from './Cards.vue';
import ContactsAndHours from './ContactsAndHours.vue';
import Welcome from './Welcome.vue';
import Place from './Place.vue';
import OurStory from './OurStory.vue';
import Testimonials from './Testimonials.vue';

export default {
  name: 'Home',
  components: {
    TakeawayNotice,
    Hero,
    Cards,
    ContactsAndHours,
    Place,
    OurStory,
    Welcome,
    Testimonials,
  },
};
</script>

<template>
  <div class="home">
    <TakeawayNotice />
    <Welcome />
    <Place />
    <OurStory />
    <Hero />
    <Cards />
    <Testimonials />
    <ContactsAndHours />
  </div>
</template>

<style lang="scss" scoped>
.home {
  background-color: var(--bg);
}
</style>
