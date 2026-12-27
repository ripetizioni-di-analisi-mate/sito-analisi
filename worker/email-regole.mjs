// Messaggi del sito modificabili dalla dashboard (27/12/2026, richiesta di Carmine: frequenza e testo di ogni email
// indicati e modificabili dalla dashboard, qualunque sia il tipo; versione C «Tabella»).
// Qui stanno l'elenco dei quattro messaggi, le regole di frequenza fra cui scegliere, i testi originali e quelli
// salvati da Carmine. Un testo non modificato resta quello scritto nel codice. L'invio immediato sta in email-ora.mjs.
import { FASI, GIORNO_ULTIMA, TESTI_PROMEMORIA } from './promemoria-testi.mjs';

const GIORNO = 86400000, ORA = GIORNO / 24;
export const LINGUE_EMAIL = ['it', 'en', 'es'];
// Richieste della dashboard (worker/email-ora.mjs), raggiunte da /admin/risposte?messaggi=<azione>.
export const AZIONI_MESSAGGI = ['quadro', 'regole', 'interruttore', 'testo', 'anteprima', 'prova', 'cerca', 'prepara', 'invia', 'ferma', 'storico'];

// Ultima attività di uno studente (u = utenti, s = ultima sessione): serve ai promemoria e a «Manda ora».
export const ULTIMA_ATTIVITA = 'MAX(COALESCE(u.attivo, 0), COALESCE(s.ultimo, 0), COALESCE((SELECT MAX(d.ultimo_uso) FROM dispositivi d WHERE d.email = u.email), 0))';
// LEFT JOIN: riceve il promemoria anche chi si è iscritto e non ha ancora aperto un argomento (testo generico).
export const CON_SESSIONE = `LEFT JOIN sessioni s ON s.id = (SELECT id FROM sessioni
  WHERE email = u.email AND materia IS NOT NULL AND argomento IS NOT NULL ORDER BY ultimo DESC LIMIT 1)`;

// ---------- frequenza ----------
// Giorni di assenza in cui parte il promemoria di studio.
const PASSI = {
  giorno: ['Una al giorno', () => true],
  pausa: ['Una al giorno, con una pausa ogni 2-3 giorni', (g) => g % 7 !== 3 && g % 7 !== 0],
  alterni: ['Un giorno sì e uno no', (g) => g % 2 === 0],
  tre: ['Una ogni 3 giorni', (g) => g % 3 === 0],
  settimana: ['Una a settimana', (g) => g % 7 === 0],
  nessuna: ['Nessuna', () => false],
};
export const PASSO_FINO_A = 30; // «Dal 1º al 30º giorno», poi vale la seconda regola
const MASSIMO_GIORNI = 90;
export const GIORNI_DEI_PASSI = Object.fromEntries(Object.entries(PASSI).map(([id, [, vale]]) =>
  [id, Array.from({ length: MASSIMO_GIORNI }, (_, i) => i + 1).filter(vale)]));
const opzioniPassi = Object.entries(PASSI).map(([id, [nome]]) => [id, nome]);
const ORARI = [['8-21', 'Dalle 8 alle 21'], ['9-13', 'Dalle 9 alle 13'], ['14-20', 'Dalle 14 alle 20'], ['17-21', 'Dalle 17 alle 21']];
const senza = (r) => r.map(([id]) => id);

// quale: la regola che si cambia già nella riga della tabella.
export const MESSAGGI = {
  studio: {
    nome: 'Riprendi lo studio', chi: 'A chi non entra nel sito da almeno un giorno.',
    segnaposto: ['nome', 'argomento', 'materia'], lingue: true, interruttore: true, quale: 'primo',
    regole: [
      { id: 'primo', nome: 'Dal 1º al 30º giorno di assenza', opzioni: opzioniPassi, inizio: 'pausa' },
      { id: 'poi', nome: 'Dal 31º giorno in poi', opzioni: opzioniPassi, inizio: 'alterni' },
      { id: 'fino', nome: 'Si ferma dopo', opzioni: [['30', '30 giorni'], ['56', '56 giorni'], ['90', '90 giorni']], inizio: '56' },
      { id: 'orario', nome: 'Orario', opzioni: ORARI, inizio: '8-21' },
    ],
  },
  saluto: {
    nome: 'Saluto ai nuovi iscritti', chi: 'A chi si iscrive in italiano e non ha materie. Le risposte arrivano nella linguetta «Risposte».',
    segnaposto: ['nome'], lingue: false, interruttore: true, quale: 'attesa',
    regole: [
      { id: 'attesa', nome: 'Quando parte', opzioni: [['1', 'Dopo 1 ora dall’iscrizione'], ['3', 'Dopo 3 ore dall’iscrizione'], ['24', 'Il giorno dopo l’iscrizione'], ['72', 'Dopo 3 giorni dall’iscrizione']], inizio: '1' },
      { id: 'oraria', nome: 'Quante all’ora', opzioni: [['10', '10'], ['20', '20'], ['50', '50'], ['100', '100']], inizio: '20' },
      { id: 'orario', nome: 'Orario', opzioni: ORARI, inizio: '8-21' },
    ],
  },
  lega: {
    nome: 'Sorpasso in lega', chi: 'A chi viene superato nella classifica della settimana.',
    segnaposto: ['nome', 'lega', 'prima', 'adesso'], lingue: true, interruttore: true, quale: 'massimo',
    regole: [
      { id: 'massimo', nome: 'Quante al massimo', opzioni: [['settimana', 'Una a settimana'], ['due', 'Due a settimana'], ['giorno', 'Una al giorno']], inizio: 'settimana' },
      { id: 'orario', nome: 'Orario', opzioni: [['sempre', 'A qualsiasi ora'], ...ORARI], inizio: 'sempre' },
    ],
  },
  offerta: {
    nome: 'Offerta 24 ore', chi: 'A chi si è iscritto da poco, non ha materie e ha accettato le offerte via email.',
    segnaposto: ['nome', 'sconto'], lingue: true, interruttore: false, quale: 'sconto',
    regole: [
      { id: 'sconto', nome: 'Sconto', opzioni: [['10', '10%'], ['15', '15%'], ['20', '20%'], ['30', '30%'], ['40', '40%']], inizio: '30' },
    ],
  },
};

