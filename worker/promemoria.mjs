import { ARGOMENTI_FR, MATERIE_FR } from '../src/data/materie-fr.ts';
import { MATERIALI_FR, MATERIE_FR_COMPLETE } from '../src/data/materiali-fr.mjs';
import { ARGOMENTI_DE, MATERIE_DE } from '../src/data/materie-de.ts';
import { MATERIALI_DE, MATERIE_DE_COMPLETE } from '../src/data/materiali-de.mjs';
import { componiEmail, tettoEmail } from './email.mjs';
// Composizione dei promemoria e invii manuali dalla dashboard.
import { MATERIE } from '../src/data/materie.ts';
import { MATERIE_EN } from '../src/data/materie-en.ts';
import { ARGOMENTI_ES, MATERIE_ES } from '../src/data/materie-es.ts';
import { MATERIALI_ES, MATERIE_ES_COMPLETE } from '../src/data/materiali-es.mjs';
import { livelloDa, RIPASSO } from '../src/data/livelli.ts';
import { nomeRango } from './stemmi.mjs';
import { nomeDallEmail } from './nomi.mjs';
import { scegliPromemoria, TESTI_PROMEMORIA } from './promemoria-testi.mjs';
import { paragrafi, riempi } from './email-regole.mjs';

const SITO = 'https://ripetizionidianalisi.com';
const TESTI = {
  it: {
    saluto: (n) => (n ? `Ciao ${n},` : 'Ciao,'),
    riprendi: 'Riprendi da dove eri', scegli: 'Scegli un argomento',
    livello: (l) => `Livello ${l}`,
    exp: (x, m, p) => (p === null ? `${x} EXP · livello massimo` : `${x} EXP · mancano ${m} EXP al livello ${p}`),
    firma: 'Il tuo Tutor Carmine',
    piede: 'Ricevi questa email perché hai un account su ripetizionidianalisi.com.', disattiva: 'Non ricevere più questi promemoria',
    prove: "Prove d'esame",
  },
  en: {
    saluto: (n) => (n ? `Hi ${n},` : 'Hi,'),
    riprendi: 'Pick up where you left off', scegli: 'Choose a topic',
    livello: (l) => `Level ${l}`,
    exp: (x, m, p) => (p === null ? `${x} XP · maximum level` : `${x} XP · ${m} XP to level ${p}`),
    firma: 'Your Tutor Carmine',
    piede: 'You receive this email because you have an account on ripetizionidianalisi.com.', disattiva: 'Stop these reminders',
    prove: 'Exam practice',
  },
  fr: {
    saluto: (n) => (n ? `Bonjour ${n},` : 'Bonjour,'),
    riprendi: 'Reprendre mes révisions', scegli: 'Choisir un chapitre',
    livello: (l) => `Niveau ${l}`,
    exp: (x, m, p) => (p === null ? `${x} XP · niveau maximal` : `${x} XP · encore ${m} XP avant le niveau ${p}`),
    firma: 'Carmine, ton professeur',
    piede: 'Tu reçois cet e-mail parce que tu as un compte sur ripetizionidianalisi.com.', disattiva: 'Désactiver ces rappels',
    prove: 'Entraînement à l’examen',
  },
  de: {
    saluto: (n) => (n ? `Hallo ${n},` : 'Hallo,'),
    riprendi: 'Weiterlernen', scegli: 'Thema auswählen',
    livello: (l) => `Stufe ${l}`,
    exp: (x, m, p) => (p === null ? `${x} XP · höchste Stufe` : `${x} XP · noch ${m} XP bis Stufe ${p}`),
    firma: 'Dein Tutor Carmine',
    piede: 'Du erhältst diese E-Mail, weil du ein Konto auf ripetizionidianalisi.com hast.', disattiva: 'Erinnerungen abbestellen',
    prove: 'Prüfungstraining',
  },
  es: {
    saluto: (n) => (n ? `Hola, ${n}:` : 'Hola:'),
    riprendi: 'Continúa donde lo dejaste', scegli: 'Elige un tema',
    livello: (l) => `Nivel ${l}`,
    exp: (x, m, p) => (p === null ? `${x} XP · nivel máximo` : `${x} XP · te faltan ${m} XP para el nivel ${p}`),
    firma: 'Tu tutor, Carmine',
    piede: 'Recibes este correo porque tienes una cuenta en ripetizionidianalisi.com.', disattiva: 'Dejar de recibir estos recordatorios',
    prove: 'Práctica de examen',
  },
};


