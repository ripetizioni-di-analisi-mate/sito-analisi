// Aula: registro delle lezioni e Google Drive (worker/aula.mjs, worker/aula-drive.mjs).
// SQLite in memoria e Google finto: nessuna chiamata vera a Drive o a Claude.
//   node --test strumenti/aula.test.mjs
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'aula-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * as A from ${JSON.stringify(join(root, 'worker/aula.mjs'))};\nexport * as D from ${JSON.stringify(join(root, 'worker/aula-drive.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { A, D } = await import(pathToFileURL(bundle));
const fetchVero = globalThis.fetch;
after(() => { globalThis.fetch = fetchVero; rmSync(temp, { recursive: true, force: true }); });

test('registro delle lezioni, PDF e video da Drive, riassunto, richieste di accesso', async () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql); A.creaTabelleAula(sql); // due volte: le colonne aggiunte non danno errore
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));

  const g = call('/aula-crea-corso', { id: 'g10', tipo: 'gruppo', nome: 'Gruppo 10', materia: 'Analisi 1', prezzo: 15, ogni: 6, meet: 'https://meet.google.com/abc-defg-hij' });
  const g2 = call('/aula-crea-corso', { id: 'g1', tipo: 'gruppo', nome: 'Gruppo 1', materia: 'Analisi 2', prezzo: 15, ogni: 6, meet: 'https://meet.google.com/zzz-yyyy-xxx' });
  const isc = (nome, oggi, google) => call('/aula-iscrivi', { codice: g.corso.invito, email: nome + '@x.it', nome, cognome: 'Rossi', telefono: '3331112222', fatturazione: {}, google, oggi }).studente;
  const anna = isc('anna', '2026-12-01', 'anna.g@gmail.com'), ciro = isc('ciro', '2026-12-08');

  // nei gruppi lo studente che entra non crea la lezione
  assert.equal(call('/aula-entra', { corso: 'g10', chi: anna, oggi: '2026-12-01' }).ok, true);
  assert.equal(o.righe('SELECT * FROM aula_lezioni').length, 0);
  for (const gg of ['2026-12-01', '2026-12-03', '2026-12-08', '2026-12-10']) call('/aula-entra', { corso: 'g10', chi: 'docente', oggi: gg });
  call('/aula-entra', { corso: 'g1', chi: 'docente', oggi: '2026-12-10' });
  let sa = call('/aula-studente', { id: anna, oggi: '2026-12-10' });
  assert.deepEqual(sa.iscrizioni[0].lezioni.map((l) => l.n), [4, 3, 2, 1]);
  assert.equal(sa.studente.google, 'anna.g@gmail.com');
  let sc = call('/aula-studente', { id: ciro, oggi: '2026-12-10' });
  assert.deepEqual(sc.iscrizioni[0].lezioni.map((l) => l.n), [4, 3], 'chi entra dopo vede le lezioni dal suo ingresso, con il numero del corso');
  assert.equal(sc.studente.google, 'ciro@x.it');
  assert.equal(sa.iscrizioni[0].quadro.fatte, 4);

  // funzioni pure
  const lez = o.righe('SELECT l.*, c.nome, c.meet FROM aula_lezioni l JOIN aula_corsi c ON c.id = l.corso ORDER BY l.giorno');
  const L10 = lez.find((l) => l.corso === 'g10' && l.giorno === '2026-12-10'), L1 = lez.find((l) => l.corso === 'g1');
  // orari controllati: il gruppo 10 alle 15:00, il gruppo 1 alle 17:00 (UTC+1)
  o.sql.exec("UPDATE aula_lezioni SET inizio = '2026-12-10T14:00:00.000Z' WHERE id = ?", L10.id);
  o.sql.exec("UPDATE aula_lezioni SET inizio = '2026-12-10T16:00:00.000Z' WHERE id = ?", L1.id);
  const cand = [{ id: L10.id, inizio: '2026-12-10T14:00:00.000Z', nome: 'Gruppo 10' }, { id: L1.id, inizio: '2026-12-10T16:00:00.000Z', nome: 'Gruppo 1' }];
  assert.equal(D.scegliLezionePdf({ name: 'Note 12.pdf', createdTime: '2026-12-10T15:05:00Z' }, cand).id, L10.id, 'PDF caricato fra le due lezioni: va alla prima');
  assert.equal(D.scegliLezionePdf({ name: 'Note 12.pdf', createdTime: '2026-12-10T17:30:00Z' }, cand).id, L1.id, 'caricato dopo: ultima aperta');
  assert.equal(D.scegliLezionePdf({ name: 'Gruppo 10 - integrali.pdf', createdTime: '2026-12-10T17:30:00Z' }, cand).id, L10.id, 'il nome del corso nel file vince');
  assert.equal(D.scegliLezionePdf({ name: 'x.pdf', createdTime: '2026-12-10T13:00:00Z' }, cand), null, 'prima di ogni lezione: nessuna');
  const video = [{ id: 'V_ALTRO', name: 'riunione (2026-12-10 15:00 GMT+1)', createdTime: '2026-12-10T15:10:00Z' },
    { id: 'V_G10', name: 'Aula · Gruppo 10 (stanza fissa) (2026-12-10 15:02 GMT+1)', createdTime: '2026-12-10T15:20:00Z' },
    { id: 'V_G1', name: 'zzz-yyyy-xxx (2026-12-10 17:01 GMT+1)', createdTime: '2026-12-10T17:40:00Z' }];
  assert.equal(D.scegliVideo({ inizio: '2026-12-10T14:00:00.000Z', nome: 'Gruppo 10', meet: 'https://meet.google.com/abc-defg-hij' }, video).id, 'V_G10');
  assert.equal(D.scegliVideo({ inizio: '2026-12-10T16:00:00.000Z', nome: 'Gruppo 1', meet: 'https://meet.google.com/zzz-yyyy-xxx' }, video).id, 'V_G1');
  assert.equal(D.idDrive('https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUv/view?usp=sharing'), '1AbCdEfGhIjKlMnOpQrStUv');
  assert.equal(D.idDrive('ciao'), '');

  // giro completo con Google finto
  const imp = new Map([['google_refresh', 'R'], ['google_drive', '1']]);
  const conti = [];
  const adesso = Date.parse('2026-12-10T17:45:00Z');
  const aDO = async (env, path, c = {}) => {
    if (path === '/pren-impostazione') return { valore: imp.get(c.chiave) ?? null };
    if (path === '/sg-ia-spesa') return { giorno: [], mese: [] };
    if (path === '/sg-ia-conta') { conti.push(c); return { ok: true }; }
    return call(path, { ...c, adesso, oggi: '2026-12-10' });
  };
  const chiamate = [];
  const proposte = { V_G10: [{ proposalId: 'P1', requesterEmailAddress: 'Anna.G@gmail.com', recipientEmailAddress: 'anna.g@gmail.com' }, { proposalId: 'P2', requesterEmailAddress: 'estraneo@gmail.com', recipientEmailAddress: 'estraneo@gmail.com' }] };
  globalThis.fetch = async (u, init = {}) => {
    const url = String(u), m = init.method || 'GET';
    chiamate.push(m + ' ' + decodeURIComponent(url).slice(0, 150));
    const J = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: { 'content-type': 'application/json' } });
    if (url.includes('oauth2.googleapis.com')) return J({ access_token: 'T', expires_in: 3600 });
    if (url.includes('api.anthropic.com')) return J({ content: [{ type: 'text', text: 'Integrali per parti e per sostituzione; esercizi d’esame.' }], usage: { input_tokens: 20000, output_tokens: 20 } });
    if (url.includes('/accessproposals/') && m === 'POST') return J({});
    if (url.includes('/accessproposals')) return J({ accessProposals: proposte[url.match(/files\/([^/]+)\//)[1]] || [] });
    if (url.endsWith('/files?fields=id') && m === 'POST') return J({ id: 'CARTELLA_PDF_1234567890' });
    if (url.includes('/permissions')) return J({ id: 'anyone' });
    if (url.includes('alt=media')) return new Response(new Uint8Array(70000).fill(37));
    if (/files\/PDF_/.test(url)) return J({ size: '70000', name: 'Note.pdf', mimeType: 'application/pdf' });
    if (url.includes('/files?q=') && decodeURIComponent(url).includes("in parents")) return J({ files: [
      { id: 'PDF_A_123456789012345', name: 'Note 10 dic.pdf', mimeType: 'application/pdf', createdTime: '2026-12-10T15:05:00Z' },
      { id: 'PDF_B_123456789012345', name: 'Note sera.pdf', mimeType: 'application/pdf', createdTime: '2026-12-10T17:30:00Z' },
      { id: 'FOTO_123456789012345', name: 'foto.jpg', mimeType: 'image/jpeg', createdTime: '2026-12-10T17:31:00Z' }] });
    if (url.includes('/files?q=')) return J({ files: video });
    return J({}, 404);
  };
  const env = { GOOGLE_CLIENT_ID: 'x', GOOGLE_CLIENT_SECRET: 'y', ANTHROPIC_API_KEY: 'k' };
  // niente da fare nei giorni senza lezioni recenti: nessuna chiamata a Google
  const lontano = await D.sincronizzaAula(env, async (e, p, c) => (p.startsWith('/aula') ? call(p, { ...c, adesso: Date.parse('2026-12-25T10:10:00Z') }) : aDO(e, p, c)));
  assert.deepEqual(lontano, { pdf: 0, video: 0, riassunti: 0, accessi: 0 }); assert.equal(chiamate.length, 0);

  let e1 = await D.sincronizzaAula(env, aDO);
  assert.equal(e1.pdf, 2); assert.equal(e1.video, 2); assert.equal(e1.riassunti, 1);
  let riga = (id) => o.riga('SELECT * FROM aula_lezioni WHERE id = ?', id);
  assert.equal(riga(L10.id).pdf, 'PDF_A_123456789012345'); assert.equal(riga(L1.id).pdf, 'PDF_B_123456789012345');
  assert.equal(riga(L10.id).video, 'V_G10'); assert.equal(riga(L1.id).video, 'V_G1');
  assert.equal(chiamate.filter((c) => c.includes('/permissions')).length, 2, 'link aperto solo per i PDF');
  assert.equal(imp.size, 2); assert.equal(call('/aula-impostazione', { chiave: 'drive_cartella' }).valore, 'CARTELLA_PDF_1234567890');
  assert.equal(conti[0].modello, 'aula:claude-sonnet-5-5');
  let e2 = await D.sincronizzaAula(env, aDO);
  assert.equal(e2.riassunti, 1); assert.equal(e2.pdf, 0);
  assert.match(riga(L10.id).contenuto, /^Integrali per parti/); assert.ok(!riga(L10.id).contenuto.endsWith('.'));

  // video: clic dello studente, richiesta accettata solo per la sua email
  assert.equal(call('/aula-video-clic', { lezione: L10.id, studente: 'nessuno' }).ok, false);
  assert.equal(call('/aula-video-clic', { lezione: L1.id, studente: anna }).ok, false, 'non iscritta al gruppo 1');
  const clic = aDO(env, '/aula-video-clic', { lezione: L10.id, studente: anna }); assert.equal((await clic).file, 'V_G10');
  o.sql.exec("UPDATE aula_accessi SET chiesto = '2026-12-10T17:44:00.000Z'");
  chiamate.length = 0;
  let e3 = await D.sincronizzaAula(env, aDO, { soloAccessi: true });
  assert.equal(e3.accessi, 1);
  assert.equal(chiamate.filter((c) => c.startsWith('POST') && c.includes(':resolve')).length, 1, 'accettata solo la richiesta di Anna');
  assert.ok(chiamate.some((c) => c.includes('/P1:resolve'))); assert.ok(!chiamate.some((c) => c.includes('/P2')));
  assert.ok(o.riga('SELECT dato FROM aula_accessi').dato);
  chiamate.length = 0; await D.sincronizzaAula(env, aDO, { soloAccessi: true }); assert.equal(chiamate.length, 0, 'accesso già dato: niente altre chiamate');

  // pannello: modifica e spostamento
  call('/aula-lezione-sposta', { da: L10.id, a: L1.id, campo: 'pdf' });
  assert.equal(riga(L10.id).pdf, 'PDF_B_123456789012345'); assert.match(riga(L1.id).contenuto, /^Integrali/);
  call('/aula-lezione-dati', { id: L10.id, campi: { contenuto: 'Scritto a mano', video: '' } });
  assert.equal(riga(L10.id).contenuto, 'Scritto a mano'); assert.equal(riga(L10.id).video, null);
  const q = call('/aula-quadro', { oggi: '2026-12-10' });
  assert.equal(q.corsi.find((c) => c.id === 'g10').recenti[0].n, 4);
  sa = call('/aula-studente', { id: anna, oggi: '2026-12-10' });
  assert.equal(sa.iscrizioni[0].lezioni[0].pdf, 'PDF_B_123456789012345'); assert.equal(sa.iscrizioni[0].lezioni[0].video, false);

});

test('lezioni precedenti all\'iscrizione (12 € l\'una) e lezione del giorno di uscita', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const g = call('/aula-crea-corso', { id: 'g', tipo: 'gruppo', nome: 'Gruppo', materia: 'Analisi 1', prezzo: 15, ogni: 6, meet: 'https://meet.google.com/abc-defg-hij' });
  const isc = (nome, oggi) => call('/aula-iscrivi', { codice: g.corso.invito, email: nome + '@x.it', nome, cognome: 'Rossi', telefono: '3331112222', fatturazione: {}, oggi }).studente;
  const giorni = ['2026-12-01', '2026-12-03', '2026-12-05', '2026-12-08', '2026-12-10', '2026-12-12'];
  const anna = isc('anna', giorni[0]);
  for (const gg of giorni.slice(0, 4)) call('/aula-entra', { corso: 'g', chi: 'docente', oggi: gg });
  const dora = isc('dora', '2026-12-09');
  for (const gg of giorni.slice(4)) call('/aula-entra', { corso: 'g', chi: 'docente', oggi: gg });

  // Dal 22/12/2026 chi si iscrive a corso iniziato vede tutte le lezioni; qui Carmine oscura a Dora le 4 svolte prima di lei.
  assert.equal(call('/aula-oscura', { corso: 'g', studente: dora, n: 4, oggi: '2026-12-12' }).oscurate, 4);
  // Dora: 4 lezioni precedenti da sbloccare, nessuna ancora sbloccata
  let d = call('/aula-studente', { id: dora, oggi: '2026-12-12' }).iscrizioni[0];
  assert.deepEqual(d.precedenti.map((l) => l.n), [4, 3, 2, 1]); assert.equal(d.prezzoArretrata, 12);
  assert.deepEqual(d.lezioni.map((l) => l.n), [6, 5]); assert.equal(d.quadro.dovuto, 30);
  const L = (n) => o.riga('SELECT id FROM aula_lezioni WHERE corso = ? ORDER BY giorno LIMIT 1 OFFSET ?', 'g', n - 1).id;
  assert.equal(call('/aula-video-clic', { lezione: L(2), studente: dora }).ok, false);
  // una lezione chiesta: resta chiusa finché non arriva il pagamento
  assert.equal(call('/aula-sblocca', { corso: 'g', studente: dora, lezioni: [L(2)] }).sbloccate, 1);
  d = call('/aula-studente', { id: dora, oggi: '2026-12-12' }).iscrizioni[0];
  assert.deepEqual(d.lezioni.map((l) => l.n), [6, 5], 'chiesta ma non pagata: ancora chiusa');
  assert.ok(d.precedenti.find((l) => l.n === 2).richiesta);
  assert.deepEqual(d.quadro.arretrate, { n: 0, importo: 0, pagate: [], richieste: 1, daPagare: 12, oreAttesa: 1, prezzo: 12 });
  assert.equal(d.quadro.dovuto, 30, 'le richieste non pagate non fanno parte del debito delle lezioni');
  assert.equal(d.quadro.colore, 'verde');
  o.sql.exec("UPDATE aula_lezioni SET video = 'VV' WHERE id = ?", L(2));
  assert.equal(call('/aula-video-clic', { lezione: L(2), studente: dora }).ok, false);
  // ritira la richiesta, poi chiede tutte
  call('/aula-sblocca-annulla', { corso: 'g', studente: dora });
  assert.equal(call('/aula-studente', { id: dora, oggi: '2026-12-12' }).iscrizioni[0].quadro.arretrate.richieste, 0);
  call('/aula-sblocca', { corso: 'g', studente: dora, tutte: true });
  call('/aula-sblocca', { corso: 'g', studente: dora, tutte: true }); // la seconda volta non aggiunge nulla
  d = call('/aula-studente', { id: dora, oggi: '2026-12-12' }).iscrizioni[0];
  assert.equal(d.quadro.arretrate.daPagare, 48); assert.equal(d.lezioni.length, 2);
  // il bonifico di 48 € apre le quattro lezioni (le lezioni del blocco in corso non sono ancora scadute)
  call('/aula-paga', { corso: 'g', studente: dora, importo: 48, data: '2026-12-12' });
  d = call('/aula-studente', { id: dora, oggi: '2026-12-12' }).iscrizioni[0];
  assert.equal(d.precedenti.length, 0); assert.equal(d.lezioni.length, 6);
  assert.ok(d.lezioni.find((l) => l.n === 2).sbloccata);
  assert.equal(d.quadro.arretrate.daPagare, 0); assert.equal(d.quadro.nonPagate, 2); assert.equal(d.quadro.dovuto, 30);
  assert.equal(call('/aula-video-clic', { lezione: L(2), studente: dora }).ok, true, 'video di una lezione pagata');
  // un pagamento parziale apre solo le lezioni che copre, nell'ordine
  const eva = isc('eva', '2026-12-11');
  call('/aula-oscura', { corso: 'g', studente: eva, n: 5, oggi: '2026-12-11' }); // entrata a corso iniziato: Carmine le oscura le 5 lezioni svolte
  call('/aula-sblocca', { corso: 'g', studente: eva, tutte: true });
  call('/aula-paga', { corso: 'g', studente: eva, importo: 30, data: '2026-12-12' });
  const e = call('/aula-studente', { id: eva, oggi: '2026-12-12' }).iscrizioni[0];
  assert.equal(e.quadro.arretrate.n, 2); assert.equal(e.quadro.arretrate.daPagare, 36);
  // chi lascia non paga le richieste non pagate
  call('/aula-esci', { corso: 'g', studente: eva, giorno: '2026-12-13' });
  assert.equal(call('/aula-studente', { id: eva, oggi: '2026-12-13' }).iscrizioni[0].quadro.arretrate.richieste, 2);
  // Anna non ha lezioni precedenti; un individuale non le avrebbe; chi è iscritto dall'inizio non può sbloccare nulla
  assert.equal(call('/aula-studente', { id: anna, oggi: '2026-12-12' }).iscrizioni[0].precedenti.length, 0);
  assert.equal(call('/aula-sblocca', { corso: 'g', studente: anna, tutte: true }).sbloccate, 0);

  // Anna lascia il 12/12, giorno della 6ª lezione: quella non la paga e non la vede
  call('/aula-esci', { corso: 'g', studente: anna, giorno: '2026-12-12' });
  const a = call('/aula-studente', { id: anna, oggi: '2026-12-12' }).iscrizioni[0];
  assert.equal(a.quadro.fatte, 5); assert.equal(a.quadro.dovuto, 75); assert.deepEqual(a.lezioni.map((l) => l.n), [5, 4, 3, 2, 1]);
  // negli individuali la lezione del giorno di uscita resta da pagare
  const i = call('/aula-crea-corso', { id: 'i', tipo: 'individuale', nome: 'Ind', materia: 'Analisi 1', prezzo: 40, ogni: 1 });
  const ugo = call('/aula-iscrivi', { codice: i.corso.invito, email: 'ugo@x.it', nome: 'ugo', cognome: 'Bianchi', telefono: '3331112222', fatturazione: {}, oggi: '2026-12-12' }).studente;
  call('/aula-entra', { corso: 'i', chi: ugo, oggi: '2026-12-12' });
  call('/aula-esci', { corso: 'i', studente: ugo, giorno: '2026-12-12' });
  assert.equal(call('/aula-studente', { id: ugo, oggi: '2026-12-12' }).iscrizioni[0].quadro.dovuto, 40);
});


