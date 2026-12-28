// Ultimo momento utile per ordinare l'asporto di Capodanno: la sera del 30 dicembre
// (ora italiana). Usato dalla pagina /asporto e dall'avviso in home.
const DEADLINE = new Date('2026-12-30T23:59:59+01:00').getTime();

export const ordersClosed = () => Date.now() > DEADLINE;
