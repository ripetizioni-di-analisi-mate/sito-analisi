// Vista «Carta» del radar. Le quote e le regole del corso rimangono in abilita.mjs.
import { calcolaAbilita, calcolaArgomenti, daAllenare, prossimoArgomento, haAttivita, vertice, daSempre, GIORNI_PIENI } from './abilita.mjs';

export const testi = {
  it: {
    voci: { teoria: 'Teoria', svolti: 'Esercizi svolti', dafare: 'Esercizi da fare', velocita: 'Velocità', precisione: 'Precisione', costanza: 'Costanza' },
    righe: { svolti: ['Esercizi', 'svolti'], dafare: ['Esercizi', 'da fare'] },
    abilita: 'Abilità', argomenti: 'Argomenti', tue: 'Le tue materie', menu: 'Cambia materia',
    bloccata: 'Materia da sbloccare', sblocca: 'Sblocca', apri: 'Apri', studia: 'Studia',
    comincia: 'Per cominciare', prossimo: 'Prossimo argomento', allena: 'Da allenare',
    completo: 'Hai completato il percorso', ripassa: 'Ripassa', quiz: 'Quiz a tempo',
    nessuno: 'Dati non ancora disponibili', chiudi: 'Chiudi il dettaglio',
    errore: 'Non è stato possibile caricare i progressi.', riprova: 'Riprova',
    media: 'Media dei progressi tra teoria, schede, esercizi e quiz disponibili.',
    // Frase aggiunta solo quando la forma della materia è scesa (giorni senza studio).
    sfuma: 'Il grafico si restringe nei giorni in cui non studi questa materia e torna ad allargarsi quando riprendi.',
    spiega: {
      teoria: (n, t) => `Hai aperto ${n} ${n === 1 ? 'capitolo' : 'capitoli'} di teoria su ${t}.`,
      svolti: (n, t) => `Hai consultato ${n} ${n === 1 ? 'scheda' : 'schede'} di esercizi svolti su ${t}.`,
      dafare: (n, t) => `Hai risolto ${n} ${n === 1 ? 'esercizio' : 'esercizi'} su ${t} con risposta verificata.`,
      velocita: (n, t, giorni, secondi) => t ? `Hai dato ${n} ${n === 1 ? 'risposta corretta' : 'risposte corrette'} su ${t} entro ${secondi} secondi.` : 'La velocità compare dopo la prima risposta corretta.',
      precisione: (n, t) => t ? `Nei quiz hai risposto correttamente a ${n} ${n === 1 ? 'domanda' : 'domande'} su ${t}.` : 'La precisione compare dopo la prima risposta a un quiz.',
      costanza: (n, t, giorni) => `Hai studiato ${n} ${n === 1 ? 'giorno' : 'giorni'} su ${giorni}. L’obiettivo è arrivare a ${t}.`,
    },
  },
  es: {
    voci: { teoria: 'Teoría', svolti: 'Ejercicios resueltos', dafare: 'Práctica', velocita: 'Rapidez', precisione: 'Precisión', costanza: 'Constancia' },
    righe: { svolti: ['Ejercicios', 'resueltos'] },
    abilita: 'Habilidades', argomenti: 'Temas', tue: 'Tus asignaturas', menu: 'Cambiar de asignatura',
    bloccata: 'Asignatura bloqueada', sblocca: 'Desbloquear', apri: 'Abrir', studia: 'Estudiar',
    comincia: 'Para empezar', prossimo: 'Siguiente tema', allena: 'Para practicar',
    completo: 'Has completado el curso', ripassa: 'Repasar', quiz: 'Preguntas cronometradas',
    nessuno: 'Todavía no hay datos', chiudi: 'Cerrar detalles',
    errore: 'No se ha podido cargar tu progreso.', riprova: 'Volver a intentarlo',
    media: 'Promedio de tu progreso en los apartados disponibles de teoría, ejercicios resueltos, ejercicios para practicar y preguntas.',
    sfuma: 'El área del gráfico disminuye los días que no estudias esta asignatura y vuelve a crecer cuando retomas el estudio.',
    spiega: {
      teoria: (n, t) => `Has abierto ${n} de ${t} capítulos de teoría.`,
      svolti: (n, t) => `Has consultado ${n} de ${t} fichas de ejercicios resueltos.`,
      dafare: (n, t) => `Has resuelto ${n} de ${t} ejercicios con comprobación de la respuesta.`,
      velocita: (n, t, giorni, secondi) => t ? `De tus ${t} respuestas correctas, has dado ${n} en un máximo de ${secondi} segundos.` : 'Verás tu rapidez después de la primera respuesta correcta.',
      precisione: (n, t) => t ? `Has acertado ${n} de ${t} preguntas.` : 'Verás tu precisión después de responder a la primera pregunta.',
      costanza: (n, t, giorni) => `Has estudiado ${n} de los últimos ${giorni} días. Tu objetivo es llegar a ${t}.`,
    },
  },
  de: {
    voci: { teoria: 'Theorie', svolti: 'Gelöste Aufgaben', dafare: 'Übungen', velocita: 'Tempo', precisione: 'Präzision', costanza: 'Konstanz' },
    righe: { svolti: ['Gelöste', 'Aufgaben'] },
    abilita: 'Kompetenzen', argomenti: 'Themen', tue: 'Deine Fächer', menu: 'Fach wechseln',
    bloccata: 'Fach noch gesperrt', sblocca: 'Freischalten', apri: 'Öffnen', studia: 'Lernen',
    comincia: 'Zum Einstieg', prossimo: 'Nächstes Thema', allena: 'Zum Üben',
    completo: 'Du hast den Kurs abgeschlossen', ripassa: 'Wiederholen', quiz: 'Fragen auf Zeit',
    nessuno: 'Noch keine Daten', chiudi: 'Details schließen',
    errore: 'Dein Lernfortschritt konnte nicht geladen werden.', riprova: 'Erneut versuchen',
    media: 'Durchschnittlicher Fortschritt in den verfügbaren Bereichen Theorie, gelöste Aufgaben, Übungen und Fragen auf Zeit.',
    sfuma: 'An Tagen, an denen du dieses Fach nicht lernst, wird die Fläche im Diagramm kleiner. Sobald du weiterlernst, wächst sie wieder.',
    spiega: {
      teoria: (n, t) => `Du hast ${n} von ${t} ${t === 1 ? 'Theoriekapitel' : 'Theoriekapiteln'} geöffnet.`,
      svolti: (n, t) => `Du hast ${n} von ${t} ${t === 1 ? 'Aufgabenblatt' : 'Aufgabenblättern'} mit Lösungen angesehen.`,
      dafare: (n, t) => `Du hast ${n} von ${t} ${t === 1 ? 'Aufgabe' : 'Aufgaben'} mit automatischer Antwortprüfung gelöst.`,
      velocita: (n, t, giorni, secondi) => t ? `Du hast ${n} von ${t} richtigen Antworten innerhalb von ${secondi} Sekunden gegeben.` : 'Das Tempo wird nach deiner ersten richtigen Antwort angezeigt.',
      precisione: (n, t) => t ? `Du hast ${n} von ${t} ${t === 1 ? 'Frage' : 'Fragen'} richtig beantwortet.` : 'Die Präzision wird nach deiner ersten Antwort angezeigt.',
      costanza: (n, t, giorni) => `Du hast an ${n} der letzten ${giorni} Tage gelernt. Dein Ziel sind ${t} Tage.`,
    },
  },
  fr: {
    voci: { teoria: "Théorie", svolti: "Exercices corrigés", dafare: "Exercices", velocita: "Rapidité", precisione: "Précision", costanza: "Régularité" },
    righe: { svolti: ["Exercices", "corrigés"] },
    abilita: "Compétences", argomenti: "Chapitres", tue: "Tes matières", menu: "Changer de matière",
    bloccata: "Matière verrouillée", sblocca: "Débloquer", apri: "Ouvrir", studia: "Étudier",
    comincia: "Commencer", prossimo: "Chapitre suivant", allena: "S’entraîner",
    completo: "Tu as terminé ce cours", ripassa: "Réviser", quiz: "Quiz chronométré",
    nessuno: "Pas encore de données", chiudi: "Fermer les détails",
    errore: "Impossible de charger ta progression.", riprova: "Réessayer",
    media: "Progression moyenne pour la théorie, les exercices corrigés, les exercices à faire et les quiz disponibles.",
    sfuma: "L’hexagone rétrécit les jours où tu n’étudies pas cette matière. Il s’agrandit quand tu reprends tes révisions.",
    spiega: {
      teoria: (n, t) => `Tu as ouvert ${n} chapitre${n > 1 ? 's' : ''} de théorie sur ${t}.`,
      svolti: (n, t) => `Tu as consulté ${n} fiche${n > 1 ? 's' : ''} d’exercices corrigés sur ${t}.`,
      dafare: (n, t) => `Tu as résolu ${n} exercice${n > 1 ? 's' : ''} sur ${t} avec vérification de la réponse.`,
      velocita: (n, t, giorni, secondi) => t === 1 ? `Tu as donné ta première bonne réponse en ${n ? `${secondi} secondes ou moins` : `plus de ${secondi} secondes`}.` : t ? `Sur tes ${t} bonnes réponses, tu en as donné ${n} en ${secondi} secondes ou moins.` : 'Ta rapidité apparaîtra après ta première bonne réponse.',
      precisione: (n, t) => t ? `Tu as répondu correctement à ${n} question${n > 1 ? 's' : ''} sur ${t}.` : 'Ta précision apparaîtra après ta première réponse à un quiz.',
      costanza: (n, t, giorni) => `Tu as étudié ${n} jour${n > 1 ? 's' : ''} sur les ${giorni} derniers jours. Ton objectif est de ${t} jours.`,
    },
  },
  en: {
    voci: { teoria: 'Theory', svolti: 'Worked examples', dafare: 'Exercises', velocita: 'Speed', precisione: 'Accuracy', costanza: 'Consistency' },
    righe: { svolti: ['Worked', 'examples'] },
    abilita: 'Skills', argomenti: 'Topics', tue: 'Your courses', menu: 'Change course',
    bloccata: 'Locked course', sblocca: 'Unlock', apri: 'Open', studia: 'Study',
    comincia: 'Get started', prossimo: 'Next topic', allena: 'To practise',
    completo: 'You’ve completed the course', ripassa: 'Review', quiz: 'Timed quiz',
    nessuno: 'No data yet', chiudi: 'Close details',
    errore: 'Couldn’t load your progress.', riprova: 'Try again',
    media: 'Average progress across the available theory, worked examples, exercises and quizzes.',
    sfuma: 'The chart shrinks on the days you don’t study this subject and grows back when you start again.',
    spiega: {
      teoria: (n, t) => `You’ve opened ${n} of ${t} theory ${t === 1 ? 'chapter' : 'chapters'}.`,
      svolti: (n, t) => `You’ve viewed ${n} of ${t} worked example ${t === 1 ? 'sheet' : 'sheets'}.`,
      dafare: (n, t) => `You’ve solved ${n} of ${t} ${t === 1 ? 'exercise' : 'exercises'} with a verified answer.`,
      velocita: (n, t, giorni, secondi) => t ? `You gave ${n} of your ${t} correct ${t === 1 ? 'answer' : 'answers'} within ${secondi} seconds.` : 'Speed will appear after your first correct answer.',
      precisione: (n, t) => t ? `You answered ${n} of ${t} quiz ${t === 1 ? 'question' : 'questions'} correctly.` : 'Accuracy will appear after your first quiz answer.',
      costanza: (n, t, giorni) => `You studied on ${n} of the last ${giorni} days. Your goal is ${t}.`,
    },
  },
};

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const percentuale = (v) => v == null ? '—' : v > 0 && v < .01 ? '<1%' : v < 1 && v > .99 ? '>99%' : Math.round(v * 100) + '%';

