<script>
import menu from '../../data/asporto.json';
import { ordersClosed } from '../../utils/asporto';

const MAX_QTY = 50;

export default {
  name: 'Takeaway',
  data() {
    return {
      sections: menu.sections,
      qty: {}, // { 'primi-2': 3 }
      name: '',
      notes: '',
      closed: ordersClosed(),
      sent: false,
      timer: null,
    };
  },
  computed: {
    lines() {
      return this.sections.flatMap((s) =>
        s.dishes
          .map((d, i) => ({ id: `${s.id}-${i}`, dish: d, price: s.price }))
          .filter((l) => this.qty[l.id])
          .map((l) => ({ ...l, qty: this.qty[l.id], total: this.qty[l.id] * l.price }))
      );
    },
    count() {
      return this.lines.reduce((n, l) => n + l.qty, 0);
    },
    total() {
      return this.lines.reduce((n, l) => n + l.total, 0);
    },
  },
  mounted() {
    // Se la pagina resta aperta oltre il termine, si chiude da sola.
    this.timer = setInterval(this.checkDeadline, 30000);
  },
  unmounted() {
    clearInterval(this.timer);
  },
  methods: {
    label(o) {
      return this.$i18n.locale === 'en' ? o.en : o.it;
    },
    checkDeadline() {
      this.closed = ordersClosed();
      return this.closed;
    },
    change(id, delta) {
      this.qty[id] = Math.min(MAX_QTY, Math.max(0, (this.qty[id] || 0) + delta));
      this.sent = false;
    },
    // Il messaggio resta in italiano: lo legge il ristorante, non il cliente.
    buildMessage() {
      const rows = this.lines.map((l) => `${l.qty} × ${l.dish.it} – ${l.total} €`);
      return [
        '*Ordine asporto Capodanno*',
        `Nome: ${this.name}`,
        '',
        ...rows,
        '',
        `*Totale: ${this.total} €*`,
        ...(this.notes ? [`Note/allergie: ${this.notes}`] : []),
        'Ritiro: 31 dicembre, dalle 18:00 alle 19:00',
      ].join('\n');
    },
    submitOrder() {
      if (this.checkDeadline() || !this.count) return;
      const url =
        'https://api.whatsapp.com/send?phone=393408184775&text=' + encodeURIComponent(this.buildMessage());
      const win = window.open(url, '_blank');
      // Nei browser interni (Instagram, Facebook) la nuova scheda può essere bloccata.
      if (win) win.opener = null;
      else window.location.href = url;
      this.sent = true;
    },
  },
};
</script>

<template>
  <section class="take">
    <header class="take__head container-narrow">
      <p class="eyebrow">{{ $t('asporto.eyebrow') }}</p>
      <h1 class="take__title">{{ $t('asporto.title') }}</h1>
      <hr class="rule take__rule" />
      <p class="take__lead">{{ $t('asporto.lead') }}</p>
      <p class="take__when">
        <span>{{ $t('asporto.deadline') }}</span>
        <span>{{ $t('asporto.pickup') }}</span>
      </p>
      <p v-if="!closed" class="take__allergy">{{ $t('asporto.allergy') }}</p>
    </header>

    <p v-if="closed" class="take__closed container-narrow" role="status">{{ $t('asporto.closed') }}</p>

    <form v-else class="container-narrow" @submit.prevent="submitOrder">
      <fieldset v-for="s in sections" :key="s.id" class="course">
        <legend class="course__head">
          <span>{{ label(s) }}</span>
          <span class="course__price">{{ s.price }} €</span>
        </legend>
        <div
          v-for="(d, i) in s.dishes"
          :key="i"
          class="dish"
          :class="{ 'dish--on': qty[`${s.id}-${i}`] }"
        >
          <span class="dish__name">{{ label(d) }}</span>
          <div class="qty">
            <button type="button" class="qty__btn" :disabled="!qty[`${s.id}-${i}`]"
              :aria-label="`${$t('asporto.less')}: ${label(d)}`" @click="change(`${s.id}-${i}`, -1)">−</button>
            <output class="qty__n">{{ qty[`${s.id}-${i}`] || 0 }}</output>
            <button type="button" class="qty__btn"
              :aria-label="`${$t('asporto.more')}: ${label(d)}`" @click="change(`${s.id}-${i}`, 1)">+</button>
          </div>
        </div>
      </fieldset>

      <div id="ordine" class="order">
        <h2 class="order__title">{{ $t('asporto.your_order') }}</h2>
        <p v-if="!count" class="order__empty">{{ $t('asporto.empty') }}</p>
        <ul v-else class="order__list">
          <li v-for="l in lines" :key="l.id">
            <span>{{ l.qty }} × {{ label(l.dish) }}</span><span class="order__eur">{{ l.total }} €</span>
          </li>
          <li class="order__total"><span>{{ $t('asporto.total') }}</span><span class="order__eur">{{ total }} €</span></li>
        </ul>

        <label class="order__label" for="ord-name">{{ $t('asporto.name') }}</label>
        <input id="ord-name" class="order__input" type="text" v-model.trim="name" autocomplete="name" maxlength="80" required />
        <label class="order__label" for="ord-notes">{{ $t('asporto.notes') }}</label>
        <textarea id="ord-notes" class="order__input" v-model.trim="notes" rows="2" maxlength="400"></textarea>

        <button class="btn btn--solid order__submit" type="submit" :disabled="!count">{{ $t('asporto.submit') }}</button>
        <p class="order__hint" role="status">{{ sent ? $t('asporto.sent') : $t('asporto.confirm') }}</p>
      </div>

      <!-- Totale sempre visibile mentre si scelgono i piatti -->
      <a v-if="count" class="bar-total" href="#ordine">
        <span>{{ $t('asporto.total') }} <strong>{{ total }} €</strong></span>
        <span class="bar-total__go">{{ $t('asporto.go') }}</span>
      </a>
    </form>
  </section>
