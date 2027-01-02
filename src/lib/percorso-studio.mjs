import { nomiAllenamento } from './allenamento.mjs';
import { LINGUE_CATALOGO } from '../data/codici-lingua.mjs';
import { MATERIE_DE_COMPLETE, MATERIALI_DE } from '../data/materiali-de.mjs';
import { MATERIE_FR_COMPLETE, MATERIALI_FR } from '../data/materiali-fr.mjs';
import { MATERIE_ES_COMPLETE, MATERIALI_ES } from '../data/materiali-es.mjs';

// Le quattro sezioni dello stesso argomento rimangono raggiungibili anche
// nelle singole schede, senza confonderle con il capitolo successivo.
export function tappeStudio(materia, argomento, conDomande, lingua = 'it', conEserciziDaFare = true) {
  if (!materia || !argomento || argomento === 'prove-d-esame' || argomento === 'ripasso-di-oggi') return [];
  const en = lingua === 'en';
  const es = lingua === 'es';
  const de = lingua === 'de', fr = lingua === 'fr';
  const base = `${fr ? "/fr" : de ? '/de' : es ? '/es' : en ? '/en' : ''}/${materia}/${argomento}`;
  return [
    { slug: 'teoria', titolo: fr ? "Théorie" : de ? 'Theorie' : es ? 'Teoría' : en ? 'Theory' : 'Teoria' },
    { slug: 'esercizi-svolti', titolo: fr ? "Exercices corrigés" : de ? 'Aufgaben mit Lösungen' : es ? 'Ejercicios resueltos' : en ? 'Worked examples' : 'Esercizi svolti' },
    ...(conEserciziDaFare ? [{ slug: 'esercizi', titolo: fr ? "Exercices à faire" : de ? 'Übungsaufgaben' : es ? 'Ejercicios para practicar' : en ? 'Practice exercises' : 'Esercizi da fare' }] : []),
    ...(conDomande ? [{ slug: 'domande', titolo: fr ? "Questions chronométrées" : de ? 'Fragen auf Zeit' : es ? 'Preguntas cronometradas' : en ? 'Timed questions' : 'Domande a tempo' }] : []),
  ].map((t) => ({ ...t, href: `${base}/${t.slug}` }));
}

// Indirizzi ricavati dal catalogo pubblicato: una sessione di ripasso non ha
// una pagina di teoria e un argomento senza quiz non ha una pagina di domande.
export function creaCatalogoStudio(materie, domande, lingua = 'it') {
  return Object.fromEntries(materie.filter((m) => m.attiva).map((m) => [m.slug, {
    titolo: m.titolo,
    argomenti: m.argomenti.map((a) => a.slug),
    domande: domande[m.slug] || [],
    ...(LINGUE_CATALOGO.includes(lingua) ? { titoli: Object.fromEntries(m.argomenti.map((a) => [a.slug, a.titolo])) } : {}),
    ripasso: nomiAllenamento(m, lingua).ripasso,
  }]));
}

export function leggiCatalogoStudio() {
  try { return JSON.parse(document.getElementById('catalogo-percorso')?.textContent || '{}'); }
  catch { return {}; }
}

export function destinazioneSessione(sessione, catalogo, lingua = 'it') {
  if (!sessione || !Object.hasOwn(catalogo, sessione.materia)) return null;
  const m = catalogo[sessione.materia];
  const base = m.base || `${lingua === 'en' ? '/en' : ''}/${sessione.materia}`;
  const a = sessione.argomento;
  const localizzato = LINGUE_CATALOGO.includes(lingua) && !m.base;
  if (!a) return { href: localizzato ? `/${lingua}${base}` : base, domande: null, titolo: m.titolo, materia: m.titolo };
  const ripasso = a === 'prove-d-esame' || a === 'ripasso-di-oggi';
  if (ripasso) {
    const es = lingua === 'es' && MATERIE_ES_COMPLETE.includes(sessione.materia);
    const de = lingua === 'de' && MATERIE_DE_COMPLETE.includes(sessione.materia), fr = lingua === 'fr' && MATERIE_FR_COMPLETE.includes(sessione.materia);
    if ((localizzato && !es && !de && !fr) || !m.domande.length) return null;
    const href = `${fr ? "/fr" : de ? '/de' : es ? '/es' : ''}${base}/${a}/domande`;
    const titolo = a === 'ripasso-di-oggi'
      ? (fr ? "Révisions du jour" : de ? 'Heutige Wiederholung' : es ? 'Repaso de hoy' : lingua === 'en' ? 'Today’s review' : 'Ripasso di oggi') : m.ripasso;
    return { href, domande: href, titolo, materia: m.titolo };
  }
  if (!m.argomenti.includes(a)) return null;
  if (localizzato && (lingua === 'es' || lingua === 'de' || lingua === 'fr') && Object.hasOwn(lingua === 'fr' ? MATERIALI_FR : lingua === 'de' ? MATERIALI_DE : MATERIALI_ES, sessione.materia + '/' + a)) {
    const href = `/${lingua}${base}/${a}`;
    return { href: href + '/teoria', domande: m.domande.includes(a) ? href + '/domande' : null, titolo: m.titoli?.[a] || m.titolo, materia: m.titolo };
  }
  if (localizzato) return { href: `/${lingua}/${sessione.materia}#${a}`, domande: null, titolo: m.titoli?.[a] || m.titolo, materia: m.titolo };
  return {
    href: m.base ? `${base}#${a}` : `${base}/${a}/teoria`,
    domande: m.domande.includes(a) ? `${base}/${a}/domande` : null,
    titolo: sessione.titolo || m.titolo,
    materia: m.titolo,
  };
}