const chiaveRegole = (tipo) => 'regole/' + tipo;
function regoleSalvate(ar, tipo) {
  try { return JSON.parse(ar.riga('SELECT valore FROM email_config WHERE chiave = ?', chiaveRegole(tipo))?.valore || '{}') || {}; } catch { return {}; }
}

// Regole in vigore: quelle salvate, altrimenti quelle di partenza. SALUTI_ORA (wrangler.jsonc) resta il valore di
// partenza dei saluti all'ora.
export function leggiRegole(ar, tipo) {
  const salvate = regoleSalvate(ar, tipo);
  return Object.fromEntries(MESSAGGI[tipo].regole.map((r) => {
    const partenza = r.id === 'oraria' && Number(ar.env?.SALUTI_ORA) > 0 ? String(ar.env.SALUTI_ORA) : r.inizio;
    return [r.id, senza(r.opzioni).includes(salvate[r.id]) ? salvate[r.id] : partenza];
  }));
}

export function salvaRegole(ar, tipo, nuove) {
  const m = Object.hasOwn(MESSAGGI, tipo) && MESSAGGI[tipo];
  if (!m || !nuove || typeof nuove !== 'object') return { errore: 'Regola non valida.' };
  const regole = regoleSalvate(ar, tipo);
  for (const [id, valore] of Object.entries(nuove)) {
    const r = m.regole.find((x) => x.id === id);
    if (!r || !senza(r.opzioni).includes(valore)) return { errore: 'Regola non valida.' };
    regole[id] = valore;
  }
  ar.sql.exec('INSERT INTO email_config (chiave, valore) VALUES (?, ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore', chiaveRegole(tipo), JSON.stringify(regole));
  return { ok: true, regole: leggiRegole(ar, tipo) };
}

export function giorniStudio(r) {
  const fino = Number(r.fino);
  return Array.from({ length: fino }, (_, i) => i + 1)
    .filter((g) => PASSI[g <= PASSO_FINO_A ? r.primo : r.poi][1](g));
}

// ---------- orario (ora italiana) ----------
const oraItaliana = (t) => Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Rome' }).format(t));
const fascia = (orario) => (/^\d+-\d+$/.test(orario) ? orario.split('-').map(Number) : [0, 24]);
export const oreDi = (orario) => fascia(orario)[1] - fascia(orario)[0];
export function inOrario(orario, t) {
  const [da, a] = fascia(orario), h = oraItaliana(t);
  return h >= da && h < a;
}
// Primo momento utile: t se siamo già nella fascia, altrimenti l'inizio della prossima ora buona.
export function prossimoOrario(orario, t) {
  if (inOrario(orario, t)) return t;
  let x = (Math.floor(t / ORA) + 1) * ORA;
  for (let i = 0; i < 25 && !inOrario(orario, x); i++) x += ORA;
  return x;
}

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
export const SALUTI = { it: 'Ciao {nome},', en: 'Hi {nome},', es: 'Hola, {nome}:' };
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
export const scontoScritto = (percentuale, lingua) => percentuale + (lingua === 'es' ? ' %' : '%');

const esteso = (s) => s.replace(/\{n\}/g, '{nome}').replace(/\{a\}/g, '{argomento}').replace(/\{m\}/g, '{materia}');

// Testo originale di un messaggio. Chiavi: saluto · lega/<lingua> · lega-ora/<lingua> · offerta/<lingua> ·
// studio/<lingua>/<fase 0-4>/<numero> · studio/<lingua>/ultima (l'ultima email prima di fermarsi).
export function testoOriginale(chiave) {
  const [tipo, lingua, fase, n] = String(chiave).split('/');
  if (chiave === 'saluto') return TESTO_SALUTO;
  if (!LINGUE_EMAIL.includes(lingua)) return null;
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
