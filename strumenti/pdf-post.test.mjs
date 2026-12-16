// PDF dei post di Instagram: dall'08/12/2026 sera tutti gratis con un account, senza limite; gli ospiti vanno
// all'iscrizione. Dal 12/12/2026, con il collegamento con Instagram attivo (PDF_POST_INSTAGRAM), servono il follow
// della pagina e un commento sotto il post: qui Instagram è finto (env.INSTAGRAM_PROVA).
// Worker vero, SQLite in memoria, come strumenti/sospensione.test.mjs.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'pdf-post-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export { Archivio, default as worker } from ${JSON.stringify(join(root, 'worker/index.mjs'))};
export { POST_PDF, POST_GRATIS_PER_TUTTI } from ${JSON.stringify(join(root, 'src/data/post-instagram.ts'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, worker, POST_PDF, POST_GRATIS_PER_TUTTI } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const origine = 'https://ripetizionidianalisi.com';
const pwAdmin = 'solo-test-dashboard';
const indirizzo = 'studente@test.invalid';

function banco(t, extra = {}) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  let alarm = null;
  const storage = {
    sql: { exec(q, ...p) {
      if (!p.length && !/^\s*SELECT/i.test(q)) { db.exec(q); return []; }
      const statement = db.prepare(q);
      return statement.columns().length ? statement.all(...p) : (statement.run(...p), []);
    } },
    transactionSync(fn) {
      db.exec('BEGIN');
      try { const r = fn(); db.exec('COMMIT'); return r; }
      catch (e) { db.exec('ROLLBACK'); throw e; }
    },
    getAlarm: async () => alarm,
    setAlarm: async (value) => { alarm = value; },
  };
  const env = {
    CHIAVE_ACCESSO: 'test-only-pdf-post', VENDITA: '1', ADMIN_PASSWORD: pwAdmin,
    ASSETS: { fetch: async () => new Response('%PDF-finto', { status: 200, headers: { 'content-type': 'application/pdf' } }) },
    ...extra,
  };
  const ar = new Archivio({ storage }, env);
  env.ARCHIVIO = { idFromName: () => 'test', get: () => ({ fetch: (url, init) => ar.fetch(new Request(url, init)) }) };
  const api = async (cookies, p, body) => {
    const pending = [];
    const headers = { cookie: [...cookies].map(([k, v]) => k + '=' + v).join('; '), 'user-agent': 'Windows Chrome' };
    if (body !== undefined) { headers['content-type'] = 'application/json'; headers.origin = origine; }
    const req = new Request(origine + p, { method: body === undefined ? 'GET' : 'POST', headers, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    const r = await worker.fetch(req, env, { waitUntil(x) { pending.push(x); } });
    await Promise.all(pending);
    for (const c of r.headers.getSetCookie()) {
      const [pair] = c.split(';'), at = pair.indexOf('=');
      const nome = pair.slice(0, at), valore = pair.slice(at + 1);
      if (!valore || /Max-Age=0(?:;|$)/i.test(c)) cookies.delete(nome); else cookies.set(nome, valore);
    }
    return r;
  };
  return { api, db };
}

const perData = [...POST_PDF].sort((a, b) => b.data.localeCompare(a.data));
const scarica = (b, cookies, slug) => b.api(cookies, `/pdf/post/${slug}.pdf`);
const stato = async (b, cookies) => (await b.api(cookies, '/api/post-pdf')).json();

test('tutti i post sono gratuiti', () => {
  assert.equal(POST_GRATIS_PER_TUTTI, true);
});

test('ospite: sempre all’iscrizione', async (t) => {
  const b = banco(t);
  const r = await scarica(b, new Map(), perData[0].slug);
  assert.equal(r.status, 302);
  assert.match(r.headers.get('location'), /^\/accedi\?nuovo=1/);
  assert.deepEqual(await stato(b, new Map()), { collegato: false, modo: 'libero' });
});

test('account gratuito: scarica tutti i post, senza limite', async (t) => {
  const b = banco(t);
  const studente = new Map();
  assert.equal((await b.api(studente, '/api/registrati', { email: indirizzo, password: 'solo-test-pdf-post', nome: 'Studente' })).status, 200);
  assert.deepEqual(await stato(b, studente), { collegato: true, modo: 'libero', tutti: true });
  for (const p of perData) {
    const r = await scarica(b, studente, p.slug);
    assert.equal(r.status, 200, p.slug);
    assert.match(r.headers.get('content-disposition'), /attachment/);
  }
  assert.equal(b.db.prepare('SELECT COUNT(*) AS n FROM post_scaricati').get().n, 0);
  assert.equal(b.db.prepare("SELECT COALESCE(SUM(n), 0) AS n FROM eventi WHERE evento = 'pdf-post'").get().n, perData.length);
  assert.equal((await scarica(b, studente, 'post-che-non-esiste')).status, 302);
});

// ---------- collegamento con Instagram ----------
// Instagram finto: messaggi in DM, chi segue la pagina, commenti sotto i post.
function instagramFinto() {
  const ig = { dm: [], seguono: new Set(), commenti: {}, giu: false, chiamate: 0 };
  const numero = (shortcode) => 'm-' + shortcode;
  ig.numero = numero;
  ig.risponde = async (percorso, parametri) => {
    ig.chiamate++;
    if (ig.giu) throw new Error('instagram 500: finto guasto');
    if (percorso === '/me') return { username: 'ripetizioni_di_analisi_mate' };
    if (percorso === '/me/media') return { data: POST_PDF.map((p) => ({ id: numero(p.ig), shortcode: p.ig })) };
    if (percorso === '/me/conversations') {
      // come Instagram: i messaggi dal più recente, al massimo quanti ne chiede messages.limit(N);
      // m.dopo = messaggi scritti nella conversazione dopo quello con il codice
      const quanti = Number(String(parametri.fields).match(/messages\.limit\((\d+)\)/)?.[1] ?? 25);
      const ora = new Date().toISOString();
      return { data: ig.dm.map((m, i) => ({ id: 'c' + i, updated_time: ora,
        messages: { data: [
          ...Array.from({ length: m.dopo || 0 }, (_, k) => ({ message: 'messaggio ' + k, from: k % 2 ? { id: m.id, username: m.username } : { id: '1', username: 'ripetizioni_di_analisi_mate' }, created_time: ora })),
          { message: m.testo, from: { id: m.id, username: m.username }, created_time: ora },
          { message: 'Ciao!', from: { id: '1', username: 'ripetizioni_di_analisi_mate' }, created_time: ora },
        ].slice(0, quanti) } })) };
    }
    const commenti = percorso.match(/^\/(m-[\w-]+)\/comments$/);
    if (commenti) return { data: (ig.commenti[commenti[1]] || []).map((c, i) => ({ id: 'k' + i, from: c, timestamp: new Date().toISOString() })) };
    const profilo = percorso.match(/^\/(\d+)$/);
    if (profilo) return { username: 'utente' + profilo[1], is_user_follow_business: ig.seguono.has(profilo[1]) };
    throw new Error('instagram 404: ' + percorso);
  };
  return ig;
}
const conInstagram = (t, modo = '1') => {
  const ig = instagramFinto();
  return { ig, b: banco(t, { PDF_POST_INSTAGRAM: modo, INSTAGRAM_PROVA: ig.risponde }) };
};
const iscrivi = async (b, email) => {
  const cookies = new Map();
  assert.equal((await b.api(cookies, '/api/registrati', { email, password: 'solo-test-pdf-post', nome: 'Studente' })).status, 200);
  return cookies;
};
const chiama = async (b, cookies, p, corpo = {}) => (await b.api(cookies, p, corpo)).json();

test('Instagram spento o non configurato: i PDF restano liberi', async (t) => {
  const b = banco(t, { PDF_POST_INSTAGRAM: '1' }); // interruttore acceso, ma senza chiave
  const studente = await iscrivi(b, indirizzo);
  assert.equal((await stato(b, studente)).modo, 'libero');
  assert.equal((await scarica(b, studente, perData[0].slug)).status, 200);
});

test('Instagram attivo: collegamento con il codice in DM, poi follow e commento', async (t) => {
  const { ig, b } = conInstagram(t);
  const post = perData[0], altro = perData[1];
  const studente = await iscrivi(b, indirizzo);

  // senza profilo collegato: la pagina riceve il codice da mandare in DM, il PDF non parte
  let s = await stato(b, studente);
  assert.equal(s.modo, 'instagram');
  assert.equal(s.instagram, null);
  assert.match(s.codice, /^RDA-[A-HJ-NP-Z2-9]{5}$/);
  assert.equal((await stato(b, studente)).codice, s.codice, 'il codice resta lo stesso');
  let r = await scarica(b, studente, post.slug);
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), `/post-instagram?post=${post.slug}&manca=collegamento#${post.slug}`);
  assert.deepEqual(await chiama(b, studente, '/api/post-pdf/verifica', { slug: post.slug }), { ok: false, manca: ['collegamento'] });

  // il codice non è ancora arrivato in DM
  assert.deepEqual(await chiama(b, studente, '/api/post-pdf/collega'), { errore: 'non-trovato' });
  // arriva (scritto in minuscolo e con uno spazio): il profilo si collega
  ig.dm.push({ id: '4585', username: 'mario.rossi', testo: 'ciao! ' + s.codice.toLowerCase().replace('-', ' ') });
  assert.deepEqual(await chiama(b, studente, '/api/post-pdf/collega'), { ok: true, instagram: 'mario.rossi' });
  s = await stato(b, studente);
  assert.equal(s.instagram, 'mario.rossi');
  assert.equal(s.codice, undefined);

  // non segue e non ha commentato
  assert.deepEqual(await chiama(b, studente, '/api/post-pdf/verifica', { slug: post.slug }), { ok: false, manca: ['segui', 'commento'] });
  r = await scarica(b, studente, post.slug);
  assert.equal(r.headers.get('location'), `/post-instagram?post=${post.slug}&manca=segui.commento#${post.slug}`);
  // segue, ma non ha commentato
  ig.seguono.add('4585');
  assert.deepEqual(await chiama(b, studente, '/api/post-pdf/verifica', { slug: post.slug }), { ok: false, manca: ['commento'] });
  // il commento di un altro non vale
  ig.commenti[ig.numero(post.ig)] = [{ id: '999', username: 'un.altro' }];
  assert.deepEqual(await chiama(b, studente, '/api/post-pdf/verifica', { slug: post.slug }), { ok: false, manca: ['commento'] });
  // commenta: il PDF parte, con il lasciapassare e anche dal link diretto
  ig.commenti[ig.numero(post.ig)].unshift({ id: '4585', username: 'mario.rossi' });
  const v = await chiama(b, studente, '/api/post-pdf/verifica', { slug: post.slug });
  assert.equal(v.ok, true);
  const prima = ig.chiamate;
  r = await b.api(studente, `/pdf/post/${post.slug}.pdf?pass=${encodeURIComponent(v.pass)}`);
  assert.equal(r.status, 200);
  assert.equal(ig.chiamate, prima, 'con il lasciapassare Instagram non viene richiamato');
  assert.equal((await scarica(b, studente, post.slug)).status, 200);
  assert.deepEqual((await stato(b, studente)).sbloccati, [post.slug]);
  // il lasciapassare vale solo per quel post
  r = await b.api(studente, `/pdf/post/${altro.slug}.pdf?pass=${encodeURIComponent(v.pass)}`);
  assert.equal(r.headers.get('location'), `/post-instagram?post=${altro.slug}&manca=commento#${altro.slug}`);

  // smette di seguire: bloccato di nuovo, anche se il commento è registrato
  ig.seguono.delete('4585');
  r = await scarica(b, studente, post.slug);
  assert.equal(r.headers.get('location'), `/post-instagram?post=${post.slug}&manca=segui#${post.slug}`);
  ig.seguono.add('4585');

  // Instagram non risponde: chi ha il commento registrato scarica, gli altri post aspettano
  ig.giu = true;
  assert.equal((await scarica(b, studente, post.slug)).status, 200);
  r = await scarica(b, studente, altro.slug);
  assert.equal(r.headers.get('location'), `/post-instagram?post=${altro.slug}&manca=instagram#${altro.slug}`);
  ig.giu = false;

  // lo stesso profilo non si collega a un secondo account
  const secondo = await iscrivi(b, 'secondo@test.invalid');
  const s2 = await stato(b, secondo);
  ig.dm.push({ id: '4585', username: 'mario.rossi', testo: s2.codice });
  assert.deepEqual(await chiama(b, secondo, '/api/post-pdf/collega'), { errore: 'altro' });

  // «Cambia profilo»: si riparte dal codice e i commenti registrati si azzerano
  assert.deepEqual(await chiama(b, studente, '/api/post-pdf/scollega'), { ok: true });
  s = await stato(b, studente);
  assert.equal(s.instagram, null);
  assert.deepEqual(s.sbloccati, []);
});

test('Instagram attivo: il codice si trova anche con altri messaggi scritti dopo (16/12/2026)', async (t) => {
  const { ig, b } = conInstagram(t);
  const studente = await iscrivi(b, 'dopo-il-codice@example.com');
  const s = await stato(b, studente);
  // caso reale: dopo il codice lo studente e la pagina si sono scritti altri 10 messaggi
  ig.dm.push({ id: '7788', username: 'ezio.prova', testo: s.codice, dopo: 10 });
  assert.deepEqual(await chiama(b, studente, '/api/post-pdf/collega'), { ok: true, instagram: 'ezio.prova' });
});

test('ospite con Instagram attivo: prima l’iscrizione', async (t) => {
  const { b } = conInstagram(t);
  const r = await scarica(b, new Map(), perData[0].slug);
  assert.match(r.headers.get('location'), /^\/accedi\?nuovo=1/);
  assert.deepEqual(await stato(b, new Map()), { collegato: false, modo: 'instagram' });
  assert.equal((await b.api(new Map(), '/api/post-pdf/verifica', { slug: perData[0].slug })).status, 401);
});

test('prova per i soli GM: per gli altri account non cambia nulla', async (t) => {
  const { b } = conInstagram(t, 'gm');
  const studente = await iscrivi(b, indirizzo);
  assert.deepEqual(await stato(b, studente), { collegato: true, modo: 'libero', tutti: true });
  assert.equal((await scarica(b, studente, perData[0].slug)).status, 200);
});

// 13/12/2026 (richiesta di Carmine): chi ha comprato una materia scarica tutti i PDF senza follow né commento.
test('Instagram attivo: chi ha una materia nell’account scarica tutto senza requisiti', async (t) => {
  const { ig, b } = conInstagram(t);
  const studente = await iscrivi(b, indirizzo);
  // senza acquisti servono il collegamento, il follow e il commento
  assert.equal((await stato(b, studente)).tutti, false);
  assert.equal((await scarica(b, studente, perData[0].slug)).status, 302);
  // con una materia nell'account: nessun requisito, nessuna chiamata a Instagram
  b.db.prepare('INSERT INTO abilitazioni (email, materia, origine, creato) VALUES (?, ?, ?, ?)').run(indirizzo, 'analisi-1', 'stripe:prova', new Date().toISOString());
  assert.deepEqual(await stato(b, studente), { collegato: true, modo: 'instagram', tutti: true, acquisto: true });
  const prima = ig.chiamate;
  for (const p of perData) assert.equal((await scarica(b, studente, p.slug)).status, 200, p.slug);
  assert.deepEqual(await chiama(b, studente, '/api/post-pdf/verifica', { slug: perData[0].slug }).then((v) => v.ok), true);
  assert.equal(ig.chiamate, prima, 'Instagram non viene chiamato');
  // un altro account senza acquisti resta con i requisiti
  const altro = await iscrivi(b, 'secondo@test.invalid');
  assert.equal((await stato(b, altro)).tutti, false);
  assert.equal((await scarica(b, altro, perData[0].slug)).status, 302);
});

test('Instagram attivo: vale anche per chi ha solo un videocorso', async (t) => {
  const { b } = conInstagram(t);
  const studente = await iscrivi(b, indirizzo);
  b.db.prepare('INSERT INTO abilitazioni (email, materia, origine, creato) VALUES (?, ?, ?, ?)').run(indirizzo, 'video-analisi-1', 'manuale', new Date().toISOString());
  assert.equal((await stato(b, studente)).acquisto, true);
  assert.equal((await scarica(b, studente, perData[0].slug)).status, 200);
});