function nomiArgomento(materia, argomento, l) {
  const m = MATERIE.find((x) => x.slug === materia);
  if (!m) return null;
  if (l === 'fr') {
    const titoloM = MATERIE_FR[materia]?.[0], chiave = `${materia}/${argomento}`;
    const titoloA = argomento === RIPASSO && MATERIE_FR_COMPLETE.includes(materia)
      ? TESTI.fr.prove : MATERIALI_FR[chiave] && (ARGOMENTI_FR[chiave] || ARGOMENTI_FR[argomento]);
    return titoloM && titoloA ? { titoloM, breveM: titoloM, titoloA } : null;
  }
  if (l === 'de') {
    const titoloM = MATERIE_DE[materia]?.[0], chiave = `${materia}/${argomento}`;
    const titoloA = argomento === RIPASSO && MATERIE_DE_COMPLETE.includes(materia)
      ? TESTI.de.prove : MATERIALI_DE[chiave] && (ARGOMENTI_DE[chiave] || ARGOMENTI_DE[argomento]);
    return titoloM && titoloA ? { titoloM, breveM: titoloM, titoloA } : null;
  }
  if (l === 'es') {
    const titoloM = MATERIE_ES[materia]?.[0], chiave = `${materia}/${argomento}`;
    const titoloA = argomento === RIPASSO && MATERIE_ES_COMPLETE.includes(materia)
      ? TESTI.es.prove : MATERIALI_ES[chiave] && (ARGOMENTI_ES[chiave] || ARGOMENTI_ES[argomento]);
    return titoloM && titoloA ? { titoloM, breveM: titoloM, titoloA } : null;
  }
  const en = l === 'en' ? MATERIE_EN[materia] : null;
  const titoloM = en?.titolo || m.titolo;
  const breveM = en?.breve || m.breve || titoloM;
  if (argomento === RIPASSO) return { titoloM, breveM, titoloA: TESTI[l].prove };
  const a = m.argomenti.find((x) => x.slug === argomento);
  if (!a) return null;
  return { titoloM, breveM, titoloA: en?.argomenti?.[argomento]?.titolo || a.titolo };
}