test('a quale lezione va un PDF: nomi, materia, orari, Claude e dubbio', async () => {
  const L = (id, inizio, nome, materia, studenti = [], tipo = 'individuale') => ({ id, inizio, nome, materia, studenti, tipo, argomenti: [] });
  const marta = L('M', '2026-12-15T14:00:00Z', 'Lezioni di Marta', 'Analisi 2', ['Marta Ricci']);
  const gruppo = L('G', '2026-12-15T15:00:00Z', 'Gruppo 10', 'Analisi 1', ['Anna Rossi', 'Ciro Rossi'], 'gruppo');
  const pdf = (name, ora = '2026-12-15T16:10:00Z') => ({ id: 'F', name, createdTime: ora });
  assert.equal(A.archivioAula ? true : false, true);
  assert.equal(D.indiziPdf(pdf('Ricci integrali.pdf'), [marta, gruppo]).lezione.id, 'M', 'cognome dello studente');
  assert.equal(D.indiziPdf(pdf('marta.pdf'), [marta, gruppo]).lezione.id, 'M', 'nome dello studente');
  assert.equal(D.indiziPdf(pdf('Analisi 1 limiti.pdf'), [marta, gruppo]).lezione.id, 'G', 'materia');
  assert.equal(D.indiziPdf(pdf('Gruppo 10.pdf'), [marta, gruppo]).lezione.id, 'G', 'nome del corso');
  assert.ok(D.indiziPdf(pdf('Note 15 dic.pdf'), [marta, gruppo]).dubbio, 'due lezioni vicine senza nomi: dubbio');
  const ieri = L('Y', '2026-12-14T15:00:00Z', 'Lezioni di Luca', 'Fisica 1', ['Luca Bianchi']);
  assert.equal(D.indiziPdf(pdf('Note.pdf'), [ieri, gruppo]).lezione.id, 'G', 'una sola lezione recente, l’altra di ieri');
  assert.equal(D.indiziPdf(pdf('Note.pdf', '2026-12-15T13:00:00Z'), [marta, gruppo]).lezione, null, 'prima di ogni lezione');

  // giro completo: due lezioni vicine, PDF senza nomi. Claude sceglie il primo, ha un dubbio sul secondo.
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  call('/aula-crea-corso', { id: 'cm', tipo: 'individuale', nome: 'Lezioni di Marta', materia: 'Analisi 2', prezzo: 40, ogni: 1 });
  call('/aula-crea-corso', { id: 'cg', tipo: 'gruppo', nome: 'Gruppo 10', materia: 'Analisi 1', prezzo: 15, ogni: 6 });
  call('/aula-entra', { corso: 'cm', chi: 'docente', oggi: '2026-12-15' });
  call('/aula-entra', { corso: 'cg', chi: 'docente', oggi: '2026-12-15' });
  o.sql.exec("UPDATE aula_lezioni SET inizio = '2026-12-15T14:00:00.000Z' WHERE corso = 'cm'");
  o.sql.exec("UPDATE aula_lezioni SET inizio = '2026-12-15T15:00:00.000Z' WHERE corso = 'cg'");
  const lm = o.riga("SELECT id FROM aula_lezioni WHERE corso = 'cm'").id, lg = o.riga("SELECT id FROM aula_lezioni WHERE corso = 'cg'").id;
  const adesso = Date.parse('2026-12-15T16:30:00Z');
  const aDO = async (env, path, c = {}) => {
    if (path === '/pren-impostazione') return { valore: { google_refresh: 'R', google_drive: '1' }[c.chiave] ?? null };
    if (path === '/sg-ia-spesa') return { giorno: [], mese: [] };
    if (path === '/sg-ia-conta') return { ok: true };
    return call(path, { ...c, adesso, oggi: '2026-12-15', tutte: true });
  };
  const risposte = [{ lezione: 'L1', sicurezza: 'bassa', motivo: 'Entrambe possibili', argomenti: '' },
    { lezione: 'L2', sicurezza: 'alta', motivo: 'Il PDF tratta integrali doppi, come le ultime lezioni di Marta', argomenti: 'Integrali doppi in coordinate polari.' }];
  const prompt = [];
  globalThis.fetch = async (u, init = {}) => {
    const url = String(u), m = init.method || 'GET';
    const J = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: { 'content-type': 'application/json' } });
    if (url.includes('oauth2.googleapis.com')) return J({ access_token: 'T', expires_in: 3600 });
    if (url.includes('api.anthropic.com')) { prompt.push(JSON.parse(init.body).messages[0].content[1].text); return J({ content: [{ type: 'text', text: JSON.stringify(risposte.shift()) }], usage: { input_tokens: 9000, output_tokens: 60 } }); }
    if (url.includes('/permissions')) return J({ id: 'anyone' });
    if (url.includes('alt=media')) return new Response(new Uint8Array(1000).fill(37));
    if (/files\/(P1|P2)_/.test(url)) return J({ size: '1000', name: 'Note.pdf', mimeType: 'application/pdf' });
    if (url.includes('/files?q=') && decodeURIComponent(url).includes('in parents')) return J({ files: [
      { id: 'P1_123456789012345', name: 'Note 15 dic.pdf', mimeType: 'application/pdf', createdTime: '2026-12-15T16:05:00Z' },
      { id: 'P2_123456789012345', name: 'Note 15 dic (1).pdf', mimeType: 'application/pdf', createdTime: '2026-12-15T16:06:00Z' }] });
    if (url.includes('/files?q=')) return J({ files: [] });
    return J({}, 404);
  };
  call('/aula-impostazione', { chiave: 'drive_cartella', valore: 'CARTELLA_1234567890123' });
  const e = await D.sincronizzaAula({ GOOGLE_CLIENT_ID: 'x', GOOGLE_CLIENT_SECRET: 'y', ANTHROPIC_API_KEY: 'k' }, aDO, { tutte: true });
  assert.equal(e.pdf, 1); assert.equal(e.attesa, 1);
  assert.match(prompt[0], /L1 · corso «Gruppo 10»/); assert.match(prompt[0], /L2 · corso «Lezioni di Marta»/);
  const riga = (id) => o.riga('SELECT * FROM aula_lezioni WHERE id = ?', id);
  assert.equal(riga(lm).pdf, 'P2_123456789012345'); assert.equal(riga(lm).contenuto, 'Integrali doppi in coordinate polari', 'argomenti scritti nella stessa lettura');
  assert.equal(riga(lg).pdf, null, 'in dubbio: nessuna assegnazione');
  const q = call('/aula-quadro', { oggi: '2026-12-15' });
  assert.equal(q.pdfAttesa.length, 1); assert.equal(q.pdfAttesa[0].proposta, lg); assert.ok(q.lezioniRecenti.length >= 2);
  // al giro dopo il PDF in attesa non si rilegge
  const e2 = await D.sincronizzaAula({ GOOGLE_CLIENT_ID: 'x', GOOGLE_CLIENT_SECRET: 'y', ANTHROPIC_API_KEY: 'k' }, aDO, { tutte: true });
  assert.equal(prompt.length, 2); assert.equal(e2.attesa || 0, 0);
  // Carmine assegna dal pannello
  assert.equal((await D.assegnaPdfDaPannello({ GOOGLE_CLIENT_ID: 'x', GOOGLE_CLIENT_SECRET: 'y' }, aDO, 'P1_123456789012345', lg)).ok, true);
  assert.equal(riga(lg).pdf, 'P1_123456789012345'); assert.equal(call('/aula-quadro', { oggi: '2026-12-15' }).pdfAttesa.length, 0);
});

