// Messaggi del sito modificabili dalla dashboard (27/12/2026, richiesta di Carmine: frequenza e testo di ogni email
// indicati e modificabili dalla dashboard, qualunque sia il tipo; versione C «Tabella»).
// Qui stanno l'elenco dei quattro messaggi, le regole di frequenza, i testi originali e quelli
// salvati da Carmine. Un testo non modificato resta quello scritto nel codice. L'invio immediato sta in email-ora.mjs.
import { FASI, GIORNO_ULTIMA, TESTI_PROMEMORIA } from './promemoria-testi.mjs';
import { FESTE, lingueFesta, TESTI_AUGURI } from './auguri.mjs';

const GIORNO = 86400000, ORA = GIORNO / 24;
export const LINGUE_EMAIL = ['it', 'en', 'es', 'de', 'fr'];
// Richieste della dashboard (worker/email-ora.mjs), raggiunte da /admin/risposte?messaggi=<azione>.
export const AZIONI_MESSAGGI = ['quadro', 'regole', 'interruttore', 'testo', 'anteprima', 'prova', 'cerca', 'prepara', 'invia', 'ferma', 'storico'];

// Ultima attività di uno studente (u = utenti, s = ultima sessione): serve ai promemoria e a «Manda ora».
export const ULTIMA_ATTIVITA = 'MAX(COALESCE(u.attivo, 0), COALESCE(s.ultimo, 0), COALESCE((SELECT MAX(d.ultimo_uso) FROM dispositivi d WHERE d.email = u.email), 0))';
// LEFT JOIN: riceve il promemoria anche chi si è iscritto e non ha ancora aperto un argomento (testo generico).
export const CON_SESSIONE = `LEFT JOIN sessioni s ON s.id = (SELECT id FROM sessioni
  WHERE email = u.email AND materia IS NOT NULL AND argomento IS NOT NULL ORDER BY ultimo DESC LIMIT 1)`;

