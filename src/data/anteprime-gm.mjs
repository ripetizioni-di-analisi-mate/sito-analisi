// Interruttore unico delle anteprime riservate agli account GM (blocchi con data-orientamento-gm
// e classe html.gm-anteprima). Carmine, 26/12/2026: «ripristina il GM con l'aspetto di come lo vede
// uno studente normale». Con false gli account GM vedono le pagine come ogni altro studente: i blocchi
// in anteprima restano nel repository, nascosti, in attesa che Carmine li accetti o li scarti.
// 26/12/2026 pomeriggio: fascia «Notte d'inverno» scartata, videocorsi in home aperti a tutti; resta spento
// il test «Da dove comincio?» (link in OrientamentoGuida.astro, risultati nell'Account).
// Per riaccendere le anteprime dei GM basta rimettere true. Per aprire a tutti una singola anteprima
// si tolgono `data-orientamento-gm hidden` dal suo blocco, come indicato nelle note di ciascuna.
// Non riguarda gli strumenti di lavoro dei GM (Vista GM dei corsi nell'Account, comandi GM della lega).
export const ANTEPRIME_GM = false;

// Anteprime accese una per una anche con ANTEPRIME_GM spento: il valore dell'attributo data-orientamento-gm del blocco.
// 30/12/2026, Carmine: «Proponiamo su GM» (Galleria, riga nella home). 31/12/2026: tutorial del sito, voce dell'Indice.
export const ANTEPRIME_ACCESE = ['galleria', 'tutorial'];