test('modifica e cancellazione dal pannello: corso, iscrizione, studente, lezione; le fatture bloccano', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const conta = (t) => o.riga(`SELECT COUNT(*) AS n FROM ${t}`).n;
  const g = call('/aula-crea-corso', { id: 'g', tipo: 'gruppo', nome: 'Gruppo prova', materia: 'Analisi 1', prezzo: 15, ogni: 6 });
  const h = call('/aula-crea-corso', { id: 'h', tipo: 'gruppo', nome: 'Gruppo 2', materia: 'Analisi 2', prezzo: 15, ogni: 6 });
  const isc = (cod, nome, oggi) => call('/aula-iscrivi', { codice: cod, email: nome + '@x.it', nome, cognome: 'Rossi', telefono: '3331112222', fatturazione: { nome, cognome: 'Rossi' }, oggi }).studente;
  const anna = isc(g.corso.invito, 'anna', '2026-12-01'), ciro = isc(g.corso.invito, 'ciro', '2026-12-01');
  isc(h.corso.invito, 'anna', '2026-12-01');
  for (const gg of ['2026-12-01', '2026-12-03']) { call('/aula-entra', { corso: 'g', chi: 'docente', oggi: gg }); call('/aula-entra', { corso: 'h', chi: 'docente', oggi: gg }); }
  call('/aula-paga', { corso: 'g', studente: anna, importo: 30 });
  call('/aula-paga', { corso: 'h', studente: anna, importo: 30 });

  // dati dello studente
  assert.equal(call('/aula-studente-modifica', { id: anna, nome: 'Anna Maria', cognome: 'Rossi', telefono: '333', google: 'am@gmail.com', fatturazione: null }).ok, true);
  const s = o.riga('SELECT * FROM aula_studenti WHERE id = ?', anna);
  assert.equal(s.nome, 'Anna Maria'); assert.equal(s.google, 'am@gmail.com'); assert.equal(JSON.parse(s.fatturazione).nome, 'anna', 'senza dati nuovi la fattura resta');

  // togliere uno studente dal corso
  let p = call('/aula-elimina', { tipo: 'iscrizione', corso: 'g', studente: ciro, prova: true });
  assert.equal(p.prova, true); assert.equal(conta('aula_iscrizioni'), 3, 'la prova non cancella');
  call('/aula-elimina', { tipo: 'iscrizione', corso: 'g', studente: ciro });
  assert.equal(conta('aula_iscrizioni'), 2);

  // lezione: quella di oggi registrata dall'entrata si annulla soltanto; annullata (o di un giorno passato) si cancella del tutto
  const l = o.riga("SELECT id FROM aula_lezioni WHERE corso = 'g' AND giorno = '2026-12-03'").id;
  assert.equal(call('/aula-elimina', { tipo: 'lezione', id: l, oggi: '2026-12-03' }).ok, false);
  call('/aula-lezione-annulla', { id: l, annullata: true });
  assert.equal(call('/aula-elimina', { tipo: 'lezione', id: l, oggi: '2026-12-03' }).ok, true);
  assert.equal(o.riga("SELECT COUNT(*) AS n FROM aula_lezioni WHERE corso = 'g'").n, 1);

  // una fattura emessa blocca la cancellazione
  o.sql.exec("UPDATE aula_pagamenti SET fattura = '123' WHERE corso = 'h'");
  assert.equal(call('/aula-elimina', { tipo: 'corso', id: 'h' }).motivo, 'fatture');
  assert.equal(call('/aula-elimina', { tipo: 'studente', id: anna }).motivo, 'fatture');

  // corso senza fatture: sparisce con lezioni, iscrizioni e pagamenti; l'altro corso resta
  p = call('/aula-elimina', { tipo: 'corso', id: 'g', prova: true });
  assert.deepEqual([p.lezioni, p.iscritti, p.pagamenti, p.fatture], [1, 1, 1, 0]);
  call('/aula-elimina', { tipo: 'corso', id: 'g' });
  assert.equal(o.riga("SELECT COUNT(*) AS n FROM aula_corsi WHERE id = 'g'").n, 0);
  assert.equal(o.riga("SELECT COUNT(*) AS n FROM aula_lezioni WHERE corso = 'g'").n, 0);
  assert.equal(o.riga("SELECT COUNT(*) AS n FROM aula_pagamenti WHERE corso = 'g'").n, 0);
  assert.equal(o.riga("SELECT COUNT(*) AS n FROM aula_pagamenti WHERE corso = 'h'").n, 1);

  // studente senza fatture
  o.sql.exec("UPDATE aula_pagamenti SET fattura = NULL");
  call('/aula-elimina', { tipo: 'studente', id: anna });
  assert.equal(conta('aula_studenti'), 1); assert.equal(conta('aula_iscrizioni'), 0); assert.equal(conta('aula_pagamenti'), 0);
});

test('SMS di Crédit Agricole: importo «E.42,50», data, uscite, doppioni, proposte per importo', () => {
  const t = "c/c 570/**6782: il 16/12/26 alle 07:28 e' stato effettuato un accredito di E.42,50 per GIROCONTO/BONIFICO.";
  const l = A.leggiSms(t);
  assert.equal(l.importo, 42.5); assert.equal(l.data, '2026-12-16'); assert.equal(l.uscita, false); assert.equal(l.causale, null);
  assert.equal(A.leggiSms("c/c 570/**6782: il 16/12/26 alle 06:23 e' stato effettuato un accredito di E.90,00 per GIROCONTO/BONIFICO.").importo, 90);
  assert.equal(A.leggiSms("c/c 570/**6782: il 16/12/26 alle 01:36 e' stato effettuato un accredito di E.1,00 per GIROCONTO/BONIFICO.").importo, 1);
  assert.equal(A.leggiSms("c/c 570/**6782: il 02/01/27 alle 10:00 e' stato effettuato un accredito di E.1.200,00 per GIROCONTO/BONIFICO.").importo, 1200);
  assert.equal(A.leggiSms("c/c 570/**6782: il 16/12/26 alle 09:00 e' stato effettuato un addebito di E.30,00 per PAGAMENTO POS.").uscita, true);
  assert.equal(A.abbinaSms(l, [{ corso: 'g', studente: 's', causale: 'AULA-ABCDE', nome: 'Anna', cognome: 'Rossi', dovuto: 90 }]), null, 'senza nome né causale non si abbina da solo');
  const righe = [
    { corso: 'g', studente: 'a', tipo: 'gruppo', prezzo: 15, ogni: 6, stato: 'attivo', daPagare: 90 },
    { corso: 'g', studente: 'b', tipo: 'gruppo', prezzo: 15, ogni: 6, stato: 'attivo', daPagare: 0 },
    { corso: 'i', studente: 'c', tipo: 'individuale', prezzo: 40, ogni: 1, stato: 'attivo', daPagare: 0 },
  ];
  assert.deepEqual(A.proposteImporto(90, righe).map((x) => x.studente), ['a', 'b']);
  assert.deepEqual(A.proposteImporto(120, righe).map((x) => x.studente), ['c']);
  assert.deepEqual(A.proposteImporto(42.5, righe), []);

  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  call('/aula-bonifico', { testo: t, importo: 42.5, data: '2026-12-16' });
  assert.equal(call('/aula-bonifico', { testo: t, importo: 42.5, data: '2026-12-16' }).doppio, true);
  assert.equal(o.riga('SELECT COUNT(*) AS n FROM aula_bonifici').n, 1);
  assert.equal(o.riga('SELECT data FROM aula_bonifici').data, '2026-12-16');
});

test('abbinamento automatico per importo: un solo candidato sì, candidati alla pari no', () => {
  const r = (studente, tipo, daPagare, extra = {}) => ({ corso: tipo === 'gruppo' ? 'g' : 'i' + studente, studente, tipo, prezzo: tipo === 'gruppo' ? 15 : 40, ogni: tipo === 'gruppo' ? 6 : 1, stato: 'attivo', daPagare, ...extra });
  assert.equal(A.abbinaPerImporto(90, [r('a', 'gruppo', 90), r('b', 'gruppo', 0)]).studente, 'a', 'chi deve esattamente 90 vince sugli altri del gruppo');
  assert.equal(A.abbinaPerImporto(90, [r('a', 'gruppo', 90), r('b', 'gruppo', 90)]), null, 'due che devono 90: resta a Carmine');
  assert.equal(A.abbinaPerImporto(80, [r('c', 'individuale', 0), r('a', 'gruppo', 90)]).studente, 'c', 'unico individuale con un multiplo di 40');
  assert.equal(A.abbinaPerImporto(80, [r('c', 'individuale', 0), r('d', 'individuale', 0)]), null);
  assert.equal(A.abbinaPerImporto(42.5, [r('a', 'gruppo', 90)]), null, 'importo che non torna con nessuno');
  assert.equal(A.abbinaPerImporto(1, [r('a', 'gruppo', 90)]), null);

  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const g = call('/aula-crea-corso', { id: 'g', tipo: 'gruppo', nome: 'G', materia: 'Analisi 1', prezzo: 15, ogni: 6 });
  call('/aula-iscrivi', { codice: g.corso.invito, email: 'a@x.it', nome: 'Anna', cognome: 'Rossi', telefono: '3', fatturazione: {}, oggi: '2026-12-01' });
  const isc = call('/aula-iscrizioni-attive').iscrizioni[0];
  assert.equal(isc.tipo, 'gruppo'); assert.equal(isc.prezzo, 15); assert.equal(isc.ogni, 6);
  const t = "c/c 570/**6782: il 16/12/26 alle 06:23 e' stato effettuato un accredito di E.90,00 per GIROCONTO/BONIFICO.";
  assert.equal(call('/aula-sms-visto', { testo: t }).visto, false);
  call('/aula-paga', { corso: 'g', studente: isc.studente, importo: 90, fonte: 'sms', testo: '[abbinato per importo] ' + t });
  assert.equal(call('/aula-sms-visto', { testo: t }).visto, true, 'lo stesso SMS dopo l\'abbinamento non si registra di nuovo');
});

