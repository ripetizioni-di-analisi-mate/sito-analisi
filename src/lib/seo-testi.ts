// Titoli e descrizioni per i motori di ricerca, nelle due lingue.
// I titoli seguono le ricerche reali degli studenti ("limiti esercizi svolti", "teorema di Rolle dimostrazione").
import type { Lingua } from '../i18n';
import { MATERIE } from '../data/materie';
import { MATERIE_DE } from '../data/materie-de';
import { MATERIE_FR } from '../data/materie-fr';
import { MATERIE_EN } from '../data/materie-en';

// Tipo di materia: decide le parole dei titoli (un concorso ha «quiz», non «teoremi»; alle superiori ci sono
// le verifiche, non l'esame) e il nome con cui la materia si cerca («Matematica 3° anno superiori»).
type Tipo = 'universita' | 'superiori' | 'concorsi' | 'test' | 'semestre' | 'zero';
const TIPO_GRUPPO: Record<string, Tipo> = {
  'Università': 'universita', 'Superiori': 'superiori', 'Concorsi': 'concorsi',
  'TOLC, OFA e test di ingresso': 'test', 'Semestre filtro': 'semestre', 'Percorso per principianti': 'zero',
};
interface Contesto { tipo: Tipo; slug: string; titolo: string; breve: string }
// Le viste passano il titolo o il nome breve della materia: da entrambi si risale alla materia.
const PER_NOME = new Map<string, Contesto>();
for (const x of MATERIE) {
  const c: Contesto = { tipo: TIPO_GRUPPO[x.gruppo] ?? 'universita', slug: x.slug, titolo: x.titolo, breve: x.breve };
  PER_NOME.set(x.titolo, c); PER_NOME.set(x.breve, c);
  const en = MATERIE_EN[x.slug];
  if (en) { PER_NOME.set(en.titolo, c); PER_NOME.set(en.breve, c); }
}
const tipoDi = (m: string): Tipo => PER_NOME.get(m)?.tipo ?? 'universita';
// Nome della materia in coda ai titoli, come si cerca: le superiori con «superiori», il semestre filtro per esteso.
function nomeCercato(m: string): string {
  const c = PER_NOME.get(m);
  if (!c) return m;
  if (c.tipo === 'superiori') return `${c.breve} superiori`;
  if (c.slug === 'matematica-semestre-filtro') return 'Matematica semestre filtro';
  return c.breve;
}
const nomeBreve = (m: string) => PER_NOME.get(m)?.breve ?? m;
// Nelle descrizioni il nome va fra parentesi: «TOLC-I (Ingegneria)» perde la sua parentesi.
const senzaParentesi = (m: string) => m.replace(/\s*\([^)]*\)\s*$/, '');
// Parole dei titoli per tipo di materia: forma completa e forma breve.
const PAROLE: Record<Tipo, { teoria: [string, string]; svolti: [string, string]; dafare: [string, string]; uno: [string, string]; nome: string }> = {
  universita: { teoria: ['teoria, definizioni e teoremi', 'teoria e teoremi'], svolti: ['esercizi svolti passo dopo passo', 'esercizi svolti'], dafare: ['esercizi con soluzioni', 'esercizi con soluzioni'], uno: ['esercizio con soluzione', 'esercizio'], nome: 'Esercizio' },
  superiori: { teoria: ['teoria, formule ed esempi', 'teoria ed esempi'], svolti: ['esercizi svolti passo dopo passo', 'esercizi svolti'], dafare: ['esercizi con soluzioni', 'esercizi con soluzioni'], uno: ['esercizio con soluzione', 'esercizio'], nome: 'Esercizio' },
  concorsi: { teoria: ['teoria per i quiz, con esempi', 'teoria per i quiz'], svolti: ['quiz svolti e commentati', 'quiz svolti'], dafare: ['quiz con soluzione', 'quiz con soluzione'], uno: ['quiz con soluzione', 'quiz'], nome: 'Quiz' },
  test: { teoria: ['teoria per i quiz, con esempi', 'teoria per i quiz'], svolti: ['quiz svolti e commentati', 'quiz svolti'], dafare: ['quiz con soluzione', 'quiz con soluzione'], uno: ['quiz con soluzione', 'quiz'], nome: 'Quiz' },
  semestre: { teoria: ['teoria ed esempi', 'teoria'], svolti: ['esercizi svolti e commentati', 'esercizi svolti'], dafare: ['esercizi con soluzioni', 'esercizi con soluzioni'], uno: ['esercizio con soluzione', 'esercizio'], nome: 'Esercizio' },
  zero: { teoria: ['spiegazione dalle basi con esempi', 'teoria ed esempi'], svolti: ['esercizi svolti passo dopo passo', 'esercizi svolti'], dafare: ['esercizi con soluzioni', 'esercizi con soluzioni'], uno: ['esercizio con soluzione', 'esercizio'], nome: 'Esercizio' },
};
// Livello di studio per i dati strutturati (educationalLevel).
const LIVELLI: Record<Tipo, [string, string]> = {
  universita: ['Università', 'University'], superiori: ['Scuola secondaria di secondo grado', 'High school'],
  concorsi: ['Concorsi pubblici', 'Public competitive exams'], test: ["Test di ammissione all'università", 'University admission tests'],
  semestre: ['Università', 'University'], zero: ['Livello base', 'Beginner'],
};
// Titoli generici («Quesito 3»): da soli sarebbero uguali in ogni capitolo, quindi prendono il nome del capitolo.
const GENERICO = /^(Quesito|Esercizio|Problema|Domanda|Question|Problem|Exercise)\s+\d+$/i;
const conCapitolo = (s: string, ab?: string) => (ab && GENERICO.test(s.trim()) ? `${ab} · ${s}` : s);