function abilita(materia, fatti, t, giorni, secondi) {
  const somma = (k) => materia.a.reduce((n, a) => n + (a[k] || 0), 0);
  const totali = { teoria: somma('t'), svolti: somma('sv'), dafare: somma('ve'),
    velocita: fatti?.corrette || 0, precisione: fatti?.risposte || 0, costanza: GIORNI_PIENI };
  // I numeri delle frasi sono i conteggi da sempre; la percentuale è quella di oggi, con la forma della materia.
  const pieni = Object.fromEntries(calcolaAbilita(materia, daSempre(fatti)).map((v) => [v.chiave, v.valore]));
  return calcolaAbilita(materia, fatti).map(({ chiave, valore }) => {
    const totale = totali[chiave];
    // Un quiz mai tentato e una risposta sbagliata non sono lo stesso dato.
    const numero = chiave === 'costanza' ? fatti?.giorni || 0 : Math.round(pieni[chiave] * totale);
    const sceso = valore < pieni[chiave] - .005 ? ' ' + t.sfuma : '';
    return { chiave, nome: t.voci[chiave], righe: t.righe[chiave] || [t.voci[chiave]],
      valore: totale ? valore : null, dettaglio: t.spiega[chiave](numero, totale, giorni, secondi) + sceso };
  });
}