test('storico dei ragazzi già seguiti: lezioni e saldi inseriti a mano, link personale', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const riga = (oggi, corso, stud) => call('/aula-quadro', { oggi }).righe.find((r) => r.corso === corso && r.studente === stud);

  // individuale: 8 lezioni prima dell'Aula (due con la data), 5 saldate
  const ind = call('/aula-crea-corso', { id: 'i1', tipo: 'individuale', nome: 'Marco Rossi', materia: 'Analisi 1', prezzo: 40, ogni: 1 }).corso;
  const marco = call('/aula-studente-nuovo', { corso: 'i1', nome: 'Marco', cognome: 'Rossi', telefono: '3331112222', email: '', oggi: '2026-12-16' });
  assert.ok(marco.ok && marco.invito && marco.codice === ind.invito);
  const date = ['2026-11-02', '', '2026-11-20'];
  assert.equal(call('/aula-storico-lezioni', { corso: 'i1', n: 8, date: [...date, '2026-12-16'], oggi: '2026-12-16' }).ok, false, 'niente date di oggi o future');
  assert.equal(call('/aula-storico-lezioni', { corso: 'i1', n: 8, date, contenuti: ['Limiti'], oggi: '2026-12-16' }).ok, true);
  call('/aula-studente-storico', { corso: 'i1', studente: marco.studente, saldate: 5, oggi: '2026-12-16' });
  let r = riga('2026-12-16', 'i1', marco.studente);
  assert.equal(r.fatte, 8, 'tutte le lezioni dello storico contano per lo studente individuale');
  assert.equal(r.nonPagate, 3); assert.equal(r.dovuto, 120); assert.equal(r.saldateStorico, 5);
  assert.equal(r.colore, 'giallo', 'le lezioni dello storico scadono dal giorno dell’inserimento');
  assert.equal(riga('2026-12-20', 'i1', marco.studente).colore, 'rosso', 'rosse dopo i 3 giorni');
  assert.equal(r.account, false);
  // la modifica dei saldati riscrive il pagamento dello storico, senza fattura
  call('/aula-studente-storico', { corso: 'i1', studente: marco.studente, saldate: 9, oggi: '2026-12-16' });
  r = riga('2026-12-16', 'i1', marco.studente);
  assert.equal(r.credito, 1); assert.equal(r.colore, 'verde');
  // dal 17/12/2026 un pagamento per lezione (le 8 lezioni) più la lezione pagata in anticipo, tutti senza fattura
  const ps = o.righe("SELECT * FROM aula_pagamenti WHERE studente = ?", marco.studente);
  assert.equal(ps.length, 9); assert.ok(ps.every((x) => x.fattura_stato === 'fuori-sito'));
  assert.equal(ps.filter((x) => x.lezione).length, 8); assert.equal(ps.find((x) => !x.lezione).importo, 40);
  assert.ok(Object.values(r.perLezione).every((x) => x.s === 'pagata' && x.importo === 40));
  // prezzo corretto (40 → 30): le lezioni pagate una per una restano pagate con il loro importo, il credito si ricalcola
  call('/aula-paga', { corso: 'i1', studente: marco.studente, importo: 40, fonte: 'manuale', oggi: '2026-12-16' });
  call('/aula-corso-aggiorna', { id: 'i1', campi: { prezzo: 30 }, oggi: '2026-12-16' });
  assert.equal(o.riga("SELECT importo FROM aula_pagamenti WHERE studente = ? AND fonte = 'storico' AND lezione IS NULL", marco.studente).importo, 30);
  assert.equal(o.riga("SELECT importo FROM aula_pagamenti WHERE studente = ? AND fonte = 'manuale'", marco.studente).importo, 40, 'i pagamenti veri restano in euro');
  r = riga('2026-12-16', 'i1', marco.studente);
  assert.equal(r.prezzo, 30); assert.equal(r.pagato, 390); assert.equal(r.credito, 2);
  call('/aula-corso-aggiorna', { id: 'i1', campi: { prezzo: 40 }, oggi: '2026-12-16' });
  o.sql.exec("DELETE FROM aula_pagamenti WHERE studente = ? AND fonte = 'manuale'", marco.studente);
  assert.equal(o.riga("SELECT importo FROM aula_pagamenti WHERE studente = ? AND fonte = 'storico' AND lezione IS NULL", marco.studente).importo, 40);
  // registro dello studente: numeri dall'1, «prima dell'Aula» senza data vera
  let pag = call('/aula-studente', { id: marco.studente, oggi: '2026-12-16' });
  const lez = pag.iscrizioni[0].lezioni;
  assert.deepEqual(lez.map((l) => l.n), [8, 7, 6, 5, 4, 3, 2, 1]);
  assert.ok(lez.every((l) => l.prima));
  assert.equal(lez.filter((l) => !l.senzaData).length, 2);
  assert.equal(lez.find((l) => l.n === 1).giorno, '2026-11-02', 'la data vera più vecchia resta la prima');
  assert.equal(pag.pagamenti[0].come, 'pagato prima dell’Aula');
  // Drive non deve proporre le lezioni dello storico come lezioni di oggi
  assert.ok(o.righe('SELECT inizio FROM aula_lezioni WHERE storico IS NOT NULL').every((l) => l.inizio < '2026-12-16'));

  // gruppo: 3 lezioni nell'Aula, poi 10 prima dell'Aula; Giulia c'è dalla lezione 4 e ne aveva saldate 5
  call('/aula-crea-corso', { id: 'g5', tipo: 'gruppo', nome: 'Gruppo 5', materia: 'Analisi 1', prezzo: 15, ogni: 5 });
  for (const g of ['2026-12-10', '2026-12-12', '2026-12-15']) call('/aula-entra', { corso: 'g5', chi: 'docente', oggi: g });
  call('/aula-storico-lezioni', { corso: 'g5', n: 10, oggi: '2026-12-16' });
  const giulia = call('/aula-studente-nuovo', { corso: 'g5', nome: 'Giulia', cognome: 'Bianchi', telefono: '3330000000', email: 'giulia@x.it', oggi: '2026-12-16' });
  assert.equal(call('/aula-studente-storico', { corso: 'g5', studente: giulia.studente, dalLezione: 99, oggi: '2026-12-16' }).ok, false);
  call('/aula-studente-storico', { corso: 'g5', studente: giulia.studente, dalLezione: 4, saldate: 5, oggi: '2026-12-16' });
  r = riga('2026-12-16', 'g5', giulia.studente);
  assert.equal(r.fatte, 10); assert.equal(r.dalN, 4); assert.equal(r.nonPagate, 5); assert.equal(r.colore, 'giallo', 'a 5 lezioni non pagate: arancione');
  assert.equal(call('/aula-quadro', { oggi: '2026-12-16' }).corsi.find((c) => c.id === 'g5').storico, 10);
  // chi si iscrive dopo non vede le lezioni dello storico da sbloccare (non hanno né video né PDF)
  const g5 = o.riga("SELECT invito FROM aula_corsi WHERE id = 'g5'").invito;
  const nuovo = call('/aula-iscrivi', { codice: g5, email: 'nuovo@x.it', nome: 'Nuovo', cognome: 'X', telefono: '3', fatturazione: {}, oggi: '2026-12-16' }).studente;
  pag = call('/aula-studente', { id: nuovo, oggi: '2026-12-16' });
  assert.equal(pag.iscrizioni[0].lezioni.length, 13, 'dal 22/12/2026 chi si iscrive vede tutte le lezioni'); assert.deepEqual(pag.iscrizioni[0].precedenti, []);
  assert.equal(call('/aula-oscura', { corso: 'g5', studente: nuovo, n: 13, oggi: '2026-12-16' }).oscurate, 13);
  pag = call('/aula-studente', { id: nuovo, oggi: '2026-12-16' });
  assert.deepEqual(pag.iscrizioni[0].precedenti.map((l) => l.n), [13, 12, 11]);

  // link personale: Marco si iscrive con il suo account e la scheda con lo storico prende la sua email
  call('/aula-iscrivi', { codice: ind.invito, personale: marco.invito, email: 'marco@x.it', nome: 'Marco', cognome: 'Rossi', telefono: '333', fatturazione: { cf: 'X' }, oggi: '2026-12-17' });
  assert.equal(o.riga('SELECT email FROM aula_studenti WHERE id = ?', marco.studente).email, 'marco@x.it');
  assert.equal(o.righe('SELECT * FROM aula_studenti WHERE nome = ?', 'Marco').length, 1);
  assert.equal(riga('2026-12-17', 'i1', marco.studente).fatte, 8);
  // stessa persona con un account già nell'Aula (un altro corso): le due schede si uniscono
  const anna = call('/aula-iscrivi', { codice: g5, email: 'anna@x.it', nome: 'Anna', cognome: 'Verdi', telefono: '1', fatturazione: {}, oggi: '2026-12-16' }).studente;
  call('/aula-crea-corso', { id: 'i2', tipo: 'individuale', nome: 'Anna Verdi', materia: 'Analisi 2', prezzo: 40, ogni: 1 });
  const annaPre = call('/aula-studente-nuovo', { corso: 'i2', nome: 'Anna', cognome: 'Verdi', telefono: '1', email: '', oggi: '2026-12-16' });
  call('/aula-storico-lezioni', { corso: 'i2', n: 2, oggi: '2026-12-16' });
  call('/aula-studente-storico', { corso: 'i2', studente: annaPre.studente, saldate: 1, oggi: '2026-12-16' });
  const i2 = o.riga("SELECT invito FROM aula_corsi WHERE id = 'i2'").invito;
  call('/aula-iscrivi', { codice: i2, personale: annaPre.invito, email: 'anna@x.it', nome: 'Anna', cognome: 'Verdi', telefono: '1', fatturazione: {}, oggi: '2026-12-17' });
  assert.equal(o.riga('SELECT COUNT(*) AS n FROM aula_studenti WHERE email = ? OR id = ?', 'anna@x.it', annaPre.studente).n, 1);
  const ra = riga('2026-12-17', 'i2', anna);
  assert.equal(ra.fatte, 2); assert.equal(ra.saldateStorico, 1);
  assert.ok(riga('2026-12-17', 'g5', anna), 'resta iscritta anche al gruppo');

  // una lezione dello storico si può togliere: se ne va anche il suo pagamento
  const una = o.riga("SELECT id FROM aula_lezioni WHERE corso = 'i2' AND storico IS NOT NULL ORDER BY giorno").id;
  assert.equal(o.riga('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE lezione = ?', una).n, 1);
  assert.equal(call('/aula-elimina', { tipo: 'lezione', id: una }).ok, true);
  assert.equal(o.riga('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE lezione = ?', una).n, 0);
  assert.equal(o.riga('SELECT COUNT(*) AS n FROM aula_lezioni WHERE id = ?', una).n, 0, 'nessuna riga annullata resta');
  const ra2 = riga('2026-12-17', 'i2', anna);
  assert.equal(ra2.fatte, 1); assert.equal(ra2.pagato, 0); assert.equal(ra2.dovuto, 40);
});

