// I prezzi arrivano dal pannello come testo: "20.00", "20,00" o "20 €".
// Restituisce il numero, oppure null se il testo non è un prezzo.
export const parsePrice = (value) => {
  const n = parseFloat(String(value ?? '').replace(/[€\s]/g, '').replace(',', '.'))
  return Number.isFinite(n) ? n : null
}
