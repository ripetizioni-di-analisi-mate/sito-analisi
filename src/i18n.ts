// Lingue del sito. L'italiano sta alla radice (/analisi-1/...), l'inglese sotto /en (/en/analisi-1/...).
// Per aggiungere una lingua: un blocco in TESTI, i nomi delle materie (come materie-en.ts),
// le collezioni di contenuti tradotti e le pagine sotto src/pages/<lingua>/.
import { getCollection, getEntry } from 'astro:content';
import { MATERIE, SEZIONI, type Materia, type Argomento } from './data/materie';
import { MATERIE_EN, GRUPPI_EN, SOTTOGRUPPI_EN } from './data/materie-en';
import { TESTI_DE } from './data/testi-de';
import { TESTI_ES } from './data/testi-es';
import { TESTI_FR } from './data/testi-fr';
import { CATALOGHI_LOCALIZZATI, linguaCatalogo, nellaLingua, senzaLingua, type Lingua } from './lib/lingue-sito';
export { LINGUE, type Lingua } from './lib/lingue-sito';
import { FACOLTA } from './data/facolta';
import { url } from './lib/url';

export const prefisso = (l: Lingua) => (l === 'it' ? '' : `/${l}`);
export const link = (l: Lingua, path: string): string => url(nellaLingua(l, path));
export const altraLingua = (pathname: string, verso: Lingua): string => link(verso, senzaLingua(pathname));

// ---------- materie nella lingua data ----------
export function materieL(l: Lingua): Materia[] {
  if (l === 'it') return MATERIE;
  return MATERIE.map((m) => {
    if (linguaCatalogo(l)) {
      const testi = CATALOGHI_LOCALIZZATI[l];
      const corso = testi.materie[m.slug];
      if (!corso) return m;
      const [titolo, descrizione] = corso;
      return {
        ...m, titolo, breve: titolo, descrizione,
        gruppo: testi.gruppi[m.gruppo] ?? m.gruppo,
        sottogruppo: m.sottogruppo ? testi.sottogruppi[m.sottogruppo] : undefined,
        argomenti: m.argomenti.map((a) => {
          const titolo = testi.argomenti[`${m.slug}/${a.slug}`] ?? testi.argomenti[a.slug] ?? a.titolo;
          return { ...a, titolo, breve: titolo };
        }),
      };
    }
    const e = MATERIE_EN[m.slug];
    if (!e) return m;
    return {
      ...m,
      titolo: e.titolo, breve: e.breve, descrizione: e.descrizione, gruppo: GRUPPI_EN[m.gruppo] ?? m.gruppo, sottogruppo: m.sottogruppo ? (SOTTOGRUPPI_EN[m.sottogruppo] ?? m.sottogruppo) : undefined,
      argomenti: m.argomenti.map((a) => ({ ...a, ...(e.argomenti[a.slug] ?? {}) })),
    };
  });
}
export const materiaL = (l: Lingua, slug: string): Materia => materieL(l).find((m) => m.slug === slug)!;
export const argomentoL = (l: Lingua, m: string, a: string): Argomento => materiaL(l, m).argomenti.find((x) => x.slug === a)!;
export const gruppiL = (l: Lingua) => [...new Set(materieL(l).map((m) => m.gruppo))];
// Università usa le facoltà; i corsi condivisi mantengono lo stesso oggetto e lo stesso URL.
// Negli altri gruppi: prima le materie senza sottogruppo, poi un blocco per sottogruppo.
// Nei sottogruppi l'etichetta è il titolo senza il nome del sottogruppo ("Matematica 1° anno" -> "1° anno").
export function blocchiGruppo(materie: Materia[], g: string) {
  const delGruppo = materie.filter((m) => m.gruppo === g);
  const titoliFacolta: Partial<Record<string, 'titolo' | 'titoloEn' | 'titoloDe' | 'titoloEs' | 'titoloFr'>> = { Università: 'titolo', University: 'titoloEn', [CATALOGHI_LOCALIZZATI.de.gruppi.Università]: 'titoloDe', [CATALOGHI_LOCALIZZATI.es.gruppi.Università]: 'titoloEs', [CATALOGHI_LOCALIZZATI.fr.gruppi.Università]: 'titoloFr' } as const;
  const titoloFacolta = titoliFacolta[g];
  if (titoloFacolta) {
    const perSlug = new Map(delGruppo.map((m) => [m.slug, m]));
    const assegnate = new Set<string>(FACOLTA.flatMap((f) => [...f.materie]));
    return [
      ...FACOLTA.map((f) => {
        const voci = (slugs: readonly string[]) => slugs.flatMap((slug) => {
          const m = perSlug.get(slug);
          return m ? [{ m, nome: m.titolo }] : [];
        });
        const parti = 'parti' in f ? f.parti.map((p) => ({ titolo: p[titoloFacolta] as string, materie: voci(p.materie) })).filter((p) => p.materie.length) : undefined;
        return { sotto: f[titoloFacolta], materie: voci(f.materie), parti };
      }),
      // Le future materie ancora da assegnare restano raggiungibili nel catalogo.
      { sotto: null as string | null, materie: delGruppo.filter((m) => !assegnate.has(m.slug)).map((m) => ({ m, nome: m.titolo })), parti: undefined },
    ].filter((b) => b.materie.length);
  }
  const sotto = [...new Set(delGruppo.map((m) => m.sottogruppo).filter(Boolean))] as string[];
  const etichetta = (m: Materia) => (m.sottogruppo && m.titolo.startsWith(m.sottogruppo) ? m.titolo.slice(m.sottogruppo.length).replace(/^[,\s]+/, '') : m.titolo);
  return [
    { sotto: null as string | null, materie: delGruppo.filter((m) => !m.sottogruppo).map((m) => ({ m, nome: m.titolo })), parti: undefined as { titolo: string; materie: { m: Materia; nome: string }[] }[] | undefined },
    ...sotto.map((x) => ({ sotto: x as string | null, materie: delGruppo.filter((m) => m.sottogruppo === x).map((m) => ({ m, nome: etichetta(m) })), parti: undefined as { titolo: string; materie: { m: Materia; nome: string }[] }[] | undefined })),
  ].filter((b) => b.materie.length);
}
export function sezioniL(l: Lingua) {
  const nomi = T(l).sezioni;
  return SEZIONI.map((s) => ({ slug: s.slug, titolo: nomi[s.slug] }));
}