test('nessun corso si chiude da solo; quelli chiusi in automatico si riaprono una volta', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const chiudi = (id, g) => o.sql.exec("UPDATE aula_corsi SET stato = 'chiuso', chiuso = ? WHERE id = ?", g, id);
  const stati = () => Object.fromEntries(o.righe('SELECT id, stato FROM aula_corsi').map((c) => [c.id, c.stato]));
  for (const [id, tipo] of [['auto', 'individuale'], ['mano', 'individuale'], ['vuoto', 'individuale'], ['fermo', 'individuale'], ['gruppo', 'gruppo'], ['gauto', 'gruppo']]) {
    call('/aula-crea-corso', { id, tipo, nome: id, materia: 'Analisi 1', prezzo: 40, ogni: tipo === 'gruppo' ? 5 : 1 });
    if (id !== 'vuoto') call('/aula-studente-nuovo', { corso: id, nome: id, cognome: 'Rossi', telefono: '3', email: '', oggi: '2026-12-16' });
    call('/aula-storico-lezioni', { corso: id, n: 1, date: ['2026-12-10'], oggi: '2026-12-16' });
  }
  for (const id of ['auto', 'vuoto', 'gauto']) chiudi(id, '2026-12-26'); // vecchia regola: 16 + 10 giorni
  chiudi('mano', '2026-12-20');
  assert.deepEqual(call('/aula-manutenzione', { oggi: '2027-01-02' }).riaperti.sort(), ['auto', 'gauto']);
  const dopo = { auto: 'attivo', gauto: 'attivo', fermo: 'attivo', gruppo: 'attivo', mano: 'chiuso', vuoto: 'chiuso' };
  assert.deepEqual(stati(), dopo);
  // mesi dopo nessuno è uscito, e un corso chiuso da Carmine al decimo giorno non si riapre
  call('/aula-manutenzione', { oggi: '2027-04-02' });
  assert.deepEqual(stati(), dopo);
  chiudi('auto', '2026-12-26');
  assert.deepEqual(call('/aula-manutenzione', { oggi: '2027-04-03' }).riaperti, []);
  assert.equal(stati().auto, 'chiuso');
});

test('pagamento lezione per lezione: data, importo, interruttore, cancellazione completa, vecchio saldo convertito', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, { oggi: '2026-12-17', ...c })));
  const riga = (corso, stud) => call('/aula-quadro').righe.find((r) => r.corso === corso && r.studente === stud);

  // individuale: 4 lezioni dello storico con data e importo pagato riga per riga (40, 30, niente, 40)
  call('/aula-crea-corso', { id: 'i1', tipo: 'individuale', nome: 'Sara', materia: 'Analisi 1', prezzo: 40, ogni: 1 });
  const sara = call('/aula-studente-nuovo', { corso: 'i1', nome: 'Sara', cognome: 'Neri', telefono: '3', email: '' }).studente;
  call('/aula-storico-lezioni', { corso: 'i1', n: 4, date: ['2026-11-02', '2026-11-05', '2026-11-09', '2026-11-12'], pagate: [40, 30, null, 40] });
  let r = riga('i1', sara);
  const lez = o.righe("SELECT * FROM aula_lezioni WHERE corso = 'i1' ORDER BY giorno");
  assert.equal(r.fatte, 4); assert.equal(r.pagato, 110); assert.equal(r.nonPagate, 1); assert.equal(r.dovuto, 40, 'la lezione pagata 30 € è saldata');
  assert.deepEqual(lez.map((l) => r.perLezione[l.id].s), ['pagata', 'pagata', 'no', 'pagata']);
  assert.equal(r.perLezione[lez[1].id].importo, 30);
  assert.equal(o.riga('SELECT data FROM aula_pagamenti WHERE lezione = ?', lez[0].id).data, '2026-11-02', 'il pagamento dello storico ha la data della lezione');
  // interruttore: la terza diventa pagata (35 €), poi la seconda si spegne
  assert.equal(call('/aula-lezione-pagata', { lezione: lez[2].id, studente: sara, importo: 35 }).ok, true);
  r = riga('i1', sara); assert.equal(r.dovuto, 0); assert.equal(r.colore, 'verde');
  call('/aula-lezione-pagata', { lezione: lez[1].id, studente: sara, importo: null });
  r = riga('i1', sara); assert.equal(r.perLezione[lez[1].id].s, 'no'); assert.equal(r.dovuto, 40);
  assert.equal(o.riga('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE lezione = ?', lez[1].id).n, 0);
  // un pagamento senza lezione (carta) copre la lezione non pagata più vecchia
  call('/aula-paga', { corso: 'i1', studente: sara, importo: 40, fonte: 'stripe', testo: 'carta' });
  r = riga('i1', sara); assert.equal(r.perLezione[lez[1].id].s, 'coperta'); assert.equal(r.dovuto, 0);
  // data: si cambia, non può coincidere con un'altra lezione né essere futura
  assert.equal(call('/aula-lezione-data', { id: lez[3].id, giorno: '2026-11-02' }).ok, false);
  assert.equal(call('/aula-lezione-data', { id: lez[3].id, giorno: '2026-12-20' }).ok, false);
  assert.equal(call('/aula-lezione-data', { id: lez[3].id, giorno: '2026-11-13' }).ok, true);
  assert.equal(o.riga('SELECT data FROM aula_pagamenti WHERE lezione = ?', lez[3].id).data, '2026-11-13');
  // cancellazione: la lezione e il suo pagamento spariscono del tutto
  call('/aula-elimina', { tipo: 'lezione', id: lez[0].id });
  assert.equal(o.riga('SELECT COUNT(*) AS n FROM aula_lezioni WHERE id = ?', lez[0].id).n, 0);
  assert.equal(o.riga('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE lezione = ?', lez[0].id).n, 0);
  r = riga('i1', sara); assert.equal(r.fatte, 3); assert.equal(r.pagato, 115);
  // la lezione di oggi registrata dall'entrata non si cancella (rientrando si conterebbe di nuovo): si annulla
  call('/aula-entra', { corso: 'i1', chi: 'docente' });
  const oggiL = o.riga("SELECT id FROM aula_lezioni WHERE corso = 'i1' AND giorno = '2026-12-17'").id;
  assert.equal(call('/aula-elimina', { tipo: 'lezione', id: oggiL }).ok, false);
  assert.equal(call('/aula-lezione-data', { id: oggiL, giorno: '2026-12-01' }).ok, false, 'la data si cambia solo sulle lezioni inserite a mano');

  // gruppo: Luca dalla lezione 2, pagamenti scelti lezione per lezione
  call('/aula-crea-corso', { id: 'g1', tipo: 'gruppo', nome: 'G', materia: 'Analisi 1', prezzo: 15, ogni: 5 });
  call('/aula-storico-lezioni', { corso: 'g1', n: 4, date: ['2026-11-03', '2026-11-10', '2026-11-17', '2026-11-24'] });
  const luca = call('/aula-studente-nuovo', { corso: 'g1', nome: 'Luca', cognome: 'B', telefono: '3', email: '' }).studente;
  const lg = o.righe("SELECT id FROM aula_lezioni WHERE corso = 'g1' ORDER BY giorno");
  call('/aula-studente-storico', { corso: 'g1', studente: luca, dalLezione: 2, pagate: [{ lezione: lg[1].id, importo: 15 }, { lezione: lg[2].id, importo: 10 }, { lezione: lg[3].id, importo: null }] });
  r = riga('g1', luca);
  assert.equal(r.fatte, 3); assert.equal(r.pagato, 25); assert.equal(r.nonPagate, 1);
  assert.equal(r.perLezione[lg[0].id], undefined, 'la lezione prima del suo ingresso non conta');
  // se Luca ha cominciato più tardi (dalla lezione 3), il pagamento della lezione 2 se ne va: niente credito fantasma
  call('/aula-studente-storico', { corso: 'g1', studente: luca, dalLezione: 3 });
  r = riga('g1', luca); assert.equal(r.fatte, 2); assert.equal(r.pagato, 10); assert.equal(r.credito, 0);
  call('/aula-studente-storico', { corso: 'g1', studente: luca, dalLezione: 2, pagate: [{ lezione: lg[1].id, importo: 15 }] });
  // cancellare una lezione del gruppo toglie anche i pagamenti di quella lezione
  const prova = call('/aula-elimina', { tipo: 'lezione', id: lg[1].id, prova: true });
  assert.equal(prova.pagamenti, 1); assert.equal(prova.iscritti, 1);

  // vecchio saldo «N lezioni saldate» (un solo pagamento) convertito una volta in pagamenti per lezione
  call('/aula-crea-corso', { id: 'i2', tipo: 'individuale', nome: 'Vecchio', materia: 'Analisi 2', prezzo: 40, ogni: 1 });
  const vec = call('/aula-studente-nuovo', { corso: 'i2', nome: 'Ve', cognome: 'Cchio', telefono: '3', email: '' }).studente;
  call('/aula-storico-lezioni', { corso: 'i2', n: 3, date: ['2026-11-01', '2026-11-04', '2026-11-08'] });
  o.sql.exec(`INSERT INTO aula_pagamenti (id, studente, corso, importo, data, fonte, testo, fattura_stato, creato) VALUES ('vecchio', ?, 'i2', 200, '2026-12-16', 'storico', '5 lezioni saldate', 'fuori-sito', 'x')`, vec);
  o.sql.exec("DELETE FROM aula_impostazioni WHERE chiave = 'pagamenti_per_lezione'");
  A.creaTabelleAula(sql);
  const conv = o.righe("SELECT * FROM aula_pagamenti WHERE corso = 'i2' ORDER BY data");
  assert.equal(conv.filter((x) => x.lezione).length, 3); assert.equal(conv.find((x) => !x.lezione).importo, 80, 'le 2 lezioni in più restano credito');
  r = riga('i2', vec); assert.equal(r.credito, 2); assert.equal(r.pagato, 200);
  A.creaTabelleAula(sql);
  assert.equal(o.righe("SELECT * FROM aula_pagamenti WHERE corso = 'i2'").length, 4, 'la conversione si fa una volta sola');
});