// ---------- frequenza ----------
// Regole libere (27/12/2026, versione «2 · Fasce» scelta da Carmine): numeri, giorni della settimana e ore li scrive lui.
// studio: { fasce: [{ dal, al, n, m }] } = dal giorno «dal» al giorno «al» di assenza, n email ogni m giorni;
// saluto: { attesa, unita, oraria }; lega: { n, m, posizioni }; offerta: { sconto }; auguri: { feste, ora }.
// Le prime tre hanno anche { giorni: [1..7, 1 = lunedì], dalle, alle }: quando può partire l'email, in ora italiana.
// Funzione senza variabili esterne: la usano il Worker e, inserita come sorgente nella pagina, la dashboard.
export function strumentiRegole() {
  const intero = (x, da, a) => Number.isInteger(x) && x >= da && x <= a;
  // Feste con gli auguri (testi e calendario in worker/auguri.mjs).
  const feste = [['capodanno', 'Capodanno', '1 gennaio'], ['epifania', 'Epifania', '6 gennaio'], ['pasqua', 'Pasqua', 'la data cambia ogni anno'],
    ['liberazione', 'Liberazione', '25 aprile'], ['lavoro', 'Festa del lavoro', '1 maggio'], ['repubblica', 'Festa della Repubblica', '2 giugno'],
    ['ferragosto', 'Ferragosto', '15 agosto'], ['natale', 'Natale', '25 dicembre']];
  // Email distribuite nella fascia: con 5 ogni 7 cadono nei giorni 1, 2, 4, 5, 6, 8, 9, …; con 1 ogni 3 nei giorni 3, 6, 9, …
  function giorniDelleFasce(fasce) {
    const giorni = [];
    for (const { dal, al, n, m } of fasce) {
      const k = n > 1 ? n : 0, quante = (g) => Math.floor((g * n + k) / m);
      for (let g = 1; g <= al - dal + 1; g++) if (quante(g) > quante(g - 1)) giorni.push(dal + g - 1);
    }
    return giorni;
  }
  // Che cosa non va in una regola; stringa vuota se si può salvare.
  function problema(tipo, r) {
    if (!r || typeof r !== 'object') return 'Regola non valida.';
    if (tipo === 'offerta') return intero(r.sconto, 5, 50) ? '' : 'Lo sconto va da 5 a 50, senza decimali.';
    if (tipo === 'auguri') {
      if (!Array.isArray(r.feste) || !r.feste.length) return 'Serve almeno una festa accesa. Per fermare queste email c’è l’interruttore in alto.';
      if (r.feste.some((f, i) => !feste.some(([id]) => id === f) || r.feste.indexOf(f) !== i)) return 'Regola non valida.';
      return intero(r.ora, 7, 20) ? '' : 'L’ora va dalle 7 alle 20.';
    }
    if (tipo === 'studio') {
      if (!Array.isArray(r.fasce) || r.fasce.length > 20) return 'Regola non valida.';
      if (!r.fasce.length) return 'Serve almeno una fascia. Per fermare queste email c’è l’interruttore in alto.';
      for (let i = 0; i < r.fasce.length; i++) {
        const f = r.fasce[i] || {}, prima = r.fasce[i - 1], nome = 'Fascia ' + (i + 1) + ': ';
        if (!intero(f.dal, 1, 365) || !intero(f.al, 1, 365)) return nome + 'i giorni di assenza vanno da 1 a 365.';
        if (f.al < f.dal) return nome + 'l’ultimo giorno viene prima del primo.';
        if (!intero(f.n, 1, 30) || !intero(f.m, 1, 30)) return nome + 'il numero di email e quello dei giorni vanno da 1 a 30.';
        if (f.n > f.m) return nome + 'si può mandare al massimo una email al giorno, quindi ' + f.n + ' email ogni ' + f.m + ' giorni sono troppe.';
        if (prima && f.dal <= prima.al) return nome + 'deve cominciare dopo il giorno ' + prima.al + ', che è già nella fascia precedente.';
      }
    } else if (tipo === 'saluto') {
      if (!['ore', 'giorni'].includes(r.unita)) return 'Regola non valida.';
      if (!intero(r.attesa, 1, r.unita === 'ore' ? 72 : 30)) return r.unita === 'ore' ? 'Le ore di attesa vanno da 1 a 72.' : 'I giorni di attesa vanno da 1 a 30.';
      if (!intero(r.oraria, 1, 100)) return 'Le email all’ora vanno da 1 a 100.';
    } else if (tipo === 'lega') {
      if (!intero(r.n, 1, 10) || !intero(r.m, 1, 30)) return 'Le email vanno da 1 a 10, i giorni da 1 a 30.';
      if (!intero(r.posizioni, 1, 29)) return 'Le posizioni vanno da 1 a 29.';
    } else return 'Regola non valida.';
    if (!Array.isArray(r.giorni) || !r.giorni.length || r.giorni.some((g, i) => !intero(g, 1, 7) || r.giorni.indexOf(g) !== i)) return 'Serve almeno un giorno acceso.';
    if (!intero(r.dalle, 0, 23) || !intero(r.alle, 1, 24)) return 'Regola non valida.';
    return r.dalle < r.alle ? '' : 'L’ora di fine deve venire dopo quella di inizio.';
  }
  const uno = (n, singolare, plurale) => n + ' ' + (n === 1 ? singolare : plurale);
  const attesa = (r) => 'dopo ' + (r.unita === 'ore' ? uno(r.attesa, 'ora', 'ore') : uno(r.attesa, 'giorno', 'giorni')) + ' dall’iscrizione';
  const ogni = (m) => (m === 1 ? 'al giorno' : 'ogni ' + m + ' giorni');
  // «dalle 8 alle 21», «dal lunedì al venerdì, dalle 8 alle 21», «lun, mer, dalle 8 alle 21», «a qualsiasi ora».
  function orario(r) {
    const nomi = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'], g = [...r.giorni].sort();
    const estesi = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'], fila = g.length > 2 && g.at(-1) - g[0] === g.length - 1;
    const quali = g.length === 7 ? '' : fila ? 'dal ' + estesi[g[0] - 1] + (g.at(-1) === 7 ? ' alla domenica, ' : ' al ' + estesi[g.at(-1) - 1] + ', ') : g.map((x) => nomi[x - 1]).join(', ') + ', ';
    return quali + (r.dalle === 0 && r.alle === 24 ? 'a qualsiasi ora' : 'dalle ' + r.dalle + ' alle ' + r.alle);
  }
  // La frequenza in una riga, per la tabella della dashboard.
  function riassunto(tipo, r) {
    if (tipo === 'offerta') return 'A mano, sconto del ' + r.sconto + '%';
    if (tipo === 'saluto') return 'Una volta sola, ' + attesa(r);
    if (tipo === 'auguri') return uno(r.feste.length, 'festa', 'feste') + ' all’anno, alle ' + r.ora;
    if (tipo === 'lega') return 'Al massimo ' + r.n + ' ' + ogni(r.m) + (r.posizioni > 1 ? ', se scende di almeno ' + r.posizioni + ' posizioni' : '');
    const giorni = giorniDelleFasce(r.fasce);
    return giorni.length ? uno(giorni.length, 'email', 'email') + ' in ' + giorni.at(-1) + ' giorni di assenza' : 'Nessuna email';
  }
  return { giorniDelleFasce, problema, attesa, ogni, orario, riassunto, feste };
}
const R = strumentiRegole();
export const attesaScritta = R.attesa, orarioScritto = R.orario;