// Google mostra circa 60-65 caratteri del titolo: si sceglie la prima variante che ci sta, dalla più completa
// alla più breve (le parole cercate restano sempre in testa); se nessuna ci sta, l'ultima.
const LIMITE = 65;
const scegli = (...varianti: string[]) => varianti.find((v) => v.length <= LIMITE) ?? varianti[varianti.length - 1];
// Come sopra, ma prima di rinunciare al nome della materia si accetta un titolo fino a 72 caratteri: la parte
// cercata resta in testa e Google legge il titolo intero anche quando ne mostra un po' meno.
const TOLLERANZA = 72;
const scegliCon = (conMateria: string[], senza: string) =>
  conMateria.find((v) => v.length <= LIMITE) ?? conMateria.find((v) => v.length <= TOLLERANZA) ?? conMateria.at(-1) ?? senza;
// Titolo di una pagina di capitolo: capitolo, che cosa contiene, materia. Se non ci sta si accorcia prima la
// descrizione, poi il nome del capitolo (nome breve); la materia si toglie solo per ultima.
function titoloCapitolo(a: string, ab: string | undefined, cosa: [string, string], m: string): string {
  const brevi = ab && ab !== a ? [`${ab}: ${cosa[0]} | ${m}`, `${ab}: ${cosa[1]} | ${m}`] : [];
  const interi = [`${a}: ${cosa[0]} | ${m}`, `${a}: ${cosa[1]} | ${m}`];
  // prima il titolo intero del capitolo (anche con la tolleranza), poi il nome breve
  return interi.find((v) => v.length <= LIMITE) ?? interi.find((v) => v.length <= TOLLERANZA) ?? scegliCon(brevi, interi[1]);
}
// Frase seguita da un elenco di nomi: si aggiungono nomi finché la descrizione resta entro i 155 caratteri.
const conNomi = (inizio: string, nomi: string[]) => {
  let s = inizio;
  let k = 0;
  for (const n of nomi) { const t = `${s}${k ? ', ' : ': '}${n}`; if (t.length > 153) continue; s = t; k++; }
  return `${s}.`;
};

