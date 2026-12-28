import { computed, reactive, watch } from 'vue';
import menu from '../data/asporto.json';

// Ultimo momento utile per ordinare l'asporto di Capodanno: la sera del 30 dicembre
// (ora italiana). Usato dalla pagina /asporto, dall'avviso in home e dalla barra.
const DEADLINE = new Date('2026-12-30T23:59:59+01:00').getTime();
export const ordersClosed = () => Date.now() > DEADLINE;

export const sections = menu.sections;
export const MAX_QTY = 50;

// L'ordine vive qui, fuori dalla pagina: così resta quando si naviga nel sito.
// Le porzioni restano sul dispositivo anche chiudendo il browser; nome e note
// (possono contenere allergie) solo finché la scheda è aperta. Nulla va al server.
const KEY = 'asporto-capodanno-2026';

function read(storage) {
  try {
    return JSON.parse(window[storage].getItem(KEY)) || {};
  } catch {
    return {}; // memoria bloccata o dati illeggibili: si parte da un ordine vuoto
  }
}

function write(storage, value) {
  try {
    window[storage].setItem(KEY, JSON.stringify(value));
  } catch {
    // Navigazione privata o memoria piena: l'ordine resta comunque nella pagina.
  }
}

const allDishes = sections.flatMap((s) =>
  s.dishes.map((dish, i) => ({ id: `${s.id}-${i}`, section: s.id, dish, price: s.price }))
);

const saved = read('localStorage');
const person = read('sessionStorage');
const qty = {};
allDishes.forEach(({ id }) => {
  const n = saved.qty?.[id];
  if (Number.isInteger(n) && n > 0 && n <= MAX_QTY) qty[id] = n;
});

export const order = reactive({
  qty, // { 'primi-2': 3 }
  name: typeof person.name === 'string' ? person.name : '',
  notes: typeof person.notes === 'string' ? person.notes : '',
  sent: saved.sent === true,
  closed: ordersClosed(),
});

watch(() => ({ qty: { ...order.qty }, sent: order.sent }), (v) => write('localStorage', v));
watch(() => ({ name: order.name, notes: order.notes }), (v) => write('sessionStorage', v));

export const lines = computed(() =>
  allDishes
    .filter((l) => order.qty[l.id])
    .map((l) => ({ ...l, qty: order.qty[l.id], total: order.qty[l.id] * l.price }))
);
export const count = computed(() => lines.value.reduce((n, l) => n + l.qty, 0));
export const total = computed(() => lines.value.reduce((n, l) => n + l.total, 0));

// La barra col totale si vede finché c'è un ordine da inviare.
export const pending = computed(() => count.value > 0 && !order.sent && !order.closed);

export function clearOrder() {
  order.qty = {};
  order.name = '';
  order.notes = '';
  order.sent = false;
}
