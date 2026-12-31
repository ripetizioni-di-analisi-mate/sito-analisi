// Solleciti di pagamento dal pannello dell'Aula (31/12/2026, richiesta di Carmine: «un avviso a tutti coloro che devono saldare
// tramite una mail o un messaggio su WhatsApp… sia individuale sia collettivo»; versione A scelta fra due).
//  - Email: parte dal sito a tutti quelli scelti, ognuna con nome, ore e importo dello studente; chi risponde scrive a Carmine.
//  - WhatsApp: il pannello apre una chat per volta con il messaggio già scritto, l'invio lo fa Carmine (l'invio automatico
//    richiede il servizio a pagamento di WhatsApp per le aziende).
//  - Un solo messaggio per studente, anche se deve saldare in più corsi. L'importo si rilegge dall'archivio al momento dell'invio.
import { componiEmail, inviaEmailResend } from './email.mjs';
import { INDIRIZZO_RISPOSTE } from './saluto-iscritti.mjs';

// Funzioni comuni al Worker e al pannello. Senza variabili esterne: il pannello le riceve come sorgente.
export function strumentiSolleciti() {
  const TESTO = 'Ciao {nome}, ti scrivo per le lezioni {lezioni}.\nIl saldo è di {importo}, per {ore}.\n'
    + 'Puoi vedere le lezioni svolte e pagare con la carta dalla tua area sul sito: {link}\n'
    + 'Se hai già pagato scrivimi, così aggiorno il registro.\nGrazie, Carmine';
  const SEGNAPOSTO = ['nome', 'lezioni', 'importo', 'ore', 'link'];
  const euro = (n) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n || 0);
  const unisci = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1]);
  // Righe del quadro (una per corso) → una voce per studente con un saldo.
  function voci(righe, corsi, origine) {
    const m = new Map();
    for (const r of righe) {
      if (!(r.daPagare > 0)) continue;
      const v = m.get(r.studente) || { studente: r.studente, nome: r.nome || '', cognome: r.cognome || '', email: r.email || '', telefono: r.telefono || '',
        importo: 0, ore: 0, prec: 0, righe: [] };
      v.importo = Math.round((v.importo + r.daPagare) * 100) / 100;
      v.ore += r.nonPagate || 0;
      v.prec += r.arretrate ? Math.max(0, (r.arretrate.richieste || 0) - (r.arretrate.n || 0)) : 0;
      v.righe.push(r);
      m.set(r.studente, v);
    }
    return [...m.values()].map((v) => {
      const lezioni = unisci(v.righe.map((r) => (r.tipo === 'gruppo' ? (/^gruppo/i.test(r.corsoNome || '') ? 'del ' : 'del gruppo ') + r.corsoNome : 'individuali' + (r.materia ? ' di ' + r.materia : ''))));
      const ore = [v.ore ? v.ore + (v.ore === 1 ? ' ora' : ' ore') + ' di lezione' : '', v.prec ? v.prec + (v.prec === 1 ? ' lezione precedente' : ' lezioni precedenti') : ''].filter(Boolean).join(' e ');
      // chi non ha ancora l'account sul sito riceve il suo link personale, con cui si iscrive e trova le sue lezioni
      const senza = v.righe.find((r) => !r.account && r.invito), co = senza && corsi.find((c) => c.id === senza.corso);
      const link = co && co.invito ? origine + '/aula/invito/' + co.invito + '?p=' + senza.invito : origine + '/account';
      const colori = v.righe.map((r) => r.colore);
      return { ...v, corsi: v.righe.map((r) => r.corso), lezioni, testoOre: ore || 'le lezioni svolte', link,
        colore: colori.includes('rosso') ? 'rosso' : colori.includes('giallo') ? 'giallo' : v.righe.every((r) => r.stato === 'uscito') ? 'uscito' : 'verde' };
    });
  }
  const riempi = (testo, v) => testo.replace(/\{(\w+)\}/g, (tutto, k) => ({ nome: v.nome, lezioni: v.lezioni, importo: euro(v.importo), ore: v.testoOre, link: v.link }[k] ?? tutto));
  function controlla(testo) {
    const t = String(testo || '').trim();
    if (t.length < 10) return 'Scrivi il messaggio.';
    if (t.length > 2000) return 'Il messaggio è troppo lungo.';
    const ignoto = [...t.matchAll(/\{([^{}]*)\}/g)].map((x) => x[1]).find((x) => !SEGNAPOSTO.includes(x));
    return ignoto === undefined ? '' : 'Il segnaposto {' + ignoto + '} non esiste. Puoi usare: ' + SEGNAPOSTO.map((x) => '{' + x + '}').join(', ') + '.';
  }
  return { TESTO, SEGNAPOSTO, voci, riempi, controlla };
}
export const SOL = strumentiSolleciti();

