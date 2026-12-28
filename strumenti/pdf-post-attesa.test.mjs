// Post in attesa (27/12/2026): PDF e copertina caricati prima dell'uscita del post su Instagram. Il sito guarda gli
// ultimi post e, quando ne trova uno con lo stesso inizio di caption e lo stesso numero di immagini, lo abbina:
// da lì la riga compare nella pagina e il PDF si scarica. Qui worker/pdf-post.mjs è usato direttamente, con
// l'archivio su SQLite in memoria e Instagram finto (env.INSTAGRAM_PROVA).
// Lanciare con: node --test strumenti/pdf-post-attesa.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { POST_PDF, POST_IN_ATTESA } from '../src/data/post-instagram.ts';
import { creaTabellePdfPost, archivioPdfPost, statoPdfPost, verificaPost, postEsiste, postCheCorrisponde, CONTROLLO_OGNI, codaPost, provaInstagram } from '../worker/pdf-post.mjs';

const attesa = POST_IN_ATTESA.find((p) => !POST_PDF.some((x) => x.slug === p.slug));
const altriInAttesa = POST_IN_ATTESA.filter((p) => p !== attesa && !POST_PDF.some((x) => x.slug === p.slug)).length;

function banco(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const esegui = (q, ...p) => { const s = db.prepare(q); return s.columns().length ? s.all(...p) : (s.run(...p), []); };
  const o = { sql: { exec: (q, ...p) => (p.length || /^\s*SELECT/i.test(q) ? esegui(q, ...p) : (db.exec(q), [])) }, righe: (q, ...p) => esegui(q, ...p), riga: (q, ...p) => esegui(q, ...p)[0] ?? null };
  creaTabellePdfPost(o.sql);
  const ig = { post: [], chiamate: 0, seguono: new Set(), commenti: {} };
  const env = { PDF_POST_INSTAGRAM: '1', INSTAGRAM_PROVA: async (percorso, parametri) => {
    ig.chiamate++;
    if (percorso === '/me/media' && String(parametri.fields).includes('caption')) return { data: ig.post };
    if (percorso === '/me/media') return { data: ig.post.map((m) => ({ id: m.id, shortcode: m.shortcode })) };
    const commenti = percorso.match(/^\/(\w+)\/comments$/);
    if (commenti) return { data: (ig.commenti[commenti[1]] || []).map((c, i) => ({ id: 'k' + i, from: c })) };
    const profilo = percorso.match(/^\/(\d+)$/);
    if (profilo) return { username: 'utente' + profilo[1], is_user_follow_business: ig.seguono.has(profilo[1]) };
    throw new Error('instagram 404: ' + percorso);
  } };
  const h = { archivio: async (p, c) => archivioPdfPost(o, p, c), firma: async (d) => JSON.stringify(d), leggi: async (x) => JSON.parse(x) };
  const subito = () => db.exec("DELETE FROM post_note WHERE chiave = 'controllo'"); // come se fosse passato il tempo
  return { db, env, h, ig, subito };
}
const uscito = (extra = {}) => ({
  id: '900', shortcode: 'DhNUOVO1234', media_type: 'CAROUSEL_ALBUM', timestamp: new Date(Math.max(Date.now(), Date.parse((attesa?.dal || '2000-01-01') + 'T12:00:00Z'))).toISOString().replace(/\.\d+Z$/, '+0000'), // mai prima del giorno `dal` del post in attesa
  caption: attesa.caption + '\n\nCommenta LIMITI se vuoi il PDF.', children: { data: Array.from({ length: attesa.slide }, (_, i) => ({ id: 'f' + i })) }, ...extra,
});
const studente = { email: 'studente@test.invalid', materie: [] };
const conMateria = { email: 'cliente@test.invalid', materie: ['analisi-1'] };

test('c’è un post in attesa da provare', { skip: !attesa }, () => {
  assert.ok(attesa.caption.length > 20 && attesa.slide >= 2 && /^\d{4}-\d\d-\d\d$/.test(attesa.dal));
  assert.equal(postEsiste(attesa.slug), true);
});

test('prima dell’uscita: riga nascosta e PDF chiuso per tutti', { skip: !attesa }, async (t) => {
  const b = banco(t);
  assert.deepEqual(await statoPdfPost(b.env, null, b.h), { collegato: false, modo: 'instagram' });
  assert.deepEqual(await verificaPost(b.env, conMateria, attesa.slug, b.h), { ok: false, errore: 'attesa' });
  assert.deepEqual(await verificaPost(b.env, studente, attesa.slug, b.h), { ok: false, errore: 'attesa' });
  // un controllo solo, poi si aspetta CONTROLLO_OGNI
  assert.equal(b.ig.chiamate, 1);
  assert.ok(CONTROLLO_OGNI >= 30000);
});

