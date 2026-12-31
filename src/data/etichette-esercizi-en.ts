import { ETICHETTE_ESERCIZI_ANALISI_STATISTICA_FINANZIARIA_EN } from './etichette-esercizi-analisi-statistica-finanziaria-en.ts';
import { ETICHETTE_ESERCIZI_INGEGNERIA_EN } from './etichette-esercizi-ingegneria-en.ts';
import { ETICHETTE_ESERCIZI_BIENNIO_EN } from './etichette-esercizi-biennio-en.ts';
import { ETICHETTE_ESERCIZI_FISICA_PRIMO_ANNO_EN } from './etichette-esercizi-fisica-primo-anno-en.ts';
import { ETICHETTE_ESERCIZI_FISICA_SECONDO_ANNO_EN } from './etichette-esercizi-fisica-secondo-anno-en.ts';
import { ETICHETTE_ESERCIZI_CALCOLO_EN } from './etichette-esercizi-calcolo-en.ts';
import { ETICHETTE_ESERCIZI_FISICA_EN } from './etichette-esercizi-fisica-en.ts';
import { ETICHETTE_ESERCIZI_MATEMATICA_EN } from './etichette-esercizi-matematica-en.ts';
import { ETICHETTE_ESERCIZI_MECCANICA_RAZIONALE_EN } from './etichette-esercizi-meccanica-razionale-en.ts';

export const etichetteEserciziEn: Record<string, Readonly<Record<string, string>>> = {
  'analisi-3': ETICHETTE_ESERCIZI_ANALISI_STATISTICA_FINANZIARIA_EN,
  'statistica': ETICHETTE_ESERCIZI_ANALISI_STATISTICA_FINANZIARIA_EN,
  'matematica-finanziaria': ETICHETTE_ESERCIZI_ANALISI_STATISTICA_FINANZIARIA_EN,
  'statica': ETICHETTE_ESERCIZI_INGEGNERIA_EN,
  'scienza-delle-costruzioni': ETICHETTE_ESERCIZI_INGEGNERIA_EN,
  'idraulica': ETICHETTE_ESERCIZI_INGEGNERIA_EN,
  'matematica-superiori-1': ETICHETTE_ESERCIZI_BIENNIO_EN,
  'matematica-superiori-2': ETICHETTE_ESERCIZI_BIENNIO_EN,
  'fisica-superiori-1': ETICHETTE_ESERCIZI_FISICA_PRIMO_ANNO_EN,
  'fisica-superiori-2': ETICHETTE_ESERCIZI_FISICA_SECONDO_ANNO_EN,
  'analisi-1': ETICHETTE_ESERCIZI_CALCOLO_EN,
  'analisi-2': ETICHETTE_ESERCIZI_CALCOLO_EN,
  'algebra-lineare': ETICHETTE_ESERCIZI_CALCOLO_EN,
  'matematica-generale': ETICHETTE_ESERCIZI_CALCOLO_EN,
  'fisica-1': ETICHETTE_ESERCIZI_FISICA_EN,
  'fisica-2': ETICHETTE_ESERCIZI_FISICA_EN,
  'fisica-semestre-filtro': ETICHETTE_ESERCIZI_FISICA_EN,
  'fisica-zero': ETICHETTE_ESERCIZI_FISICA_EN,
  'fisica-superiori-5': ETICHETTE_ESERCIZI_FISICA_EN,
  'matematica-da-zero': ETICHETTE_ESERCIZI_MATEMATICA_EN,
  'precorso': ETICHETTE_ESERCIZI_MATEMATICA_EN,
  'matematica-semestre-filtro': ETICHETTE_ESERCIZI_MATEMATICA_EN,
  'matematica-superiori-3': ETICHETTE_ESERCIZI_MATEMATICA_EN,
  'matematica-superiori-4': ETICHETTE_ESERCIZI_MATEMATICA_EN,
  'matematica-superiori-5': ETICHETTE_ESERCIZI_MATEMATICA_EN,
  'meccanica-razionale': ETICHETTE_ESERCIZI_MECCANICA_RAZIONALE_EN,
};

// Valgono sia per le chiavi con più campi sia per le unità ricavate dalla soluzione.
export const unitaEn: Readonly<Record<string, string>> = {
  elettroni: 'electrons', spire: 'turns', fotoni: 'photons', anni: 'years', anno: 'year',
  gradi: 'degrees', grado: 'degree', modi: 'ways', numeri: 'numbers', euro: 'euros',
  porzioni: 'portions', mesi: 'months', giorni: 'days', unità: 'units',
  'euro·anno': 'euro·year', 'euro·anno^2': 'euro·year^2', 'anni^2': 'years^2',
};
