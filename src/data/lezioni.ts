// Lezioni individuali prenotabili dal sito (pagina /prenota, worker/prenotazioni.mjs).
// Regole decise da Carmine il 02/11/2026.
import { MATERIE } from './materie';

export const LEZIONI = {
  prezzo: 40,                 // euro per lezione
  durata: 60,                 // minuti
  giorni: [1, 2, 3, 4, 5, 6], // lunedì … sabato (0 = domenica)
  // Regole del 26/11/2026: dalle 17 in poi mai; fasce 9–13 e 14–17 (ultima lezione 16–17), in ora italiana.
  ore: [9, 10, 11, 12, 14, 15, 16],
  // Nei giorni imminenti si mostrano pochi orari, come in un'agenda già piena,
  // e mai le lezioni delle 9 e delle 10 (oreSoloLontane).
  // Dal 23/12/2026 (Carmine: «zero preavviso») anche oggi ha un orario, finché l'ora non è cominciata.
  limitiPrimiGiorni: [1, 1, 1, 2, 2, 3, 3], // da oggi, contando i giorni di calendario: i primi 7 sono «imminenti»
  oreSoloLontane: [9, 10],
  limiteSuccessivi: 7,        // dalle settimane dopo tutte le fasce libere (salvo gli impegni del calendario Google)
  preavvisoOre: 0,            // nessun preavviso: si prenota fino all'inizio dell'ora (24 fino al 23/12/2026)
  preavvisoSpostamentoOre: 24,
  rimborsoOre: 24,            // spostamento o disdetta con rimborso fino a 24 ore prima dell'inizio (16 fino al 02/11)
  avvisoMinuti: 2,            // email con il link di Google Meet e promemoria nel calendario, 2 minuti prima
  settimane: 4,               // quante settimane in avanti si vedono
  attesaPagamentoMin: 30,     // l'orario resta bloccato mentre si paga (Stripe chiede almeno 30 minuti)
  fusoOrario: 'Europe/Rome',
};

// Solo le materie di matematica offerte per le lezioni individuali.
const GRUPPI_LEZIONI = [
  { titolo: 'Università', slug: ['precorso', 'analisi-1', 'analisi-2', 'algebra-lineare', 'matematica-generale'] },
  { titolo: 'Scuole superiori', slug: ['matematica-superiori-2', 'matematica-superiori-3', 'matematica-superiori-4', 'matematica-superiori-5'] },
  { titolo: 'Basi e concorsi', slug: ['matematica-concorsi', 'matematica-da-zero', 'matematica-semestre-filtro'] },
];

export const GRUPPI_MATERIE_LEZIONI = GRUPPI_LEZIONI.map((gruppo) => ({
  titolo: gruppo.titolo,
  materie: MATERIE
    .filter((m) => m.attiva && gruppo.slug.includes(m.slug))
    .map((m) => ({ slug: m.slug, titolo: m.titolo })),
})).filter((gruppo) => gruppo.materie.length > 0);

export const MATERIE_LEZIONI = GRUPPI_MATERIE_LEZIONI.flatMap((gruppo) => gruppo.materie);
