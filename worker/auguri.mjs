// Auguri per le feste (richiesta di Carmine del 01/01/2027: un'email per tutti gli iscritti, automatica, per tutte le
// festività). Calendario, testi e composizione. Frequenza e testi si cambiano dalla dashboard (worker/email-regole.mjs);
// l'invio a blocchi, automatico e con «Manda ora», sta in worker/email-ora.mjs. Alla nascita il flusso è in pausa.
// L'email contiene solo gli auguri: niente offerte né inviti all'acquisto.
import { componiEmail, SITO_EMAIL } from './email.mjs';

export const TIPO_AUGURI = 'auguri';
const SALUTI = { it: 'Ciao {nome},', en: 'Hi {nome},', es: 'Hola, {nome}:', fr: 'Bonjour {nome},', de: 'Hallo {nome},' };
const testo = (lingua, oggetto, ...righe) => ({ oggetto, testo: [SALUTI[lingua], ...righe].join('\n\n') });

// Le feste italiane esistono solo in italiano; Capodanno, Pasqua e Natale anche in inglese, spagnolo, francese e tedesco.
export const TESTI_AUGURI = {
  it: {
    capodanno: testo('it', 'Buon {anno}, {nome}!',
      'ti scrivo solo per farti gli auguri di buon anno.',
      'Ti auguro un {anno} sereno. Se nei prossimi mesi hai un esame o una verifica, ti auguro di arrivarci con calma e con le idee chiare.',
      'Grazie per la fiducia di questi mesi. Oggi goditi la festa, gli esercizi possono aspettare fino a domani.'),
    epifania: testo('it', 'Buona Epifania, {nome}!',
      'ti auguro una buona Epifania.',
      'Le feste finiscono oggi e da domani si riprende a studiare. Ti auguro una ripresa tranquilla e, se hai un esame a gennaio, in bocca al lupo.'),
    pasqua: testo('it', 'Buona Pasqua, {nome}!',
      'ti auguro una buona Pasqua, a te e alla tua famiglia.',
      'Spero che in questi giorni tu riesca a riposarti un po’ e a stare con le persone a cui vuoi bene.'),
    liberazione: testo('it', 'Buon 25 aprile, {nome}!',
      'ti auguro una buona festa della Liberazione e una giornata di riposo dallo studio.'),
    lavoro: testo('it', 'Buon primo maggio, {nome}!',
      'ti auguro un buon primo maggio.',
      'Anche studiare è un lavoro, quindi oggi è anche la tua festa. Goditi la giornata.'),
    repubblica: testo('it', 'Buon 2 giugno, {nome}!',
      'ti auguro una buona festa della Repubblica.',
      'Giugno è un mese di esami per molti di voi. Oggi prenditi una pausa e, per le prossime prove, in bocca al lupo.'),
    ferragosto: testo('it', 'Buon Ferragosto, {nome}!',
      'ti auguro un buon Ferragosto, al mare, in montagna o a casa.',
      'Se a settembre hai un esame, oggi puoi lasciare i libri chiusi senza sensi di colpa. Si riprende domani.'),
    natale: testo('it', 'Buon Natale, {nome}!',
      'ti auguro un buon Natale, a te e alla tua famiglia.',
      'Grazie per la fiducia di quest’anno. Spero che in questi giorni tu riesca a riposarti e a stare con le persone a cui vuoi bene.'),
  },
  en: {
    capodanno: testo('en', 'Happy {anno}, {nome}!',
      'I am writing just to wish you a happy new year.',
      'I hope {anno} is a good year for you. If you have an exam in the next few months, I hope you get there calm and well prepared.',
      'Thank you for your trust over these past months. Enjoy the holiday, the exercises can wait until tomorrow.'),
    pasqua: testo('en', 'Happy Easter, {nome}!',
      'I wish you and your family a happy Easter.',
      'I hope you get some rest and spend time with the people you love.'),
    natale: testo('en', 'Merry Christmas, {nome}!',
      'I wish you and your family a merry Christmas.',
      'Thank you for your trust this year. I hope you get some rest and spend time with the people you love.'),
  },
  fr: {
    capodanno: testo('fr', 'Bonne année {anno}, {nome} !',
      'Je t’écris simplement pour te souhaiter une très bonne année.',
      'Je te souhaite une belle année {anno}. Si tu as un examen ou un contrôle dans les mois à venir, j’espère que tu pourras t’y préparer et l’aborder sereinement.',
      'Merci pour ta confiance ces derniers mois. Profite de cette journée, les exercices peuvent attendre demain.'),
    pasqua: testo('fr', 'Joyeuses Pâques, {nome} !',
      'Je te souhaite de joyeuses Pâques, à toi et à ta famille.',
      'J’espère que tu pourras te reposer et passer du temps avec tes proches.'),
    natale: testo('fr', 'Joyeux Noël, {nome} !',
      'Je te souhaite un joyeux Noël, à toi et à ta famille.',
      'Merci pour ta confiance cette année. J’espère que tu pourras te reposer et profiter de tes proches.'),
  },
  de: {
    capodanno: testo('de', 'Frohes neues Jahr {anno}, {nome}!',
      'ich möchte dir heute einfach ein frohes neues Jahr wünschen.',
      'Ich wünsche dir ein schönes Jahr {anno}. Falls in den nächsten Monaten eine Prüfung oder Klassenarbeit ansteht, hoffe ich, dass du sie in Ruhe und gut vorbereitet angehen kannst.',
      'Danke für dein Vertrauen in den letzten Monaten. Genieß den Feiertag. Die Aufgaben können bis morgen warten.'),
    pasqua: testo('de', 'Frohe Ostern, {nome}!',
      'ich wünsche dir und deiner Familie frohe Ostern.',
      'Ich hoffe, dass du dich in diesen Tagen etwas erholen und Zeit mit deinen Lieben verbringen kannst.'),
    natale: testo('de', 'Frohe Weihnachten, {nome}!',
      'ich wünsche dir und deiner Familie frohe Weihnachten.',
      'Danke für dein Vertrauen in diesem Jahr. Ich hoffe, du kannst dich etwas erholen und Zeit mit deinen Lieben verbringen.'),
  },
  es: {
    capodanno: testo('es', '¡Feliz {anno}, {nome}!',
      'Te escribo solo para desearte un feliz año nuevo.',
      'Espero que {anno} sea un buen año para ti. Si tienes algún examen en los próximos meses, te deseo que llegues con calma y con las ideas claras.',
      'Gracias por tu confianza en estos meses. Hoy disfruta de la fiesta, los ejercicios pueden esperar hasta mañana.'),
    pasqua: testo('es', '¡Feliz Pascua, {nome}!',
      'Te deseo una feliz Pascua, a ti y a tu familia.',
      'Espero que estos días puedas descansar un poco y estar con las personas que quieres.'),
    natale: testo('es', '¡Feliz Navidad, {nome}!',
      'Te deseo una feliz Navidad, a ti y a tu familia.',
      'Gracias por tu confianza este año. Espero que estos días puedas descansar y estar con las personas que quieres.'),
  },
};
export const FESTE = Object.keys(TESTI_AUGURI.it);
export const linguaDi = (l) => (Object.hasOwn(TESTI_AUGURI, l || '') ? l : 'it');
// Lingue in cui esiste una festa: le altre lingue quel giorno non ricevono nulla.
export const lingueFesta = (festa) => Object.keys(TESTI_AUGURI).filter((l) => Object.hasOwn(TESTI_AUGURI[l], festa));

