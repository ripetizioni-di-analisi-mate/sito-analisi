// TOLC-E: contenuti dei dieci capitoli, composizione della simulazione e correzione.
// Le prime prove usano il gestore comune (worker/tolc-i.mjs); l'ultima passa dal Worker vero,
// per controllare che la rotta /api/tolc-e/… sia instradata come quelle di TOLC-I, TOLC-S e TIEC.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import katex from 'katex';
import { TOLC, provaTolc, demoTolc } from '../src/data/tolc.mjs';
import { gestisciTolcI } from '../worker/tolc-i.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const CAPITOLI = ['numeri-percentuali-potenze-e-radici', 'polinomi-e-calcolo-letterale', 'equazioni-disequazioni-e-sistemi', 'esponenziali-e-logaritmi',
  'geometria-analitica', 'geometria-piana-e-solida', 'funzioni-e-grafici', 'logica', 'comprensione-verbale', 'inglese'];
const MATEMATICA = CAPITOLI.slice(0, 7);

const args = {};
for (const a of readdirSync(join(root, 'src/content/domande/tolc-e'))) {
  args[a] = readdirSync(join(root, 'src/content/domande/tolc-e', a)).sort((x, y) => parseInt(x) - parseInt(y)).map((f) => {
    const txt = readFileSync(join(root, 'src/content/domande/tolc-e', a, f), 'utf8');
    const parts = txt.split('\n## Spiegazione\n');
    const scelte = [...parts[0].matchAll(/^- (.+)$/gm)].map((m) => m[1]);
    const corretta = Number(txt.match(/^corretta: (\d)$/m)?.[1]);
    assert.equal(parts.length, 2, `${a}/${f}: manca la spiegazione`);
    assert.equal(scelte.length, 5, `${a}/${f}: servono cinque risposte`);
    assert.equal(new Set(scelte).size, 5, `${a}/${f}: risposte ripetute`);
    assert(corretta >= 1 && corretta <= 5, `${a}/${f}: corretta`);
    assert(parts[1].trim().length > 65, `${a}/${f}: spiegazione troppo breve`);
    for (const m of txt.matchAll(/\$([^$\n]+)\$/g)) katex.renderToString(m[1], { throwOnError: true, strict: false });
    return { id: `${a}/${parseInt(f)}`, corretta, scelte, testo: parts[0], spiegazione: parts[1] };
  });
}