// Compone l'email per uno studente (r: riga di /promemoria-candidati). testi: quelli modificati dalla dashboard
// (worker/email-regole.mjs); ultimo e scelta: vedi scegliPromemoria.
export function componiPromemoria(r, catalogo, linkNo, { testi = {}, ultimo, scelta } = {}) {
  const l = r.lingua === 'fr' ? 'fr' : r.lingua === 'de' ? 'de' : r.lingua === 'es' ? 'es' : r.lingua === 'en' ? 'en' : 'it';
  const T = TESTI[l];
  const pref = l === 'it' ? '' : '/' + l;
  const nome = (r.nome || nomeDallEmail(r.email) || '').trim();
  const maiuscola = (x) => x.replace(/^([¿«]*)(.)/u, (_, p, c) => p + c.toUpperCase());
  // senza nome l'oggetto perde la virgola: «Dieci minuti di Analisi 1?»
  const pulisci = (o) => maiuscola(nome ? o : o.replace(/^,\s*/, '').replace(/,\s*(?=\?|$)/, (s) => l === 'fr' && o.endsWith('?') ? ' ' : '').trim());
  const nomi = r.materia && r.argomento ? nomiArgomento(r.materia, r.argomento, l) : null;
  const conDomande = Boolean(nomi && (r.argomento === RIPASSO || (l === 'fr' ? MATERIALI_FR[`${r.materia}/${r.argomento}`]?.domande : l === 'de' ? MATERIALI_DE[`${r.materia}/${r.argomento}`]?.domande : l === 'es'
    ? MATERIALI_ES[`${r.materia}/${r.argomento}`]?.domande : catalogo?.[r.materia]?.includes(r.argomento))));
  // r.giorni: giorni di assenza; senza quel dato (invii dalla dashboard) si ricavano dall'ultima attività.
  const ultima = Number(r.riferimento || r.ultima) || 0;
  const giorni = r.giorni ?? (ultima ? (Date.now() - ultima) / 86400000 : 1);
  const scelto = scegliPromemoria(l, giorni, r.inviati, { n: nome, a: nomi?.titoloA, m: nomi?.breveM }, { ultimo, scelta });
  const mio = testi[`studio/${l}/${scelto.id}`];
  const dati = { nome, argomento: nomi?.titoloA, materia: nomi?.breveM };
  // L'oggetto modificato che nomina l'argomento non vale per chi non ne ha ancora aperto uno: resta quello generico.
  const oggetto = mio && (nomi || !/\{(argomento|materia)\}/.test(mio.oggetto)) ? riempi(mio.oggetto, dati) : pulisci(scelto.oggetto);
  let righe = [T.saluto(nome), scelto.apertura, scelto.testo].filter(Boolean), ferma = scelto.ferma;
  if (mio) {
    righe = paragrafi(mio.testo, dati);
    // La frase che ricorda come fermare le email resta sotto il tasto.
    ferma = righe.length > 1 && righe.at(-1) === TESTI_PROMEMORIA[l].ferma ? righe.pop() : null;
  }
  const link = nomi ? `${SITO}${pref}/${r.materia}/${r.argomento}${conDomande ? '/domande' : '/teoria'}` : `${SITO}${pref}/`;
  const tasto = nomi ? T.riprendi : T.scegli;
  const st = livelloDa(r.exp || 0, l);
  const num = (x) => x.toLocaleString(l === 'fr' ? 'fr-FR' : l === 'de' ? 'de-DE' : l === 'es' ? 'es-ES' : l === 'en' ? 'en-US' : 'it-IT');
  const m = componiEmail({
    lingua: l, subject: oggetto, titolo: oggetto, anteprima: mio ? righe[1] || righe[0] : scelto.testo,
    categoria: l === 'fr' ? 'Tes progrès' : l === 'de' ? 'Dein Lernfortschritt' : l === 'es' ? 'Tu progreso en el estudio' : l === 'en' ? 'Your study progress' : 'Il tuo percorso di studio',
    righe,
    dopo: [ferma].filter(Boolean), pulsantePrima: Boolean(ferma),
    scheda: {
      etichetta: nomi?.titoloM,
      valore: `${T.livello(st.livello)} · ${nomeRango(st.livello, l)} · ${st.fascia}`,
      nota: T.exp(num(st.exp), num(st.mancano), st.prossimo === null ? null : st.livello + 1),
      immagine: `${SITO}/email/stemmi/${st.livello}.png`,
    },
    pulsante: [tasto, link], firma: T.firma, motivo: T.piede, disattiva: [T.disattiva, linkNo],
  });
  return { oggetto, html: m.html, testo: m.text };
}

// Posto rimasto oggi: il piano gratuito di Resend permette 100 email al giorno, contando anche quelle di recupero
// della password e quelle già partite oggi.
const postoOggi = (env, c) => Math.max(0, Math.min(Number(env.PROMEMORIA_MAX_GIORNO) || 60, tettoEmail(env) - (c.recuperiOggi || 0) - (c.inviatiOggi || 0) - (c.campagneOggi || 0)));

// Testi e giorno dell'ultima email scelti dalla dashboard, anche per gli invii a mano da Strumenti.
const testiPromemoria = (env, aDO) => aDO(env, '/em-testi', {}).then((r) => ({ testi: r?.testi || {}, ultimo: r?.ultimo })).catch(() => ({}));