const SEMPRE = { giorni: [1, 2, 3, 4, 5, 6, 7], dalle: 0, alle: 24 }, DI_GIORNO = { ...SEMPRE, dalle: 8, alle: 21 };
// partenza: la frequenza decisa da Carmine il 27/12/2026, a cui si torna con il tasto della dashboard.
export const MESSAGGI = {
  studio: {
    nome: 'Riprendi lo studio', chi: 'A chi non entra nel sito da almeno un giorno.',
    segnaposto: ['nome', 'argomento', 'materia'], lingue: true, interruttore: true,
    partenza: { fasce: [{ dal: 1, al: 30, n: 5, m: 7 }, { dal: 31, al: 56, n: 1, m: 2 }], ...DI_GIORNO },
  },
  saluto: {
    nome: 'Saluto ai nuovi iscritti', chi: 'A chi si iscrive in italiano e non ha materie. Le risposte arrivano nella linguetta «Risposte».',
    segnaposto: ['nome'], lingue: false, interruttore: true,
    partenza: { attesa: 1, unita: 'ore', oraria: 20, ...DI_GIORNO },
  },
  lega: {
    nome: 'Sorpasso in lega', chi: 'A chi viene superato nella classifica della settimana.',
    segnaposto: ['nome', 'lega', 'prima', 'adesso'], lingue: true, interruttore: true,
    partenza: { n: 1, m: 7, posizioni: 1, ...SEMPRE },
  },
  offerta: {
    nome: 'Offerta 24 ore', chi: 'A chi si è iscritto da poco, non ha materie e ha accettato le offerte via email.',
    segnaposto: ['nome', 'sconto'], lingue: true, interruttore: false,
    partenza: { sconto: 30 },
  },
  // Auguri (01/01/2027): in pausa finché Carmine non li accende.
  auguri: {
    nome: 'Auguri per le feste', chi: 'A tutti gli iscritti al sito, il giorno della festa.',
    segnaposto: ['nome', 'anno'], lingue: true, interruttore: true,
    partenza: { feste: [...FESTE], ora: 9 },
  },
};

const chiaveRegole = (tipo) => 'regole/' + tipo;
function regoleSalvate(ar, tipo) {
  try { return JSON.parse(ar.riga('SELECT valore FROM email_config WHERE chiave = ?', chiaveRegole(tipo))?.valore || '{}') || {}; } catch { return {}; }
}
// Regole salvate prima delle fasce (menu con scelte fisse, 27/12/2026): si leggono ancora, con lo stesso significato.
const PASSI = { giorno: [1, 1], pausa: [5, 7], alterni: [1, 2], tre: [1, 3], settimana: [1, 7], nessuna: null };
const LEGA = { settimana: [1, 7], due: [2, 7], giorno: [1, 1] };
function converti(tipo, s) {
  const o = /^(\d+)-(\d+)$/.exec(s.orario || ''), quando = o ? { dalle: Number(o[1]), alle: Number(o[2]) } : s.orario === 'sempre' ? { dalle: 0, alle: 24 } : {};
  if (tipo === 'studio' && (s.primo || s.poi || s.fino)) {
    const fino = Number(s.fino) || 56, fascia = (dal, al, p) => (p && al >= dal ? [{ dal, al, n: p[0], m: p[1] }] : []);
    return { ...quando, fasce: [...fascia(1, Math.min(30, fino), PASSI[s.primo || 'pausa']), ...fascia(31, fino, PASSI[s.poi || 'alterni'])] };
  }
  if (tipo === 'saluto') {
    const ore = Number(s.attesa), giorni = ore >= 24 && ore % 24 === 0;
    return { ...quando, ...(ore ? { attesa: giorni ? ore / 24 : ore, unita: giorni ? 'giorni' : 'ore' } : {}), ...(Number(s.oraria) ? { oraria: Number(s.oraria) } : {}) };
  }
  if (tipo === 'lega') return { ...quando, ...(LEGA[s.massimo] ? { n: LEGA[s.massimo][0], m: LEGA[s.massimo][1] } : {}) };
  return tipo === 'offerta' && Number(s.sconto) ? { sconto: Number(s.sconto) } : quando;
}

// Regole in vigore: quelle salvate, altrimenti quelle di partenza. SALUTI_ORA (wrangler.jsonc) resta il valore di
// partenza dei saluti all'ora.
export function regoleDiPartenza(ar, tipo) {
  const p = structuredClone(MESSAGGI[tipo].partenza);
  if (tipo === 'saluto' && Number(ar.env?.SALUTI_ORA) > 0) p.oraria = Math.min(100, Math.floor(Number(ar.env.SALUTI_ORA)));
  return p;
}
export function leggiRegole(ar, tipo) {
  const partenza = regoleDiPartenza(ar, tipo), s = regoleSalvate(ar, tipo);
  if (s.v !== 2) return { ...partenza, ...converti(tipo, s) };
  const { v, ...mie } = s;
  return R.problema(tipo, mie) ? partenza : mie;
}

