import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { raccogliEsercizi, raccogliVetrine } from '../scripts/raccogli-vetrine.mjs';
import { conPagineRaccolte, leggiVetrina } from '../worker/vetrine.mjs';

const temp = mkdtempSync(join(tmpdir(), 'vetrine-'));
after(() => rmSync(temp, { recursive: true, force: true }));
const root = fileURLToPath(new URL('../', import.meta.url));
const file = join(temp, 'worker.mjs');
execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), join(root, 'worker/index.mjs'),
  '--file', file, '--format', 'esm', '--platform', 'neutral'], { stdio: 'pipe' });
const { default: worker } = await import(pathToFileURL(file));

function salva(path, testo) {
  const f = join(temp, path);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, testo);
}
const richieste = [];
const assets = {
  async fetch(req) {
    const path = new URL(req.url).pathname;
    richieste.push(path);
    const json = path.endsWith('.json');
    const f = join(temp, json ? path : path + '.html');
    if (!existsSync(f)) return new Response('assente', { status: 404 });
    return new Response(readFileSync(f), { headers: { 'content-type': json ? 'application/json' : 'text/html' } });
  },
};

const capitolo = '/analisi-1/limiti';
test('il raggruppamento si limita alle vetrine individuali e mantiene separate le lingue', async () => {
  const lingue = ['', '/en', '/es', '/de', '/fr'];
  const voci = ['/esercizi/1', '/esercizi/2', '/esercizi-svolti/4', '/teoria/limite-finito'];
  for (const pref of lingue) {
    for (const voce of voci) {
      salva(pref + capitolo + voce + '.html', 'riservato');
      salva('/vetrine' + pref + capitolo + voce + '.html', 'anteprima ' + pref + voce);
    }
    salva('/vetrine' + pref + capitolo + '/teoria.html', 'capitolo');
  }
  assert.deepEqual(raccogliVetrine(temp), { raccolte: 20, file: 15 });
  for (const pref of lingue) {
    for (const voce of voci) {
      const path = pref + capitolo + voce;
      assert.equal(readFileSync(join(temp, path + '.html'), 'utf8'), 'riservato');
      assert.ok(!existsSync(join(temp, '/vetrine' + path + '.html')));
      const r = await leggiVetrina(assets, 'GET', '/vetrine' + path);
      assert.equal(await r.text(), 'anteprima ' + pref + voce);
    }
    assert.ok(existsSync(join(temp, '/vetrine' + pref + capitolo + '/teoria.html')));
  }
});

test('una raccolta grande viene divisa e la lettura restituisce soltanto la pagina chiesta', async () => {
  const path = '/vetrine/de/analisi-2/integrali/teoria/';
  const lungo = 'ä'.repeat(900000);
  for (const id of ['a', 'b']) salva(path + id + '.html', id + lungo);
  assert.deepEqual(raccogliVetrine(temp), { raccolte: 2, file: 3 });
  for (const id of ['a', 'b']) assert.equal(await (await leggiVetrina(assets, 'GET', path + id)).text(), id + lungo);
  assert.equal(await leggiVetrina(assets, 'GET', path + 'assente'), null);
});

test('il Worker serve solo la vetrina agli ospiti e nega i JSON interni', async (t) => {
  const prima = Object.getOwnPropertyDescriptor(globalThis, 'HTMLRewriter');
  class Filtro { on() { return this; } transform(r) { return r; } }
  Object.defineProperty(globalThis, 'HTMLRewriter', { configurable: true, value: Filtro });
  t.after(() => prima ? Object.defineProperty(globalThis, 'HTMLRewriter', prima) : delete globalThis.HTMLRewriter);
  const env = { VENDITA: '1', ASSETS: assets };
  const visita = (path, method = 'GET') => worker.fetch(new Request('https://ripetizionidianalisi.com' + path, {
    method, headers: { 'user-agent': 'audit-bot', 'accept-language': 'de' },
  }), env, { waitUntil() {} });
  const path = '/de' + capitolo + '/esercizi/1';
  const dati = '/dati-vetrine/de' + capitolo + '/esercizi.json';
  salva(path + '.html', 'soluzione privata');
  salva(dati, JSON.stringify({ 1: 'anteprima /de/esercizi/1', 2: 'un’altra pagina' }));
  richieste.length = 0;
  const r = await visita(path);
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /text\/html/);
  assert.match(r.headers.get('cache-control'), /no-store/);
  assert.equal(await r.text(), 'anteprima /de/esercizi/1');
  assert.ok(!richieste.includes(path));
  assert.equal(await (await visita(path, 'HEAD')).text(), '');
  richieste.length = 0;
  assert.equal((await visita(dati)).status, 404);
  assert.equal((await visita(dati, 'HEAD')).status, 404);
  assert.ok(!richieste.includes(dati));
  const primaVersione = '/de/analisi-1/insiemi/esercizi/1';
  salva('/vetrine' + primaVersione + '.html', 'anteprima precedente');
  assert.equal(await (await visita(primaVersione)).text(), 'anteprima precedente');
  salva('/de' + capitolo + '/esercizi/99.html', 'soluzione privata');
  assert.equal((await visita('/de' + capitolo + '/esercizi/99')).status, 404);
});