// ---------- contenuti: la versione tradotta se c'è, altrimenti l'italiano ----------
type Collezione = 'teoria' | 'svolti' | 'dafare';
const TRADOTTE = {
  en: { teoria: 'teoria_en', svolti: 'svolti_en', dafare: 'dafare_en' },
  fr: { teoria: 'teoria_fr', svolti: 'svolti_fr', dafare: 'dafare_fr' },
  de: { teoria: 'teoria_de', svolti: 'svolti_de', dafare: 'dafare_de' },
  es: { teoria: 'teoria_es', svolti: 'svolti_es', dafare: 'dafare_es' },
} as const;

export async function voceL(l: Lingua, c: Collezione, id: string) {
  if (l === 'en' || l === 'es' || l === 'de' || l === 'fr') {
    const t = await getEntry(TRADOTTE[l][c], id);
    if (t) return { voce: t as any, tradotta: true };
  }
  if (l === 'es' || l === 'de' || l === 'fr') return { voce: undefined, tradotta: false };
  return { voce: (await getEntry(c, id)) as any, tradotta: l === 'it' };
}
export async function vociL(l: Lingua, c: Collezione) {
  if (l === 'es' || l === 'de' || l === 'fr') return await getCollection(TRADOTTE[l][c]);
  const it = await getCollection(c);
  if (l === 'it') return it as any[];
  if (linguaCatalogo(l)) return [];
  const en = new Map((await getCollection(TRADOTTE.en[c])).map((v: any) => [v.id, v]));
  return it.map((v: any) => en.get(v.id) ?? v);
}

