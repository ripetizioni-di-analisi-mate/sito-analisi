// Periodi selezionabili nella dashboard: pulsanti in alto, dati del Durable Object, spesa Meta, storico invii.
// SEMPRE (0) = tutto lo storico, dal primo dato registrato (richiesta del 20/12/2026).
export const SEMPRE = 0;
export const PERIODI_DASHBOARD = [7, 10, 15, 20, 25, 30, 90, SEMPRE];
// Giorni da usare nelle query SQL: per «Sempre» un intervallo che copre qualsiasi dato del sito.
export const GIORNI_SEMPRE = 36500;
export const giorniQuery = (g) => (g === SEMPRE ? GIORNI_SEMPRE : g);