test('gli esercizi singoli raccolti si leggono come prima, senza consegnare le soluzioni agli ospiti', async (t) => {
  const prima = Object.getOwnPropertyDescriptor(globalThis, 'HTMLRewriter');
  class Filtro { on() { return this; } transform(r) { return r; } }
  Object.defineProperty(globalThis, 'HTMLRewriter', { configurable: true, value: Filtro });
  t.after(() => prima ? Object.defineProperty(globalThis, 'HTMLRewriter', prima) : delete globalThis.HTMLRewriter);
  const capitolo = '/fisica-1/oscillazioni';
  for (const pref of ['', '/en', '/fr']) {
    for (const n of [1, 2, 14]) {
      salva(pref + capitolo + '/esercizi/' + n + '.html', `intera ${pref}${n}`);
      salva('/vetrine' + pref + capitolo + '/esercizi/' + n + '.html', `anteprima ${pref}${n}`);
    }
    salva(pref + capitolo + '/esercizi.html', 'elenco');
    salva(pref + capitolo + '/esercizi-svolti/1.html', 'scheda');
  }
  raccogliVetrine(temp);
  const esito = raccogliEsercizi(temp);
  assert.ok(esito.raccolte >= 9);
  for (const pref of ['', '/en', '/fr']) {
    assert.ok(!existsSync(join(temp, pref + capitolo + '/esercizi/1.html')));
    assert.ok(existsSync(join(temp, pref + capitolo + '/esercizi.html')));
    assert.ok(existsSync(join(temp, pref + capitolo + '/esercizi-svolti/1.html')));
  }
  // Nuova lettura: la pagina intera arriva solo a chi il Worker la concede.
  const raccolte = conPagineRaccolte(assets);
  const leggi = (path, method = 'GET') => raccolte.fetch(new Request('https://ripetizionidianalisi.com' + path, { method }));
  for (const pref of ['', '/en', '/fr']) assert.equal(await (await leggi(pref + capitolo + '/esercizi/14')).text(), `intera ${pref}14`);
  const testa = await leggi(capitolo + '/esercizi/1', 'HEAD');
  assert.equal(testa.status, 200);
  assert.equal(await testa.text(), '');
  assert.equal((await leggi(capitolo + '/esercizi/99')).status, 404);
  const barra = await leggi(capitolo + '/esercizi/2/');
  assert.equal(barra.status, 307);
  assert.equal(barra.headers.get('location'), capitolo + '/esercizi/2');
  assert.equal(await (await leggi(capitolo + '/esercizi')).text(), 'elenco');
  // Il Worker vero, con la lettura nuova al posto di ASSETS.
  const env = { VENDITA: '1', ASSETS: raccolte };
  const visita = (path) => worker.fetch(new Request('https://ripetizionidianalisi.com' + path, {
    headers: { 'user-agent': 'audit-bot', 'accept-language': 'it' } }), env, { waitUntil() {} });
  assert.equal(await (await visita(capitolo + '/esercizi/1')).text(), 'anteprima 1');
  assert.equal(await (await visita('/en' + capitolo + '/esercizi/2')).text(), 'anteprima /en2');
  for (const pref of ['', '/en', '/fr'])
    assert.equal((await visita('/dati-vetrine/intere' + pref + capitolo + '/esercizi.json')).status, 404);
});