// ---------- testi dell'interfaccia ----------
export const TESTI = {
  it: {
    nomeSito: 'Ripetizioni di Analisi',
    sezioni: { teoria: 'Teoria', 'esercizi-svolti': 'Esercizi svolti', esercizi: 'Esercizi da fare' } as Record<string, string>,
    indice: 'Indice', chiudi: 'Chiudi', cerca: 'Cerca', accedi: 'Accedi', account: 'Account', ilTuoAccount: 'Il tuo account',
    sbloccata: 'Sbloccata', materie: 'Materie', altreMaterie: 'altre materie', contatti: 'Contatti e assistenza', chiSono: 'Chi sono', prezzi: 'Prezzi', privacy: 'Informativa sulla privacy', termini: 'Termini e diritti d’autore', rimborsi: 'Politica di rimborso',
    copyright: '© 2026 Carmine Tornincasa · P. IVA 04779350612. Tutti i diritti riservati. Vietata la riproduzione o la diffusione, anche parziale, senza autorizzazione scritta.',
    notaTermini: 'Con l’acquisto accetti i <a href="/termini">termini d’uso</a>: l’accesso è personale e il materiale non può essere condiviso né diffuso.',
    precedente: 'Precedente', successivo: 'Successivo', argomentoSuccessivo: 'Argomento successivo', tornaSu: "Torna all'inizio della pagina",
    whatsapp: 'Scrivimi su WhatsApp', lingua: 'Lingua', inPreparazione: 'in preparazione', argomenti: 'argomenti',
    nonTradotta: '',
    // home
    homeSopra: '', homeTitolo: 'Teoria ed esercizi svolti per le materie scientifiche',
    homeSommario: 'Matematica e fisica, spiegate passo dopo passo.',
    homeDescrizione: "Teoria ed esercizi svolti di matematica e fisica per università, superiori, test di ingresso e concorsi, materia per materia.",
    cercaSegnaposto: 'Cerca un argomento, un teorema, un tipo di esercizio…', cercaNelSito: 'Cerca nel sito',
    // pagina della materia
    argomentiEsame: "Gli argomenti dell'esame", argomentiConcorso: 'Gli argomenti del concorso', programma: 'Il programma',
    tuttoGratis: 'Gratis con un account', tuttoGratisTesto: 'Con un account gratuito si aprono teoria, esercizi svolti ed esercizi con soluzione di ogni argomento. Senza account si leggono l’inizio della teoria e le prime 3 schede svolte.', iniziaPrimo: 'Inizia dal primo argomento',
    accessoAttivo: 'Accesso completo attivo',
    accessoAttivoTesto: (m: string) => `Teoria, tutte le schede svolte e soluzioni di ${m} sono sbloccate nel tuo account.`,
    anteprima: 'Anteprima gratuita',
    anteprimaTesto: "Di ogni argomento puoi leggere gratis l'inizio della teoria e le prime 3 schede di esercizi svolti, senza account.",
    iniziaAnteprima: "Inizia dall'anteprima", anteprimaBollino: 'Anteprima gratuita', sbloccaTutto: 'Sblocca tutto',
    homeAnteprima: "Ogni materia ha un'anteprima gratuita: apri quella che ti serve e inizia a leggere, senza account.",
    sblocca: 'Sblocca',
    // contenuti
    inQuestaPagina: 'In questa pagina', teoriaInPreparazione: 'La teoria di questo argomento è in preparazione.',
    eserciziLabel: 'Esercizi', svoltiMin: 'svolti', daFareMin: 'da fare',
    svoltiSuArgomento: 'Esercizi svolti su questo argomento',
    dafareSuArgomento: (n: number) => `Esercizi da fare su questo argomento: ${n} tracce con soluzione`,
    svoltiSommario: 'Una scheda per ogni tipologia, con più esercizi svolti in difficoltà crescente: prima il calcolo, poi la spiegazione a parole. In testa a ogni scheda ci sono i collegamenti alla teoria che usa.',
    svoltiInPreparazione: 'Gli esercizi di questo argomento sono in preparazione.',
    dafareSommario: 'Tracce da svolgere in autonomia. La soluzione finale compare con il pulsante sotto ogni traccia; ogni esercizio ha anche una pagina propria, da condividere con il link.',
    dafareInPreparazione: 'Le tracce di questo argomento sono in preparazione.',
    scheda: 'Scheda', esercizio: 'Esercizio', esercizioDaFare: 'Esercizio da fare', tutteLeSchede: 'Tutte le schede', tuttiDaFare: 'Tutti gli esercizi da fare',
    teoriaUsata: 'Teoria usata', vaiA: 'Vai a', indiceArgomenti: 'Indice degli argomenti',
    // sblocca
    sbloccaTitolo: (m: string) => `Sblocca ${m}`,
    sbloccaDescrizione: (m: string) => `Accesso completo a ${m}: teoria, tutte le schede di esercizi svolti e le soluzioni. Pagamento unico, senza abbonamento e senza scadenza.`,
    sbloccaSeo: (m: string) => `${m}: accesso completo a teoria ed esercizi svolti`,
    sbloccaSommario: 'Un acquisto unico, senza abbonamento: la materia resta sbloccata nel tuo account, su un massimo di 3 dispositivi, senza scadenza.',
    includeTeoria: (n: number) => `La <strong>teoria completa</strong> di tutti ${/^(8|11|18|80|8\d|800)$/.test(String(n)) ? 'gli' : 'i'} ${n} argomenti, con definizioni, teoremi e dimostrazioni`,
    includeSvolti: (n: number) => `Tutte le <strong>${n} schede di esercizi svolti</strong> per tipologia, con ogni passaggio spiegato`,
    includeSoluzioni: (n: number) => `Le <strong>soluzioni</strong> dei ${n} esercizi da fare`,
    unaVoltaSola: 'una volta sola', unMomento: 'Un momento…',
    gratisOra: "Gratis, senza account, restano l'inizio della teoria e le prime 3 schede svolte di ogni argomento.",
    metodiPagamento: 'Puoi pagare con carta o con i metodi disponibili su Stripe al momento del pagamento. Ricevi la conferma dell’ordine via email.',
    almenoOtto: 'almeno 8 caratteri',
    // testi usati dagli script nel browser
    js: {
      creaESblocca: 'Crea un account e sblocca', haiAccount: 'Hai già un account?', accedi: 'Accedi',
      giaSbloccata: (m: string) => `${m} è già sbloccata nel tuo account ✓`, vaiArgomenti: 'Vai agli argomenti',
      pagamentiInArrivo: (email: string) => `I pagamenti online stanno per arrivare. Nel frattempo puoi sbloccare scrivendomi su <a href="https://wa.me/393885680393" target="_blank" rel="noopener">WhatsApp</a> o su <a href="https://instagram.com/ripetizioni_di_analisi_mate" target="_blank" rel="noopener">Instagram</a>: attivo la materia sul tuo account <strong>${email}</strong>.`,
      creaEPaga: 'Crea l’account e paga', aperturaPagamento: 'Account creato. Si apre la finestra di pagamento…',
      accountCreatoEx: 'Account creato. Carmine controlla l’iscrizione e ti attiva gratis le materie collegate al tuo corso: non serve pagare. Se questa materia non è compresa nel tuo corso, puoi sbloccarla qui sotto.',
      sbloccaOra: 'Sblocca ora', acquistoCollegato: (email: string) => `Acquisto collegato al tuo account ${email}.`,
      pagamentoRicevuto: 'Pagamento ricevuto. Sto sbloccando la materia nel tuo account…',
      sbloccoLento: 'Pagamento ricevuto. Lo sblocco richiede ancora qualche istante: ricarica la pagina tra poco, oppure scrivimi dalla pagina Contatti.',
      emailNonValida: 'Scrivi un indirizzo email valido.', passwordCorta: 'La password deve avere almeno 8 caratteri.',
      passwordDiverse: 'Le due password non coincidono.', erroreGenerico: 'Qualcosa non ha funzionato. Riprova.',
      connessione: 'Connessione assente. Riprova tra un momento.', creaAccount: 'Crea l’account',
      linkInviato: 'Se {email} è iscritto, tra poco ricevi un’email con il link. Controlla anche la cartella spam.',
      collegatoCome: (e: string) => `Hai effettuato l'accesso come ${e}.`, questoDispositivo: 'questo dispositivo', nomeMancante: 'Scrivi il tuo nome.', nomeSalvato: 'Nome salvato.', studia: 'Studia', sbloccataOk: 'Sbloccata ✓',
      nuovaCorta: 'La nuova password deve avere almeno 8 caratteri.', passwordAggiornata: 'Password aggiornata.',
      passwordNonAggiornata: 'Non è stato possibile aggiornare la password.',
      nessunRisultato: 'Nessun risultato.', unRisultato: '1 risultato', risultati: '§ risultati',
    },
    // accedi / account
    accediDescrizione: 'Accedi al tuo account o creane uno nuovo.',
    accediSommario: "Accedi al tuo account per ritrovare le materie acquistate, continuare a studiare e tenere traccia dei tuoi progressi.",
    creaUnAccount: 'Crea un account', ripetiPassword: 'Ripeti la password', nome: 'Nome', tuoNome: 'Il tuo nome', salva: 'Salva',
    passwordDimenticata: 'Hai dimenticato la password?', eTeNeImposto: 'e te ne imposto una nuova.',
    recuperoSpiegazione: "Scrivi l'email con cui ti sei iscritto: ti mando un link per scegliere una nuova password.",
    inviaLink: 'Invia il link', tornaAccesso: "Torna all'accesso",
    reimpostaTitolo: 'Scegli una nuova password', reimpostaSommario: 'La nuova password vale da subito; gli altri dispositivi vengono scollegati.',
    salvaPassword: 'Salva e accedi', chiediNuovoLink: 'Chiedi un nuovo link',
    accountDescrizione: 'Le tue materie e i dati del tuo account.', caricamento: 'Caricamento…', leTueMaterie: 'Le tue materie',
    mostraPassword: 'Mostra la password', impostazioni: 'Impostazioni account',
    tuoiDispositivi: 'I tuoi dispositivi', notaDispositivi: "L'account si può usare su un massimo di 3 dispositivi. Puoi scollegarne uno a distanza da Account, Impostazioni, Dispositivi collegati.",
    cambiaPassword: 'Cambia password', passwordAttuale: 'Password attuale', nuovaPassword: 'Nuova password', aggiornaPassword: 'Aggiorna la password', esci: "Esci dall'account",
    // cerca
    ricerca: 'Ricerca', cercaSommario: 'Materie e corsi, argomenti, definizioni, teoremi, esercizi e videocorsi. La ricerca avviene nel browser, senza inviare nulla.',
    cercaEsempio: 'Per esempio: permanenza del segno, forma indeterminata',
    argomento: 'Argomento',
    // contatti
    contattiDescrizione: 'Contatti per informazioni sul materiale, assistenza sugli acquisti e segnalazioni.',
    contattiTesto: 'Per informazioni sul materiale didattico, assistenza sugli acquisti o segnalazioni di eventuali errori, puoi contattare:',
    // prezzi
    prezziDescrizione: "Prezzi delle singole materie, dei pacchetti e dei videocorsi di Ripetizioni di Analisi: pagamento unico, senza abbonamento e senza scadenza.",
    prezziTitolo: 'Prezzi di materie, pacchetti e videocorsi | Ripetizioni di Analisi',
    prezziSommario: "Un acquisto unico per ogni materia, senza abbonamento e senza rinnovi. L'accesso resta tuo, su un massimo di 3 dispositivi.",
    acquistoUnico: 'acquisto unico', cosaComprende: "Che cosa comprende l'accesso completo",
    comprende: [
      'La teoria completa di ogni argomento della materia, con definizioni, teoremi e dimostrazioni',
      'Tutte le schede di esercizi svolti, con ogni passaggio spiegato',
      'L’Eserciziario, con centinaia di esercizi e i loro risultati',
      'Le soluzioni di tutti gli esercizi da fare',
    ],
  },
  en: {
    nomeSito: 'Ripetizioni di Analisi',
    sezioni: { teoria: 'Theory', 'esercizi-svolti': 'Worked examples', esercizi: 'Exercises' } as Record<string, string>,
    indice: 'Contents', chiudi: 'Close', cerca: 'Search', accedi: 'Log in', account: 'Account', ilTuoAccount: 'Your account',
    sbloccata: 'Unlocked', materie: 'Subjects', altreMaterie: 'other subjects', contatti: 'Contact and support', chiSono: 'About me', prezzi: 'Prices', privacy: 'Privacy policy', termini: 'Terms and copyright', rimborsi: 'Refund policy',
    copyright: '© 2026 Carmine Tornincasa · VAT no. 04779350612. All rights reserved. Reproduction or distribution, in whole or in part, is prohibited without written permission.',
    notaTermini: 'By purchasing you accept the <a href="/en/termini">terms of use</a>: access is personal and the material may not be shared or distributed.',
    precedente: 'Previous', successivo: 'Next', argomentoSuccessivo: 'Next topic', tornaSu: 'Back to top',
    whatsapp: 'Message me on WhatsApp', lingua: 'Language', inPreparazione: 'coming soon', argomenti: 'topics',
    nonTradotta: 'This page is not yet available in English: it is shown in Italian.',
    homeSopra: 'Theory and exercises', homeTitolo: 'Choose a subject',
    homeSommario: 'For each subject you will find theory, definitions, theorems and proofs, step-by-step worked examples and exercises to solve, with solutions.',
    homeDescrizione: 'Theory and exercises for university mathematics exams, subject by subject.',
    cercaSegnaposto: 'Search for a topic, a theorem, a type of exercise…', cercaNelSito: 'Search the site',
    argomentiEsame: 'The exam topics', argomentiConcorso: 'The exam topics', programma: 'The syllabus',
    tuttoGratis: 'Free with an account', tuttoGratisTesto: 'A free account opens the theory, worked examples and exercises with solutions of every topic. Without an account you can read the beginning of the theory and the first 3 worked examples.', iniziaPrimo: 'Start with the first topic',
    accessoAttivo: 'Full access active',
    accessoAttivoTesto: (m: string) => `Theory, all worked examples and solutions of ${m} are unlocked in your account.`,
    anteprima: 'Free preview',
    anteprimaTesto: 'For each topic you can read the beginning of the theory and the first 3 sheets of worked examples for free, no account needed.',
    iniziaAnteprima: 'Start with the preview', anteprimaBollino: 'Free preview', sbloccaTutto: 'Unlock everything',
    homeAnteprima: 'Every subject has a free preview: open the one you need and start reading, no account needed.',
    sblocca: 'Unlock',
    inQuestaPagina: 'On this page', teoriaInPreparazione: 'The theory for this topic is coming soon.',
    eserciziLabel: 'Exercises', svoltiMin: 'worked', daFareMin: 'to solve',
    svoltiSuArgomento: 'Worked examples on this topic',
    dafareSuArgomento: (n: number) => `Exercises on this topic: ${n} problems with solutions`,
    svoltiSommario: 'One sheet for each type of problem, with several worked examples of increasing difficulty: first the computation, then the explanation in words. Each sheet starts with links to the theory it uses.',
    svoltiInPreparazione: 'The exercises for this topic are coming soon.',
    dafareSommario: 'Problems to solve on your own. The final solution appears with the button below each problem; each exercise also has its own page, to share with the link.',
    dafareInPreparazione: 'The problems for this topic are coming soon.',
    scheda: 'Sheet', esercizio: 'Exercise', esercizioDaFare: 'Exercise', tutteLeSchede: 'All sheets', tuttiDaFare: 'All exercises',
    teoriaUsata: 'Theory used', vaiA: 'Go to', indiceArgomenti: 'List of topics',
    sbloccaTitolo: (m: string) => `Unlock ${m}`,
    sbloccaDescrizione: (m: string) => `Full access to ${m}: theory, all the worked examples and the solutions. One-time payment, no subscription, no expiry.`,
    sbloccaSeo: (m: string) => `${m}: full access to theory and solved problems`,
    sbloccaSommario: 'A one-time purchase, no subscription: the subject stays unlocked in your account, on up to 3 devices, with no expiry.',
    includeTeoria: (n: number) => `The <strong>complete theory</strong> of all ${n} topics, with definitions, theorems and proofs`,
    includeSvolti: (n: number) => `All <strong>${n} sheets of worked examples</strong> by type, with every step explained`,
    includeSoluzioni: (n: number) => `The <strong>solutions</strong> of the ${n} exercises`,
    unaVoltaSola: 'one-time', unMomento: 'One moment…',
    gratisOra: 'Free, with no account: the beginning of the theory and the first 3 worked examples of each topic.',
    metodiPagamento: 'Pay by card or another method available at Stripe Checkout. We will email you an order confirmation.',
    almenoOtto: 'at least 8 characters',
    js: {
      creaESblocca: 'Create an account and unlock', haiAccount: 'Already have an account?', accedi: 'Log in',
      giaSbloccata: (m: string) => `${m} is already unlocked in your account ✓`, vaiArgomenti: 'Go to the topics',
      pagamentiInArrivo: (email: string) => `Online payments are coming soon. Meanwhile you can unlock by messaging me on <a href="https://wa.me/393885680393" target="_blank" rel="noopener">WhatsApp</a> or <a href="https://instagram.com/ripetizioni_di_analisi_mate" target="_blank" rel="noopener">Instagram</a>: I will activate the subject on your account <strong>${email}</strong>.`,
      creaEPaga: 'Create account and pay', aperturaPagamento: 'Account created. Opening the payment window…',
      accountCreatoEx: 'Account created.',
      sbloccaOra: 'Unlock now', acquistoCollegato: (email: string) => `Purchase linked to your account ${email}.`,
      pagamentoRicevuto: 'Payment received. Unlocking the subject in your account…',
      sbloccoLento: 'Payment received. Unlocking is taking a little longer: reload the page shortly, or message me from the Contact page.',
      emailNonValida: 'Enter a valid email address.', passwordCorta: 'The password must be at least 8 characters long.',
      passwordDiverse: 'The two passwords do not match.', erroreGenerico: 'Something went wrong. Please try again.',
      connessione: 'No connection. Try again in a moment.', creaAccount: 'Create account',
      linkInviato: 'If {email} has an account, you will shortly receive an email with the link. Check the spam folder too.',
      collegatoCome: (e: string) => `You are logged in as ${e}.`, questoDispositivo: 'this device', nomeMancante: 'Enter your name.', nomeSalvato: 'Name saved.', studia: 'Study', sbloccataOk: 'Unlocked ✓',
      nuovaCorta: 'The new password must be at least 8 characters long.', passwordAggiornata: 'Password updated.',
      passwordNonAggiornata: 'The password could not be updated.',
      nessunRisultato: 'No results.', unRisultato: '1 result', risultati: '§ results',
    },
    accediDescrizione: 'Log in to your account or create a new one.',
    accediSommario: 'Log in to your account to find the subjects you bought, keep studying and track your progress.',
    creaUnAccount: 'Create an account', ripetiPassword: 'Repeat the password', nome: 'Name', tuoNome: 'Your name', salva: 'Save',
    passwordDimenticata: 'Forgot your password?', eTeNeImposto: 'page and I will set a new one for you.',
    recuperoSpiegazione: 'Enter the email you signed up with: I will send you a link to choose a new password.',
    inviaLink: 'Send the link', tornaAccesso: 'Back to login',
    reimpostaTitolo: 'Choose a new password', reimpostaSommario: 'The new password works right away; your other devices are logged out.',
    salvaPassword: 'Save and log in', chiediNuovoLink: 'Request a new link',
    accountDescrizione: 'Your subjects and account details.', caricamento: 'Loading…', leTueMaterie: 'Your subjects',
    mostraPassword: 'Show password', impostazioni: 'Account settings',
    tuoiDispositivi: 'Your devices', notaDispositivi: 'The account can be used on at most 3 devices. Disconnect one remotely from Account, Settings, Connected devices.',
    cambiaPassword: 'Change password', passwordAttuale: 'Current password', nuovaPassword: 'New password', aggiornaPassword: 'Update password', esci: 'Log out',
    ricerca: 'Search', cercaSommario: 'Subjects and courses, topics, definitions, theorems and exercises. The search runs in your browser and sends nothing.',
    cercaEsempio: 'For example: sign permanence, indeterminate form',
    argomento: 'Topic',
    contattiDescrizione: 'Contacts for information about the material, help with purchases and error reports.',
    contattiTesto: 'For information about the study material, help with purchases or to report errors, you can contact:',
    prezziDescrizione: 'Prices of full access to each subject on Ripetizioni di Analisi: theory, worked examples and solutions. One-time payment, no subscription, no expiry.',
    prezziTitolo: 'Prices: one-time payment per subject | Ripetizioni di Analisi',
    prezziSommario: 'One purchase per subject, with no subscription and no renewals. Access stays yours, on up to 3 devices.',
    acquistoUnico: 'one-time purchase', cosaComprende: 'What full access includes',
    comprende: [
      'The complete theory of every topic of the subject, with definitions, theorems and proofs',
      'All sheets of worked examples, with every step explained',
      'The workbook, with hundreds of exercises and their results',
      'The solutions of all exercises',
    ],
  },
};
export type Testi = typeof TESTI.it;
export const T = (l: Lingua): Testi => l === 'fr' ? TESTI_FR : l === 'es' ? TESTI_ES : l === 'de' ? TESTI_DE : TESTI[l];
// I soli testi che servono agli script nel browser (le funzioni non passano: si usano i segnaposto).
export function testiJs(l: Lingua) {
  const j = T(l).js as Record<string, unknown>;
  return Object.fromEntries(Object.entries(j).map(([k, v]) => [k, typeof v === 'function' ? (v as (x: string) => string)('§') : v]));
}
