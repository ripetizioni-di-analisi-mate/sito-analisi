import AMPLIACION from '../src/content-es/studio-guidato/ampliacion.json' with { type: 'json' };
import ALTRE from '../src/content-es/studio-guidato/altre-materie.json' with { type: 'json' };
import SG_BOCCONI from '../src/content-es/studio-guidato/test-bocconi.json' with { type: 'json' };
import SG_LOGICA_CONCORSI from '../src/content-es/studio-guidato/logica-concorsi.json' with { type: 'json' };
import SG_STATICA from '../src/content-es/studio-guidato/statica.json' with { type: 'json' };
import SG_MECCANICA_RAZIONALE from '../src/content-es/studio-guidato/meccanica-razionale.json' with { type: 'json' };
import SG_SCIENZA_DELLE_COSTRUZIONI from '../src/content-es/studio-guidato/scienza-delle-costruzioni.json' with { type: 'json' };
import SG_IDRAULICA from '../src/content-es/studio-guidato/idraulica.json' with { type: 'json' };
import SG_ALGEBRA_LINEARE from '../src/content-es/studio-guidato/algebra-lineare.json' with { type: 'json' };
import BASES_ALGEBRA_LINEARE from '../src/content-es/studio-guidato/basi-algebra-lineare.json' with { type: 'json' };
import SG_MATEMATICA_GENERALE from '../src/content-es/studio-guidato/matematica-generale.json' with { type: 'json' };
import BASES_MATEMATICA_GENERALE from '../src/content-es/studio-guidato/basi-matematica-generale.json' with { type: 'json' };
import ANALISIS_III from '../src/content-es/studio-guidato/analisi-3.json' with { type: 'json' };
import BASES_III from '../src/content-es/studio-guidato/prerequisiti-analisi-3.json' with { type: 'json' };
import FISICA_II from '../src/content-es/studio-guidato/fisica-2.json' with { type: 'json' };
import BASES_FISICA_II from '../src/content-es/studio-guidato/basi-fisica-2.json' with { type: 'json' };
import FISICA from '../src/content-es/studio-guidato/fisica-1.json' with { type: 'json' };
import BASES_FISICA from '../src/content-es/studio-guidato/precorso-fisica-1.json' with { type: 'json' };
import CALCULO_II from '../src/content-es/studio-guidato/analisi-2.json' with { type: 'json' };
import BASES_II from '../src/content-es/studio-guidato/precorso-analisi-2.json' with { type: 'json' };
import CALCULO from '../src/content-es/studio-guidato/analisi-1.json' with { type: 'json' };
import BASES from '../src/content-es/studio-guidato/precorso.json' with { type: 'json' };
import { MATERIE_ES_COMPLETE } from '../src/data/materiali-es.mjs';
import { ARGOMENTI_ES, MATERIE_ES } from '../src/data/materie-es.ts';

// I dati del corso completo hanno precedenza sulle traduzioni delle sole basi.
export const DATI_ES = {
  abilita: { ...AMPLIACION.abilita, ...ALTRE.abilita, ...SG_BOCCONI.abilita, ...SG_LOGICA_CONCORSI.abilita, ...SG_STATICA.abilita, ...SG_MECCANICA_RAZIONALE.abilita, ...SG_SCIENZA_DELLE_COSTRUZIONI.abilita, ...SG_IDRAULICA.abilita, ...SG_MATEMATICA_GENERALE.abilita, ...SG_ALGEBRA_LINEARE.abilita, ...BASES_FISICA_II.abilita, ...FISICA_II.abilita, ...FISICA.abilita, ...BASES_III.abilita, ...ANALISIS_III.abilita, ...CALCULO_II.abilita, ...CALCULO.abilita, ...BASES.abilita },
  errori: { ...SG_MATEMATICA_GENERALE.errori, ...SG_ALGEBRA_LINEARE.errori, ...FISICA_II.errori, ...FISICA.errori, ...ANALISIS_III.errori, ...CALCULO_II.errori, ...CALCULO.errori, ...BASES.errori },
  rimandi: { ...AMPLIACION.rimandi, ...ALTRE.rimandi, ...SG_BOCCONI.rimandi, ...SG_LOGICA_CONCORSI.rimandi, ...SG_STATICA.rimandi, ...SG_MECCANICA_RAZIONALE.rimandi, ...SG_SCIENZA_DELLE_COSTRUZIONI.rimandi, ...SG_IDRAULICA.rimandi, ...SG_MATEMATICA_GENERALE.rimandi, ...SG_ALGEBRA_LINEARE.rimandi, ...BASES_FISICA_II.rimandi, ...FISICA_II.rimandi, ...FISICA.rimandi, ...BASES_III.rimandi, ...ANALISIS_III.rimandi, ...CALCULO_II.rimandi, ...CALCULO.rimandi, ...BASES.rimandi },
};
for (const basi of [BASES_II, BASES_MATEMATICA_GENERALE, BASES_ALGEBRA_LINEARE, BASES_FISICA, BASES_III, BASES_FISICA_II, AMPLIACION]) {
  for (const [ma, integrazioni] of Object.entries(basi.errori)) {
    const esistenti = DATI_ES.errori[ma] ?? [];
    DATI_ES.errori[ma] = [...esistenti, ...integrazioni.filter((x) => !esistenti.some((y) => y.id === x.id))];
  }
}
export const guidatoEs = (materia) => MATERIE_ES_COMPLETE.includes(materia);
export const titoliEs = { nomi: Object.fromEntries(Object.entries(MATERIE_ES).map(([m, voce]) => [m, voce[0]])) };
for (const ma of Object.keys(DATI_ES.abilita)) {
  const [m, a] = ma.split('/');
  (titoliEs[m] ??= {})[a] = ARGOMENTI_ES[ma] ?? ARGOMENTI_ES[a] ?? a;
  titoliEs.nomi[m] = MATERIE_ES[m][0];
}

