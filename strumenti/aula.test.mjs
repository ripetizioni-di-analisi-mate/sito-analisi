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