test('un post diverso non viene abbinato', { skip: !attesa }, async (t) => {
  const b = banco(t);
  const prove = [
    uscito({ caption: 'Un altro post. ' + attesa.caption }),
    uscito({ children: { data: [{ id: 'a' }] } }),
    uscito({ media_type: 'IMAGE', children: undefined }),
    uscito({ timestamp: '2026-01-05T10:00:00+0000' }),
    uscito({ shortcode: POST_PDF[0].ig }),
  ];
  for (const m of prove) {
    b.ig.post = [m]; b.subito();
    assert.equal((await statoPdfPost(b.env, null, b.h)).abbinati, undefined);
  }
  assert.equal(postCheCorrisponde({ ...attesa, caption: '' }, [], new Set()), null);
});

test('il post esce: la riga compare e il PDF si scarica', { skip: !attesa }, async (t) => {
  const b = banco(t);
  await statoPdfPost(b.env, null, b.h); // controllo a vuoto prima dell'uscita
  b.ig.post = [{ id: '1', shortcode: 'DhVECCHIO', media_type: 'IMAGE', timestamp: '2026-12-25T19:36:06+0000', caption: 'Buone feste' }, uscito({ caption: '  ' + attesa.caption.toUpperCase() + '\n\nAltro testo' })];
  // entro CONTROLLO_OGNI non si richiama Instagram
  const prima = b.ig.chiamate;
  assert.equal((await statoPdfPost(b.env, null, b.h)).abbinati, undefined);
  assert.equal(b.ig.chiamate, prima);
  b.subito();
  assert.deepEqual(await statoPdfPost(b.env, null, b.h), { collegato: false, modo: 'instagram', abbinati: { [attesa.slug]: 'DhNUOVO1234' } });
  // abbinato una volta per tutte: Instagram non viene più chiamato per questo
  const dopo = b.ig.chiamate;
  b.subito();
  assert.deepEqual((await statoPdfPost(b.env, conMateria, b.h)).abbinati, { [attesa.slug]: 'DhNUOVO1234' });
  assert.deepEqual(await verificaPost(b.env, conMateria, attesa.slug, b.h), { ok: true });
  // con altri post ancora in attesa (coda dei caroselli) il sito continua a guardare Instagram per quelli
  if (!altriInAttesa) assert.equal(b.ig.chiamate, dopo);
  // chi non ha acquisti: collegamento, follow e commento sotto il post nuovo
  assert.deepEqual(await verificaPost(b.env, studente, attesa.slug, b.h), { ok: false, manca: ['collegamento'] });
  await b.h.archivio('/pdfpost-collega', { email: studente.email, igsid: '42', username: 'utente42' });
  assert.deepEqual(await verificaPost(b.env, studente, attesa.slug, b.h), { ok: false, manca: ['segui', 'commento'] });
  b.ig.seguono.add('42');
  b.ig.commenti['900'] = [{ id: '42', username: 'utente42' }];
  assert.deepEqual(await verificaPost(b.env, studente, attesa.slug, b.h), { ok: true });
  assert.deepEqual((await statoPdfPost(b.env, studente, b.h)).sbloccati, [attesa.slug]);
});

test('se Instagram non dice quante immagini ha il post, basta la caption', { skip: !attesa }, async (t) => {
  const b = banco(t);
  b.ig.post = [uscito({ children: undefined })];
  assert.deepEqual((await statoPdfPost(b.env, null, b.h)).abbinati, { [attesa.slug]: 'DhNUOVO1234' });
});

test('dashboard: post in attesa in ordine di uscita, con giorno, ora e stato', async (t) => {
  const p = (slug, data, ora) => ({ slug, data, ora, dal: data, slide: 5, caption: slug, pagine: 5, categoria: 'Analisi 1', titolo: slug, descrizione: '' });
  const quando = Date.parse('2026-12-28T13:20:00+01:00');
  const coda = codaPost(new Map([['b', { shortcode: 'X' }]]), quando, [p('d', '2026-12-29', '13:00'), p('c', '2026-12-28', '20:30'), p('b', '2026-12-27', '13:00'), p('a', '2026-12-28', '13:00')]);
  assert.deepEqual(coda.map((x) => [x.slug, x.stato]), [['b', 'uscito'], ['a', 'manca'], ['c', 'in coda'], ['d', 'in coda']]);
  const b = banco(t);
  const html = await (await provaInstagram(b.env, b.h, quando)).text();
  for (const x of POST_IN_ATTESA) assert.ok(html.includes(x.slug + '.webp'));
  assert.match(html, /<summary>Collegamenti</);
  assert.match(html, /id="calendario"/);
});