export function destinazioneObiettivo(obiettivo, catalogo, lingua = 'it') {
  if (!obiettivo || obiettivo.completato || typeof obiettivo.link !== 'string') return null;
  const parti = obiettivo.link.match(/^\/(?:(?:en|de|es|fr)\/)?([a-z0-9-]+)\/([a-z0-9-]+)\/domande$/);
  if (!parti) return null;
  return destinazioneSessione({ materia: parti[1], argomento: parti[2] }, catalogo, lingua)?.domande || null;
}

export function ultimaSessioneStudio(sessioni, catalogo, lingua = 'it') {
  for (const s of sessioni || []) {
    const destinazione = destinazioneSessione(s, catalogo, lingua);
    if (destinazione) return s.risposte > 0 && destinazione.domande
      ? { ...destinazione, href: destinazione.domande } : destinazione;
  }
  return null;
}

export function prossimaAttivita(dati, catalogo, lingua = 'it') {
  const en = lingua === 'en';
  const es = lingua === 'es';
  const de = lingua === 'de', fr = lingua === 'fr';
  const domande = fr ? "Passer aux questions chronométrées" : de ? 'Mit Fragen auf Zeit fortfahren' : es ? 'Continuar con las preguntas cronometradas' : en ? 'Continue with the timed questions' : 'Continua con le domande a tempo';
  for (const o of dati?.obiettivi || []) {
    const href = destinazioneObiettivo(o, catalogo, lingua);
    if (href) return { href, testo: domande };
  }
  const ultima = ultimaSessioneStudio(dati?.sessioni, catalogo, lingua);
  if (ultima) return {
    href: ultima.domande || ultima.href,
    testo: ultima.domande ? domande : (fr ? "Continuer à étudier" : de ? 'Weiterlernen' : es ? 'Continuar estudiando' : en ? 'Continue studying' : 'Riprendi lo studio'),
  };
  return {
    href: `${fr ? "/fr" : de ? '/de' : es ? '/es' : en ? '/en' : ''}/domande-a-tempo`,
    testo: fr ? "Choisis un chapitre pour commencer" : de ? 'Thema wählen und beginnen' : es ? 'Elige un tema para empezar' : en ? 'Choose a topic and start' : 'Scegli un argomento e inizia',
  };
}

// Home, account e pannello del livello riusano la stessa risposta per 30 secondi.
// Un errore temporaneo lascia attivi i collegamenti iniziali e consente un nuovo tentativo.
const richieste = new Map();
export async function caricaPercorsoStudio(lingua = 'it') {
  const precedente = richieste.get(lingua);
  if (precedente && Date.now() - precedente.quando < 30000) return precedente.risposta;
  const voce = { quando: Date.now(), risposta: null };
  voce.risposta = (async () => {
    try {
      const r = await fetch(`/api/percorso?l=${lingua}`);
      if (r.ok) {
        const d = await r.json();
        if (d && typeof d === 'object' && !Array.isArray(d)) return d;
      }
    } catch { /* I collegamenti restano utilizzabili anche senza la risposta. */ }
    if (richieste.get(lingua) === voce) richieste.delete(lingua);
    return null;
  })();
  richieste.set(lingua, voce);
  return voce.risposta;
}

// La sequenza descrive la navigazione, non il completamento o la padronanza.
// Le sezioni senza contenuti vengono saltate; un argomento sconosciuto non
// deve generare un collegamento accidentale al primo argomento della materia.
export function sezioniStudio(disponibili = {}) {
  return ['teoria',
    ...(disponibili.svolti ? ['esercizi-svolti'] : []),
    ...(disponibili.dafare ? ['esercizi'] : []),
    ...(disponibili.domande ? ['domande'] : []),
  ];
}

export function destinazioniStudio(argomenti, argomento, sezione, disponibili = {}) {
  const i = argomenti.indexOf(argomento);
  const sezioni = sezioniStudio(disponibili);
  const j = sezioni.indexOf(sezione);
  if (i < 0 || j < 0) return { precedente: null, successivo: null, dopo: null, sezioni };
  const dopo = argomenti[i + 1] ? { argomento: argomenti[i + 1], sezione: 'teoria' } : null;
  const precedente = j > 0
    ? { argomento, sezione: sezioni[j - 1] }
    : argomenti[i - 1] ? { argomento: argomenti[i - 1], sezione: 'teoria' } : null;
  const successivo = sezioni[j + 1] ? { argomento, sezione: sezioni[j + 1] } : dopo;
  return { precedente, successivo, dopo, sezioni };
}