// Prima un capitolo già avviato. La prima scheda si apre direttamente solo se esiste.
function destinazione(materia, fatti, capitoli, chiave, pref) {
  const base = pref + '/' + materia.s;
  const sezioni = { teoria: ['t', 'teoria', 'teoria'], svolti: ['sv', 'schede', 'esercizi-svolti'],
    dafare: ['ve', 'esercizi', 'esercizi'], velocita: ['d', 'domande', 'domande'], precisione: ['d', 'domande', 'domande'] };
  if (!sezioni[chiave]) return base;
  const [totale, campo, sezione] = sezioni[chiave];
  const iniziati = new Set(capitoli.filter((c) => c.valore > 0 && c.valore < 1).map((c) => c.chiave));
  const disponibili = materia.a.filter((a) => a.t && a[totale]);
  const numero = (a) => Number(fatti?.argomenti?.[a.s]?.[campo] || 0);
  const daFare = disponibili.filter((a) => numero(a) < a[totale]);
  const inCorso = daFare.filter((a) => iniziati.has(a.s));
  // Se lo studente ha già letto la teoria, proponi la prima attività ancora da aprire.
  const primaScheda = chiave === 'svolti' && inCorso.find((a) => fatti?.argomenti?.[a.s]?.teoria && numero(a) === 0);
  const a = primaScheda || inCorso[0] || daFare[0] || disponibili[0];
  if (!a) return base;
  const lingua = sezione === 'domande' ? materia.pd ?? pref : pref;
  const prima = chiave === 'svolti' && a.prima && !numero(a);
  return `${lingua}/${materia.s}/${a.s}/${sezione}${prima ? '/1' : ''}`;
}