// ---------- archivio (chiamato da archivioAula) ----------
export function creaTabelleSolleciti(sql) {
  sql.exec('CREATE TABLE IF NOT EXISTS aula_solleciti (id TEXT PRIMARY KEY, studente TEXT, corsi TEXT, canale TEXT, importo REAL, creato TEXT)');
}
// Ultimo sollecito di ogni studente e testo usato l'ultima volta, per il quadro del pannello.
export function quadroSolleciti(o) {
  const ultimi = {};
  for (const r of o.righe('SELECT studente, canale, importo, MAX(creato) AS creato FROM aula_solleciti GROUP BY studente')) ultimi[r.studente] = { canale: r.canale, importo: r.importo, creato: r.creato };
  return { ultimi, testo: o.riga("SELECT valore FROM aula_impostazioni WHERE chiave = 'sollecito_testo'")?.valore || '' };
}
export function segnaSollecito(o, c, ora) {
  o.sql.exec('INSERT OR IGNORE INTO aula_solleciti (id, studente, corsi, canale, importo, creato) VALUES (?, ?, ?, ?, ?, ?)',
    c.id, c.studente, JSON.stringify(c.corsi || []), c.canale === 'whatsapp' ? 'whatsapp' : 'email', c.importo || 0, ora);
  return { ok: true };
}

// ---------- email ----------
// Il link diventa il tasto dell'email; la firma «Carmine» la aggiunge già il modello.
export function emailSollecito(testo, link) {
  const righe = testo.split(link).map((x, i, l) => (i < l.length - 1 ? x.replace(/[ \t:]+$/, '') + (/^\s*(\n|$)/.test(l[i + 1]) ? '.' : '') : x)).join('')
    .replace(/[\s,]*\bCarmine\b[.\s]*$/, '.').split(/\n+/).map((x) => x.trim()).filter((x) => x && x !== '.');
  return { ...componiEmail({ subject: 'Lezioni da saldare', categoria: 'Lezioni con Carmine', righe, pulsante: ['Apri la tua area', link] }),
    reply_to: 'Carmine Tornincasa <' + INDIRIZZO_RISPOSTE + '>' };
}

const MAX_VOCI = 10; // il pannello manda gli studenti a gruppi, così ogni richiesta dura pochi secondi
const attesa = (ms) => new Promise((ok) => setTimeout(ok, ms));

// c = { canale, testo, richiesta, voci: [{ studente, corsi }], collettivo }
export async function azioneSollecito(env, aDO, c, origine) {
  const canale = c.canale === 'whatsapp' ? 'whatsapp' : 'email';
  const chieste = (Array.isArray(c.voci) ? c.voci : []).slice(0, MAX_VOCI);
  const richiesta = String(c.richiesta || '');
  if (!chieste.length || !/^[\w-]{8,60}$/.test(richiesta)) return { errore: 'Richiesta non valida: ricarica la pagina.' };
  const testo = String(c.testo || '').trim();
  const errore = SOL.controlla(testo);
  if (errore) return { errore };
  const q = await aDO(env, '/aula-quadro', {});
  if (c.collettivo) await aDO(env, '/aula-impostazione', { chiave: 'sollecito_testo', valore: testo === SOL.TESTO ? null : testo });
  const esiti = [];
  for (const x of chieste) {
    const studente = String(x?.studente || ''), corsi = (Array.isArray(x?.corsi) ? x.corsi : []).map(String);
    const [v] = SOL.voci(q.righe.filter((r) => r.studente === studente && corsi.includes(r.corso)), q.corsi, origine);
    if (!v) { esiti.push({ studente, esito: 'saldato' }); continue; } // ha pagato nel frattempo: niente messaggio
    const id = `sollecito/${richiesta}/${studente}`;
    if (canale === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) { esiti.push({ studente, esito: 'senza-email' }); continue; }
      const m = emailSollecito(SOL.riempi(testo, v), v.link);
      let r = await inviaEmailResend(env, v.email, m, id, 'aula');
      if (r.stato === 429) { await attesa(1200); r = await inviaEmailResend(env, v.email, m, id, 'aula'); }
      if (!r.ok) { esiti.push({ studente, esito: 'errore' }); continue; }
    }
    await aDO(env, '/aula-sollecito-segna', { id, studente, corsi: v.corsi, canale, importo: v.importo });
    esiti.push({ studente, esito: 'ok' });
  }
  return { ok: true, esiti };
}