</template>

<style lang="scss" scoped>
.take {
  background: var(--bg);
  padding: clamp(2rem, 6vw, 4.5rem) 0 8rem;

  &__head { text-align: center; margin-bottom: 2.5rem; }
  &__title { font-size: clamp(2.8rem, 8vw, 4.6rem); margin-top: 0.4rem; }
  &__rule { margin: 1.2rem auto; }
  &__lead { color: var(--muted); font-size: 1.12rem; }

  &__when {
    display: flex;
    flex-direction: column;
    margin-top: 1rem;
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--wine);
  }

  &__allergy {
    margin-top: 1.4rem;
    padding: 0.9rem 1.1rem;
    border: 1px solid var(--gold);
    background: #fff;
    line-height: 1.4;
  }

  &__closed {
    text-align: center;
    font-size: 1.25rem;
    padding: 2rem 1.5rem;
    border: 1px solid var(--gold);
    background: #fff;
  }
}

.course {
  border: 0;
  min-width: 0;
  margin-bottom: 2.4rem;

  &__head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    width: 100%;
    padding-bottom: 0.3rem;
    border-bottom: 2px solid var(--gold);
    font-family: var(--font-display);
    font-size: 2rem;
    line-height: 1.2;
  }

  &__price { font-variant-numeric: lining-nums; }
}

.dish {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 0.6rem;
  border-bottom: 1px solid var(--line);
  transition: background 0.25s var(--ease);

  &--on { background: var(--bg-alt); }
  &__name { line-height: 1.3; font-size: 1.1rem; }
}

.qty {
  display: flex;
  align-items: center;
  flex-shrink: 0;

  &__btn {
    width: 44px;
    height: 44px;
    border: 1px solid var(--gold-dark);
    border-radius: 50%;
    background: #fff;
    font-family: var(--font-ui);
    font-size: 1.4rem;
    line-height: 1;
    touch-action: manipulation; // niente zoom con i tocchi ripetuti

    &:disabled { opacity: 0.35; cursor: default; }
  }

  &__n {
    width: 2.2rem;
    text-align: center;
    font-family: var(--font-ui);
    font-size: 1.15rem;
    font-weight: 500;
  }
}

.qty__btn:focus-visible,
.order__input:focus-visible,
.bar-total:focus-visible { outline: 2px solid var(--wine); outline-offset: 2px; }

.order {
  scroll-margin-top: 100px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 4px;
  box-shadow: var(--shadow);
  padding: clamp(1.4rem, 5vw, 2.8rem);

  &__title { font-size: 2.2rem; margin-bottom: 0.8rem; }
  &__empty { color: var(--muted); }

  &__list li {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.35rem 0;
    line-height: 1.35;
  }

  &__eur { white-space: nowrap; font-variant-numeric: lining-nums; }

  &__total {
    margin-top: 0.4rem;
    border-top: 1px solid var(--gold);
    font-size: 1.35rem;
    font-weight: 600;
  }

  &__label { display: block; margin: 1.2rem 0 0.3rem; }

  &__input {
    display: block;
    width: 100%;
    font-family: var(--font-body);
    font-size: 1.05rem;
    padding: 0.8rem 1rem;
    border: 1px solid var(--muted);
    border-radius: 2px;
    background: var(--bg);
    color: var(--ink);
    resize: vertical;
  }

  &__submit {
    width: 100%;
    margin-top: 1.5rem;
    background: var(--wine);

    &:hover { background: #572020; }
    &:disabled { opacity: 0.45; cursor: default; transform: none; }
  }

  &__hint { margin-top: 1rem; text-align: center; color: var(--muted); line-height: 1.4; }
}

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
  background: var(--dark);
  color: #fff;
  font-size: 1.15rem;

  strong { font-size: 1.35rem; font-variant-numeric: lining-nums; }
  &__go { border-bottom: 1px solid var(--gold); }
}
</style>