// 19/12/2026, Carmine: «ci deve essere una differenza tra le lezioni saldate e le lezioni visibili». Ogni lezione ha due
// interruttori per studente, Visibile e Saldata. Uno studente già seguito, inserito nel gruppo alla lezione 12:
// le vede tutte e 12, ne ha saldate 6, ne deve saldare 6.
test('lezioni visibili e lezioni saldate: due interruttori indipendenti per ogni lezione', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const oggi = '2026-12-19';
  call('/aula-crea-corso', { id: 'g26', tipo: 'gruppo', nome: 'Gruppo 26', materia: 'Analisi 1', prezzo: 15, ogni: 5, meet: '' });
  const giorni = ['11-10', '11-12', '11-17', '11-19', '11-24', '11-26', '12-01', '12-03', '12-08', '12-10', '12-15', '12-17'].map((g) => '2026-' + g);
  for (const g of giorni) call('/aula-entra', { corso: 'g26', chi: 'docente', oggi: g });
  const lez = o.righe("SELECT id, giorno FROM aula_lezioni WHERE corso = 'g26' ORDER BY giorno");
  for (const k of [0, 2]) sql.exec('UPDATE aula_lezioni SET video = ? WHERE id = ?', 'VIDEO' + k, lez[k].id);
  const tizio = call('/aula-studente-nuovo', { corso: 'g26', nome: 'Tizio', cognome: 'Rossi', telefono: '', email: 'tizio@x.it', oggi }).studente;
  const io = () => call('/aula-studente', { id: tizio, oggi }).iscrizioni[0];
  const numeri = (q) => q.lezioni.map((l) => l.n).sort((a, b) => a - b);
  const storico = (stato) => call('/aula-studente-storico', { corso: 'g26', studente: tizio, oggi, lezioni: lez.map((l, k) => ({ lezione: l.id, ...stato(k) })) });

  // appena aggiunto dal pannello, prima di scegliere: non vede le lezioni già fatte
  assert.deepEqual(numeri(io()), []);

  // tutte visibili, le prime 6 saldate
  assert.equal(storico((k) => ({ visibile: true, importo: k < 6 ? 15 : null })).ok, true);
  let q = io();
  assert.deepEqual(numeri(q), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 'il registro ha tutte e 12 le lezioni');
  assert.equal(q.precedenti.length, 0);
  assert.deepEqual([q.quadro.vede, q.quadro.nascoste, q.quadro.fatte, q.quadro.pagato, q.quadro.dovuto, q.quadro.nonPagate], [12, 0, 12, 90, 90, 6]);
  assert.equal(q.quadro.perLezione[lez[0].id].s, 'pagata');
  assert.equal(q.quadro.perLezione[lez[11].id].s, 'no');
  assert.equal(call('/aula-video-clic', { lezione: lez[0].id, studente: tizio, oggi }).ok, true);

  // interruttore Visibile dalla scheda: la lezione 12 esce dal registro e dai conti, poi rientra
  assert.equal(call('/aula-lezione-visibile', { lezione: lez[11].id, studente: tizio, visibile: false, oggi }).ok, true);
  q = io();
  assert.deepEqual(numeri(q), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  assert.deepEqual([q.quadro.vede, q.quadro.nascoste, q.quadro.dovuto, q.quadro.perLezione[lez[11].id].s], [11, 1, 75, 'nascosta']);
  call('/aula-lezione-visibile', { lezione: lez[11].id, studente: tizio, visibile: true, oggi });
  assert.deepEqual([io().quadro.vede, io().quadro.dovuto], [12, 90]);

  // spegnere una lezione saldata toglie anche il suo pagamento (niente credito sulle altre)
  call('/aula-lezione-visibile', { lezione: lez[0].id, studente: tizio, visibile: false, oggi });
  q = io();
  assert.deepEqual([q.quadro.vede, q.quadro.pagato, q.quadro.dovuto, q.quadro.credito], [11, 75, 90, 0]);
  assert.equal(call('/aula-video-clic', { lezione: lez[0].id, studente: tizio, oggi }).ok, false, 'il video di una lezione spenta non si apre');

  // visibili a salti: 3, 4 e dalla 7 alla 12; saldate 3, 4, 7
  const acc = new Set([2, 3, 6, 7, 8, 9, 10, 11]);
  storico((k) => ({ visibile: acc.has(k), importo: [2, 3, 6].includes(k) ? 15 : null }));
  q = io();
  assert.deepEqual(numeri(q), [3, 4, 7, 8, 9, 10, 11, 12]);
  assert.deepEqual([q.quadro.vede, q.quadro.nascoste, q.quadro.pagato, q.quadro.dovuto], [8, 2, 45, 75]);
  assert.deepEqual(q.precedenti.map((l) => l.n), [2, 1], 'le lezioni prima della prima visibile restano fra le precedenti');
  assert.equal(o.righe('SELECT * FROM aula_pagamenti WHERE studente = ?', tizio).length, 3);

  // accendere dalla scheda una lezione prima dell'inizio: entra nel registro, quelle in mezzo restano spente
  call('/aula-lezione-visibile', { lezione: lez[0].id, studente: tizio, visibile: true, oggi });
  q = io();
  assert.deepEqual(numeri(q), [1, 3, 4, 7, 8, 9, 10, 11, 12]);
  assert.deepEqual([q.quadro.vede, q.quadro.nascoste, q.quadro.dovuto], [9, 3, 90]);

  // nessuna visibile: registro vuoto, niente da pagare; la lezione nuova del gruppo torna visibile e si conta
  storico(() => ({ visibile: false, importo: 15 }));
  q = io();
  assert.deepEqual([numeri(q).length, q.quadro.dovuto, q.quadro.pagato], [0, 0, 0]);
  call('/aula-entra', { corso: 'g26', chi: 'docente', oggi: '2026-12-22' });
  q = call('/aula-studente', { id: tizio, oggi: '2026-12-22' }).iscrizioni[0];
  assert.deepEqual([numeri(q), q.quadro.dovuto], [[13], 15]);

  // gli altri iscritti non cambiano; togliendo lo studente dal corso non restano righe
  const anna = call('/aula-iscrivi', { codice: o.riga("SELECT invito FROM aula_corsi WHERE id = 'g26'").invito, email: 'anna@x.it', nome: 'Anna', cognome: 'Bianchi', telefono: '', fatturazione: {}, oggi: '2026-11-10' }).studente;
  const qa = call('/aula-studente', { id: anna, oggi }).iscrizioni[0].quadro;
  assert.deepEqual([qa.vede, qa.nascoste], [13, 0]);
  call('/aula-elimina', { tipo: 'iscrizione', corso: 'g26', studente: tizio, oggi });
  assert.equal(o.righe('SELECT * FROM aula_nascoste').length, 0);
});

test('ore pagate in anticipo fuori dal sito: le lezioni nuove risultano saldate da sole', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const oggi = '2026-12-20';
  // Caso di Carmine: 10 ore pagate fuori dal sito, 6 fatte e 4 da fare.
  call('/aula-crea-corso', { id: 'im', tipo: 'individuale', nome: 'Mario Bianchi', materia: 'Analisi 1', prezzo: 40, ogni: 1, meet: 'https://meet.google.com/abc-defg-hij' });
  const mario = call('/aula-studente-nuovo', { corso: 'im', nome: 'Mario', cognome: 'Bianchi', telefono: '', email: '', oggi }).studente;
  call('/aula-storico-lezioni', { corso: 'im', n: 6, date: [], contenuti: [], ore: [], pagate: [40, 40, 40, 40, 40, 40], oggi });
  const q = (g = oggi) => call('/aula-quadro', { oggi: g }).righe.find((r) => r.studente === mario && r.corso === 'im');
  const stati = (r) => Object.values(r.perLezione).map((x) => x.s);
  assert.deepEqual([q().fatte, q().pagato, q().dovuto, q().credito], [6, 240, 0, 0]);
  let r = call('/aula-anticipo', { corso: 'im', studente: mario, ore: 4, oggi });
  assert.deepEqual([r.ok, r.credito, r.resto], [true, 4, 0]);
  assert.deepEqual([q().pagato, q().dovuto, q().credito, q().colore], [400, 0, 4, 'verde']);
  const pa = o.riga("SELECT * FROM aula_pagamenti WHERE fonte = 'anticipo'");
  assert.deepEqual([pa.importo, pa.lezione, pa.fattura_stato], [160, null, 'fuori-sito'], 'un pagamento senza lezione, senza fattura automatica');
  // due lezioni nuove: saldate da sole, il credito scala
  call('/aula-entra', { corso: 'im', chi: 'docente', oggi: '2026-12-21' });
  call('/aula-entra', { corso: 'im', chi: 'docente', oggi: '2026-12-22' });
  let d = q('2026-12-22');
  assert.deepEqual([d.fatte, d.dovuto, d.nonPagate, d.credito, d.colore], [8, 0, 0, 2, 'verde']);
  assert.deepEqual(stati(d).slice(-2), ['coperta', 'coperta']);
  // una lezione di 2 ore scala 2 ore
  call('/aula-entra', { corso: 'im', chi: 'docente', oggi: '2026-12-23' });
  call('/aula-lezione-ore', { id: o.riga("SELECT id FROM aula_lezioni WHERE corso = 'im' AND giorno = '2026-12-23'").id, ore: 2 });
  d = q('2026-12-23');
  assert.deepEqual([d.ore, d.dovuto, d.credito], [10, 0, 0]);
  // finite le ore in anticipo, la lezione dopo è da pagare
  call('/aula-entra', { corso: 'im', chi: 'docente', oggi: '2026-12-24' });
  d = q('2026-12-24');
  assert.deepEqual([d.dovuto, d.nonPagate, stati(d).at(-1)], [40, 1, 'no']);
  // lo stesso numero non cambia nulla; un numero nuovo corregge lo stesso pagamento, zero lo toglie
  r = call('/aula-anticipo', { corso: 'im', studente: mario, ore: 3, oggi: '2026-12-24' });
  assert.deepEqual([r.credito, r.nonPagate], [2, 0], 'le ore in anticipo coprono prima la lezione non saldata');
  assert.equal(o.righe("SELECT * FROM aula_pagamenti WHERE fonte = 'anticipo'").length, 1);
  assert.equal(o.riga("SELECT importo FROM aula_pagamenti WHERE fonte = 'anticipo'").importo, 280);
  r = call('/aula-anticipo', { corso: 'im', studente: mario, ore: 2, oggi: '2026-12-24' });
  assert.equal(o.riga("SELECT importo FROM aula_pagamenti WHERE fonte = 'anticipo'").importo, 280, 'stesso numero: nessuna modifica');
  r = call('/aula-anticipo', { corso: 'im', studente: mario, ore: 0, oggi: '2026-12-24' });
  assert.deepEqual([r.credito, r.resto, o.riga("SELECT importo FROM aula_pagamenti WHERE fonte = 'anticipo'").importo], [0, 0, 200]);
  // con altri pagamenti registrati («Pagato», carta) si riduce prima il pagamento in anticipo; finito quello, il credito
  // che resta viene dagli altri pagamenti e da qui non si toglie
  call('/aula-paga', { corso: 'im', studente: mario, importo: 120, fonte: 'manuale', oggi: '2026-12-24' });
  assert.equal(q('2026-12-24').credito, 3);
  r = call('/aula-anticipo', { corso: 'im', studente: mario, ore: 0, oggi: '2026-12-24' });
  assert.deepEqual([r.ok, r.credito, r.resto, o.riga("SELECT importo FROM aula_pagamenti WHERE fonte = 'anticipo'").importo], [true, 0, 0, 80]);
  call('/aula-paga', { corso: 'im', studente: mario, importo: 120, fonte: 'manuale', oggi: '2026-12-24' });
  r = call('/aula-anticipo', { corso: 'im', studente: mario, ore: 0, oggi: '2026-12-24' });
  assert.deepEqual([r.ok, r.credito, r.resto], [true, 1, 1]);
  assert.equal(o.righe("SELECT * FROM aula_pagamenti WHERE fonte = 'anticipo'").length, 0);
  assert.equal(call('/aula-anticipo', { corso: 'im', studente: mario, ore: -1 }).ok, false);
  assert.equal(call('/aula-anticipo', { corso: 'im', studente: 'nessuno', ore: 2 }).ok, false);

  // Gruppo: stesso meccanismo, anche per uno studente aggiunto con le lezioni già saldate
  call('/aula-crea-corso', { id: 'g7', tipo: 'gruppo', nome: 'Gruppo 7', materia: 'Analisi 2', prezzo: 15, ogni: 5, meet: 'https://meet.google.com/zzz-yyyy-xxx' });
  for (const g of ['2026-12-01', '2026-12-03', '2026-12-08']) call('/aula-entra', { corso: 'g7', chi: 'docente', oggi: g });
  const lez = o.righe("SELECT id FROM aula_lezioni WHERE corso = 'g7' ORDER BY giorno");
  const lia = call('/aula-studente-nuovo', { corso: 'g7', nome: 'Lia', cognome: 'Verdi', telefono: '', email: '', oggi }).studente;
  call('/aula-studente-storico', { corso: 'g7', studente: lia, lezioni: lez.map((l) => ({ lezione: l.id, visibile: true, importo: 15 })), oggi });
  assert.equal(call('/aula-anticipo', { corso: 'g7', studente: lia, ore: 2, oggi }).credito, 2);
  call('/aula-entra', { corso: 'g7', chi: 'docente', oggi: '2026-12-21' });
  const ql = call('/aula-quadro', { oggi: '2026-12-21' }).righe.find((x) => x.studente === lia);
  assert.deepEqual([ql.fatte, ql.pagato, ql.dovuto, ql.credito, ql.perLezione[o.riga("SELECT id FROM aula_lezioni WHERE corso = 'g7' AND giorno = '2026-12-21'").id].s], [4, 75, 0, 1, 'coperta']);
  // la pagina dello studente dice che ha lezioni già pagate
  const pagina = call('/aula-studente', { id: lia, oggi: '2026-12-21' });
  assert.equal(pagina.iscrizioni[0].quadro.credito, 1);
  assert.equal(pagina.pagamenti.find((p) => p.importo === 30).come, 'registrato da Carmine');
});

