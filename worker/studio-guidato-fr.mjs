import { MATERIE_FR_COMPLETE } from '../src/data/materiali-fr.mjs';
import catalogo from '../src/content-fr/studio-guidato/catalogo.json' with { type: 'json' };
import { ARGOMENTI_FR, MATERIE_FR } from '../src/data/materie-fr.ts';

export const guidatoFr = (materia) => MATERIE_FR_COMPLETE.includes(materia);
export const DATI_FR = catalogo;
export const titoliFr = { nomi: Object.fromEntries(Object.entries(MATERIE_FR).map(([m, voce]) => [m, voce[0]])) };
for (const ma of Object.keys(DATI_FR.abilita)) {
  const [m, a] = ma.split('/');
  (titoliFr[m] ??= {})[a] = ARGOMENTI_FR[ma] ?? ARGOMENTI_FR[a] ?? a;
}

export function sintesiFr(stato, cap, lacune, ricorrente) {
  const primo = lacune[0];
  const n = lacune.length;
  let testo;
  if (!stato.n) testo = 'Tu n’as répondu à aucune question.';
  else if (stato.modo === 'ricontrollo') {
    testo = n ? `Sur les ${stato.u.length} points vérifiés, il reste ${n === 1 ? 'un point' : n + ' points'} à revoir. Commence par « ${primo.nome} ».`
      : 'Tu as comblé les lacunes du dernier test. Tu peux passer à un autre chapitre ou faire un examen blanc.';
  } else if (!stato.a) testo = 'Tu as bien répondu aux questions de tous les chapitres. Essaie maintenant un examen blanc.';
  else if (!n) testo = `Le test n’a révélé aucune lacune dans le chapitre « ${cap} ».`;
  else {
    testo = primo.per.length
      ? `Commence par « ${primo.nome} » (${primo.m !== stato.m ? primo.materia + ', ' : ''}${primo.capitolo}). Cette notion est indispensable pour comprendre « ${primo.per[0]} ».`
      : `Dans le chapitre « ${cap} », commence par « ${primo.nome} ».`;
    if (n > 1) testo += ` Il te restera ensuite ${n === 2 ? 'un autre point' : (n - 1) + ' autres points'} à ${lacune.some((l) => l.stato === 'lacuna') ? 'revoir' : 'consolider'}.`;
  }
  const convinta = lacune.find((l) => l.convinzione);
  if (convinta && stato.modo !== 'ricontrollo') testo += ` Pour « ${convinta.nome} », tu pensais avoir trouvé la bonne réponse, mais elle était incorrecte.`;
  if (ricorrente && !ricorrente.nome.includes('$')) testo += ` L’erreur « ${ricorrente.nome} » s’est répétée plusieurs fois.`;
  return testo;
}

export function motivoFr(stato, q, titoli, nome) {
  if (stato.modo === 'cerca') return stato.n
    ? `Ta réponse au chapitre précédent est correcte. Passons à une question sur « ${titoli[stato.m][q.id.split('/')[0]]} ».`
    : 'Tu vas répondre à une question par chapitre pour repérer le premier chapitre à revoir.';
  const u = stato.u[stato.i];
  if (!u) return null;
  if (u.tipo === 'ric') return `Vérifions à nouveau « ${nome(u.k)} ». C’était un des points à revoir après ton dernier test.`;
  if (u.tipo === 'base') return `Cette question porte sur « ${nome(u.k)} », une notion indispensable pour comprendre « ${nome(u.padre)} ».`;
  if (u.r.length && u.dubbio) return `Tu as répondu au hasard sur « ${nome(u.k)} ». Essaie une autre question de même difficulté.`;
  if (u.r.length) return `Ta réponse sur « ${nome(u.k)} » était incorrecte. Essaie une question plus simple sur ce point.`;
  const objectifs = stato.u.filter((x) => x.tipo === 'ab');
  return `Objectif ${Math.min(objectifs.filter((x) => x.r.length).length + 1, objectifs.length)} sur ${objectifs.length} · « ${nome(u.k)} »`;
}