export function sintesiEs(stato, cap, lacune, ricorrente) {
  const primo = lacune[0];
  const n = lacune.length;
  let testo;
  if (!stato.n) testo = 'La prueba no contiene respuestas.';
  else if (stato.modo === 'ricontrollo') {
    testo = n ? `De los ${stato.u.length} puntos evaluados, ${n === 1 ? 'queda uno' : 'quedan ' + n} por repasar. El primero es «${primo.nome}».`
      : 'Has superado las dificultades de la última prueba. El siguiente paso es estudiar otro tema o hacer el simulacro de examen.';
  } else if (!stato.a) testo = 'Has respondido correctamente en todos los temas. El siguiente paso es el simulacro de examen.';
  else if (!n) testo = `No se han detectado dificultades en «${cap}».`;
  else {
    testo = primo.per.length
      ? `Conviene empezar por «${primo.nome}» (${primo.m !== stato.m ? primo.materia + ', ' : ''}${primo.capitolo}), ya que es la base de «${primo.per[0]}».`
      : `En «${cap}», conviene empezar por «${primo.nome}».`;
    if (n > 1) testo += ` Hay ${n === 2 ? 'otro punto' : 'otros ' + (n - 1) + ' puntos'} que ${lacune.some((l) => l.stato === 'lacuna') ? 'repasar' : 'consolidar'}.`;
  }
  const convinta = lacune.find((l) => l.convinzione);
  if (convinta && stato.modo !== 'ricontrollo') testo += ` En «${convinta.nome}» has dado una respuesta incorrecta pese a tener la certeza de que era correcta.`;
  if (ricorrente && !ricorrente.nome.includes('$')) testo += ` El error que se repite en tus respuestas es «${ricorrente.nome}».`;
  return testo;
}

export function motivoEs(stato, q, titoli, nome) {
  if (stato.modo === 'cerca') return stato.n
    ? `No has tenido dificultades en el tema anterior. Ahora, una pregunta sobre «${titoli[stato.m][q.id.split('/')[0]]}».`
    : 'Una pregunta por tema, en orden, hasta encontrar el primero que necesites repasar.';
  const u = stato.u[stato.i];
  if (!u) return null;
  if (u.tipo === 'ric') return `Volvemos a evaluar «${nome(u.k)}», uno de los puntos que debías repasar tras la prueba anterior.`;
  if (u.tipo === 'base') return `Esta pregunta evalúa «${nome(u.k)}», que necesitas para «${nome(u.padre)}».`;
  if (u.r.length && u.dubbio) return `Respondiste al azar a la pregunta sobre «${nome(u.k)}». Por tanto, otra pregunta del mismo nivel permitirá comprobar tu respuesta.`;
  if (u.r.length) return `Tu respuesta sobre «${nome(u.k)}» no era correcta, por lo que esta pregunta es más sencilla.`;
  const unidades = stato.u.filter((x) => x.tipo === 'ab');
  return `Habilidad ${Math.min(unidades.filter((x) => x.r.length).length + 1, unidades.length)} de ${unidades.length} · «${nome(u.k)}»`;
}