test('lezioni da saldare accanto al saldo: si contano le lezioni, non le ore', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const oggi = '2026-12-22';
  // individuale: tre lezioni, la seconda di 2 ore, nessuna saldata → 3 lezioni (4 ore), 160 €
  call('/aula-crea-corso', { id: 'ig', tipo: 'individuale', nome: 'Giorgio Neri', materia: 'Analisi 1', prezzo: 40, ogni: 1 });
  const gio = call('/aula-studente-nuovo', { corso: 'ig', nome: 'Giorgio', cognome: 'Neri', telefono: '', email: '', oggi: '2026-12-01' }).studente;
  o.sql.exec("UPDATE aula_iscrizioni SET dal = '2026-12-01' WHERE corso = 'ig'");
  for (const g of ['2026-12-10', '2026-12-14', '2026-12-18']) call('/aula-entra', { corso: 'ig', chi: 'docente', oggi: g });
  const idL = (g) => o.riga("SELECT id FROM aula_lezioni WHERE corso = 'ig' AND giorno = ?", g).id;
  call('/aula-lezione-ore', { id: idL('2026-12-14'), ore: 2 });
  const q = () => call('/aula-quadro', { oggi }).righe.find((r) => r.studente === gio);
  assert.deepEqual([q().lezioniNonPagate, q().nonPagate, q().dovuto], [3, 4, 160]);
  // un pagamento di 40 € copre la prima lezione; altri 40 € coprono solo metà della lezione di 2 ore, che resta da saldare
  call('/aula-paga', { corso: 'ig', studente: gio, importo: 40, oggi });
  assert.deepEqual([q().lezioniNonPagate, q().nonPagate, q().dovuto], [2, 3, 120]);
  call('/aula-paga', { corso: 'ig', studente: gio, importo: 40, oggi });
  assert.deepEqual([q().lezioniNonPagate, q().nonPagate, q().dovuto], [2, 2, 80]);
  // la lezione segnata pagata con il suo interruttore non è più da saldare
  call('/aula-lezione-pagata', { lezione: idL('2026-12-18'), studente: gio, importo: 40, oggi });
  assert.deepEqual([q().lezioniNonPagate, q().nonPagate, q().dovuto], [1, 1, 40]);
  call('/aula-paga', { corso: 'ig', studente: gio, importo: 40, oggi });
  assert.deepEqual([q().lezioniNonPagate, q().nonPagate, q().dovuto, q().colore], [0, 0, 0, 'verde']);
});

test('gruppi: chi si iscrive vede tutte le lezioni, da pagare; le lezioni si oscurano solo se lo decide Carmine', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const g = call('/aula-crea-corso', { id: 'g', tipo: 'gruppo', nome: 'Gruppo', materia: 'Analisi 1', prezzo: 15, ogni: 5, meet: 'https://meet.google.com/abc-defg-hij' });
  const isc = (nome, oggi) => call('/aula-iscrivi', { codice: g.corso.invito, email: nome + '@x.it', nome, cognome: 'Rossi', telefono: '333', fatturazione: {}, oggi }).studente;
  const riga = (oggi, studente) => call('/aula-quadro', { oggi }).righe.find((r) => r.corso === 'g' && r.studente === studente);
  const pagina = (studente, oggi) => call('/aula-studente', { id: studente, oggi }).iscrizioni[0];
  const L = (n) => o.riga('SELECT id FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno LIMIT 1 OFFSET ?', 'g', n - 1).id;

  // Il gruppo esiste già fuori dal sito: i ragazzi si iscrivono, poi Carmine inserisce le lezioni fatte prima.
  const anna = isc('anna', '2026-12-17'), bruno = isc('bruno', '2026-12-20');
  assert.equal(riga('2026-12-20', anna).avviso, false, 'nessuna lezione svolta: nessun avviso');
  call('/aula-storico-lezioni', { corso: 'g', n: 6, date: ['2026-12-01', '2026-12-03', '2026-12-05', '2026-12-08', '2026-12-10', '2026-12-12'], oggi: '2026-12-22' });
  for (const s of [anna, bruno]) {
    const p = pagina(s, '2026-12-22');
    assert.deepEqual(p.lezioni.map((l) => l.n), [6, 5, 4, 3, 2, 1], 'vede tutte le lezioni inserite');
    assert.deepEqual(p.precedenti, [], 'nessuna lezione da sbloccare');
    assert.equal(p.quadro.lezioniNonPagate, 6); assert.equal(p.quadro.dovuto, 90);
    assert.ok(Object.values(p.quadro.perLezione).every((x) => x.s === 'no'), 'tutte da pagare');
  }
  // non saldata non vuol dire chiusa: il video si apre
  call('/aula-lezione-dati', { id: L(2), campi: { video: 'fileVideo2' } });
  assert.equal(call('/aula-video-clic', { lezione: L(2), studente: anna }).ok, true);
  // Carmine aggiorna il singolo studente: 4 saldate, 2 ancora da pagare, tutte visibili
  for (const n of [1, 2, 3, 4]) call('/aula-lezione-pagata', { lezione: L(n), studente: anna, importo: 15, oggi: '2026-12-22' });
  let p = pagina(anna, '2026-12-22');
  assert.equal(p.lezioni.length, 6); assert.equal(p.quadro.lezioniNonPagate, 2); assert.equal(p.quadro.perLezione[L(1)].s, 'pagata'); assert.equal(p.quadro.perLezione[L(6)].s, 'no');

  // Una lezione dal vivo, poi Carla si iscrive dal link: vede tutto e nel pannello compare l'avviso.
  call('/aula-entra', { corso: 'g', chi: 'docente', oggi: '2026-12-22' });
  const carla = isc('carla', '2026-12-23');
  let r = riga('2026-12-23', carla);
  assert.equal(r.avviso, true); assert.equal(r.lezioniPrima, 7); assert.equal(r.iscritto.length, 10); assert.equal(r.oscurate, 0); assert.equal(r.vede, 7); assert.equal(r.lezioniNonPagate, 7);
  assert.equal(pagina(carla, '2026-12-23').lezioni.length, 7);
  // «Oscura lezioni»: le prime 5 escono dal registro e dal saldo, si aprono a 12 € l'una
  assert.equal(call('/aula-oscura', { corso: 'g', studente: carla, n: 99 }).ok, false);
  assert.equal(call('/aula-oscura', { corso: 'g', studente: carla, n: 5, oggi: '2026-12-23' }).oscurate, 5);
  r = riga('2026-12-23', carla);
  assert.equal(r.avviso, false); assert.equal(r.oscurate, 5); assert.equal(r.dalN, 6); assert.equal(r.vede, 2); assert.equal(r.dovuto, 30);
  p = pagina(carla, '2026-12-23');
  assert.deepEqual(p.lezioni.map((l) => l.n), [7, 6]); assert.deepEqual(p.precedenti.map((l) => l.n), [2], 'da sbloccare solo quelle con video o PDF');
  assert.equal(call('/aula-video-clic', { lezione: L(2), studente: carla }).ok, false, 'oscurata: chiusa');
  // gli altri non cambiano; una lezione più vecchia aggiunta dopo arriva a chi vede tutto, non a Carla
  call('/aula-storico-lezioni', { corso: 'g', n: 1, date: ['2026-11-28'], oggi: '2026-12-23' });
  assert.equal(pagina(anna, '2026-12-23').lezioni.length, 8); assert.equal(pagina(bruno, '2026-12-23').lezioni.length, 8);
  assert.equal(riga('2026-12-23', carla).vede, 2); assert.equal(riga('2026-12-23', carla).oscurate, 6);
  // una lezione saldata non si oscura
  assert.match(call('/aula-oscura', { corso: 'g', studente: anna, n: 3, oggi: '2026-12-23' }).errore, /saldat/);
  assert.equal(pagina(anna, '2026-12-23').lezioni.length, 8);
  // «Le vede tutte»: tornano nel registro, da pagare
  assert.equal(call('/aula-oscura', { corso: 'g', studente: carla, n: 0, oggi: '2026-12-23' }).oscurate, 0);
  p = pagina(carla, '2026-12-23');
  assert.equal(p.lezioni.length, 8); assert.deepEqual(p.precedenti, []); assert.equal(p.quadro.lezioniNonPagate, 8);
  // «Va bene così» su un nuovo iscritto: resta tutto visibile e l'avviso sparisce
  const dino = isc('dino', '2026-12-24');
  assert.equal(riga('2026-12-24', dino).avviso, true);
  call('/aula-oscura', { corso: 'g', studente: dino, n: 0, oggi: '2026-12-24' });
  r = riga('2026-12-24', dino);
  assert.equal(r.avviso, false); assert.equal(r.vede, 8);
});