// Nomi degli argomenti come li cercano gli studenti, quando il titolo del capitolo è diverso
// («derivate esercizi svolti», «integrali esercizi svolti»): usati solo nei titoli per i motori.
const ARGOMENTI_CERCATI: Record<string, string> = {
  'Calcolo differenziale e Taylor': 'Derivate e formula di Taylor',
  'Calcolo integrale': 'Integrali',
};
const arg = (a: string) => ARGOMENTI_CERCATI[a] ?? a;
// Lo stesso per i titoli inglesi: i nomi dei capitoli come si cercano all'estero («derivatives», «infinite series»).
const ARGOMENTI_CERCATI_EN: Record<string, string> = {
  'Differential calculus and Taylor': 'Derivatives and Taylor polynomials',
  'Integral calculus': 'Integrals',
  'Numerical series': 'Infinite series',
  'Graphing functions': 'Curve sketching',
  'Free and constrained maxima and minima': 'Maxima, minima and Lagrange multipliers',
  'Differential calculus in several variables': 'Partial derivatives and differentiability',
};
const argEn = (a: string) => ARGOMENTI_CERCATI_EN[a] ?? a;
// Titoli delle pagine delle materie che non seguono lo schema generale.
const TITOLI_MATERIA: Record<string, string> = {
  'matematica-semestre-filtro': 'Basi di matematica per il semestre filtro: teoria ed esercizi svolti',
};
const IT = {
  home: 'Matematica e fisica: teoria ed esercizi svolti | Ripetizioni di Analisi',
  homeDescr: 'Studia matematica e fisica con teoria ed esercizi svolti per università, superiori e test d’ingresso. Trovi schede gratuite, videocorsi e ripetizioni di Analisi online.',
  materia: (m: string) => {
    const c = PER_NOME.get(m);
    if (c && TITOLI_MATERIA[c.slug]) return TITOLI_MATERIA[c.slug];
    const tipo = tipoDi(m);
    if (tipo === 'superiori') return scegli(`${m} superiori: teoria ed esercizi svolti per le verifiche`, `${m} superiori: teoria ed esercizi svolti`);
    if (tipo === 'concorsi') return scegli(`${m}: teoria, quiz svolti e simulazione della prova`, `${m}: teoria, quiz svolti e simulazione`, `${m}: teoria e quiz svolti`);
    if (tipo === 'zero') return scegli(`${m}: teoria ed esercizi svolti gratuiti, dalle basi`, `${m}: teoria ed esercizi svolti gratuiti`);
    if (tipo === 'semestre' || tipo === 'test') return scegliCon([`${m}: teoria ed esercizi svolti | Ripetizioni di Analisi`, `${m}: teoria ed esercizi svolti`], `${nomeBreve(m)}: teoria ed esercizi svolti`);
    return scegli(`${m}: teoria ed esercizi svolti per l'esame | Ripetizioni di Analisi`, `${m}: teoria ed esercizi svolti per l'esame`, `${m}: teoria ed esercizi svolti`);
  },
  materiaDescr: (m: string, d: string, n: number) => {
    const tipo = tipoDi(m);
    if (tipo === 'superiori') return `${m} delle superiori: ${n} argomenti con teoria, esercizi svolti passo dopo passo ed esercizi con soluzione. ${d}`;
    if (tipo === 'concorsi' || tipo === 'test') return `${m}: ${n} argomenti con teoria, quiz svolti e commentati e quiz con soluzione. ${d}`;
    if (tipo === 'semestre' || tipo === 'zero') return `${m}: ${n} argomenti con teoria, esercizi svolti passo dopo passo ed esercizi con soluzione. ${d}`;
    return `${m}: ${n} argomenti con teoria, dimostrazioni, esercizi svolti passo dopo passo ed esercizi con soluzione. ${d}`;
  },
  teoria: (a: string, m: string, ab?: string) => titoloCapitolo(arg(a), ARGOMENTI_CERCATI[a] ? undefined : ab, PAROLE[tipoDi(m)].teoria, nomeCercato(m)),
  svoltiLista: (a: string, m: string, ab?: string) => titoloCapitolo(arg(a), ARGOMENTI_CERCATI[a] ? undefined : ab, PAROLE[tipoDi(m)].svolti, nomeCercato(m)),
  svoltiListaDescr: (a: string, m: string, n: number) => {
    const quiz = ['concorsi', 'test'].includes(tipoDi(m));
    return quiz
      ? `${n} schede di quiz svolti su ${a.toLowerCase()} (${senzaParentesi(m)}): per ogni quiz la risposta corretta e la spiegazione del procedimento.`
      : `${n} schede di esercizi svolti su ${a.toLowerCase()} (${senzaParentesi(m)}), divise per tipologia: ogni passaggio è scritto e spiegato a parole.`;
  },
  scheda: (s: string, m: string, contesto?: string) => {
    const cosa = PAROLE[tipoDi(m)].svolti[1];
    if (contesto) return `${s} | ${contesto} · ${nomeCercato(m)}`;
    return scegliCon([`${s}: ${cosa} | ${nomeCercato(m)}`, `${s}: ${cosa} | ${nomeBreve(m)}`], `${s}: ${cosa}`);
  },
  schedaDescr: (s: string, a: string, m: string) => (['concorsi', 'test'].includes(tipoDi(m))
    ? `${s}: quiz svolti con la risposta corretta e la spiegazione del procedimento. ${a}, ${senzaParentesi(m)}.`
    : `${s}: esercizi svolti passo dopo passo, con il calcolo e la spiegazione di ogni passaggio. ${a}, ${senzaParentesi(m)}.`),
  dafareLista: (a: string, m: string, ab?: string) => titoloCapitolo(arg(a), ARGOMENTI_CERCATI[a] ? undefined : ab, PAROLE[tipoDi(m)].dafare, nomeCercato(m)),
  dafareListaDescr: (a: string, m: string, n: number) => (['concorsi', 'test'].includes(tipoDi(m))
    ? `${n} quiz da svolgere su ${a.toLowerCase()} (${senzaParentesi(m)}), con la risposta corretta da controllare.`
    : `${n} esercizi da svolgere su ${a.toLowerCase()} (${senzaParentesi(m)}), con la soluzione da controllare.`),
  // il nome della materia distingue esercizi con lo stesso titolo in materie diverse; i titoli generici
  // («Quesito 3») prendono anche il nome del capitolo
  dafare: (s: string, m: string, ab?: string, numero?: string) => {
    if (numero && ab) return `${s} | ${ab} · ${numero} · ${nomeCercato(m)}`;
    const t = conCapitolo(s, ab), cosa = PAROLE[tipoDi(m)].uno;
    return scegliCon([`${t}: ${cosa[0]} | ${nomeCercato(m)}`, `${t}: ${cosa[0]} | ${nomeBreve(m)}`, `${t}: ${cosa[1]} | ${nomeBreve(m)}`], `${t}: ${cosa[0]}`);
  },
  dafareDescr: (s: string, a: string, m: string, testo = '') => {
    const nome = PAROLE[tipoDi(m)].nome;
    // titolo generico: la descrizione riporta l'inizio della traccia, che distingue la pagina dalle altre del capitolo
    if (GENERICO.test(s.trim()) && testo.length >= 40) return taglia(`${s} di ${senzaParentesi(m)} su ${a.toLowerCase()}, con la soluzione: ${testo}`);
    return `${nome} di ${senzaParentesi(m)} su ${a.toLowerCase()}: ${s}. Con la soluzione per verificare il risultato.`;
  },
  livello: 'Università',
  livelloDi: (m: string) => LIVELLI[tipoDi(m)][0],
  teoremi: (m: string, b: string) => scegli(`Teoremi e definizioni di ${m}: l'elenco completo | Ripetizioni di Analisi`, `Teoremi e definizioni di ${m}: l'elenco completo`, `Teoremi e definizioni di ${b}`),
  teoremiDescr: (m: string, nd: number, nt: number, primi: string[]) => conNomi(`${nt} teoremi e ${nd} definizioni di ${m}, ognuno con enunciato, dimostrazione ed esercizi`, primi),
  // pagina singola di un teorema o di una definizione («Teorema di Rolle: enunciato e dimostrazione | Analisi 1»);
  // se lo stesso titolo compare in più capitoli della materia (ripetuta) il capitolo resta nel titolo
  voce: (v: string, tipo: string, dim: boolean, b: string, a: string, ripetuta = false) => {
    const cosa = tipo === 'definizione' ? 'definizione' : dim ? 'enunciato e dimostrazione' : 'enunciato';
    return ripetuta
      ? scegli(`${v}: ${cosa} | ${a} · ${b}`, `${v} | ${a} · ${b}`, `${v} (${a}) | ${b}`, `${v} | ${a}`)
      : scegli(`${v}: ${cosa} | ${a} · ${b}`, `${v}: ${cosa} | ${b}`, `${v} | ${b}`);
  },
  voceDescr: (v: string, tipo: string, dim: boolean, a: string, m: string, testo: string, alias: string[] = []) => {
    const testa = `${v}${alias.length ? ` (${alias[0]})` : ''} (${m}, ${a})${dim ? ', con dimostrazione ed esercizi' : ''}: `;
    return taglia(testa + (testo.length >= 60 ? testo : tipo === 'definizione' ? 'definizione ed esercizi in cui si usa.' : 'enunciato ed esercizi in cui si applica.'));
  },
};
// Descrizione entro 158 caratteri, tagliata su una parola intera.
function taglia(s: string): string {
  return s.length <= 158 ? s : `${s.slice(0, 155).replace(/\s+\S*$/, '')}…`;
}
// Fuori dall'Italia «Analisi matematica» si cerca come «Calculus»: nei titoli inglesi per i motori
// compare il nome usato all'estero, con il nome del corso fra parentesi nella pagina della materia.
const NOMI_CERCATI: Record<string, string> = {
  'Mathematical Analysis 1': 'Calculus 1', 'Analysis 1': 'Calculus 1',
  'Mathematical Analysis 2': 'Multivariable Calculus', 'Analysis 2': 'Multivariable Calculus',
  'Linear algebra and analytic geometry': 'Linear Algebra and Analytic Geometry',
};
function cercato(m: string, completo = false): string {
  const n = NOMI_CERCATI[m];
  if (!n) return m;
  return completo && /Analysis/.test(m) ? `${n} (${m})` : n;
}
const EN: typeof IT = {
  // All'estero si cerca «calculus», «solved problems» (USA) o «worked examples» (Regno Unito) e «proofs»: i titoli usano
  // questi termini, le descrizioni li affiancano, e dicono che le pagine sono in inglese per gli studenti in Italia e all'estero.
  home: 'Calculus, Linear Algebra and Physics: theory and solved problems',
  homeDescr: 'Study calculus, linear algebra and physics with worked examples, proofs and practice problems. Browse free worksheets by topic and prepare for university exams.',
  materia: (m) => scegli(`${cercato(m, true)}: theory, proofs and solved problems for the exam | Ripetizioni di Analisi`, `${cercato(m, true)}: theory, proofs and solved problems for the exam`, `${cercato(m, true)}: theory, proofs and solved problems`, `${cercato(m)}: theory, proofs and solved problems`),
  materiaDescr: (m, d, n) => `${cercato(m, true)}: ${n} topics with theory, proofs of the theorems, step-by-step worked examples and practice problems with solutions. ${d}`,
  teoria: (a, m, ab) => titoloCapitolo(argEn(a), ARGOMENTI_CERCATI_EN[a] ? undefined : ab, ['definitions, theorems and proofs', 'theory and proofs'], cercato(m)),
  svoltiLista: (a, m, ab) => titoloCapitolo(argEn(a), ARGOMENTI_CERCATI_EN[a] ? undefined : ab, ['solved problems step by step', 'solved problems'], cercato(m)),
  svoltiListaDescr: (a, m, n) => `${n} sheets of worked examples on ${a.toLowerCase()} (${cercato(m)}), grouped by type of problem: every step is written out and explained in words.`,
  scheda: (s, m, contesto) => contesto ? `${s} | ${contesto} · ${cercato(m)}` : scegliCon([`${s}: solved problems step by step | ${cercato(m)}`, `${s}: solved problems | ${cercato(m)}`], `${s}: solved problems`),
  schedaDescr: (s, a, m) => `${s}: worked examples solved step by step, with the computation and an explanation of every step. ${a}, ${cercato(m)}.`,
  dafareLista: (a, m, ab) => titoloCapitolo(argEn(a), ARGOMENTI_CERCATI_EN[a] ? undefined : ab, ['practice problems with solutions', 'practice problems'], cercato(m)),
  dafareListaDescr: (a, m, n) => `${n} practice problems on ${a.toLowerCase()} (${cercato(m)}), each with the solution to check your answer.`,
  dafare: (s, m, ab, numero) => { const t = conCapitolo(s, ab); return numero && ab ? `${s} | ${ab} · ${numero} · ${cercato(m)}` : scegliCon([`${t}: practice problem with solution | ${cercato(m)}`, `${t}: practice problem | ${cercato(m)}`], `${t}: practice problem with solution`); },
  dafareDescr: (s, a, m) => `${cercato(m)} practice problem on ${a.toLowerCase()}: ${s}. With the solution to check the result.`,
  livello: 'University',
  livelloDi: (m) => LIVELLI[tipoDi(m)][1],
  teoremi: (m, b) => scegli(`${cercato(m)}: all definitions and theorems with proofs | Ripetizioni di Analisi`, `${cercato(m)}: all definitions and theorems with proofs`, `${cercato(m)}: all definitions and theorems`, `${cercato(b)}: definitions and theorems`),
  teoremiDescr: (m, nd, nt, primi) => conNomi(`${nt} theorems and ${nd} definitions of ${cercato(m)}, each linked to its statement and proof`, primi),
  voce: (v, tipo, dim, b, a, ripetuta = false) => {
    const cosa = tipo === 'definizione' ? 'definition' : dim ? 'statement and proof' : 'statement';
    if (ripetuta) return scegli(`${v}: ${cosa} | ${argEn(a)} · ${cercato(b)}`, `${v} | ${argEn(a)} · ${cercato(b)}`, `${v} (${argEn(a)}) | ${cercato(b)}`, `${v} | ${argEn(a)}`);
    return scegli(`${v}: ${cosa} | ${argEn(a)} · ${cercato(b)}`, `${v}: ${cosa} | ${cercato(b)}`, `${v} | ${cercato(b)}`, v);
  },
  voceDescr: (v, tipo, dim, a, m, testo, alias = []) => {
    const testa = `${v}${alias.length ? ` (${alias[0]})` : ''} (${cercato(m)}, ${a})${dim ? ', with proof and exercises' : ''}: `;
    return taglia(testa + (testo.length >= 60 ? testo : tipo === 'definizione' ? 'definition and the exercises where it is used.' : 'statement and the exercises where it is applied.'));
  },
};
const ES: typeof IT = {
  ...IT,
  teoria: (a, m) => `${a} · Teoría | ${m}`,
  svoltiLista: (a, m) => `${a} · Ejercicios resueltos | ${m}`,
  svoltiListaDescr: (a, m, n) => `${n} fichas de ejercicios resueltos sobre ${a} en ${m}.`,
  scheda: (s, m) => `${s} · Ejercicios resueltos | ${m}`,
  schedaDescr: (s, a, m) => `${s}. Ejercicios resueltos paso a paso sobre ${a} en ${m}.`,
  dafareLista: (a, m) => `${a} · Ejercicios para practicar | ${m}`,
  dafareListaDescr: (a, m, n) => `${n} ejercicios para practicar ${a} en ${m}.`,
  dafare: (s, m) => `${s} · Ejercicio | ${m}`,
  dafareDescr: (s, a, m, traccia) => traccia || `${s}. Ejercicio sobre ${a} en ${m}.`,
  livelloDi: () => 'Universidad',
  teoremi: (m, b) => scegli(`Teoremas y definiciones de ${m} | Ripetizioni di Analisi`, `Teoremas y definiciones de ${b}`),
  teoremiDescr: (m, nd, nt, primi) => conNomi(`${nt} teoremas y ${nd} definiciones de ${m} con enunciados, demostraciones y ejercicios`, primi),
  voce: (v, tipo, dim, b, a, ripetuta = false) => {
    const cosa = tipo === 'definizione' ? 'definición' : dim ? 'enunciado y demostración' : 'enunciado';
    return ripetuta
      ? scegli(`${v} · ${cosa} | ${a} · ${b}`, `${v} | ${a} · ${b}`, `${v} | ${a}`)
      : scegli(`${v} · ${cosa} | ${a} · ${b}`, `${v} · ${cosa} | ${b}`, `${v} | ${b}`);
  },
  voceDescr: (v, tipo, dim, a, m, testo, alias = []) => {
    const testa = `${v}${alias.length ? ` (${alias[0]})` : ''} · ${m}, ${a}${dim ? ', con demostración y ejercicios' : ''}. `;
    return taglia(testa + (testo.length >= 60 ? testo : tipo === 'definizione' ? 'Definición y ejercicios en los que se usa.' : 'Enunciado y ejercicios en los que se aplica.'));
  },
};
const DE: typeof IT = {
  home: 'Mathematik und Physik · Theorie und Übungsaufgaben | Ripetizioni di Analisi',
  homeDescr: 'Mathematik und Physik für Schule und Studium. Lerne mit Theorie, Beweisen, Lösungsbeispielen und Übungsaufgaben und bereite dich auf Prüfungen vor.',
  materia: (m) => scegli(`${m} · Theorie und Aufgaben mit Lösungen`, m),
  materiaDescr: (m, d, n) => taglia(`${m} · ${n} Themen mit Theorie, Lösungswegen und Übungsaufgaben. ${d}`),
  teoria: (a, m) => `${a} · Theorie | ${m}`,
  svoltiLista: (a, m) => `${a} · Lösungsbeispiele | ${m}`,
  svoltiListaDescr: (a, m, n) => `${m} · ${a}. Übe mit ${n} Aufgabenblättern mit ausführlichen Lösungen.`,
  scheda: (s, m) => `${s} · Lösungsbeispiele | ${m}`,
  schedaDescr: (s, a, m) => `${m} · ${a}. ${s} Schritt für Schritt erklärt.`,
  dafareLista: (a, m) => `${a} · Übungsaufgaben | ${m}`,
  dafareListaDescr: (a, m, n) => `${m} · ${a}. Löse ${n} Aufgaben selbst und überprüfe deine Antworten.`,
  dafare: (s, m) => `${s} · Übungsaufgabe | ${m}`,
  dafareDescr: (s, a, m, text) => text || `${m} · ${a}. Übungsaufgabe „${s}“.`,
  livello: 'Hochschule',
  livelloDi: (m) => MATERIE.find(x => x.attiva && MATERIE_DE[x.slug]?.[0] === m)?.gruppo === 'Superiori' ? 'Sekundarstufe' : 'Studium und Prüfungsvorbereitung',
  teoremi: (m, b) => scegli(`${m} · Sätze und Definitionen | Ripetizioni di Analisi`, `${b} · Sätze und Definitionen`),
  teoremiDescr: (m, nd, nt, primi) => conNomi(`${m} · ${nt} Sätze und ${nd} Definitionen mit Beweisen und Aufgaben`, primi),
  voce: (v, tipo, dim, b, a) => scegli(`${v} · ${tipo === 'definizione' ? 'Definition' : dim ? 'Aussage und Beweis' : 'Aussage'} | ${a} · ${b}`, `${v} | ${a}`, v),
  voceDescr: (v, tipo, dim, a, m, testo, alias = []) => taglia(`${v}${alias.length ? ` (${alias[0]})` : ''} · ${m}, ${a}. ${testo || (tipo === 'definizione' ? 'Definition mit Anwendungen.' : dim ? 'Aussage und Beweis mit Aufgaben.' : 'Aussage mit Aufgaben.')}`),
};
const FR: typeof IT = {
  home: 'Mathématiques et physique · Cours et exercices | Ripetizioni di Analisi',
  homeDescr: 'Révise les maths et la physique du lycée à l’université avec des cours, des démonstrations, des exercices corrigés et des quiz chronométrés.',
  materia: (m) => scegli(`${m} · Cours et exercices corrigés`, m),
  materiaDescr: (m, d, n) => taglia(`${m} · ${n} chapitres avec cours, exercices corrigés et entraînement. ${d}`),
  teoria: (a, m) => `${a} · Cours | ${m}`,
  svoltiLista: (a, m) => `${a} · Exercices corrigés | ${m}`,
  svoltiListaDescr: (a, m, n) => `${m} · ${a}. Entraîne-toi avec ${n} fiche${n > 1 ? 's' : ''} d’exercices et des corrections détaillées.`,
  scheda: (s, m) => `${s} · Exercices corrigés | ${m}`,
  schedaDescr: (s, a, m) => `${m} · ${a}. ${s} avec des solutions expliquées étape par étape.`,
  dafareLista: (a, m) => `${a} · Exercices à faire | ${m}`,
  dafareListaDescr: (a, m, n) => `${m} · ${a}. Résous ${n} exercice${n > 1 ? 's' : ''} et vérifie tes réponses.`,
  dafare: (s, m) => `${s} · Exercice | ${m}`,
  dafareDescr: (s, a, m, text) => text || `${m} · ${a}. Exercice « ${s} ».`,
  livello: 'Enseignement supérieur',
  livelloDi: (m) => MATERIE.find(x => x.attiva && MATERIE_FR[x.slug]?.[0] === m)?.gruppo === 'Superiori' ? 'Enseignement secondaire' : 'Études et préparation aux examens',
  teoremi: (m, b) => scegli(`${m} · Théorèmes et définitions | Ripetizioni di Analisi`, `${b} · Théorèmes et définitions`),
  teoremiDescr: (m, nd, nt, primi) => conNomi(`${m} · ${nt} théorèmes et ${nd} définitions avec démonstrations et exercices`, primi),
  voce: (v, tipo, dim, b, a) => scegli(`${v} · ${tipo === 'definizione' ? 'Définition' : dim ? 'Énoncé et démonstration' : 'Énoncé'} | ${a} · ${b}`, `${v} | ${a}`, v),
  voceDescr: (v, tipo, dim, a, m, testo, alias = []) => taglia(`${v}${alias.length ? ` (${alias[0]})` : ''} · ${m}, ${a}. ${testo || (tipo === 'definizione' ? 'Définition et applications.' : dim ? 'Énoncé, démonstration et exercices.' : 'Énoncé et exercices.')}`),
};
export const SEO = (l: Lingua) => l === 'fr' ? FR : l === 'de' ? DE : l === 'es' ? ES : l === 'en' ? EN : IT;
