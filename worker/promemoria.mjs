import { componiEmail, tettoEmail } from './email.mjs';
// Composizione dei promemoria e invii manuali dalla dashboard.
import { MATERIE } from '../src/data/materie.ts';
import { MATERIE_EN } from '../src/data/materie-en.ts';
import { ARGOMENTI_ES, MATERIE_ES } from '../src/data/materie-es.ts';
import { MATERIALI_ES, MATERIE_ES_COMPLETE } from '../src/data/materiali-es.mjs';
import { livelloDa, RIPASSO } from '../src/data/livelli.ts';
import { nomeRango } from './stemmi.mjs';
import { nomeDallEmail } from './nomi.mjs';

const SITO = 'https://ripetizionidianalisi.com';
const TESTI = {
  it: {
    saluto: (n) => (n ? `Ciao ${n},` : 'Ciao,'),
    ultima: (a, m) => `l'ultima volta stavi studiando ${a} di ${m}.`,
    nessuna: 'sono passati alcuni giorni dalla tua ultima visita al sito.',
    // [oggetto, testo] con domande a tempo sull'argomento
    domande: [
      [(n, a, m) => `Dieci minuti di ${m}, ${n}?`, () => "Chi studia un po' ogni giorno arriva all'esame con gli esercizi ancora chiari in mente. Ti propongo dieci minuti adesso: una serie di domande a tempo sull'argomento che avevi lasciato."],
      [(n, a) => `${n}, riprendiamo ${a}?`, () => "Pochi minuti ogni giorno aiutano a ricordare i procedimenti più di molte ore in un giorno solo. Puoi ripartire con qualche domanda a tempo sullo stesso argomento."],
      [(n, a, m) => `Un po' di ${m} anche oggi`, () => "Per l'esame conta la costanza: ogni giorno in cui studi anche poco rende più facile il giorno successivo. Bastano poche domande a tempo per riprendere il filo."],
      [(n) => `${n}, una serie di domande per oggi`, (m) => `Gli argomenti di ${m} si costruiscono uno sull'altro, quindi riprenderli spesso aiuta a seguire quelli successivi. Oggi puoi dedicare dieci minuti alle domande a tempo sull'ultimo che avevi aperto.`],
      [(n, a) => `Riparti da ${a}, ${n}`, () => 'Riprendere dopo qualche giorno di pausa costa meno fatica di quanto sembri. Le prime domande riportano alla mente i procedimenti, e da lì si va avanti con più sicurezza.'],
      [(n, a, m) => `${n}, oggi è un buon giorno per ${m}`, (m, a) => `Ogni esame superato è fatto di tante giornate di studio normali, una dopo l'altra. Oggi puoi aggiungerne una con una serie di domande a tempo su ${a}.`],
      [(n) => `${n}, continua a salire di livello`, () => 'Ogni risposta corretta ti dà EXP e ti avvicina al livello successivo. I punti che hai già accumulato sono il lavoro che hai fatto finora, e una serie di domande oggi lo porta un po’ più avanti.'],
      [(n, a, m) => `Un passo alla volta verso l'esame di ${m}`, () => 'Chi arriva preparato all’esame ha ripreso gli argomenti tante volte, anche per pochi minuti. Una serie di domande a tempo è uno di questi momenti, e puoi farla adesso.'],
      [(n, a) => `${n}, quindici domande su ${a}`, () => 'Una serie è fatta di quindici domande e dopo ogni risposta compare la spiegazione, quindi anche un errore serve a ripassare il procedimento.'],
      [(n, a) => `Ripasso di ${a}`, () => 'Rivedere un argomento a distanza di qualche giorno aiuta a ricordarlo più a lungo. Per questo ti propongo una serie di domande a tempo su quello che avevi già cominciato.'],
      [(n, a) => `Qualche minuto per ${a}, ${n}?`, () => "Le domande cambiano da una serie all'altra, quindi puoi tornare sullo stesso argomento e trovarne di nuove."],
      [(n, a, m) => `${n}, a che punto sei con ${m}?`, (m, a) => `Una serie di domande a tempo su ${a} fa vedere quali procedimenti ricordi bene e quali sono da rileggere nella teoria.`],
    ],
    // senza domande a tempo per quell'argomento: si torna alla teoria
    teoria: [
      [(n, a, m) => `Dieci minuti di ${m}, ${n}?`, () => "Chi studia un po' ogni giorno arriva all'esame con gli esercizi ancora chiari in mente. Ti propongo dieci minuti adesso, ripartendo dall'argomento che avevi lasciato."],
      [(n, a) => `${n}, riprendiamo ${a}?`, () => 'Pochi minuti ogni giorno aiutano a ricordare i procedimenti più di molte ore in un giorno solo. Puoi ripartire dalla pagina che stavi leggendo.'],
      [(n, a, m) => `Un po' di ${m} anche oggi`, () => 'Per l’esame conta la costanza: ogni giorno in cui studi anche poco rende più facile il giorno successivo. Puoi riprendere dalla pagina che stavi leggendo.'],
      [(n, a) => `Riparti da ${a}, ${n}`, () => 'Riprendere dopo qualche giorno di pausa costa meno fatica di quanto sembri. Rileggere la pagina dove ti eri fermato riporta alla mente i passaggi, e da lì si va avanti.'],
      [(n, a, m) => `${n}, oggi è un buon giorno per ${m}`, (m, a) => `Ogni esame superato è fatto di tante giornate di studio normali, una dopo l'altra. Oggi puoi aggiungerne una ripartendo da ${a}.`],
      [(n) => `${n}, continua a salire di livello`, () => 'Ogni minuto di studio attivo ti dà EXP e ti avvicina al livello successivo. Qualche minuto oggi porta un po’ più avanti il lavoro che hai già fatto.'],
      [(n, a) => `Ripasso di ${a}`, () => 'Rivedere un argomento a distanza di qualche giorno aiuta a ricordarlo più a lungo. La pagina che stavi leggendo è ancora lì e puoi ripartire da quella.'],
      [(n, a) => `Qualche minuto per ${a}, ${n}?`, () => 'Una definizione riletta con calma, insieme al suo esempio, è già una buona sessione di studio. Puoi cominciare dal punto in cui ti eri fermato.'],
      [(n, a, m) => `${n}, a che punto sei con ${m}?`, (m, a) => `Dopo la teoria di ${a} trovi gli esercizi svolti dello stesso argomento, con tutti i passaggi scritti.`],
    ],
    generico: [
      [(n) => `Dieci minuti di studio, ${n}?`, () => "Chi studia un po' ogni giorno arriva all'esame con gli esercizi ancora chiari in mente. Ti propongo dieci minuti adesso: scegli un argomento e prova una serie di domande a tempo."],
      [(n) => `${n}, oggi è un buon giorno per studiare`, () => 'Ogni esame superato è fatto di tante giornate di studio normali, una dopo l’altra. Oggi puoi cominciare con una serie di domande a tempo sull’argomento che preferisci.'],
      [(n) => `Un po' di studio anche oggi, ${n}?`, () => 'Per l’esame conta la costanza: ogni giorno in cui studi anche poco rende più facile il giorno successivo. Bastano dieci minuti di domande a tempo per cominciare.'],
      [(n) => `${n}, continua a salire di livello`, () => 'Ogni risposta corretta alle domande a tempo ti dà EXP e ti avvicina al livello successivo. Una serie richiede una decina di minuti.'],
      [(n) => `${n}, quindici domande per cominciare`, () => 'Una serie è fatta di quindici domande e dopo ogni risposta compare la spiegazione, quindi anche un errore serve a ripassare il procedimento.'],
      [(n) => `Da quale argomento cominci, ${n}?`, () => 'Ogni materia è divisa in capitoli e puoi partire da quello che stai seguendo a lezione. All’inizio di ogni capitolo trovi la teoria, poi gli esercizi svolti e le domande a tempo.'],
      [(n) => `${n}, un esercizio svolto per oggi`, () => 'Gli esercizi svolti riportano tutti i passaggi con la spiegazione. I primi di ogni capitolo sono gratuiti e ne basta uno per riprendere il ritmo.'],
      [(n) => `Qualche minuto di studio, ${n}?`, () => 'Rivedere un argomento a distanza di qualche giorno aiuta a ricordarlo più a lungo. Puoi scegliere quello che hai fatto per ultimo a lezione.'],
    ],
    riprendi: 'Riprendi da dove eri', scegli: 'Scegli un argomento',
    livello: (l) => `Livello ${l}`,
    exp: (x, m, p) => (p === null ? `${x} EXP · livello massimo` : `${x} EXP · mancano ${m} EXP al livello ${p}`),
    firma: 'Il tuo Tutor Carmine',
    piede: 'Ricevi questa email perché hai un account su ripetizionidianalisi.com.', disattiva: 'Non ricevere più questi promemoria',
    prove: "Prove d'esame",
  },
  en: {
    saluto: (n) => (n ? `Hi ${n},` : 'Hi,'),
    ultima: (a, m) => `last time you were studying ${a} in ${m}.`,
    nessuna: 'a few days have passed since your last visit to the website.',
    domande: [
      [(n, a, m) => `Ten minutes of ${m}, ${n}?`, () => 'Studying a little every day takes you to the exam with the exercises still clear in your mind. How about ten minutes now: a set of timed questions on the topic you left.'],
      [(n, a) => `${n}, shall we pick up ${a} again?`, () => 'A few minutes every day keep the methods in mind better than many hours on a single day. You can start again with some timed questions on the same topic.'],
      [(n, a, m) => `A little ${m} today too`, () => 'What counts for the exam is consistency: every day you study, even briefly, makes the next one easier. A few timed questions are enough to pick up the thread.'],
      [(n) => `${n}, a set of questions for today`, (m) => `The topics of ${m} build on one another, so going back to them often helps with the ones that follow. Today you can spend ten minutes on timed questions about the last one you opened.`],
      [(n, a) => `Start again from ${a}, ${n}`, () => 'Getting back to work after a few days off takes less effort than it seems. The first questions bring the methods back to mind, and from there you move on with more confidence.'],
      [(n, a, m) => `${n}, today is a good day for ${m}`, (m, a) => `Every passed exam is made of many ordinary study days, one after the other. Today you can add one with a set of timed questions on ${a}.`],
      [(n) => `${n}, keep levelling up`, () => 'Every correct answer gives you XP and brings you closer to the next level. The points you have collected are the work you have done so far, and a set of questions today takes it a little further.'],
      [(n, a, m) => `One step at a time towards your ${m} exam`, () => 'Students who reach the exam well prepared have gone back to the topics many times, even for a few minutes. A set of timed questions is one of those moments, and you can do it now.'],
      [(n, a) => `${n}, fifteen questions on ${a}`, () => 'A set has fifteen questions and an explanation appears after each answer, so even a mistake helps you review the method.'],
      [(n, a) => `Review: ${a}`, () => 'Going back to a topic after a few days helps you remember it for longer. Here is a set of timed questions on the one you had already started.'],
      [(n, a) => `A few minutes for ${a}, ${n}?`, () => 'The questions change from one set to the next, so you can return to the same topic and find new ones.'],
      [(n, a, m) => `${n}, how is ${m} going?`, (m, a) => `A set of timed questions on ${a} shows which methods you remember well and which ones to read again in the theory.`],
    ],
    teoria: [
      [(n, a, m) => `Ten minutes of ${m}, ${n}?`, () => 'Studying a little every day takes you to the exam with the exercises still clear in your mind. How about ten minutes now, starting from the topic you left.'],
      [(n, a) => `${n}, shall we pick up ${a} again?`, () => 'A few minutes every day keep the methods in mind better than many hours on a single day. You can start again from where you stopped reading.'],
      [(n, a, m) => `A little ${m} today too`, () => 'What counts for the exam is consistency: every day you study, even briefly, makes the next one easier. You can start again from the page you were reading.'],
      [(n, a) => `Start again from ${a}, ${n}`, () => 'Getting back to work after a few days off takes less effort than it seems. Reading again the page where you stopped brings the steps back to mind, and from there you move on.'],
      [(n, a, m) => `${n}, today is a good day for ${m}`, (m, a) => `Every passed exam is made of many ordinary study days, one after the other. Today you can add one starting again from ${a}.`],
      [(n) => `${n}, keep levelling up`, () => 'Every minute of active study gives you XP and brings you closer to the next level. A few minutes today take the work you have already done a little further.'],
      [(n, a) => `Review: ${a}`, () => 'Going back to a topic after a few days helps you remember it for longer. You can start again from the page you were reading.'],
      [(n, a) => `A few minutes for ${a}, ${n}?`, () => 'Reading one definition carefully, together with its example, is already a good study session. You can start from the point where you stopped.'],
      [(n, a, m) => `${n}, how is ${m} going?`, (m, a) => `After the theory of ${a} you will find worked exercises on the same topic, with every step written out.`],
    ],
    generico: [
      [(n) => `Ten minutes of study, ${n}?`, () => 'Studying a little every day takes you to the exam with the exercises still clear in your mind. How about ten minutes now: choose a topic and try a set of timed questions.'],
      [(n) => `${n}, today is a good day to study`, () => 'Every passed exam is made of many ordinary study days, one after the other. Today you can start with a set of timed questions on the topic you prefer.'],
      [(n) => `A little study today too, ${n}?`, () => 'What counts for the exam is consistency: every day you study, even briefly, makes the next one easier. Ten minutes of timed questions are enough to start.'],
      [(n) => `${n}, keep levelling up`, () => 'Every correct answer to the timed questions gives you XP and brings you closer to the next level. A set takes about ten minutes.'],
      [(n) => `${n}, fifteen questions to begin`, () => 'A set has fifteen questions and an explanation appears after each answer, so even a mistake helps you review the method.'],
      [(n) => `Which topic will you start with, ${n}?`, () => 'Each subject is divided into chapters and you can start from the one you are covering in class. Every chapter has the theory first, then worked exercises and timed questions.'],
      [(n) => `${n}, one worked exercise for today`, () => 'Worked exercises show every step with its explanation. The first ones in each chapter are free, and one is enough to get back into the rhythm.'],
      [(n) => `A few minutes of study, ${n}?`, () => 'Going back to a topic after a few days helps you remember it for longer. You can choose the last one you covered in class.'],
    ],
    riprendi: 'Pick up where you left off', scegli: 'Choose a topic',
    livello: (l) => `Level ${l}`,
    exp: (x, m, p) => (p === null ? `${x} XP · maximum level` : `${x} XP · ${m} XP to level ${p}`),
    firma: 'Your Tutor Carmine',
    piede: 'You receive this email because you have an account on ripetizionidianalisi.com.', disattiva: 'Stop these reminders',
    prove: 'Exam practice',
  },
  es: {
    saluto: (n) => (n ? `Hola, ${n}:` : 'Hola:'),
    ultima: (a, m) => `La última vez estudiaste «${a}» en ${m}.`,
    nessuna: 'Han pasado unos días desde tu última visita.',
    domande: [
      [(n, a, m) => `¿Diez minutos de ${m}, ${n}?`, () => 'Practicar un poco cada día te ayudará a recordar los ejercicios en el examen. Puedes dedicar diez minutos a una serie de preguntas cronometradas sobre el último tema que estudiaste.'],
      [(n, a) => `${n}, ¿repasamos «${a}»?`, () => 'Unos minutos de práctica diaria ayudan a recordar los procedimientos mejor que muchas horas en un solo día. Retoma el tema con unas preguntas cronometradas.'],
      [(n, a, m) => `Un poco de ${m} también hoy`, () => 'La constancia te ayuda a preparar el examen. Con unas pocas preguntas cronometradas puedes retomar el hilo y mañana te resultará más fácil seguir.'],
      [(n) => `${n}, aquí tienes algunas preguntas para hoy`, (m) => `En ${m} cada tema sirve de base para el siguiente. Hoy puedes dedicar diez minutos a las preguntas cronometradas del último tema que abriste.`],
      [(n, a) => `Retoma «${a}», ${n}`, () => 'Volver a estudiar después de unos días de descanso cuesta menos de lo que parece. Las primeras preguntas te ayudarán a recordar los pasos y a seguir con más confianza.'],
      [(n, a, m) => `${n}, hoy es un buen día para estudiar ${m}`, (m, a) => `Cada día de estudio cuenta para preparar el examen. Hoy puedes practicar con una serie de preguntas cronometradas sobre «${a}».`],
      [(n) => `${n}, sigue subiendo de nivel`, () => 'Cada respuesta correcta te da XP y te acerca al siguiente nivel. Suma puntos a los que ya has conseguido con una serie de preguntas.'],
      [(n, a, m) => `Paso a paso hacia el examen de ${m}`, () => 'Repasar los temas varias veces, aunque solo sea unos minutos, te ayuda a llegar al examen con más seguridad. Puedes empezar ahora con una serie de preguntas cronometradas.'],
      [(n, a) => `${n}, quince preguntas sobre «${a}»`, () => 'Una serie tiene quince preguntas y después de cada respuesta aparece la explicación, así que un error también sirve para repasar el procedimiento.'],
      [(n, a) => `Repaso de «${a}»`, () => 'Volver a un tema después de unos días ayuda a recordarlo durante más tiempo. Aquí tienes una serie de preguntas cronometradas sobre el que ya habías empezado.'],
      [(n, a) => `¿Unos minutos para «${a}», ${n}?`, () => 'Las preguntas cambian de una serie a otra, así que puedes volver al mismo tema y encontrar otras nuevas.'],
      [(n, a, m) => `${n}, ¿cómo vas con ${m}?`, (m, a) => `Una serie de preguntas cronometradas sobre «${a}» muestra qué procedimientos recuerdas bien y cuáles puedes releer en la teoría.`],
    ],
    teoria: [
      [(n, a, m) => `¿Diez minutos de ${m}, ${n}?`, () => 'Estudiar un poco cada día te ayudará a recordar los ejercicios en el examen. Dedica diez minutos a retomar el último tema que estudiaste.'],
      [(n, a) => `${n}, ¿repasamos «${a}»?`, () => 'Unos minutos de estudio diario ayudan a recordar los procedimientos mejor que muchas horas en un solo día. Puedes seguir por la página que estabas leyendo.'],
      [(n, a, m) => `Un poco de ${m} también hoy`, () => 'La constancia te ayuda a preparar el examen. Retoma la lectura donde la dejaste y mañana te resultará más fácil seguir.'],
      [(n, a) => `Retoma «${a}», ${n}`, () => 'Volver a estudiar después de unos días de descanso cuesta menos de lo que parece. Releer la última página te ayudará a recordar los pasos y a seguir adelante.'],
      [(n, a, m) => `${n}, hoy es un buen día para estudiar ${m}`, (m, a) => `Cada día de estudio cuenta para preparar el examen. Hoy puedes retomar «${a}».`],
      [(n) => `${n}, sigue subiendo de nivel`, () => 'Cada minuto de estudio activo te da XP y te acerca al siguiente nivel. Dedica unos minutos hoy a seguir avanzando.'],
      [(n, a) => `Repaso de «${a}»`, () => 'Volver a un tema después de unos días ayuda a recordarlo durante más tiempo. Puedes continuar en la página que estabas leyendo.'],
      [(n, a) => `¿Unos minutos para «${a}», ${n}?`, () => 'Releer con calma una definición, junto con su ejemplo, ya es una buena sesión de estudio. Puedes empezar por el punto donde lo dejaste.'],
      [(n, a, m) => `${n}, ¿cómo vas con ${m}?`, (m, a) => `Después de la teoría de «${a}» encontrarás ejercicios resueltos del mismo tema, con todos los pasos escritos.`],
    ],
    generico: [
      [(n) => `¿Estudiamos diez minutos, ${n}?`, () => 'Estudiar un poco cada día te ayudará a recordar los ejercicios en el examen. Elige un tema y prueba una serie de preguntas cronometradas.'],
      [(n) => `${n}, hoy es un buen día para estudiar`, () => 'Cada día de estudio cuenta para preparar el examen. Hoy puedes empezar con una serie de preguntas cronometradas sobre el tema que prefieras.'],
      [(n) => `¿Repasamos un poco hoy, ${n}?`, () => 'La constancia te ayuda a preparar el examen. Para empezar bastan diez minutos de preguntas cronometradas.'],
      [(n) => `${n}, sigue subiendo de nivel`, () => 'Cada respuesta correcta en las preguntas cronometradas te da XP y te acerca al siguiente nivel. Una serie dura unos diez minutos.'],
      [(n) => `${n}, quince preguntas para empezar`, () => 'Una serie tiene quince preguntas y después de cada respuesta aparece la explicación, así que un error también sirve para repasar el procedimiento.'],
      [(n) => `¿Por qué tema empiezas, ${n}?`, () => 'Cada asignatura está dividida en capítulos y puedes empezar por el que estás viendo en clase. En cada capítulo encontrarás primero la teoría y después los ejercicios resueltos y las preguntas cronometradas.'],
      [(n) => `${n}, un ejercicio resuelto para hoy`, () => 'Los ejercicios resueltos muestran todos los pasos con su explicación. Los primeros de cada capítulo son gratuitos y con uno basta para retomar el ritmo.'],
      [(n) => `¿Unos minutos de estudio, ${n}?`, () => 'Volver a un tema después de unos días ayuda a recordarlo durante más tiempo. Puedes elegir el último que has visto en clase.'],
    ],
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

// Compone l'email per uno studente (r: riga di /promemoria-candidati).
export function componiPromemoria(r, catalogo, linkNo) {
  const l = r.lingua === 'es' ? 'es' : r.lingua === 'en' ? 'en' : 'it';
  const T = TESTI[l];
  const pref = l === 'it' ? '' : '/' + l;
  const nome = (r.nome || nomeDallEmail(r.email) || '').trim();
  // senza nome l'oggetto perde la virgola: «Dieci minuti di Analisi 1?»
  const pulisci = (o) => (nome ? o : o.replace(/^,\s*/, '').replace(/,\s*(?=\?|$)/, '').replace(/^\s*/, '')).replace(/^./, (c) => c.toUpperCase());
  const nomi = r.materia && r.argomento ? nomiArgomento(r.materia, r.argomento, l) : null;
  const conDomande = Boolean(nomi && (r.argomento === RIPASSO || (l === 'es'
    ? MATERIALI_ES[`${r.materia}/${r.argomento}`]?.domande : catalogo?.[r.materia]?.includes(r.argomento))));
  let oggetto, frase, apertura, link, tasto;
  if (nomi) {
    const elenco = conDomande ? T.domande : T.teoria;
    const [o, f] = elenco[(r.inviati || 0) % elenco.length];
    oggetto = pulisci(o(nome, nomi.titoloA, nomi.breveM));
    frase = f(nomi.breveM, nomi.titoloA);
    apertura = T.ultima(nomi.titoloA, nomi.titoloM);
    link = `${SITO}${pref}/${r.materia}/${r.argomento}${conDomande ? '/domande' : '/teoria'}`;
    tasto = T.riprendi;
  } else {
    const [o, f] = T.generico[(r.inviati || 0) % T.generico.length];
    oggetto = pulisci(o(nome));
    frase = f();
    apertura = T.nessuna;
    link = `${SITO}${pref}/`;
    tasto = T.scegli;
  }
  const st = livelloDa(r.exp || 0, l);
  const num = (x) => x.toLocaleString(l === 'es' ? 'es-ES' : l === 'en' ? 'en-US' : 'it-IT');
  const m = componiEmail({
    lingua: l, subject: oggetto, titolo: nomi ? T.riprendi : T.scegli, anteprima: apertura,
    categoria: l === 'es' ? 'Tu progreso en el estudio' : l === 'en' ? 'Your study progress' : 'Il tuo percorso di studio',
    righe: [T.saluto(nome), apertura, frase],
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

// Compone e invia (Resend, in blocchi da 100) le email per le righe date; registra gli invii e le toglie dalla coda.
async function inviaRighe(env, aDO, firmaToken, catalogo, righe, oggi) {
  const email = await Promise.all(righe.map(async (r) => {
    const token = await firmaToken(env, { scopo: 'promemoria', r: r.email, l: r.lingua });
    const linkNo = `${SITO}/promemoria/disattiva?t=${encodeURIComponent(token)}`;
    const m = componiPromemoria(r, catalogo, linkNo);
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
  const m = componiPromemoria(riga, catalogo, linkNo);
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
  const es = lingua === 'es';
  return `<!doctype html><html lang="${es ? 'es' : 'it'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${es ? 'Recordatorios de estudio' : 'Promemoria'}</title>
<style>body{margin:0;background:#faf8f2;color:#22302f;font-family:Georgia,serif;display:grid;place-items:center;min-height:100vh;padding:16px;box-sizing:border-box}div{max-width:30rem;text-align:center;line-height:1.6}a{color:#2f6f68}button{font:600 15px Arial,sans-serif;background:#2f6f68;color:#fff;border:0;border-radius:999px;padding:12px 22px;cursor:pointer}</style></head>
<body><div>${es ? (!ok
  ? '<p>Este enlace no es válido.</p>'
  : fatto
    ? '<p>Ya no recibirás recordatorios de estudio.</p>'
    : '<p>¿Quieres dejar de recibir recordatorios de estudio?</p><form method="post"><button type="submit">Desactivar los recordatorios</button></form>')
: !ok
  ? '<p>Il link non è valido.</p><p lang="en">This link is not valid.</p>'
  : fatto
    ? '<p>Non riceverai più i promemoria per studiare.</p><p lang="en">You will no longer receive study reminders.</p>'
    : '<p>Vuoi smettere di ricevere i promemoria per studiare?</p><p lang="en">Do you want to stop receiving study reminders?</p><form method="post"><button type="submit">Non ricevere più i promemoria · Stop reminders</button></form>'
}<p><a href="${es ? '/es/' : '/'}">ripetizionidianalisi.com</a></p></div></body></html>`;
};