// ---------- calendario (ora italiana) ----------
const FISSE = { capodanno: [1, 1], epifania: [1, 6], liberazione: [4, 25], lavoro: [5, 1], repubblica: [6, 2], ferragosto: [8, 15], natale: [12, 25] };
// Domenica di Pasqua, calendario gregoriano (algoritmo di Meeus, Jones e Butcher).
export function pasqua(anno) {
  const a = anno % 19, b = Math.floor(anno / 100), c = anno % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return [Math.floor(n / 31), n % 31 + 1];
}
const parti = new Intl.DateTimeFormat('en-GB', { year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Rome' });
export function dataRoma(t) {
  const p = Object.fromEntries(parti.formatToParts(t).map((x) => [x.type, Number(x.value)]));
  return { anno: p.year, mese: p.month, giorno: p.day, ora: p.hour };
}
export const dataFesta = (festa, anno) => (festa === 'pasqua' ? pasqua(anno) : FISSE[festa]);
// La festa di oggi fra quelle accese, oppure null.
export function festaDiOggi(t, accese = FESTE) {
  const { anno, mese, giorno } = dataRoma(t);
  const festa = FESTE.find((f) => accese.includes(f) && dataFesta(f, anno).join() === [mese, giorno].join());
  return festa ? { festa, anno, chiave: `${anno}/${festa}` } : null;
}
// «Manda ora»: l'occasione più vicina a oggi (così gli auguri si possono mandare anche qualche giorno prima o dopo).
export function occasione(festa, t) {
  const { anno, mese, giorno } = dataRoma(t), oggi = Date.UTC(anno, mese - 1, giorno);
  const distanza = (a) => { const [m, g] = dataFesta(festa, a); return Math.abs(Date.UTC(a, m - 1, g) - oggi); };
  const vicino = [anno - 1, anno, anno + 1].sort((x, y) => distanza(x) - distanza(y))[0];
  return { festa, anno: vicino, chiave: `${vicino}/${festa}`, distanza: distanza(vicino) };
}
export const festaVicina = (t) => FESTE.map((f) => occasione(f, t)).sort((x, y) => x.distanza - y.distanza)[0].festa;
export function daChiave(chiave) {
  const [anno, festa] = String(chiave || '').split('/');
  return FESTE.includes(festa) && Number(anno) ? { anno: Number(anno), festa, chiave } : null;
}

// ---------- email ----------
const MOTIVO = {
  fr: ['Tu reçois cet e-mail parce que tu as créé un compte sur ripetizionidianalisi.com.', 'Ne plus recevoir ce type d’e-mail'],
  de: ['Du erhältst diese E-Mail, weil du ein Konto auf ripetizionidianalisi.com erstellt hast.', 'Keine weiteren E-Mails dieser Art erhalten'],
  it: ['Ricevi questa email perché hai creato un account su ripetizionidianalisi.com.', 'Non ricevere altre email come questa'],
  en: ['You are receiving this email because you created an account on ripetizionidianalisi.com.', 'Stop receiving emails like this'],
  es: ['Recibes este correo porque creaste una cuenta en ripetizionidianalisi.com.', 'No recibir más correos como este'],
};
// strumenti = { paragrafi, riempi } di worker/email-regole.mjs; testi = testi salvati dalla dashboard.
export function componiAuguri(u, { festa, anno }, linkNo, testi, { paragrafi, riempi }) {
  const lingua = linguaDi(u?.lingua), scelto = testi?.[`${TIPO_AUGURI}/${lingua}/${festa}`] || TESTI_AUGURI[lingua][festa];
  if (!scelto) return null;
  const dati = { nome: (u?.nome || '').trim().split(/\s+/)[0], anno: String(anno) };
  const subject = riempi(scelto.oggetto, dati), righe = paragrafi(scelto.testo, dati);
  return componiEmail({
    lingua, subject, titolo: subject, anteprima: righe[1] || righe[0], righe, firma: 'Carmine',
    motivo: MOTIVO[lingua][0], disattiva: [MOTIVO[lingua][1], linkNo || SITO_EMAIL + (lingua === 'fr' ? '/fr' : '') + '/account#impostazioni'],
  });
}
