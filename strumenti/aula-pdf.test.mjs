// PDF trascinato sopra una lezione nel pannello dell'Aula (18/12/2026): va su Drive nella cartella «Lezioni Aula»,
// riceve il link aperto e si collega subito alla lezione. Drive e il Durable Object sono finti.
//   node --test strumenti/aula-pdf.test.mjs
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'aula-pdf-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * from ${JSON.stringify(join(root, 'worker/aula-drive.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { caricaPdfLezione } = await import(pathToFileURL(bundle));
const fetchVero = globalThis.fetch;
after(() => { globalThis.fetch = fetchVero; rmSync(temp, { recursive: true, force: true }); });
const J = (d, s = 200, h = {}) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json', ...h } });
const env = { GOOGLE_CLIENT_ID: 'id', GOOGLE_CLIENT_SECRET: 'sec' };
const pdf = (testo = '%PDF-1.7\nprova') => new TextEncoder().encode(testo).buffer;

function prepara({ lezioneEsiste = true } = {}) {
  const chiamate = [], assegnate = [];
  const aDO = async (_env, path, c) => {
    if (path === '/pren-impostazione') return { valore: { google_refresh: 'R', google_drive: '1' }[c.chiave] ?? null };
    if (path === '/aula-impostazione') return { valore: c.chiave === 'drive_cartella' ? 'CARTELLA' : null };
    if (path === '/aula-pdf-assegna') { assegnate.push(c); return { ok: lezioneEsiste }; }
    return {};
  };
  globalThis.fetch = async (u, init = {}) => {
    const url = String(u);
    chiamate.push({ url, metodo: init.method || 'GET', init });
    if (url.includes('oauth2.googleapis.com')) return J({ access_token: 'T', expires_in: 3600 });
    if (url.includes('/upload/drive/v3/files?uploadType=resumable')) return J({}, 200, { location: 'https://upload.example/sessione' });
    if (url === 'https://upload.example/sessione') return J({ id: 'FILE_NUOVO_1234567890' });
    if (url.includes('/permissions')) return J({ id: 'anyone' });
    if (init.method === 'DELETE') return new Response(null, { status: 204 });
    return J({}, 404);
  };
  return { aDO, chiamate, assegnate };
}

test('il PDF va su Drive nella cartella delle lezioni, con il link aperto, e si collega alla lezione', async () => {
  const { aDO, chiamate, assegnate } = prepara();
  const r = await caricaPdfLezione(env, aDO, { lezione: 'L1', nome: 'Analisi 1 lezione 5', dati: pdf() });
  assert.equal(r.ok, true);
  assert.equal(r.pdf, 'FILE_NUOVO_1234567890');
  assert.match(r.link, /FILE_NUOVO_1234567890\/view$/);
  const avvio = chiamate.find((c) => c.url.includes('uploadType=resumable'));
  const meta = JSON.parse(avvio.init.body);
  assert.deepEqual(meta.parents, ['CARTELLA']);
  assert.equal(meta.name, 'Analisi 1 lezione 5.pdf');
  assert.ok(chiamate.some((c) => c.url.includes('/permissions') && JSON.parse(c.init.body).type === 'anyone'));
  assert.deepEqual(assegnate.map((a) => [a.file, a.lezione]), [['FILE_NUOVO_1234567890', 'L1']]);
});

test('un file che non è un PDF non parte', async () => {
  const { aDO, chiamate } = prepara();
  const r = await caricaPdfLezione(env, aDO, { lezione: 'L1', nome: 'foto.jpg', dati: pdf('\xff\xd8\xff immagine') });
  assert.match(r.errore, /non è un PDF/);
  assert.equal(chiamate.length, 0);
});

test('se la lezione non esiste più il file caricato si toglie da Drive', async () => {
  const { aDO, chiamate } = prepara({ lezioneEsiste: false });
  const r = await caricaPdfLezione(env, aDO, { lezione: 'SPARITA', nome: 'x.pdf', dati: pdf() });
  assert.match(r.errore, /Lezione non trovata/);
  assert.ok(chiamate.some((c) => c.metodo === 'DELETE' && c.url.includes('FILE_NUOVO_1234567890')));
});
