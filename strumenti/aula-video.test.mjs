// Video di una lezione guardato dentro il pannello dell'Aula (22/12/2026): il file resta privato su Drive e il sito
// lo legge con il suo permesso, inoltrando l'intestazione Range. Drive e il Durable Object sono finti.
//   node --test strumenti/aula-video.test.mjs
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'aula-video-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * from ${JSON.stringify(join(root, 'worker/aula-drive.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { leggiVideoDrive } = await import(pathToFileURL(bundle));
const fetchVero = globalThis.fetch;
after(() => { globalThis.fetch = fetchVero; rmSync(temp, { recursive: true, force: true }); });
const env = { GOOGLE_CLIENT_ID: 'id', GOOGLE_CLIENT_SECRET: 'sec' };
const BYTE = new Uint8Array(1000).map((_, i) => i % 251);

function prepara({ drive = '1', tipo = 'video/mp4', stato = null } = {}) {
  const chiamate = [];
  const aDO = async (_env, path, c) => (path === '/pren-impostazione' ? { valore: { google_refresh: 'R', google_drive: drive }[c.chiave] ?? null } : {});
  globalThis.fetch = async (u, init = {}) => {
    const url = String(u), h = new Headers(init.headers || {});
    chiamate.push({ url, range: h.get('range'), auth: h.get('authorization') });
    if (url.includes('oauth2.googleapis.com')) return new Response(JSON.stringify({ access_token: 'T', expires_in: 3600 }), { headers: { 'content-type': 'application/json' } });
    if (stato) return new Response('{"error":{}}', { status: stato, headers: { 'content-type': 'application/json' } });
    const m = (h.get('range') || '').match(/^bytes=(\d+)-(\d*)$/);
    if (!m) return new Response(BYTE, { headers: { 'content-type': tipo, 'content-length': String(BYTE.length) } });
    const da = Number(m[1]), a = m[2] ? Number(m[2]) : BYTE.length - 1;
    return new Response(BYTE.slice(da, a + 1), { status: 206, headers: { 'content-type': tipo, 'content-length': String(a - da + 1), 'content-range': `bytes ${da}-${a}/${BYTE.length}` } });
  };
  return { aDO, chiamate };
}

test('il video intero arriva dal file di Drive con il permesso del sito e non resta in memoria nei browser', async () => {
  const { aDO, chiamate } = prepara();
  const r = await leggiVideoDrive(env, aDO, 'VIDEO_1234567890abcdef', '');
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('content-type'), 'video/mp4');
  assert.equal(r.headers.get('accept-ranges'), 'bytes');
  assert.match(r.headers.get('cache-control'), /private/);
  assert.equal((await r.arrayBuffer()).byteLength, 1000);
  const c = chiamate.find((x) => x.url.includes('/files/VIDEO_1234567890abcdef'));
  assert.match(c.url, /alt=media/);
  assert.equal(c.auth, 'Bearer T');
  assert.equal(c.range, null);
});

test('la richiesta di un pezzo (Range) passa a Drive e torna 206 con il suo intervallo: nel lettore ci si sposta avanti e indietro', async () => {
  const { aDO, chiamate } = prepara();
  const r = await leggiVideoDrive(env, aDO, 'VIDEO_1234567890abcdef', 'bytes=100-199');
  assert.equal(r.status, 206);
  assert.equal(r.headers.get('content-range'), 'bytes 100-199/1000');
  assert.equal(r.headers.get('content-length'), '100');
  const dati = new Uint8Array(await r.arrayBuffer());
  assert.equal(dati.length, 100);
  assert.equal(dati[0], 100);
  assert.equal(chiamate.at(-1).range, 'bytes=100-199');
});

test('senza Drive collegato, con un file che Drive non dà o che non è un video, la risposta è nulla (il pannello ripiega su Drive)', async () => {
  let p = prepara({ drive: null });
  assert.equal(await leggiVideoDrive(env, p.aDO, 'VIDEO_1234567890abcdef', ''), null);
  assert.equal(p.chiamate.length, 0);
  p = prepara({ stato: 404 });
  assert.equal(await leggiVideoDrive(env, p.aDO, 'VIDEO_1234567890abcdef', ''), null);
  p = prepara({ tipo: 'application/pdf' });
  assert.equal(await leggiVideoDrive(env, p.aDO, 'VIDEO_1234567890abcdef', ''), null);
  p = prepara();
  assert.equal(await leggiVideoDrive(env, p.aDO, '', ''), null);
});