// Compone e invia (Resend, in blocchi da 100) le email per le righe date; registra gli invii e le toglie dalla coda.
async function inviaRighe(env, aDO, firmaToken, catalogo, righe, oggi) {
  const opzioni = righe.length ? await testiPromemoria(env, aDO) : {};
  const email = await Promise.all(righe.map(async (r) => {
    const token = await firmaToken(env, { scopo: 'promemoria', r: r.email, l: r.lingua });
    const linkNo = `${SITO}/promemoria/disattiva?t=${encodeURIComponent(token)}`;
    const m = componiPromemoria(r, catalogo, linkNo, opzioni);
    return {
      from: env.MITTENTE || 'Ripetizioni di Analisi <account@ripetizionidianalisi.com>',
      to: [r.email], subject: m.oggetto, html: m.html, text: m.testo,
      headers: { 'List-Unsubscribe': `<${linkNo}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    };
  }));
  const inviati = [], invii = [];
  for (let i = 0; i < email.length; i += 100) {
    const blocco = email.slice(i, i + 100);
    const r = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify(blocco),
    });
    if (r.ok) {
      const inviato = Date.now();
      const { data } = await r.json().catch(() => ({}));
      inviati.push(...blocco.map((x) => x.to[0]));
      invii.push(...blocco.map((x, j) => ({
        id: data?.[j]?.id || crypto.randomUUID(), tipo: 'promemoria', email: x.to[0], oggetto: x.subject, inviato,
      })));
    }
    else console.log('promemoria', r.status, (await r.text()).slice(0, 300));
  }
  if (inviati.length) await aDO(env, '/promemoria-registra', { giorno: oggi, email: inviati, invii });
  return inviati;
}

// Smaltisce gli invii richiesti dalla dashboard dopo le automazioni giornaliere.
export async function inviaCodaPromemoria(env, aDO, firmaToken, catalogo) {
  if (!env.RESEND_API_KEY || env.PROMEMORIA === '0') return { inviati: 0 };
  const oggi = new Date().toISOString().slice(0, 10);
  const c = await aDO(env, '/promemoria-candidati', { giorno: oggi, soloCoda: true });
  const righe = (c.righe || []).filter((r) => !r.oggi);
  const scelti = righe.slice(0, postoOggi(env, c));
  if (!scelti.length) return { inviati: 0 };
  const inviati = await inviaRighe(env, aDO, firmaToken, catalogo, scelti, oggi);
  return { inviati: inviati.length };
}

// Dashboard → «Invia a tutti»: a ogni iscritto che accetta i promemoria, a prescindere dal calendario.
// Oggi parte quanto permette il limite giornaliero; gli altri restano in coda e partono dal giorno dopo alle 17:30.
export async function inviaATutti(env, aDO, firmaToken, catalogo) {
  if (!env.RESEND_API_KEY) return { errore: 'Manca la chiave RESEND_API_KEY su Cloudflare.' };
  const oggi = new Date().toISOString().slice(0, 10);
  const c = await aDO(env, '/promemoria-candidati', { giorno: oggi });
  const righe = (c.righe || []).filter((r) => !r.oggi);
  const posto = postoOggi(env, c);
  const inviati = await inviaRighe(env, aDO, firmaToken, catalogo, righe.slice(0, posto), oggi);
  const resto = righe.slice(posto).map((r) => r.email);
  if (resto.length) await aDO(env, '/promemoria-coda', { email: resto });
  return { ok: true, inviati: inviati.length, inCoda: resto.length, giaOggi: (c.righe || []).length - righe.length };
}

// Numeri per la dashboard.
export async function statoPromemoria(env, aDO) {
  const oggi = new Date().toISOString().slice(0, 10);
  const c = await aDO(env, '/promemoria-candidati', { giorno: oggi });
  const righe = c.righe || [];
  return { attivi: righe.length, inCoda: righe.filter((r) => r.coda).length, inviatiOggi: c.inviatiOggi || 0, posto: postoOggi(env, c), chiave: Boolean(env.RESEND_API_KEY) };
}

// Dashboard (Strumenti o scheda dello studente): invia subito il promemoria a un indirizzo.
export async function provaPromemoria(env, aDO, firmaToken, catalogo, email) {
  if (!env.RESEND_API_KEY) return { errore: 'Manca la chiave RESEND_API_KEY su Cloudflare.' };
  const c = await aDO(env, '/promemoria-candidati', { giorno: new Date().toISOString().slice(0, 10), solo: email });
  const riga = c.righe?.[0] || { email, nome: null, exp: 310, lingua: 'it', materia: 'analisi-1', argomento: 'limiti', inviati: 0 };
  const token = await firmaToken(env, { scopo: 'promemoria', r: email, l: riga.lingua });
  const linkNo = `${SITO}/promemoria/disattiva?t=${encodeURIComponent(token)}`;
  const m = componiPromemoria(riga, catalogo, linkNo, await testiPromemoria(env, aDO));
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.MITTENTE || 'Ripetizioni di Analisi <account@ripetizionidianalisi.com>', to: [email], subject: m.oggetto, html: m.html, text: m.testo }),
  });
  if (!r.ok) return { errore: `Resend ha risposto ${r.status}: ${(await r.text()).slice(0, 200)}` };
  // Per uno studente iscritto l'invio a mano conta come quello automatico: niente doppione nello stesso giorno.
  const inviato = Date.now();
  const { id } = await r.json().catch(() => ({}));
  await aDO(env, '/promemoria-registra', {
    giorno: new Date(inviato).toISOString().slice(0, 10), email: c.righe?.[0] ? [email] : [],
    invii: [{ id: id || crypto.randomUUID(), tipo: 'prova', email, oggetto: m.oggetto, inviato }],
  });
  return { ok: true, oggetto: m.oggetto, account: Boolean(c.righe?.[0]) };
}

export const PAGINA_DISATTIVATO = (ok, fatto, lingua) => {
  const fr = lingua === 'fr', de = lingua === 'de', es = lingua === 'es';
  return `<!doctype html><html lang="${fr ? 'fr' : de ? 'de' : es ? 'es' : 'it'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${fr ? 'Rappels de révision' : es ? 'Recordatorios de estudio' : 'Promemoria'}</title>
<style>body{margin:0;background:#faf8f2;color:#22302f;font-family:Georgia,serif;display:grid;place-items:center;min-height:100vh;padding:16px;box-sizing:border-box}div{max-width:30rem;text-align:center;line-height:1.6}a{color:#2f6f68}button{font:600 15px Arial,sans-serif;background:#2f6f68;color:#fff;border:0;border-radius:999px;padding:12px 22px;cursor:pointer}</style></head>
<body><div>${fr ? (!ok
  ? '<p>Ce lien n’est pas valide.</p>'
  : fatto
    ? '<p>Tu ne recevras plus de rappels de révision.</p>'
    : '<p>Souhaites-tu ne plus recevoir de rappels de révision ?</p><form method="post"><button type="submit">Désactiver les rappels</button></form>')
: de ? (!ok
  ? '<p>Dieser Link ist ungültig.</p>'
  : fatto
    ? '<p>Du erhältst keine Lernerinnerungen mehr.</p>'
    : '<p>Möchtest du die Lernerinnerungen abbestellen?</p><form method="post"><button type="submit">Erinnerungen abbestellen</button></form>')
: es ? (!ok
  ? '<p>Este enlace no es válido.</p>'
  : fatto
    ? '<p>Ya no recibirás recordatorios de estudio.</p>'
    : '<p>¿Quieres dejar de recibir recordatorios de estudio?</p><form method="post"><button type="submit">Desactivar los recordatorios</button></form>')
: !ok
  ? '<p>Il link non è valido.</p><p lang="en">This link is not valid.</p>'
  : fatto
    ? '<p>Non riceverai più i promemoria per studiare.</p><p lang="en">You will no longer receive study reminders.</p>'
    : '<p>Vuoi smettere di ricevere i promemoria per studiare?</p><p lang="en">Do you want to stop receiving study reminders?</p><form method="post"><button type="submit">Non ricevere più i promemoria · Stop reminders</button></form>'
}<p><a href="${fr ? '/fr/' : de ? '/de/' : es ? '/es/' : '/'}">ripetizionidianalisi.com</a></p></div></body></html>`;
};