export function salvaRegole(ar, tipo, nuove) {
  if (!Object.hasOwn(MESSAGGI, tipo) || !nuove || typeof nuove !== 'object') return { errore: 'Regola non valida.' };
  const campi = Object.keys(MESSAGGI[tipo].partenza), tutte = { ...leggiRegole(ar, tipo), ...nuove };
  const regole = Object.fromEntries(campi.map((c) => [c, tutte[c]]));
  const errore = R.problema(tipo, regole);
  if (errore) return { errore };
  if (regole.fasce) regole.fasce = regole.fasce.map(({ dal, al, n, m }) => ({ dal, al, n, m }));
  if (regole.giorni) regole.giorni = [...regole.giorni].sort();
  if (regole.feste) regole.feste = FESTE.filter((f) => regole.feste.includes(f));
  ar.sql.exec('INSERT INTO email_config (chiave, valore) VALUES (?, ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore', chiaveRegole(tipo), JSON.stringify({ v: 2, ...regole }));
  return { ok: true, regole: leggiRegole(ar, tipo) };
}

export const giorniStudio = (r) => R.giorniDelleFasce(r.fasce);
export const oreAttesa = (r) => r.attesa * (r.unita === 'giorni' ? 24 : 1);

// ---------- giorni e ore in cui può partire (ora italiana) ----------
const parti = new Intl.DateTimeFormat('en-GB', { weekday: 'short', hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Rome' });
const NOMI = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
function momento(t) {
  const p = Object.fromEntries(parti.formatToParts(t).map((x) => [x.type, x.value]));
  return { giorno: NOMI.indexOf(p.weekday) + 1, ora: Number(p.hour) };
}
export const oreDi = (r) => r.alle - r.dalle;
export function inOrario(r, t) {
  const { giorno, ora } = momento(t);
  return r.giorni.includes(giorno) && ora >= r.dalle && ora < r.alle;
}
// Primo momento utile: t se è già buono, altrimenti l'inizio della prossima ora accesa.
export function prossimoOrario(r, t) {
  if (inOrario(r, t)) return t;
  let x = (Math.floor(t / ORA) + 1) * ORA;
  for (let i = 0; i < 8 * 24 && !inOrario(r, x); i++) x += ORA;
  return x;
}
// Giorni spenti di seguito subito prima di oggi: un promemoria che cadeva lì parte oggi.
export function giorniSpentiPrima(r, t) {
  const oggi = momento(t).giorno;
  let n = 0;
  while (n < 6 && !r.giorni.includes((oggi - 2 - n + 14) % 7 + 1)) n++;
  return n;
}
// La pausa più lunga fra due giorni accesi.
export const pausaMassima = (r) => {
  const g = [...r.giorni].sort();
  return Math.max(...g.map((x, i) => (g[i + 1] ?? g[0] + 7) - x - 1));
};

// ---------- segnaposto ----------
const maiuscola = (x) => x.replace(/^([¿¡«]*)(\p{L})/u, (_, p, c) => p + c.toUpperCase());
// {nome}, {argomento}…: senza nome cade anche la virgola («Ciao {nome},» diventa «Ciao,»).
export function riempi(testo, dati) {
  let x = String(testo);
  if (!dati.nome) {
    const inizio = /^[¿¡«]?\{nome\}/.test(x);
    x = x.replace(/^([¿¡«]?)\{nome\},?\s*/, '$1').replace(/,?\s*\{nome\}/g, '');
    if (inizio) x = maiuscola(x);
  }
  return x.replace(/\{(\w+)\}/g, (intero, k) => (Object.hasOwn(dati, k) ? dati[k] ?? '' : intero)).trim();
}
// Ogni riga è un paragrafo dell'email. Un paragrafo con un dato che lo studente non ha (l'argomento di chi non ha
// ancora aperto niente) non si scrive.
export function paragrafi(testo, dati) {
  return String(testo).split(/\n+/).map((r) => r.trim()).filter(Boolean)
    .filter((r) => [...r.matchAll(/\{(\w+)\}/g)].every(([, k]) => k === 'nome' || dati[k]))
    .map((r) => riempi(r, dati));
}

// ---------- testi originali ----------
export const SALUTI = { it: 'Ciao {nome},', en: 'Hi {nome},', es: 'Hola, {nome}:', fr: 'Bonjour {nome},', de: 'Hallo {nome},' };
export const FIRMA_SALUTO = 'Carmine';

export const TESTO_SALUTO = {
  oggetto: 'Un saluto da Carmine',
  testo: [
    SALUTI.it,
    'sono Carmine. Ho visto che ti sei iscritto a ripetizionidianalisi.com e ti scrivo per ringraziarti, mi ha fatto piacere.',
    'Mi piacerebbe sapere che esame stai preparando e come sta andando lo studio. Se ti va, rispondi a questa email e raccontamelo con calma. Le risposte le leggo io, e ti scrivo da quale parte del sito partirei al posto tuo.',
    'Intanto, con il tuo account puoi provare l’Orientamento. Ti chiede la materia e il tempo che hai prima dell’appello, e ti prepara il percorso con gli argomenti da studiare.',
    'In bocca al lupo per l’esame,',
  ].join('\n\n'),
};

export const TESTI_LEGA = {
  fr: {
    oggetto: 'Ligue {lega} · Tu occupes maintenant la place n° {adesso}',
    testo: [SALUTI.fr, 'Un autre élève t’a dépassé. Tu passes de la place n° {prima} à la place n° {adesso} du classement.',
      'Tu peux gagner des XP en répondant aux questions chronométrées, en faisant des exercices et en étudiant activement.'].join('\n\n'),
  },
  de: {
    oggetto: '{lega}-Liga · Du bist jetzt auf Platz {adesso}',
    testo: ['Hallo {nome},', 'jemand hat dich überholt. Du bist in der Rangliste von Platz {prima} auf Platz {adesso} gerückt.',
      'Mit Fragen auf Zeit, Übungen und aktivem Lernen kannst du weitere XP sammeln.'].join('\n\n'),
  },
  it: {
    oggetto: 'Lega {lega} · Ora sei in {adesso} posizione tra gli studenti',
    testo: [SALUTI.it, 'Un altro studente ti ha superato. Sei passato dalla {prima} alla {adesso} posizione tra gli studenti.',
      'Puoi guadagnare altri EXP con le domande a tempo, gli esercizi e lo studio attivo.'].join('\n\n'),
  },
  en: {
    oggetto: 'League {lega} · You are now #{adesso} among students',
    testo: [SALUTI.en, 'Another student overtook you. You moved from position {prima} to position {adesso} among students.',
      'Timed questions, exercises and active study earn you more XP.'].join('\n\n'),
  },
  es: {
    oggetto: 'Liga {lega} · Ahora ocupas el puesto {adesso}',
    testo: [SALUTI.es, 'Otro estudiante te ha adelantado. Has pasado del puesto {prima} al {adesso}.',
      'Puedes ganar más XP con las preguntas cronometradas, los ejercicios y el estudio activo.'].join('\n\n'),
  },
};
// «Manda ora» per la lega: chi lo riceve non è stato per forza superato, quindi il testo dice solo la posizione.
export const TESTI_LEGA_ORA = {
  fr: {
    oggetto: 'Ligue {lega} · Ton classement de la semaine',
    testo: [SALUTI.fr, 'Cette semaine, tu occupes la place n° {adesso} dans la ligue {lega}.',
      'Le classement se clôture dimanche soir. Tu peux gagner des XP avec les questions chronométrées, les exercices et l’étude active.'].join('\n\n'),
  },
  de: {
    oggetto: '{lega}-Liga · Dein Platz in der Wochenwertung',
    testo: ['Hallo {nome},', 'diese Woche belegst du in der {lega}-Liga Platz {adesso}.',
      'Die Wertung endet am Sonntagabend. Mit Fragen auf Zeit, Übungen und aktivem Lernen kannst du weitere XP sammeln.'].join('\n\n'),
  },
  it: {
    oggetto: 'Lega {lega} · Sei in {adesso} posizione tra gli studenti',
    testo: [SALUTI.it, 'Nella lega {lega} di questa settimana sei in {adesso} posizione tra gli studenti.',
      'La classifica si chiude domenica sera. Puoi guadagnare altri EXP con le domande a tempo, gli esercizi e lo studio attivo.'].join('\n\n'),
  },
  en: {
    oggetto: 'League {lega} · You are #{adesso} among students',
    testo: [SALUTI.en, 'In this week’s {lega} league you are in position {adesso} among students.',
      'The standings close on Sunday evening. Timed questions, exercises and active study earn you more XP.'].join('\n\n'),
  },
  es: {
    oggetto: 'Liga {lega} · Ocupas el puesto {adesso}',
    testo: [SALUTI.es, 'En la liga {lega} de esta semana ocupas el puesto {adesso} entre los estudiantes.',
      'La clasificación se cierra el domingo por la noche. Puedes ganar más XP con las preguntas cronometradas, los ejercicios y el estudio activo.'].join('\n\n'),
  },
};

// Ordine scelto da Carmine: chi sono, cosa faccio, cosa amo, quanto tengo ai miei studenti, poi l'offerta.
export const TESTI_OFFERTA = {
  fr: {
    oggetto: '{nome}, profite de {sconto} de réduction pendant 24 heures',
    testo: [SALUTI.fr,
      'Je m’appelle Carmine Tornincasa. Je suis ingénieur civil, titulaire d’un master en mathématiques. J’ai commencé à enseigner les maths quand j’étais encore au lycée. Depuis, j’ai accompagné des milliers d’élèves et donné plus de dix mille heures de cours.',
      'Je donne des cours de soutien en sciences et en mathématiques, en individuel, en groupe et en vidéo. C’est de ces cours qu’est né Ripetizionidianalisi.com. Tu y trouveras des cours avec démonstrations, des exercices que je résous étape par étape comme au tableau, des exercices à faire avec correction immédiate, des questions chronométrées et des examens blancs.',
      'Ce que j’aime le plus dans ce métier, c’est le moment où une notion qui paraissait impossible devient claire. Je le vois sur le visage de mes élèves pendant les cours et je le lis dans les messages qu’ils m’envoient après l’examen.',
      'J’ai conçu ce site pour t’accompagner aussi quand tu étudies en autonomie, tard le soir ou la veille de l’examen. Dans les matières principales, l’étude guidée te pose quelques questions pour te conseiller un paragraphe à revoir. Pi, l’assistant du site, répond à tes questions sur le cours et les exercices.',
      'Tu as créé ton compte il y a quelques jours et je souhaite te faciliter les premiers pas. Pendant les prochaines 24 heures, tu bénéficies de {sconto} de réduction sur un achat, pour une ou plusieurs matières de ton choix sur le site.',
    ].join('\n\n'),
  },
  de: {
    oggetto: '{nome}, 24 Stunden lang {sconto} Rabatt auf deinen Einkauf',
    testo: [SALUTI.de,
      'ich bin Carmine Tornincasa, Bauingenieur mit einem Masterabschluss in Mathematik. Schon in der Schule habe ich angefangen, Mathematik zu unterrichten. Seitdem habe ich Tausenden von Lernenden mehr als zehntausend Unterrichtsstunden gegeben.',
      'Ich gebe Nachhilfe in MINT-Fächern, einzeln, in Gruppen und in Videokursen. Aus diesem Unterricht ist Ripetizionidianalisi.com entstanden. Dort findest du Theorie mit Beweisen, Aufgaben, die ich wie an der Tafel Schritt für Schritt löse, Übungen zum Selbstlösen und Fragen auf Zeit.',
      'An meiner Arbeit gefällt mir besonders der Augenblick, in dem jemand ein scheinbar unmögliches Thema endlich versteht. Das sehe ich den Studierenden im Unterricht an und lese es in den Nachrichten, die sie mir nach der Prüfung schicken.',
      'Mir ist wichtig, dass du auch allein gut lernen kannst, ob spätabends oder am Tag vor der Prüfung. In den Hauptfächern zeigt dir das geführte Lernen nach einigen Fragen, bei welchem Abschnitt du wieder einsteigen kannst. Pi, der Assistent der Website, hilft dir bei Fragen zum Lernstoff.',
      'Du hast vor wenigen Tagen ein Konto erstellt. Für den Einstieg bekommst du in den nächsten 24 Stunden {sconto} Rabatt auf einen Einkauf. Du kannst ein oder mehrere Fächer aus dem gesamten Angebot auswählen.',
    ].join('\n\n'),
  },
  it: {
    oggetto: '{nome}, il {sconto} sul tuo acquisto, solo per 24 ore',
    testo: [SALUTI.it,
      'mi chiamo Carmine Tornincasa. Sono ingegnere civile, ho un master in matematica e ho cominciato a insegnare matematica quando ero ancora alle superiori. Da allora ho seguito migliaia di studenti, per più di diecimila ore di lezione.',
      'Faccio ripetizioni di materie STEM, con le lezioni individuali, i corsi di gruppo e i videocorsi. Ripetizionidianalisi.com nasce da queste lezioni: ci ho messo la teoria spiegata con le dimostrazioni, gli esercizi svolti passaggio per passaggio come li svolgo alla lavagna, gli esercizi da fare con la correzione immediata, le domande a tempo e la simulazione d’esame.',
      'La cosa che amo di più di questo lavoro è il momento in cui un argomento che sembrava impossibile diventa chiaro. Lo vedo sul viso degli studenti durante le lezioni e lo leggo nei messaggi che mi mandano dopo l’esame.',
      'Ai miei studenti tengo davvero, e ho costruito il sito perché ti accompagni anche quando studi da solo, la sera tardi o il giorno prima dell’esame. Nelle materie principali lo Studio guidato ti fa qualche domanda e ti indica il paragrafo da cui ripartire, e Pi, l’assistente del sito, risponde ai tuoi dubbi su esercizi e teoria.',
      'Hai creato il tuo account da pochi giorni e voglio che il primo passo ti costi meno. Per le prossime 24 ore hai il {sconto} di sconto sul tuo acquisto: una materia o più materie insieme, scelte fra tutte quelle del sito.',
    ].join('\n\n'),
  },
  en: {
    oggetto: '{nome}, {sconto} off your purchase, for 24 hours only',
    testo: [SALUTI.en,
      'my name is Carmine Tornincasa. I am a civil engineer with a master’s degree in mathematics, and I started teaching mathematics while I was still in high school. Since then I have taught thousands of students, for more than ten thousand hours of lessons.',
      'I teach STEM subjects in one-to-one lessons, in group courses and in my video courses. Ripetizionidianalisi.com grew out of those lessons: theory explained with its proofs, exercises solved step by step the way I solve them on the board, practice exercises that are checked as soon as you answer, timed questions and exam simulations.',
      'What I love most about this job is the moment when a topic that looked impossible becomes clear. I see it on my students’ faces during lessons, and I read it in the messages they send me after their exams.',
      'I truly care about my students, and I built the site to stay with you when you study on your own, late in the evening or the day before the exam. In the main subjects the Guided study asks you a few questions and shows you the paragraph to start again from, and Pi, the site’s assistant, answers your doubts about exercises and theory.',
      'You created your account a few days ago, and I want your first step to cost you less. For the next 24 hours you have {sconto} off your purchase: one subject or several subjects together, chosen among all those on the site.',
    ].join('\n\n'),
  },
  es: {
    oggetto: '{nome}, {sconto} de descuento en tu compra durante 24 horas',
    testo: [SALUTI.es,
      'Me llamo Carmine Tornincasa. Soy ingeniero civil y tengo un máster en Matemáticas. Empecé a enseñar matemáticas cuando aún estaba en el instituto. Desde entonces he dado más de diez mil horas de clase a miles de estudiantes.',
      'Enseño asignaturas STEM en clases particulares, cursos en grupo y videocursos. De esas clases nació Ripetizionidianalisi.com. En la web encontrarás teoría con demostraciones, ejercicios resueltos paso a paso como en la pizarra, ejercicios para practicar con corrección inmediata, preguntas cronometradas y simulacros de examen.',
      'Lo que más me gusta de este trabajo es el momento en que un tema que parecía imposible se entiende por fin. Lo veo en la cara de mis estudiantes durante las clases y lo leo en los mensajes que me envían después de los exámenes.',
      'Mis estudiantes me importan mucho. Creé la web para acompañarte cuando estudias por tu cuenta, incluso a última hora de la noche o el día antes del examen. En las asignaturas principales, el Estudio guiado te hace unas preguntas y te indica por qué apartado volver a empezar. Pi, el asistente de la web, responde a tus dudas sobre los ejercicios y la teoría.',
      'Has creado tu cuenta hace unos días y quiero que el primer paso te cueste menos. Durante las próximas 24 horas tienes un {sconto} de descuento en tu compra. Puedes elegir una o varias asignaturas de todo el catálogo.',
    ].join('\n\n'),
  },
};
export const scontoScritto = (percentuale, lingua) => percentuale + (lingua === 'es' || lingua === 'fr' || lingua === 'de' ? ' %' : '%');

const esteso = (s) => s.replace(/\{n\}/g, '{nome}').replace(/\{a\}/g, '{argomento}').replace(/\{m\}/g, '{materia}');

// Testo originale di un messaggio. Chiavi: saluto · lega/<lingua> · lega-ora/<lingua> · offerta/<lingua> ·
// studio/<lingua>/<fase 0-4>/<numero> · studio/<lingua>/ultima (l'ultima email prima di fermarsi) · auguri/<lingua>/<festa>.
export function testoOriginale(chiave) {
  const [tipo, lingua, fase, n] = String(chiave).split('/');
  if (chiave === 'saluto') return TESTO_SALUTO;
  if (!LINGUE_EMAIL.includes(lingua)) return null;
  if (tipo === 'auguri') return n === undefined && Object.hasOwn(TESTI_AUGURI[lingua], fase || '') ? TESTI_AUGURI[lingua][fase] : null;
  if (fase === undefined) return { lega: TESTI_LEGA, 'lega-ora': TESTI_LEGA_ORA, offerta: TESTI_OFFERTA }[tipo]?.[lingua] || null;
  if (tipo !== 'studio') return null;
  const T = TESTI_PROMEMORIA[lingua];
  if (fase === 'ultima' && n === undefined) {
    return { oggetto: esteso(T.ultima[0]), testo: [SALUTI[lingua], esteso(T.apertureDelicate[0]), T.ultima[1]].join('\n\n') };
  }
  const f = Number(fase), i = Number(n), voce = /^\d$/.test(fase) && /^\d{1,2}$/.test(n || '') && T.fasi[f]?.[i];
  if (!voce) return null;
  const aperture = f >= 3 ? T.apertureDelicate : T.aperture;
  return {
    oggetto: esteso(voce[0]),
    testo: [SALUTI[lingua], esteso(aperture[i % aperture.length]), voce[1], ...(f >= 3 ? [T.ferma] : [])].join('\n\n'),
  };
}

// Tutte le chiavi, per la dashboard.
export function chiaviTesti() {
  return ['saluto', ...LINGUE_EMAIL.flatMap((l) => [
    `lega/${l}`, `lega-ora/${l}`, `offerta/${l}`,
    ...TESTI_PROMEMORIA[l].fasi.flatMap((voci, f) => voci.map((_, i) => `studio/${l}/${f}/${i}`)), `studio/${l}/ultima`,
    ...FESTE.filter((f) => lingueFesta(f).includes(l)).map((f) => `auguri/${l}/${f}`),
  ])];
}
export const tipoDellaChiave = (chiave) => String(chiave).split('/')[0].replace('lega-ora', 'lega');
export const FASI_STUDIO = FASI.map((fino, i) => ({ dal: i ? FASI[i - 1] + 1 : 1, al: Number.isFinite(fino) ? fino : GIORNO_ULTIMA }));

// ---------- testi salvati ----------
export function creaTabellaTesti(sql) {
  sql.exec('CREATE TABLE IF NOT EXISTS email_testi (chiave TEXT PRIMARY KEY, oggetto TEXT NOT NULL, testo TEXT NOT NULL, quando INTEGER NOT NULL)');
}
// { chiave: { oggetto, testo, quando } }, solo i testi cambiati da Carmine.
export const leggiTesti = (ar) => Object.fromEntries(ar.righe('SELECT chiave, oggetto, testo, quando FROM email_testi').map(({ chiave, ...t }) => [chiave, t]));

const pulito = (s) => String(s ?? '').replace(/\r\n?/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
// Controlla quello che arriva dalla dashboard; { errore } spiega che cosa correggere.
export function controllaTesto(chiave, oggetto, testo) {
  const originale = testoOriginale(chiave);
  if (!originale) return { errore: 'Messaggio non trovato.' };
  const o = pulito(oggetto).replace(/\n+/g, ' '), t = pulito(testo);
  if (!o) return { errore: 'Manca l’oggetto.' };
  if (!t) return { errore: 'Manca il messaggio.' };
  if (o.length > 200) return { errore: 'L’oggetto è troppo lungo: al massimo 200 caratteri.' };
  if (t.length > 8000) return { errore: 'Il messaggio è troppo lungo: al massimo 8000 caratteri.' };
  const ammessi = chiave.startsWith('lega-ora/') ? ['nome', 'lega', 'adesso'] : MESSAGGI[tipoDellaChiave(chiave)].segnaposto;
  const estraneo = [...(o + '\n' + t).matchAll(/\{([^{}\n]*)\}/g)].find(([, k]) => !ammessi.includes(k));
  if (estraneo) return { errore: `«${estraneo[0]}» non si può riempire. Qui si possono usare ${ammessi.map((k) => `{${k}}`).join(', ')}.` };
  return { oggetto: o, testo: t, originale: o === originale.oggetto && t === originale.testo };
}

export function salvaTesto(ar, chiave, oggetto, testo) {
  const r = controllaTesto(chiave, oggetto, testo);
  if (r.errore) return r;
  if (r.originale) return togliTesto(ar, chiave);
  ar.sql.exec(`INSERT INTO email_testi (chiave, oggetto, testo, quando) VALUES (?, ?, ?, ?)
    ON CONFLICT(chiave) DO UPDATE SET oggetto = excluded.oggetto, testo = excluded.testo, quando = excluded.quando`, chiave, r.oggetto, r.testo, Date.now());
  return { ok: true, mio: { oggetto: r.oggetto, testo: r.testo, quando: Date.now() } };
}
export function togliTesto(ar, chiave) {
  ar.sql.exec('DELETE FROM email_testi WHERE chiave = ?', chiave);
  return { ok: true, mio: null };
}
