import catalogo from '../src/content-en/studio-guidato/catalogo.json' with { type: 'json' };
import { MATERIE_EN } from '../src/data/materie-en.ts';

export const DATI_EN = catalogo;
export const titoliEn = { nomi: {} };
for (const [m, corso] of Object.entries(MATERIE_EN)) {
  titoliEn.nomi[m] = corso.titolo;
  titoliEn[m] = Object.fromEntries(Object.entries(corso.argomenti).map(([a, x]) => [a, x.titolo]));
}

export function sintesiEn(stato, cap, lacune, ricorrente) {
  const primo = lacune[0];
  const n = lacune.length;
  let testo;
  if (!stato.n) testo = 'You did not answer any questions.';
  else if (stato.modo === 'ricontrollo') {
    testo = n ? `Of the ${stato.u.length} skills tested, ${n === 1 ? 'one still needs' : n + ' still need'} work. Start with “${primo.nome}”.`
      : 'You have mastered the skills you struggled with last time. Move on to another chapter or try a mock exam.';
  } else if (!stato.a) testo = 'You answered correctly in every chapter. Try a mock exam next.';
  else if (!n) testo = `We found no gaps in “${cap}”.`;
  else {
    testo = primo.per.length
      ? `Start with “${primo.nome}” (${primo.m !== stato.m ? primo.materia + ', ' : ''}${primo.capitolo}). You will need it for “${primo.per[0]}”.`
      : `In “${cap}”, start with “${primo.nome}”.`;
    if (n > 1) testo += ` You have ${n === 2 ? 'one more skill' : (n - 1) + ' more skills'} to ${lacune.some((l) => l.stato === 'lacuna') ? 'review' : 'practise'}.`;
  }
  const convinta = lacune.find((l) => l.convinzione);
  if (convinta && stato.modo !== 'ricontrollo') testo += ` You were confident about your answer on “${convinta.nome}”, but it was incorrect.`;
  if (ricorrente && !ricorrente.nome.includes('$')) testo += ` A recurring mistake in your answers was “${ricorrente.nome}”.`;
  return testo;
}

export function motivoEn(stato, q, titoli, nome) {
  if (stato.modo === 'cerca') return stato.n
    ? `You answered correctly in the previous chapter. Now try a question on “${titoli[stato.m][q.id.split('/')[0]]}”.`
    : 'We will ask one question per chapter until we find the first chapter you need to review.';
  const u = stato.u[stato.i];
  if (!u) return null;
  if (u.tipo === 'ric') return `Let’s check “${nome(u.k)}” again. It was one of the skills to review after your previous test.`;
  if (u.tipo === 'base') return `This question checks “${nome(u.k)}”, which you need for “${nome(u.padre)}”.`;
  if (u.r.length && u.dubbio) return `You guessed the answer on “${nome(u.k)}”. Try another question at the same level to check your understanding.`;
  if (u.r.length) return `Your answer on “${nome(u.k)}” was incorrect. Try a simpler question.`;
  const skills = stato.u.filter((x) => x.tipo === 'ab');
  return `Skill ${Math.min(skills.filter((x) => x.r.length).length + 1, skills.length)} of ${skills.length} · “${nome(u.k)}”`;
}
