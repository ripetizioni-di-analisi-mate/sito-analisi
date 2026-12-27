// Anteprima dell'Orario nel pannello vero dell'Aula, senza il sito: il quadro viene dal vero archivio dell'Aula
// (SQLite in memoria, studenti inventati) e le azioni dell'Orario sono simulate nel browser.
//   node genera.mjs <repository> <cartella di uscita>
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(process.argv[2]), out = resolve(process.argv[3]);
const temp = mkdtempSync(join(tmpdir(), 'orario-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * as A from ${JSON.stringify(join(root, 'worker/aula.mjs'))};\nexport * as P from ${JSON.stringify(join(root, 'worker/aula-pannello.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { A, P } = await import(pathToFileURL(bundle));

const db = new DatabaseSync(':memory:');
const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
  const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
A.creaTabelleAula(sql);
const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
const giorno = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

// Studenti inventati: nessuno è uno studente vero.
const INDIVIDUALI = [
  ['giulia', 'Giulia', 'Ferri', 'Analisi 1', [-20, -13, -6], 3],
  ['marco', 'Marco', 'De Luca', 'Analisi 2', [-15, -8, -1], 3],
  ['sara', 'Sara', 'Colombo', 'Algebra lineare', [-9, -2], 2],
  ['davide', 'Davide', 'Greco', 'Analisi 1', [-12, -5], 2],
  ['elena', 'Elena', 'Marino', 'Matematica generale', [-7], 1],
  ['luca', 'Luca', 'Fontana', 'Analisi 2', [-18, -11, -4], 3],
];
const ids = {};
for (const [k, nome, cognome, materia, lezioni, pagate] of INDIVIDUALI) {
  const c = call('/aula-crea-corso', { id: 'c-' + k, tipo: 'individuale', nome: nome + ' ' + cognome, materia, prezzo: 40, ogni: 1, meet: 'https://meet.google.com/aaa-bbbb-ccc' });
  const st = call('/aula-iscrivi', { codice: c.corso.invito, email: k + '@esempio.it', nome, cognome, telefono: '3330000000', fatturazione: {}, oggi: giorno(-25) }).studente;
  ids[k] = { studente: st, corso: 'c-' + k, nome, cognome, materia };
  for (const n of lezioni) call('/aula-entra', { corso: 'c-' + k, chi: 'docente', oggi: giorno(n) });
  if (pagate) call('/aula-paga', { corso: 'c-' + k, studente: st, importo: 40 * pagate, data: giorno(-3), fonte: 'manuale' });
}
const g = call('/aula-crea-corso', { id: 'g-27', tipo: 'gruppo', nome: 'Gruppo 27', materia: 'Analisi 1', prezzo: 15, ogni: 5, meet: 'https://meet.google.com/ddd-eeee-fff' });
for (const [k, nome, cognome] of [['anna', 'Anna', 'Riva'], ['paolo', 'Paolo', 'Serra'], ['irene', 'Irene', 'Costa'], ['tommaso', 'Tommaso', 'Villa']])
  ids[k] = call('/aula-iscrivi', { codice: g.corso.invito, email: k + '@esempio.it', nome, cognome, telefono: '3330000000', fatturazione: {}, oggi: giorno(-25) }).studente;
for (const n of [-21, -19, -14, -12, -7, -5]) call('/aula-entra', { corso: 'g-27', chi: 'docente', oggi: giorno(n) });
for (const k of ['anna', 'paolo', 'irene', 'tommaso']) { call('/aula-paga', { corso: 'g-27', studente: ids[k], importo: 75, data: giorno(-6), fonte: 'manuale' }); delete ids[k]; }

const quadro = { ...call('/aula-quadro', {}), drive: { collegato: true }, meet: { collegato: true, errore: null }, iban: '', intestatario: A.AULA.intestatario, regole: A.AULA,
  sms: '', fic: true, ficAttive: true, ficInvio: true };

function finto(QUADRO, STUD) {
  // ---- dati di esempio dell'Orario, sempre riferiti alla settimana in cui si guarda l'anteprima ----
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' });
  const parti = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
  const oggi = parti.year + '-' + parti.month + '-' + parti.day, adesso = oggi + 'T' + parti.hour;
  const piu = (gg, n) => { const d = new Date(gg + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const gs = (gg) => new Date(gg + 'T12:00:00Z').getUTCDay();
  const lun = piu(oggi, -((gs(oggi) + 6) % 7));
  const k = (sett, giornoSett, h) => piu(lun, sett * 7 + giornoSett - 1) + 'T' + String(h).padStart(2, '0');
  const feriali = [9, 10, 11, 12, 14, 15, 16, 17, 18, 19];
  const O = {
    aperto: 'gm',
    base: { 0: [], 1: feriali, 2: feriali, 3: feriali, 4: feriali, 5: feriali, 6: [9, 10, 11, 12] },
    chiuse: [], aperte: [], prenotate: [], pagate: [], impegni: [], gruppi: [],
    sito: { giorni: [1, 2, 3, 4, 5, 6], ore: [9, 10, 11, 12, 14, 15, 16], prezzo: 40 },
    regole: { settimane: 52, preavviso: 12, disdetta: 12 },
  };
  let n = 0;
  const pren = (chi, kk, giorniFa) => O.prenotate.push({ id: 'p' + (++n), k: kk, studente: STUD[chi].studente, corso: STUD[chi].corso, nome: STUD[chi].nome, cognome: STUD[chi].cognome, materia: STUD[chi].materia,
    da: 'studente', creato: new Date(Date.now() - giorniFa * 864e5).toISOString() });
  for (let s = 0; s < 4; s++) {
    // corso di gruppo della sera, inserito a mano da Carmine ogni lunedì, mercoledì e venerdì (26/12/2026): due ore, casella viola
    for (const d of [1, 3, 5]) for (const h of [18, 19]) O.gruppi.push({ id: 'f-g' + d, k: k(s, d, h), corso: 'g-27', nome: 'Gruppo 27', materia: 'Analisi 1', ripete: true, ore: 2, inizio: k(s, d, 18) });
    // altri impegni della sera: nel calendario Google, quindi non prenotabili
    for (const d of [2, 4]) O.impegni.push(k(s, d, 19));
    pren('giulia', k(s, 1, 15), 6); pren('marco', k(s, 3, 16), 5); pren('luca', k(s, 5, 11), 4);
    if (s < 3) { pren('sara', k(s, 4, 10), 3); pren('davide', k(s, 4, 17), 2); }
    if (s < 2) { pren('elena', k(s, 2, 17), 2); pren('giulia', k(s, 3, 15), 1); }
  }
  pren('marco', k(0, 2, 15), 6); pren('davide', k(1, 1, 16), 1);
  // lezione fissa di Elena, inserita a mano da Carmine ogni sabato alle 10
  for (let s = 0; s < 4; s++) { pren('elena', k(s, 6, 10), 2); Object.assign(O.prenotate.at(-1), { da: 'fisso', fisso: 'f-elena', ripete: true }); }
  // più avanti delle prossime 4 settimane l'ora è tenuta, senza prenotazione (27/12/2026)
  O.fisse = Array.from({ length: 48 }, (_, i) => ({ fisso: 'f-elena', k: k(4 + i, 6, 10), studente: STUD.elena.studente, nome: STUD.elena.nome, cognome: STUD.elena.cognome, materia: STUD.elena.materia }));
  O.pagate.push({ id: 'l1', k: k(0, 3, 11), nome: 'Riccardo', cognome: 'Bassi', materia: 'Analisi 1', importo: 40 },
    { id: 'l2', k: k(1, 2, 10), nome: 'Chiara', cognome: 'Neri', materia: 'Matematica generale', importo: 40 },
    { id: 'l3', k: k(1, 6, 11), nome: 'Andrea', cognome: 'Gallo', materia: 'Precorso', importo: 40 });
  O.pagate.push({ id: 'l4', k: k(1, 3, 14), nome: 'Martina', cognome: 'Leone', materia: 'Analisi 2', attesa: true });
  // un pomeriggio e due giorni tolti, come si farebbe per un impegno o una festa: lì non restano prenotazioni
  const tolto = (kk) => { const d = kk.slice(0, 10), h = Number(kk.slice(11)); return (d === piu(lun, 3) && h >= 14) || d === piu(lun, 4) || d === piu(lun, 5); };
  O.prenotate = O.prenotate.filter((p) => !tolto(p.k));
  O.pagate = O.pagate.filter((p) => !tolto(p.k));
  for (const d of [3, 4, 5]) for (let h = 8; h <= 21; h++) {
    const kk = piu(lun, d) + 'T' + String(h).padStart(2, '0'), w = gs(piu(lun, d));
    if (tolto(kk) && !O.impegni.includes(kk) && ((O.base[w] || []).includes(h) || (O.sito.giorni.includes(w) && O.sito.ore.includes(h)))) O.chiuse.push(kk);
  }
  O.chiuse.push(k(1, 4, 9), k(1, 4, 11));
  // una lezione già spostata, in attesa della risposta dello studente (settimana prossima)
  const spostata = O.prenotate.find((p) => p.k === k(1, 1, 16));
  if (spostata) { spostata.prima = spostata.k; spostata.k = k(1, 2, 11); spostata.spostataIl = new Date(Date.now() - 3 * 3600e3).toISOString(); }

  const stato = (kk) => {
    const gg = kk.slice(0, 10), h = Number(kk.slice(11)), w = gs(gg);
    if (O.prenotate.some((p) => p.k === kk || p.prima === kk) || O.pagate.some((p) => p.k === kk) || O.gruppi.some((p) => p.k === kk)) return 'occupata';
    if (O.impegni.includes(kk)) return 'impegno';
    const stud = (O.base[w] || []).includes(h) || O.aperte.includes(kk), sito = O.sito.giorni.includes(w) && O.sito.ore.includes(h);
    if (!stud && !sito) return 'fuori';
    return O.chiuse.includes(kk) ? 'chiusa' : 'libera';
  };
  const togli = (lista, kk) => { const i = lista.indexOf(kk); if (i >= 0) lista.splice(i, 1); };
  const soloExtra = (kk) => { const gg = kk.slice(0, 10), h = Number(kk.slice(11)), w = gs(gg); return O.aperte.includes(kk) && !(O.base[w] || []).includes(h) && !(O.sito.giorni.includes(w) && O.sito.ore.includes(h)); };
  const AZIONI = {
    'orario-slot': (c) => {
      if (c.stato === 'aperto') { if (stato(c.k) === 'fuori') O.aperte.push(c.k); }
      else if (c.stato === 'chiuso') { if (soloExtra(c.k)) togli(O.aperte, c.k); else if (stato(c.k) === 'libera') O.chiuse.push(c.k); }
      else togli(O.chiuse, c.k);
      return { ok: true };
    },
    'orario-giorno': (c) => {
      for (let h = 0; h < 24; h++) {
        const kk = c.g + 'T' + String(h).padStart(2, '0');
        if (kk <= adesso) continue;
        if (c.chiudi) { if (soloExtra(kk)) togli(O.aperte, kk); else if (stato(kk) === 'libera') O.chiuse.push(kk); } else togli(O.chiuse, kk);
      }
      return { ok: true };
    },
    'orario-base': (c) => { O.base = c.base; O.aperto = c.aperto; O.regole = c.regole; return { ok: true }; },
    'orario-disdici': (c) => { O.prenotate = O.prenotate.filter((p) => p.id !== c.id); return { ok: true }; },
    // spostamento di una lezione (25/12/2026): stesse regole dell'archivio vero, senza email
    'orario-sposta': (c) => {
      const p = O.prenotate.find((x) => x.id === c.id);
      if (!p || p.k <= adesso) return { errore: 'La lezione è già cominciata: non si sposta più.' };
      if (c.k <= adesso) return { errore: 'Quell’ora è già passata.' };
      if (p.prima === c.k) { p.k = c.k; p.prima = ''; return { ok: true, ritirata: true }; }
      if (stato(c.k) === 'occupata' || stato(c.k) === 'impegno') return { errore: 'Quell’ora è già occupata.' };
      p.prima = p.prima || p.k; p.k = c.k; p.spostataIl = new Date().toISOString();
      return { ok: true };
    },
  };
  // inserimento a mano (26/12/2026): stesse regole dell'archivio vero, senza email
  const fineOrario = piu(lun, 7 * O.regole.settimane);
  AZIONI['orario-aggiungi'] = (c) => {
    const ore = Math.max(1, Math.min(4, Number(c.ore) || 1)), kh = (gg, h) => gg + 'T' + String(h).padStart(2, '0');
    if (kh(c.g, c.h) <= adesso) return { errore: 'Quell’ora è già passata.' };
    for (let i = 0; i < ore; i++) if (stato(kh(c.g, c.h + i)) === 'occupata') return { errore: 'Alle ' + String(c.h + i).padStart(2, '0') + ':00 c’è già un’altra lezione.' };
    const id = 'f' + (++n), altre = [];
    for (let gg = c.g, primo = true; gg < fineOrario && (primo || c.ripete); gg = piu(gg, 7), primo = false) for (let i = 0; i < ore; i++) {
      const kk = kh(gg, c.h + i);
      if (!primo && stato(kk) === 'occupata') { altre.push(kk); if (c.tipo !== 'gruppo') continue; }
      if (c.tipo === 'gruppo') { const co = QUADRO.corsi.find((x) => x.id === c.corso); O.gruppi.push({ id, k: kk, corso: c.corso, nome: co.nome, materia: co.materia || '', ripete: Boolean(c.ripete), ore, inizio: kh(gg, c.h) }); }
      else { const chi = Object.values(STUD).find((x) => x.corso === c.corso); O.prenotate.push({ id: 'p' + (++n), k: kk, studente: chi.studente, corso: chi.corso, nome: chi.nome, cognome: chi.cognome, materia: chi.materia,
        da: c.ripete ? 'fisso' : 'docente', fisso: c.ripete ? id : '', ripete: Boolean(c.ripete), creato: new Date().toISOString() }); }
    }
    return c.tipo === 'gruppo' ? { ok: true, conflitti: altre } : { ok: true, saltate: altre };
  };
  AZIONI['orario-fisso-togli'] = (c) => {
    const via = (x) => (c.tutte ? x.k.slice(0, 10) >= c.g : x.k.slice(0, 10) === c.g);
    O.gruppi = O.gruppi.filter((x) => !(x.id === c.id && via(x)));
    O.prenotate = O.prenotate.filter((x) => !(x.fisso === c.id && x.k > adesso && via(x)));
    return { ok: true };
  };
  const risposta = (dati, st) => new Response(JSON.stringify(dati), { status: st || 200, headers: { 'content-type': 'application/json' } });
  const vero = window.fetch.bind(window);
  window.fetch = async (url, opz) => {
    const u = String(url);
    if (u.endsWith('/admin/aula/api/quadro')) return risposta({ ...QUADRO, oggi, orario: { ...O, adesso } });
    if (u.includes('/admin/aula/api/')) {
      const f = AZIONI[u.split('/').pop()];
      let c = {}; try { c = JSON.parse((opz && opz.body) || '{}'); } catch { /* niente */ }
      return f ? risposta(f(c)) : risposta({ errore: 'Anteprima: qui funziona solo la voce «Orario». Il resto dell’Aula resta com’è.' }, 400);
    }
    return vero(url, opz);
  };
  if (!location.hash) history.replaceState(null, '', '#orario');
  // i link del pannello portano al sito vero: nell'anteprima restano fermi
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href]'); if (a && !a.getAttribute('href').startsWith('#')) { e.preventDefault(); e.stopPropagation(); } }, true);
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div');
    b.textContent = 'Anteprima con studenti di esempio · sul sito non cambia nulla';
    b.style.cssText = 'background:#0f172a;color:#fff;font:600 12px/1.3 Inter,system-ui,sans-serif;padding:8px 14px;text-align:center';
    document.querySelector('.corpo').prepend(b);
  });
}

const pagina = P.paginaPannello();
const segno = '<script>var __name';
if (!pagina.includes(segno)) throw new Error('pagina del pannello cambiata');
const html = pagina.replace('<title>Aula · Ripetizioni di Analisi</title>', '<title>Aula · Orario prenotabile (anteprima)</title>\n<meta name="claude:search" content="Anteprima della voce Orario nel pannello Aula di un docente: agenda settimanale delle lezioni con ore libere, ore tolte dalla disponibilità, prenotazioni degli studenti senza pagamento e lezioni a pagamento dal sito. Si tocca una casella per togliere o riaprire un’ora, si trascina una lezione prenotata su un’altra ora per spostarla, in attesa della conferma dello studente, e con «Aggiungi lezione» il docente inserisce a mano lezioni individuali e lezioni di gruppo, un giorno solo oppure ogni settimana; due impaginazioni, Settimana ed Elenco. Dati di esempio. Calendario prenotazioni, gestionale lezioni.">')
  .replace(segno, `<script>var __name = function (f) { return f; };(${finto.toString()})(${JSON.stringify(quadro).replace(/</g, '\\u003c')}, ${JSON.stringify(ids)});</script>\n${segno}`);
writeFileSync(join(out, 'index.html'), html);
console.log('scritto', join(out, 'index.html'), html.length, 'caratteri;', quadro.righe.length, 'iscrizioni');