test('link unico per i nuovi studenti individuali: l\'aula nasce all\'iscrizione, avviso in Oggi, mai due aule, link nuovo', async () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql); A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const riga = (oggi, stud) => call('/aula-quadro', { oggi }).righe.find((r) => r.studente === stud);

  // il codice nasce quando il pannello lo chiede e poi resta lo stesso
  assert.equal(call('/aula-invito', { codice: '' }).individuali, false);
  const cod = call('/aula-quadro', { oggi: '2026-12-23' }).invitoIndividuali;
  assert.equal(cod.length, 10);
  assert.equal(call('/aula-quadro', { oggi: '2026-12-23' }).invitoIndividuali, cod);
  assert.deepEqual(call('/aula-invito', { codice: cod }), { corso: null, individuali: true });
  assert.equal(call('/aula-invito', { codice: 'SBAGLIATO1' }).individuali, false);

  const dati = (k, piu = {}) => ({ codice: cod, email: k + '@x.it', nome: k[0].toUpperCase() + k.slice(1), cognome: 'Bianchi', telefono: '3331112222', google: k + '@gmail.com',
    fatturazione: { cf: 'BNCXXX00A00A000A' }, materia: 'Analisi 1', oggi: '2026-12-23', ...piu });
  assert.equal(call('/aula-iscrivi-link', dati('ugo', { codice: 'SBAGLIATO1' })).ok, false, 'codice sbagliato: niente');
  assert.equal(o.righe('SELECT * FROM aula_corsi').length, 0);

  // Ugo si registra: aula individuale con il suo nome, la materia scritta da lui, prezzo standard, già attiva
  const u = call('/aula-iscrivi-link', dati('ugo'));
  assert.equal(u.ok, true); assert.equal(u.nuovo, true); assert.equal(u.nome, 'Ugo Bianchi');
  let co = o.riga('SELECT * FROM aula_corsi WHERE id = ?', u.corso);
  assert.equal(co.tipo, 'individuale'); assert.equal(co.nome, 'Ugo Bianchi'); assert.equal(co.materia, 'Analisi 1');
  assert.equal(co.prezzo, A.AULA.individuale.prezzo); assert.equal(co.ogni, A.AULA.individuale.ogni); assert.equal(co.stato, 'attivo'); assert.ok(co.dal_link);
  assert.deepEqual(call('/aula-individuale-di', { email: 'ugo@x.it' }), { corso: u.corso, attivo: true });
  // la stanza di Meet arriva subito dopo
  call('/aula-corso-meet', { id: u.corso, meet: 'https://meet.google.com/abc-defg-hij', meetEvento: 'ev1' });
  let r = riga('2026-12-23', u.studente);
  assert.equal(r.tipo, 'individuale'); assert.equal(r.dalLink, true); assert.equal(r.avviso, true); assert.equal(r.senzaMeet, false); assert.equal(r.materia, 'Analisi 1'); assert.equal(r.stato, 'attivo');
  // lo studente vede la sua aula e la lezione si conta come per ogni individuale
  call('/aula-entra', { corso: u.corso, chi: 'docente', oggi: '2026-12-23' });
  const p = call('/aula-studente', { id: u.studente, oggi: '2026-12-23' });
  assert.equal(p.iscrizioni.length, 1); assert.equal(p.iscrizioni[0].quadro.fatte, 1); assert.equal(p.iscrizioni[0].quadro.dovuto, 40);

  // secondo invio (doppio clic o link riaperto): stessa aula, nessun doppione
  const u2 = call('/aula-iscrivi-link', dati('ugo', { materia: 'Analisi 2' }));
  assert.equal(u2.ok, true); assert.equal(u2.gia, true); assert.equal(u2.corso, u.corso); assert.equal(u2.nuovo, undefined);
  assert.equal(o.righe("SELECT * FROM aula_corsi WHERE tipo = 'individuale'").length, 1);

  // «Va bene così»: l'avviso sparisce, il segno «dal link» resta
  call('/aula-link-visto', { corso: u.corso, studente: u.studente });
  r = riga('2026-12-23', u.studente);
  assert.equal(r.avviso, false); assert.equal(r.dalLink, true);

  // archiviato (corso chiuso): resta la sua aula; uscito, poi si registra di nuovo dal link: torna attiva la stessa aula
  call('/aula-corso-aggiorna', { id: u.corso, campi: { stato: 'chiuso' } });
  assert.deepEqual(call('/aula-individuale-di', { email: 'ugo@x.it' }), { corso: u.corso, attivo: true });
  o.sql.exec("UPDATE aula_iscrizioni SET stato = 'uscito', al = '2026-12-23' WHERE corso = ?", u.corso);
  assert.deepEqual(call('/aula-individuale-di', { email: 'ugo@x.it' }), { corso: u.corso, attivo: false });
  assert.equal(call('/aula-iscrivi-link', dati('ugo')).corso, u.corso);
  assert.equal(o.riga('SELECT stato FROM aula_corsi WHERE id = ?', u.corso).stato, 'attivo');
  assert.equal(o.riga('SELECT stato FROM aula_iscrizioni WHERE corso = ?', u.corso).stato, 'attivo');

  // chi è già in un gruppo e si registra dal link: stessa scheda, un'aula individuale in più; l'email dei video non cambia
  const g = call('/aula-crea-corso', { id: 'g', tipo: 'gruppo', nome: 'Gruppo 30', materia: 'Analisi 1', prezzo: 15, ogni: 5, meet: 'https://meet.google.com/zzz-yyyy-xxx' });
  const vera = call('/aula-iscrivi', { codice: g.corso.invito, email: 'vera@x.it', nome: 'Vera', cognome: 'Neri', telefono: '3330000000', fatturazione: {}, google: 'vera.video@gmail.com', oggi: '2026-12-20' }).studente;
  const v = call('/aula-iscrivi-link', dati('vera', { cognome: 'Neri', google: 'altra@gmail.com' }));
  assert.equal(v.studente, vera); assert.equal(v.nuovo, true);
  assert.equal(o.riga('SELECT google FROM aula_studenti WHERE id = ?', vera).google, 'vera.video@gmail.com');
  assert.equal(o.righe('SELECT * FROM aula_iscrizioni WHERE studente = ?', vera).length, 2);

  // «Rimuovi»: un estraneo sparisce del tutto (aula, iscrizione, scheda) e la stanza da cancellare torna indietro
  const z = call('/aula-iscrivi-link', dati('zeno'));
  call('/aula-corso-meet', { id: z.corso, meet: 'https://meet.google.com/qqq-wwww-eee', meetEvento: 'ev9' });
  assert.equal(call('/aula-link-rimuovi', { corso: z.corso, studente: z.studente, prova: true }).prova, true);
  assert.ok(o.riga('SELECT 1 FROM aula_corsi WHERE id = ?', z.corso), 'la prova non cancella');
  const via = call('/aula-link-rimuovi', { corso: z.corso, studente: z.studente });
  assert.equal(via.ok, true); assert.equal(via.evento, 'ev9');
  assert.equal(o.riga('SELECT 1 FROM aula_corsi WHERE id = ?', z.corso), null);
  assert.equal(o.riga('SELECT 1 FROM aula_studenti WHERE id = ?', z.studente), null);
  // chi ha anche un gruppo perde solo l'aula nata dal link
  assert.equal(call('/aula-link-rimuovi', { corso: v.corso, studente: vera }).ok, true);
  assert.ok(o.riga('SELECT 1 FROM aula_studenti WHERE id = ?', vera));
  assert.equal(o.righe('SELECT * FROM aula_iscrizioni WHERE studente = ?', vera).length, 1);
  // «Rimuovi» vale solo per le aule nate dal link
  const mano = call('/aula-crea-corso', { id: 'mano', tipo: 'individuale', nome: 'Lia Verdi', materia: 'Analisi 2', prezzo: 40, ogni: 1, meet: '' });
  assert.equal(call('/aula-link-rimuovi', { corso: mano.corso.id, studente: 'x' }).ok, false);

  // link nuovo: il vecchio smette di funzionare
  const cod2 = call('/aula-invito-individuali', { nuovo: true }).codice;
  assert.notEqual(cod2, cod);
  assert.equal(call('/aula-invito', { codice: cod }).individuali, false);
  assert.equal(call('/aula-iscrivi-link', dati('tina')).ok, false);
  assert.equal(call('/aula-iscrivi-link', dati('tina', { codice: cod2 })).ok, true);

  // tetto di sicurezza: oltre il limite di aule nuove in 24 ore il link non ne crea altre
  let ultimo;
  for (let k = 0; k < 30; k++) ultimo = call('/aula-iscrivi-link', dati('s' + k, { codice: cod2 }));
  assert.equal(ultimo.ok, false); assert.equal(ultimo.motivo, 'limite');
  assert.equal(o.riga('SELECT COUNT(*) AS n FROM aula_corsi WHERE dal_link IS NOT NULL').n, 25);
  // chi ha già la sua aula rientra anche con il tetto raggiunto
  assert.equal(call('/aula-iscrivi-link', dati('ugo', { codice: cod2 })).ok, true);

  // pagina /prenota del sito (27/12/2026): codice fisso «sito», tetto suo, stessa scheda nel pannello con il segno «dal sito»
  assert.equal(call('/aula-invito', { codice: 'sito' }).individuali, true);
  const w = call('/aula-iscrivi-link', dati('walter', { codice: 'sito' }));
  assert.equal(w.ok, true); assert.equal(w.nuovo, true);
  const rigaW = call('/aula-quadro', { oggi: '2026-12-23' }).righe.find((r) => r.studente === w.studente);
  assert.equal(rigaW.dalSito, true); assert.equal(rigaW.dalLink, true); assert.equal(rigaW.avviso, true); assert.equal(rigaW.prezzo, 40);
  assert.equal(call('/aula-iscrivi-link', dati('walter', { codice: 'sito' })).corso, w.corso, 'mai due aule');
  call('/aula-invito-individuali', { nuovo: true });
  assert.equal(call('/aula-invito', { codice: 'sito' }).individuali, true, 'il link nuovo non spegne la pagina del sito');
  o.sql.exec("UPDATE aula_impostazioni SET valore = ? WHERE chiave = 'invito_individuali'", cod2);
  call('/aula-link-rimuovi', { corso: w.corso, studente: w.studente, oggi: '2026-12-23' });

  // ----- le stesse cose dalle pagine del sito (Worker): Google non risponde, quindi l'aula nasce senza la stanza di Meet -----
  o.sql.exec("UPDATE aula_corsi SET dal_link = '2026-01-01T00:00:00.000Z' WHERE dal_link IS NOT NULL"); // il tetto delle 24 ore non c'entra più
  globalThis.fetch = async () => { throw new Error('nessuna rete nel test'); };
  const aDO = async (env, path, c = {}) => call(path, c);
  const h = (io) => ({ aDO, json: (d, st = 200, hd = {}) => new Response(JSON.stringify(d), { status: st, headers: hd }), leggiCookie: () => null,
    leggiToken: async () => null, firmaToken: async () => 'x', normalizza: (x) => String(x).trim().toLowerCase(), emailValida: (x) => /@/.test(x), utenteCollegato: async () => io });
  const chiedi = async (indirizzo, io, corpo) => A.gestisciAula(new Request('https://sito.test' + indirizzo, corpo ? { method: 'POST', body: JSON.stringify(corpo), headers: { 'content-type': 'application/json' } } : {}),
    {}, { waitUntil() {} }, new URL('https://sito.test' + indirizzo).pathname, h(io));
  let rr = await chiedi('/aula/invito/' + cod2, null);
  assert.equal(rr.status, 302); assert.equal(rr.headers.get('location'), 'https://sito.test/corso-dal-vivo/iscrizione?i=' + cod2);
  assert.equal((await chiedi('/api/aula/invito?i=' + cod, null)).status, 404, 'il link vecchio non esiste più');
  let d = await (await chiedi('/api/aula/invito?i=' + cod2, null)).json();
  assert.equal(d.corso.nuovo, true); assert.equal(d.corso.tipo, 'individuale'); assert.equal(d.corso.prezzo, undefined, 'il prezzo non si mostra'); assert.equal(d.account, null);
  const io = { email: 'nora@x.it', nome: 'Nora Gialli' };
  d = await (await chiedi('/api/aula/invito?i=' + cod2, io)).json();
  assert.equal(d.account.email, 'nora@x.it'); assert.equal(d.iscritto, false); assert.equal(d.studente, null);
  const modulo = { codice: cod2, nome: 'Nora', cognome: 'Gialli', telefono: '333 1112222', google: 'nora@gmail.com', cf: '12345678903', indirizzo: 'Via Roma 1', cap: '81033',
    comune: 'Casal di Principe', provincia: 'CE', paese: 'IT', accetto: true };
  rr = await chiedi('/api/aula/iscriviti', io, modulo);
  assert.equal(rr.status, 400); assert.match((await rr.json()).errore, /materia/, 'senza la materia non nasce niente');
  assert.equal(call('/aula-individuale-di', { email: 'nora@x.it' }).corso, null);
  rr = await chiedi('/api/aula/iscriviti', io, { ...modulo, materia: 'Analisi 2' });
  const fatto = await rr.json();
  assert.equal(rr.status, 200); assert.equal(fatto.ok, true); assert.equal(fatto.dove, '/account#prenota-lezione');
  co = o.riga('SELECT * FROM aula_corsi WHERE id = ?', fatto.corso);
  assert.equal(co.nome, 'Nora Gialli'); assert.equal(co.materia, 'Analisi 2'); assert.equal(co.meet, '', 'Google non ha risposto: la stanza si aggiunge dalla scheda');
  assert.equal(call('/aula-quadro', {}).righe.find((x) => x.corso === fatto.corso).senzaMeet, true);
  // secondo invio: stessa aula; il link riaperto porta al corso
  rr = await chiedi('/api/aula/iscriviti', io, { ...modulo, materia: 'Analisi 2' });
  const bis = await rr.json();
  assert.equal(bis.corso, fatto.corso); assert.equal(bis.dove, '');
  d = await (await chiedi('/api/aula/invito?i=' + cod2, io)).json();
  assert.equal(d.iscritto, true); assert.equal(d.corso.id, fatto.corso); assert.equal(d.daCompletare, false);
  // il link di un gruppo continua a funzionare come prima
  d = await (await chiedi('/api/aula/invito?i=' + g.corso.invito, io)).json();
  assert.equal(d.corso.id, 'g'); assert.equal(d.corso.nuovo, undefined); assert.equal(d.corso.prezzo, 15);
});

test('ore: una lezione di 2 ore prende due numeri («3+4») e il quadro dice le ore pagate', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const g = call('/aula-crea-corso', { id: 'g', tipo: 'gruppo', nome: 'Gruppo ore', materia: 'Analisi 1', prezzo: 15, ogni: 5 });
  const oggi = '2026-12-31';
  call('/aula-storico-lezioni', { corso: 'g', n: 5, date: ['2026-12-01', '2026-12-03', '2026-12-05', '2026-12-08', '2026-12-10'], ore: [1, 1, 2, 1, 3], oggi });
  const st = call('/aula-iscrivi', { codice: g.corso.invito, email: 'ore@x.it', nome: 'Ada', cognome: 'Ore', telefono: '1', fatturazione: {}, oggi }).studente;
  const io = () => call('/aula-studente', { id: st, oggi }).iscrizioni[0], riga = () => call('/aula-quadro', { oggi }).righe[0];
  assert.deepEqual(io().lezioni.map((l) => l.n), ['6+7+8', 5, '3+4', 2, 1]);
  assert.equal(call('/aula-quadro', { oggi }).corsi[0].lezioniFatte, 8, 'il totale è il numero dell’ultima lezione');
  assert.deepEqual([riga().ore, riga().orePagate, riga().nonPagate, riga().lezioniPrima], [8, 0, 8, 8]);

  // pagamento libero (3 ore) più una lezione di 2 ore segnata saldata
  call('/aula-paga', { corso: 'g', studente: st, importo: 45, data: oggi, fonte: 'manuale' });
  const due = io().lezioni.find((l) => l.n === '3+4').id;
  call('/aula-lezione-pagata', { lezione: due, studente: st, importo: 30, oggi });
  assert.deepEqual([riga().ore, riga().orePagate, riga().nonPagate, riga().credito], [8, 5, 3, 0]);
  // ore in anticipo: contano fra le pagate
  call('/aula-paga', { corso: 'g', studente: st, importo: 75, data: oggi, fonte: 'manuale' });
  assert.deepEqual([riga().ore, riga().orePagate, riga().nonPagate, riga().credito], [8, 10, 0, 2]);

  // «oscura le prime N» segue i numeri: una lezione di 2 ore non si divide
  call('/aula-lezione-pagata', { lezione: due, studente: st, importo: null, oggi });
  const no = call('/aula-oscura', { corso: 'g', studente: st, n: 3, oggi });
  assert.equal(no.ok, false); assert.match(no.errore, /3\+4 è una sola: scrivi 2 oppure 4/);
  assert.equal(call('/aula-oscura', { corso: 'g', studente: st, n: 4, oggi }).oscurate, 4);
  assert.deepEqual([riga().oscurate, riga().dalN, riga().vede, riga().vedeOre], [4, 5, 2, 4]);
});