export function modelloCarta({ materia, fatti, lingua, scheda, scelta, bloccata, giorni, secondi }) {
  const t = testi[lingua];
  const pref = lingua === 'it' ? '' : '/' + lingua;
  const base = pref + '/' + materia.s;
  const arg = scheda === 'argomenti';
  const capitoli = calcolaArgomenti(materia, fatti);
  const voci = arg ? capitoli : abilita(materia, fatti, t, giorni, secondi);
  const selezione = bloccata ? null : voci.find((v) => v.chiave === scelta);
  const corso = materia.breve || materia.t;
  const dati = { t, voci, arg, corso: materia.t, bloccata, selezione, link: t.apri, href: base, simbolo: 'bersaglio' };
  if (bloccata) return { ...dati, alto: t.bloccata, titolo: corso, simbolo: 'lucchetto', href: base + '/sblocca', link: t.sblocca };
  const per = (k) => destinazione(materia, fatti, capitoli, k, pref);
  if (selezione) {
    const pieno = arg ? calcolaArgomenti(materia, daSempre(fatti)).find((v) => v.chiave === scelta)?.valore : 0;
    const media = t.media + (arg && selezione.valore < pieno - .005 ? ' ' + t.sfuma : '');
    return { ...dati, titolo: selezione.nome + ' · ' + percentuale(selezione.valore),
      dettaglio: arg ? media : selezione.dettaglio, href: arg ? base + '/' + scelta + '/teoria' : per(scelta) };
  }

  const nuovo = !haAttivita(fatti);
  const prossimo = prossimoArgomento(materia, fatti, pref);
  if (nuovo || (arg && prossimo)) return { ...dati, alto: nuovo ? t.comincia : t.prossimo, simbolo: 'libro',
    titolo: prossimo?.nome || corso, link: t.studia, href: prossimo?.href || base };
  const debole = daAllenare(materia, fatti, pref);
  if (!debole || (capitoli.length && !prossimo)) return { ...dati, alto: t.completo, titolo: corso, simbolo: 'fatto', link: t.ripassa };
  const voce = voci.find((v) => v.chiave === debole.chiave);
  if (voce?.valore == null) return { ...dati, alto: t.comincia, titolo: t.quiz, href: debole.href };
  return { ...dati, alto: t.allena, titolo: voce.nome, debole: voce.chiave, href: per(voce.chiave) };
}

const simboli = {
  bersaglio: '<circle cx="12" cy="12" r="8.1"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r=".95" fill="currentColor"/>',
  lucchetto: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  libro: '<path d="M3 5q5-2 9 1q4-3 9-1v14q-5-2-9 1q-4-3-9-1zM12 6v14"/>',
  fatto: '<path d="m5 12 4 4L19 6"/>',
  chiudi: '<path d="M6 6l12 12M6 18 18 6"/>',
  menu: '<path d="m6 9 6 6 6-6"/>',
};
export const icona = (nome) => `<svg class="rs-icona" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${simboli[nome]}</svg>`;

