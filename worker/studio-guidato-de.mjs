import { MATERIE_DE_COMPLETE } from '../src/data/materiali-de.mjs';
import catalogo from '../src/content-de/studio-guidato/catalogo.json' with { type: 'json' };
import { ARGOMENTI_DE, MATERIE_DE } from '../src/data/materie-de.ts';

export const guidatoDe = (materia) => MATERIE_DE_COMPLETE.includes(materia);
export const DATI_DE = catalogo;
export const titoliDe = { nomi: Object.fromEntries(Object.entries(MATERIE_DE).map(([m, voce]) => [m, voce[0]])) };
for (const ma of Object.keys(DATI_DE.abilita)) {
  const [m, a] = ma.split('/');
  (titoliDe[m] ??= {})[a] = ARGOMENTI_DE[ma] ?? ARGOMENTI_DE[a] ?? a;
}

export function sintesiDe(stato, cap, lacune, ricorrente) {
  const primo = lacune[0];
  const n = lacune.length;
  let testo;
  if (!stato.n) testo = 'Du hast keine Frage beantwortet.';
  else if (stato.modo === 'ricontrollo') {
    testo = n ? `Von den ${stato.u.length} geprüften Lernzielen solltest du ${n === 1 ? 'eines' : n} noch einmal wiederholen. Beginne mit „${primo.nome}“.`
      : 'Du hast die Lücken aus dem letzten Test geschlossen. Du kannst nun ein anderes Kapitel wählen oder eine Probeprüfung ablegen.';
  } else if (!stato.a) testo = 'Du hast die Fragen zu allen Kapiteln richtig beantwortet. Versuche als Nächstes eine Probeprüfung.';
  else if (!n) testo = `Im Kapitel „${cap}“ hat der Test keine Lücken ergeben.`;
  else {
    testo = primo.per.length
      ? `Beginne mit „${primo.nome}“ (${primo.m !== stato.m ? primo.materia + ', ' : ''}${primo.capitolo}). Das ist die Grundlage für „${primo.per[0]}“.`
      : `Beginne im Kapitel „${cap}“ mit „${primo.nome}“.`;
    if (n > 1) testo += ` Danach kannst du ${n === 2 ? 'ein weiteres Thema' : (n - 1) + ' weitere Themen'} ${lacune.some((l) => l.stato === 'lacuna') ? 'wiederholen' : 'vertiefen'}.`;
  }
  const convinta = lacune.find((l) => l.convinzione);
  if (convinta && stato.modo !== 'ricontrollo') testo += ` Bei „${convinta.nome}“ warst du dir deiner Antwort sicher, sie war jedoch falsch.`;
  if (ricorrente && !ricorrente.nome.includes('$')) testo += ` Der Fehler „${ricorrente.nome}“ trat mehrfach auf.`;
  return testo;
}

export function motivoDe(stato, q, titoli, nome) {
  if (stato.modo === 'cerca') return stato.n
    ? `Deine Antwort zum vorigen Kapitel stimmt. Jetzt folgt eine Frage zu „${titoli[stato.m][q.id.split('/')[0]]}“.`
    : 'Du erhältst zu jedem Kapitel eine Frage, bis wir das erste Kapitel gefunden haben, das du wiederholen solltest.';
  const u = stato.u[stato.i];
  if (!u) return null;
  if (u.tipo === 'ric') return `Wir prüfen „${nome(u.k)}“ noch einmal. Das war eines der Themen zum Wiederholen aus dem letzten Test.`;
  if (u.tipo === 'base') return `Diese Frage prüft „${nome(u.k)}“. Das brauchst du für „${nome(u.padre)}“.`;
  if (u.r.length && u.dubbio) return `Bei „${nome(u.k)}“ hast du geraten. Versuche eine weitere Frage auf demselben Niveau.`;
  if (u.r.length) return `Deine Antwort zu „${nome(u.k)}“ war falsch. Jetzt kommt eine einfachere Frage dazu.`;
  const ziele = stato.u.filter((x) => x.tipo === 'ab');
  return `Lernziel ${Math.min(ziele.filter((x) => x.r.length).length + 1, ziele.length)} von ${ziele.length} · „${nome(u.k)}“`;
}