test('TOLC-E: 10 capitoli con teoria, 8 schede, 14 quiz da fare e 90 domande a cinque risposte', () => {
  assert.deepEqual(Object.keys(args).sort(), [...CAPITOLI].sort());
  for (const a of CAPITOLI) {
    assert.deepEqual(args[a].map((q) => q.id), Array.from({ length: 90 }, (_, i) => `${a}/${i + 1}`));
    const conta = [1, 2, 3, 4, 5].map((k) => args[a].filter((q) => q.corretta === k).length);
    assert(Math.min(...conta) >= 15 && Math.max(...conta) <= 21, `${a}: posizioni delle corrette ${conta}`);
    const t = readFileSync(join(root, 'src/content/teoria/tolc-e', `${a}.md`), 'utf8');
    assert(t.match(/^## /gm).length >= 6, `${a}: sezioni della teoria`);
    for (const m of t.matchAll(/\$([^$\n]+)\$/g)) katex.renderToString(m[1], { throwOnError: true, strict: false });
    const schede = readdirSync(join(root, 'src/content/svolti/tolc-e', a)).filter((f) => /^\d+\.md$/.test(f));
    assert.equal(schede.length, 8, `${a}: schede`);
    const gratis = schede.filter((f) => /^gratis: true$/m.test(readFileSync(join(root, 'src/content/svolti/tolc-e', a, f), 'utf8'))).map((f) => parseInt(f)).sort();
    assert.deepEqual(gratis, [1, 2, 3], `${a}: schede gratuite`);
    const tracce = readdirSync(join(root, 'src/content/dafare/tolc-e', a)).filter((f) => /^\d+\.md$/.test(f));
    assert.equal(tracce.length, 14, `${a}: quiz da fare`);
    for (const f of tracce) assert(readFileSync(join(root, 'src/content/dafare/tolc-e', a, f), 'utf8').includes(':::soluzione'), `${a}/${f}`);
  }
});

test('TOLC-E: 36 quesiti in 90 minuti più 30 di inglese in 15, come nella struttura CISIA', () => {
  assert.equal(TOLC['tolc-e'].quesiti, 36);
  assert.equal(TOLC['tolc-e'].minuti, 90);
  for (let i = 0; i < 20; i++) {
    const p = provaTolc('tolc-e', args, true);
    assert.deepEqual(p.map((s) => [s.domande.length, s.minuti]), [[13, 30], [10, 30], [13, 30], [30, 15]]);
    assert.equal(new Set(p.flatMap((s) => s.domande.map((q) => q.id))).size, 66);
    assert(p[0].domande.every((q) => q.id.startsWith('logica/')));
    assert(p[1].domande.every((q) => q.id.startsWith('comprensione-verbale/')));
    assert(p[2].domande.every((q) => MATEMATICA.includes(q.id.split('/')[0])));
    assert(new Set(p[2].domande.map((q) => q.id.split('/')[0])).size >= 6, 'la matematica pesca da quasi tutti i capitoli');
    assert(p[3].domande.every((q) => q.id.startsWith('inglese/')));
    const breve = provaTolc('tolc-e', args, false);
    assert.equal(breve.flatMap((s) => s.domande).length, 36);
    assert.equal(breve.reduce((n, s) => n + s.minuti, 0), 90);
  }
  assert.equal(Object.values(demoTolc('tolc-e', args)).flat().length, 10);
  assert.throws(() => provaTolc('tolc-e', { ...args, logica: [] }));
});

test('TOLC-E: correzione con penalità, inglese a parte, accesso di un altro TOLC non valido', async () => {
  let signed; const user = { email: null, materie: ['tolc-e'] };
  const h = { json: (d, s = 200) => Response.json(d, { status: s }), utenteCollegato: async () => user, domandeDi: async () => ({ argomenti: args }),
    firmaToken: async (_e, t) => { signed = t; return 'firmato'; }, leggiToken: async (_e, t) => (t === 'firmato' ? signed : null) };
  const req = (path, b = {}) => new Request(`https://esempio.invalid${path}`, { method: 'POST', body: JSON.stringify(b) });
  const r = await gestisciTolcI(req('/api/tolc-e/inizia'), {}, '/api/tolc-e/inizia', h);
  const d = await r.json();
  assert.equal(r.status, 200);
  assert.equal(signed.tipo, 'tolc-e');
  assert(d.sezioni.every((s) => s.domande.every((q) => !('corretta' in q) && !('spiegazione' in q) && q.scelte.length === 5)));
  const giuste = d.sezioni.map((s) => s.domande.map((q) => args[q.id.split('/')[0]].find((x) => x.id === q.id).corretta - 1));
  const e = await (await gestisciTolcI(req('/api/tolc-e/correggi', { token: 'firmato', risposte: giuste }), {}, '/api/tolc-e/correggi', h)).json();
  assert.equal(e.punti, 36); assert.equal(e.massimo, 36); assert.equal(e.inglese, 30);
  // quattro errori nella prima sezione: 36 - 4 - 4 × 0,25 = 31
  const conErrori = giuste.map((s, i) => (i === 0 ? s.map((x, k) => (k < 4 ? (x + 1) % 5 : x)) : s));
  const e2 = await (await gestisciTolcI(req('/api/tolc-e/correggi', { token: 'firmato', risposte: conErrori }), {}, '/api/tolc-e/correggi', h)).json();
  assert.equal(e2.punti, 31);
  user.materie = ['tolc-s'];
  assert.equal((await gestisciTolcI(req('/api/tolc-e/inizia'), {}, '/api/tolc-e/inizia', h)).status, 403);
});

test('TOLC-E: la simulazione parte dal Worker vero (rotta /api/tolc-e/)', async () => {
  const temp = mkdtempSync(join(tmpdir(), 'tolc-e-worker-'));
  try {
    const bundle = join(temp, 'worker.mjs');
    execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), join(root, 'worker', 'index.mjs'),
      '--file', bundle, '--format', 'esm', '--platform', 'neutral'], { stdio: 'pipe' });
    const { default: worker, firmaToken } = await import(pathToFileURL(bundle));
    const origine = 'https://ripetizionidianalisi.com';
    const email = 'studente@example.test';
    const banco = async (materie) => {
      const env = {
        VENDITA: '1', CHIAVE_ACCESSO: 'test-only', STRIPE_SECRET_KEY: 'test-only', STRIPE_WEBHOOK_SECRET: 'test-only',
        ASSETS: { async fetch(req) {
          const path = new URL(req.url || req).pathname;
          if (path.startsWith('/dati-domande/tolc-e')) return Response.json({ argomenti: args });
          return new Response(path, { headers: { 'content-type': 'text/plain' } });
        } },
        ARCHIVIO: { idFromName: () => 'test', get: () => ({ async fetch(url) {
          const path = new URL(url).pathname;
          if (path === '/sessione') return Response.json(materie === null ? null : { email, nome: 'Studente', materie, versione: 1 });
          return Response.json({});
        } }) },
      };
      const cookie = materie === null ? '' : `sessione=${await firmaToken(env, { e: email, v: 1, d: 'test', t: Date.now() })}`;
      return (path, body = {}) => worker.fetch(new Request(origine + path, { method: 'POST',
        headers: { cookie, origin: origine, 'content-type': 'application/json', 'user-agent': 'audit-bot', 'accept-language': 'it' },
        body: JSON.stringify(body) }), env, { waitUntil() {} });
    };
    const studente = await banco(['tolc-e']);
    const r = await studente('/api/tolc-e/inizia');
    assert.equal(r.status, 200);
    const d = await r.json();
    assert.deepEqual(d.sezioni.map((s) => s.domande.length), [13, 10, 13, 30]);
    assert(d.sezioni.every((s) => s.domande.every((q) => !('corretta' in q) && q.scelte.length === 5)));
    const giuste = d.sezioni.map((s) => s.domande.map((q) => args[q.id.split('/')[0]].find((x) => x.id === q.id).corretta - 1));
    const e = await (await studente('/api/tolc-e/correggi', { token: d.token, risposte: giuste })).json();
    assert.equal(e.punti, 36); assert.equal(e.inglese, 30);
    // chi ha un altro TOLC, o nessun account, non riceve la simulazione (ma la rotta esiste: niente 404)
    for (const altro of [await banco(['tolc-s']), await banco(null)]) {
      const x = await altro('/api/tolc-e/inizia');
      assert(x.status === 401 || x.status === 403, `stato ${x.status}`);
    }
  } finally { rmSync(temp, { recursive: true, force: true }); }
});