const arrotonda = (x) => Math.round(x * 100) / 100;
const xy = (p) => p.map(arrotonda).join(',');
const interpola = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f);
const cerchio = ([x, y], r, fondo, attr = '') => `<circle cx="${arrotonda(x)}" cy="${arrotonda(y)}" r="${arrotonda(r)}" fill="${fondo}" ${attr}/>`;
const linea = (a, b, colore, spessore, attr = '') => `<path d="M${xy(a)}L${xy(b)}" fill="none" stroke="${colore}" stroke-width="${spessore}" ${attr}/>`;
const poligono = (punti, fondo, attr = '') => `<polygon points="${punti.map(xy).join(' ')}" fill="${fondo}" ${attr}/>`;

function etichetta(v, i, punta, colore, attivo) {
  const verticale = i === 0 || i === 3;
  const x = verticale ? 180 : i < 3 ? 318 : 42;
  const y = verticale ? (i === 0 ? 28 : 300) : punta[1];
  const doppia = v.righe.length === 2;
  const h = doppia ? 63 : 48;
  const w = verticale ? 100 : 82;
  const numeroY = i === 0 ? y + 18 : y - (doppia ? 8 : 1);
  const nomeY = i === 0 ? y - 7 : y + (doppia ? 10 : 17);
  const valore = esc(percentuale(v.valore)).replace(/%$/, '<tspan font-size="16.8" dx=".75">%</tspan>');
  const nomi = v.righe.map((s, j) => `<text x="${x}" y="${arrotonda(nomeY + j * 15.2)}" fill="${attivo ? colore : '#314345'}" font-size="${s.length > 10 ? 14.1 : 15.5}" font-weight="600">${esc(s)}</text>`);
  return `<rect class="hx-hover" x="${x - w / 2}" y="${arrotonda(y - h / 2)}" width="${w}" height="${h}" rx="8" fill="${colore}" fill-opacity="${attivo ? .085 : 0}" stroke="${attivo ? colore : 'transparent'}" stroke-width=".9"/>
    <text class="hx-num" x="${x}" y="${arrotonda(numeroY)}" fill="${v.valore == null ? '#5c6767' : colore}" font-size="24.7" font-weight="600" letter-spacing="-.65">${valore}</text>${nomi.join('')}`;
}

