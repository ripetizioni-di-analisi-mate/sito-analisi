// Interruttore unico delle anteprime riservate agli account GM (blocchi con data-orientamento-gm
// e classe html.gm-anteprima). Carmine, 26/12/2026: «ripristina il GM con l'aspetto di come lo vede
// uno studente normale». Con false gli account GM vedono le pagine come ogni altro studente: i blocchi
// in anteprima restano nel repository, nascosti, in attesa che Carmine li accetti o li scarti.
// Per riaccendere le anteprime dei GM basta rimettere true. Per aprire a tutti una singola anteprima
// si tolgono `data-orientamento-gm hidden` dal suo blocco, come indicato nelle note di ciascuna.
// Non riguarda gli strumenti di lavoro dei GM (Vista GM dei corsi nell'Account, comandi GM della lega).
export const ANTEPRIME_GM = false;