function grafico({ voci, corso, arg, debole, selezione, bloccata, t }) {
  const n = voci.length;
  if (n < 3) return '';
  const esagono = !arg && n === 6;
  const centro = [180, 164];
  const punto = (i, f) => vertice(i, n, f * (esagono ? 104 : 116), ...centro);
  const punte = voci.map((_, i) => punto(i, 1));
  const punti = voci.map((v, i) => punto(i, v.valore ?? 0));
  const positivi = voci.map((v, i) => i).filter((i) => voci[i].valore > 0);
  const piccoli = positivi.length > 0 && positivi.every((i) => voci[i].valore < .24);
  const attivo = (i) => voci[i].chiave === selezione?.chiave;
  const evidenza = (i) => voci[i].chiave === (selezione?.chiave || debole);
  const accento = '#a8692e';
  const limite = '#b9c6bf';
  // Griglia essenziale (22/12/2026, scelta di Carmine): fondo pieno, due anelli interni a un terzo e due terzi,
  // niente tacche lungo i lati, un pallino tondo a ogni vertice.
  let griglia = poligono(punte, '#f7f7f3');
  for (const f of [1 / 3, 2 / 3, 1]) {
    griglia += poligono(voci.map((_, i) => punto(i, f)), 'none',
      `stroke="${f === 1 ? limite : '#c9d3cc'}" stroke-width="${f === 1 ? 1.2 : .8}" stroke-linejoin="round"`);
  }
  punte.forEach((p, i) => {
    griglia += linea(centro, p, attivo(i) ? accento : '#c9d3cc', attivo(i) ? 1.9 : .8,
      voci[i].valore == null ? 'stroke-dasharray="3.3 3.3"' : '');
    griglia += cerchio(p, 2.4, '#b0703c');
    if (voci[i].valore > 0 && (attivo(i) || piccoli)) griglia += linea(centro, punti[i], attivo(i) ? accento : '#136465', 1.6);
  });

  // Evita di disegnare dati mancanti come zeri e di sovrapporre i punti vicini al centro.
  const misurati = punti.filter((_, i) => voci[i].valore != null);
  let forma = positivi.length ? poligono(misurati, '#1f6a70',
    `fill-opacity=".12" stroke="#1f6a70" stroke-width="${piccoli ? 1.1 : 1.3}" stroke-linejoin="round"`) : cerchio(centro, 2, limite);
  for (const i of positivi) {
    const p = punti[i];
    const dist = (q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const d = Math.min(dist(centro), ...positivi.filter((k) => k !== i).map((k) => dist(punti[k])));
    const r = Math.min(d * .35, piccoli ? 2 : 2.8);
    if (r < 1.35) continue;
    if (evidenza(i)) {
      forma += cerchio(p, r * 2.45, accento, 'opacity="0.18"');
      if (!piccoli) forma += cerchio(p, r * 1.94, 'none', `stroke="${accento}" stroke-width=".92" opacity=".62"`);
      forma += cerchio(p, r, accento, 'stroke="#fffdf7" stroke-width="1.1"');
    } else forma += cerchio(p, r, '#faf8f3', 'stroke="#1f6a70" stroke-width="1.3"');
  }

  const controlli = voci.map((v, i) => {
    const p = punte[i];
    const colore = evidenza(i) ? accento : '#104b4d';
    const meta = (k) => interpola(p, punte[(i + n + k) % n], .5);
    const settore = poligono([centro, meta(-1), p, meta(1)], 'transparent');
    const q = punto(i, 1.2);
    const label = esagono ? etichetta(v, i, p, colore, attivo(i)) :
      cerchio(q, 16, 'transparent', 'class="hx-hover"') +
      cerchio(q, 11, attivo(i) ? '#164f52' : '#fffdf8', `stroke="${limite}" stroke-width="1"`) +
      `<text x="${arrotonda(q[0])}" y="${arrotonda(q[1] + 4.9)}" font-size="14.6" font-weight="700" fill="${attivo(i) ? '#fffef6' : colore}">${i + 1}</text>`;
    const nome = (esagono ? '' : (i + 1) + ', ') + v.nome + ' ' + (v.valore == null ? t.nessuno : percentuale(v.valore));
    const azioni = bloccata ? 'aria-hidden="true"' :
      `role="button" aria-label="${esc(nome)}" tabindex="0" aria-pressed="${attivo(i)}" data-rs-indice="${esc(v.chiave)}"`;
    return `<g class="hx-click" ${azioni}><title>${esc(v.dettaglio || nome)}</title>${settore}${label}</g>`;
  }).join('');
  return `<svg class="hx-grafico" viewBox="0 0 360 328" role="group" aria-label="${esc((arg ? t.argomenti : t.abilita) + ' · ' + corso)}" text-anchor="middle" xmlns="http://www.w3.org/2000/svg">
    ${griglia}<g class="hx-forma">${forma}</g>${controlli}</svg>`;
}

export function carta(opzioni) {
  const dati = modelloCarta(opzioni);
  const { t, voci, arg, bloccata, selezione, titolo, alto, dettaglio, link, href, simbolo } = dati;
  const legenda = !arg && voci.length === 6 ? '' : voci.map((v, i) =>
    `<button type="button" class="hx-voce" data-rs-indice="${esc(v.chiave)}" aria-pressed="${v.chiave === selezione?.chiave}" ${bloccata ? 'disabled' : ''}><span>${i + 1}</span>${esc(v.nome)}<b>${esc(percentuale(v.valore))}</b></button>`).join('');
  const segno = selezione
    ? `<button type="button" class="hx-chiudi" data-rs-indice="" aria-label="${esc(t.chiudi)}">${icona('chiudi')}</button>`
    : `<span class="hx-segno">${icona(simbolo)}</span>`;
  return `${grafico(dati)}
    <div class="hx-piede" aria-live="polite" aria-atomic="true">
      ${segno}<div class="hx-sintesi">${alto ? `<span>${esc(alto)}</span>` : ''}<strong>${esc(titolo)}</strong>${dettaglio ? `<span>${esc(dettaglio)}</span>` : ''}</div>
      <a class="hx-apri" href="${esc(href)}" aria-label="${esc(link + ' · ' + titolo)}">${esc(link)}</a>
    </div>${legenda ? `<div class="hx-legenda">${legenda}</div>` : ''}`;
}
