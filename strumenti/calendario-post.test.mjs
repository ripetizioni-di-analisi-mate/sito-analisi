// Calendario dei post in attesa e collegamento con Metricool (28/12/2026). Metricool è finto (env.METRICOOL_PROVA):
// registrazione, permesso, rinnovo dell'accesso, lettura della coda e cambio della data, con risposte JSON e a eventi.
// Lanciare con: node --test strumenti/calendario-post.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { creaTabellePdfPost, archivioPdfPost, postInAttesa, statoPdfPost } from '../worker/pdf-post.mjs';
import { azioniPost, spostaPost, pubblicaPost, cambiaCaption, quadro, provaInstagram } from '../worker/calendario-post.mjs';
import { postCon } from '../worker/metricool.mjs';
import { POST_IN_ATTESA } from '../src/data/post-instagram.ts';

export const SITO = 'https://ripetizionidianalisi.com';
const giorno = (n) => new Date(Date.now() + n * 864e5).toLocaleString('sv-SE', { timeZone: 'Europe/Rome' }).slice(0, 10);

export function metricoolFinto(post) {
  const M = { post, accessi: new Set(), rinnovi: new Set(), codici: {}, chiamate: [], guasto: null, n: 0, eventi: true };
  const json = (d, status = 200, headers = {}) => new Response(JSON.stringify(d), { status, headers: { 'content-type': 'application/json', ...headers } });
  const accesso = () => { const k = ++M.n; M.accessi.add('t' + k); M.rinnovi.add('r' + k); return json({ access_token: 't' + k, refresh_token: 'r' + k, expires_in: 3600 }); };
  M.fetch = async (indirizzo, o) => {
    if (indirizzo.endsWith('/register')) { M.registrazione = JSON.parse(o.body); return json({ client_id: 'cliente' }, 201); }
    if (indirizzo.endsWith('/token')) {
      const c = new URLSearchParams(o.body);
      if (c.get('grant_type') === 'refresh_token') return M.rinnovi.delete(c.get('refresh_token')) ? accesso() : json({ error: 'invalid_grant' }, 400);
      const impronta = createHash('sha256').update(c.get('code_verifier')).digest('base64url');
      return M.codici[c.get('code')] === impronta ? accesso() : json({ error: 'invalid_grant' }, 400);
    }
    assert.equal(indirizzo, 'https://ai.metricool.com/mcp');
    if (!M.accessi.has(String(o.headers.authorization).replace('Bearer ', ''))) return json({ error: 'unauthorized' }, 401);
    const c = JSON.parse(o.body);
    if (c.method === 'initialize') return json({ jsonrpc: '2.0', id: c.id, result: { protocolVersion: '2025-06-18' } }, 200, { 'mcp-session-id': 's1' });
    assert.equal(o.headers['mcp-session-id'], 's1');
    if (c.id === undefined) return new Response(null, { status: 202 });
    const { name, arguments: a } = c.params;
    M.chiamate.push(name);
    let dati, isError = false;
    if (name === 'getScheduledPosts') dati = { data: structuredClone(M.post) };
    else {
      const p = M.post.find((x) => x.uuid === a.uuid && String(x.id) === a.id), info = JSON.parse(a.info);
      if (!p || (M.guasto && M.guasto(p, info))) { isError = true; dati = 'rifiutato'; } else {
        // come Metricool: il post viene sostituito per intero e cambia id
        for (const k of Object.keys(p)) if (!['uuid', 'creationDate'].includes(k)) delete p[k];
        Object.assign(p, info, { id: ++M.n + 1000, providers: info.providers.map((x) => ({ ...x, status: 'PENDING' })) });
        dati = { ok: true };
      }
    }
    const m = JSON.stringify({ jsonrpc: '2.0', id: c.id, result: { isError, content: [{ type: 'text', text: typeof dati === 'string' ? dati : JSON.stringify(dati) }] } });
    return M.eventi ? new Response(`: ciao\r\n\r\nevent: message\r\ndata: ${m}\r\n\r\n`, { headers: { 'content-type': 'text/event-stream' } }) : new Response(m, { headers: { 'content-type': 'application/json' } });
  };
  return M;
}
export const postFinto = (uuid, text, g, o, extra = {}) => ({
  id: uuid.length + 1, uuid, publicationDate: { dateTime: `${g}T${o}:00`, timezone: 'Europe/Rome' }, creationDate: { dateTime: 'x' }, text, firstCommentText: '',
  providers: [{ network: 'instagram', status: 'PENDING', detailedStatus: 'Pending' }], media: ['https://static.metricool.com/a.jpeg', 'https://static.metricool.com/b.jpeg'],
  autoPublish: true, mediaAltText: [null, null], shortener: false, draft: false, twitterData: { type: 'POST' }, instagramData: { autoPublish: true, type: 'POST', isAiGenerated: false }, hasNotReadNotes: false, brandTags: [], ...extra,
});
export function banco(post = []) {
  const db = new DatabaseSync(':memory:');
  const esegui = (q, ...p) => { const s = db.prepare(q); return s.columns().length ? s.all(...p) : (s.run(...p), []); };
  const o = { sql: { exec: (q, ...p) => (p.length || /^\s*SELECT/i.test(q) ? esegui(q, ...p) : (db.exec(q), [])) }, righe: (q, ...p) => esegui(q, ...p), riga: (q, ...p) => esegui(q, ...p)[0] ?? null };
  creaTabellePdfPost(o.sql);
  const M = metricoolFinto(post), ig = [];
  const env = { METRICOOL_PROVA: M.fetch, PDF_POST_INSTAGRAM: '1', INSTAGRAM_PROVA: async (p) => (p === '/me' ? { username: 'pagina' } : { data: ig }) };
  return { db, M, env, ig, h: { archivio: async (p, c) => archivioPdfPost(o, p, structuredClone(c)) } };
}
export async function collega(b) {
  const r = await azioniPost(new Request(SITO + '/admin/risposte?post=collega'), b.env, b.h, true);
  const u = new URL(r.headers.get('location'));
  b.M.codici.abc = u.searchParams.get('code_challenge');
  const ritorno = `${SITO}/admin/risposte?code=abc&state=${u.searchParams.get('state')}`;
  return { u, ritorno, fine: await azioniPost(new Request(ritorno), b.env, b.h, true) };
}
const chiedi = (b, azione, corpo, sessione = true, origine = SITO) => azioniPost(new Request(`${SITO}/admin/risposte?post=${azione}`, { method: 'POST', headers: { origin: origine, 'content-type': 'application/json' }, body: JSON.stringify(corpo || {}) }), b.env, b.h, sessione);

test('collegamento: permesso con PKCE, ritorno senza cookie, richiesta usata una volta sola', async () => {
  const b = banco();
  const { u, ritorno, fine } = await collega(b);
  assert.equal(u.origin + u.pathname, 'https://app.metricool.com/oauth/authorize');
  assert.equal(u.searchParams.get('code_challenge_method'), 'S256');
  assert.deepEqual(b.M.registrazione.redirect_uris, [SITO + '/admin/risposte']);
  assert.equal(fine.headers.get('location'), SITO + '/admin/sito#post');
  assert.match(await (await azioniPost(new Request(ritorno), b.env, b.h, true)).text(), /non è stato collegato/);
  // arrivando da Metricool il cookie Strict non c'è: la pagina si riapre una volta, poi porta all'accesso
  assert.match(await (await azioniPost(new Request(ritorno), b.env, b.h, false)).text(), /ripreso=1/);
  assert.equal((await azioniPost(new Request(ritorno + '&ripreso=1'), b.env, b.h, false)).headers.get('location'), SITO + '/admin');
  // i codici di accesso non arrivano mai alla pagina
  assert.doesNotMatch(await (await provaInstagram(b.env, b.h)).text(), /"t1"|"r1"/);
  // le altre richieste della pagina email passano oltre
  assert.equal(await azioniPost(new Request(SITO + '/admin/risposte?vista=tutte'), b.env, b.h, true), null);
});

test('azioni chiuse senza sessione o da un altro sito', async () => {
  const b = banco();
  assert.equal((await chiedi(b, 'sposta', {}, false)).status, 401);
  assert.equal((await chiedi(b, 'sposta', {}, true, 'https://altro.it')).status, 403);
  assert.equal((await azioniPost(new Request(SITO + '/admin/risposte?post=sposta'), b.env, b.h, true)).status, 403);
});

test('spostamento: cambia solo la data, tutto il resto torna a Metricool com’era', async () => {
  const p = postFinto('u1', 'Primo post\n\nTesto', giorno(3), '13:00', { brandTags: [{ name: 'Esami', color: '#fff' }] }), prima = structuredClone(p);
  const b = banco([p, postFinto('u22', 'Secondo', giorno(4), '20:30')]);
  await collega(b);
  for (const eventi of [true, false]) {
    b.M.eventi = eventi;
    const r = await (await chiedi(b, 'sposta', { id: 'u1', g: giorno(5), o: eventi ? '20:30' : '13:00' })).json();
    assert.equal(r.ok, true, r.errore);
  }
  const ora = b.M.post[0];
  assert.equal(ora.publicationDate.dateTime, `${giorno(5)}T13:00:00`);
  for (const k of ['text', 'media', 'instagramData', 'autoPublish', 'draft', 'firstCommentText']) assert.deepEqual(ora[k], prima[k]);
  assert.deepEqual(ora.brandTags, ['Esami']);
  assert.equal('twitterData' in postCon(prima, { quando: 'x' }), false);
});

test('posto occupato, passato, giorno inesistente, post che sta per uscire: nessuna modifica', async () => {
  const b = banco([postFinto('u1', 'Primo', giorno(3), '13:00'), postFinto('u22', 'Secondo', giorno(4), '19:00')]);
  await collega(b);
  for (const [c, m] of [[{ id: 'u1', g: giorno(4), o: '20:30' }, /occupato/], [{ id: 'u1', g: giorno(-1), o: '13:00' }, /passato/], [{ id: 'u1', g: '2027-02-30', o: '13:00' }, /validi/], [{ id: 'zz', g: giorno(6), o: '13:00' }, /non è più in coda/]]) {
    const r = await spostaPost(b.env, b.h, c);
    assert.equal(r.ok, false); assert.match(r.errore, m);
  }
  const vicino = Date.parse(`${giorno(3)}T11:57:00Z`);
  if (new Date(vicino).toLocaleString('sv-SE', { timeZone: 'Europe/Rome' }).slice(11, 16) === '12:57') assert.match((await spostaPost(b.env, b.h, { id: 'u1', g: giorno(6), o: '13:00' }, vicino)).errore, /sta per uscire/);
  assert.equal(b.M.chiamate.includes('updateScheduledPost'), false);
});

test('scambio di due post; se il secondo cambio fallisce il primo torna al suo posto', async () => {
  const b = banco([postFinto('u1', 'Primo', giorno(3), '13:00'), postFinto('u22', 'Secondo', giorno(4), '20:30')]);
  await collega(b);
  assert.equal((await spostaPost(b.env, b.h, { id: 'u1', con: 'u22' })).ok, true);
  const date = () => b.M.post.map((x) => x.publicationDate.dateTime.slice(0, 16));
  assert.deepEqual(date(), [`${giorno(4)}T20:30`, `${giorno(3)}T13:00`]);
  b.M.guasto = (p) => p.uuid === 'u22';
  const r = await spostaPost(b.env, b.h, { id: 'u1', con: 'u22' });
  assert.equal(r.ok, false); assert.match(r.errore, /rifiutato/);
  assert.deepEqual(date(), [`${giorno(4)}T20:30`, `${giorno(3)}T13:00`]);
});

test('accesso scaduto: si rinnova da solo; se Metricool lo rifiuta si chiede di ricollegare', async () => {
  const b = banco([postFinto('u1', 'Primo', giorno(3), '13:00')]);
  await collega(b);
  b.M.accessi.clear();
  const q = await (await chiedi(b, 'quadro')).json();
  assert.equal(q.letto, true); assert.equal(q.post.some((p) => p.id === 'u1' && p.mobile), true);
  b.M.accessi.clear(); b.M.rinnovi.clear();
  const s = await (await chiedi(b, 'quadro')).json();
  assert.equal(s.collegato, false); assert.match(s.errore, /scaduto/);
});

const riga = POST_IN_ATTESA[0];
test('il sito segue la data di Metricool: calendario e uscita del PDF', { skip: !riga }, async () => {
  const adesso = Date.parse('2026-01-10T09:00:00+01:00'); // prima di ogni riga: lo spostamento anticipa l'uscita
  const b = banco([postFinto('u1', riga.caption + '\n\nTesto', '2026-01-12', '20:30')]);
  await collega(b);
  const { codaMetricool, apriMetricool } = await import('../worker/metricool.mjs');
  const q = await quadro(b.env, b.h, { adesso, collegato: true, coda: await codaMetricool(await apriMetricool(b.env, b.h), '2026-01-10') });
  const p = q.post.find((x) => x.slug === riga.slug);
  assert.deepEqual([p.g, p.o, p.mobile, p.stato], ['2026-01-12', '20:30', true, 'in coda']);
  const { date } = await b.h.archivio('/pdfpost-abbinati', {});
  assert.equal(postInAttesa(date).find((x) => x.slug === riga.slug).dal, '2026-01-12');
  // se poi la riga del sito cambia, vale di nuovo la riga
  assert.equal(postInAttesa(date, [{ ...riga, ora: '09:00' }])[0].data, riga.data);
  // il post esce nel giorno nuovo, prima di quello scritto nella riga: il PDF si apre lo stesso
  b.db.exec("DELETE FROM post_note WHERE chiave = 'controllo'");
  b.ig.push({ id: '9', shortcode: 'DhSPOSTATO', media_type: 'CAROUSEL_ALBUM', timestamp: '2026-01-12T19:31:00+0000', caption: riga.caption, children: { data: Array.from({ length: riga.slide }, (_, i) => ({ id: String(i) })) } });
  assert.equal((await statoPdfPost(b.env, null, b.h)).abbinati?.[riga.slug], 'DhSPOSTATO');
});

test('post da controllare: slide e caption di Metricool, copie del ramo se la coda non si legge, PDF solo dalla dashboard', { skip: !riga }, async () => {
  const adesso = Date.parse('2026-01-10T09:00:00+01:00'), testo = riga.caption + '\n\nTesto intero';
  const b = banco([postFinto('u1', testo, riga.data, '13:00')]);
  await collega(b);
  const { codaMetricool, apriMetricool } = await import('../worker/metricool.mjs');
  const trova = (q) => q.post.find((x) => x.slug === riga.slug);
  const p = trova(await quadro(b.env, b.h, { adesso, collegato: true, coda: await codaMetricool(await apriMetricool(b.env, b.h), '2026-01-10') }));
  assert.deepEqual(p.slide, b.M.post[0].media); assert.equal(p.testo, testo);
  const senza = trova(await quadro(b.env, b.h, { adesso }));
  assert.equal(senza.slide.length, riga.slide); assert.match(senza.slide[0], new RegExp(`/coda-instagram/${riga.slug}/01\\.jpg$`)); assert.equal(senza.testo, '');
  b.env.ASSETS = { fetch: async (q) => new Response(new URL(q.url).pathname, { status: 200 }) };
  const apri = (slug, sessione) => azioniPost(new Request(`${SITO}/admin/risposte?post=pdf&slug=${slug}`), b.env, b.h, sessione);
  const pdf = await apri(riga.slug, true);
  assert.equal(pdf.status, 200); assert.equal(pdf.headers.get('content-type'), 'application/pdf'); assert.equal(await pdf.text(), `/pdf/post/${riga.slug}.pdf`);
  assert.equal((await apri(riga.slug, false)).status, 302);
  for (const s of ['non-esiste', '../../index', '']) assert.equal((await apri(encodeURIComponent(s), true)).status, 404);
});

test('pubblica ora: il post passa a fra due minuti, una volta sola; il PDF si apre anche se esce prima del giorno previsto', { skip: !riga }, async () => {
  const adesso = Date.parse('2026-01-10T11:30:20+01:00'), testo = riga.caption + '\n\nTesto';
  const b = banco([postFinto('u1', testo, riga.data, '12:50')]);
  await collega(b);
  assert.equal((await chiedi(b, 'pubblica', { id: 'u1' }, false)).status, 401);
  const r = await pubblicaPost(b.env, b.h, { id: 'u1' }, adesso);
  assert.equal(r.ok, true, r.errore);
  assert.equal(b.M.post[0].publicationDate.dateTime, '2026-01-10T11:32:00'); assert.equal(b.M.post[0].text, testo);
  assert.match((await pubblicaPost(b.env, b.h, { id: 'u1' }, adesso + 1000)).errore, /già per uscire/);
  assert.match((await pubblicaPost(b.env, b.h, { id: 'zz' }, adesso)).errore, /non è più in coda/);
  // uscito: Metricool lo toglie dalla coda, il calendario non dice «Non è su Metricool»
  b.M.post[0].providers[0].status = 'PUBLISHED';
  const q = await quadro(b.env, b.h, { adesso: adesso + 240000, collegato: true, coda: [] });
  assert.equal(q.post.find((x) => x.slug === riga.slug).stato, 'in coda');
  b.db.exec("DELETE FROM post_note WHERE chiave = 'controllo'");
  b.ig.push({ id: '9', shortcode: 'DhSUBITO', media_type: 'CAROUSEL_ALBUM', timestamp: '2026-01-10T10:33:00+0000', caption: testo, children: { data: Array.from({ length: riga.slide }, (_, i) => ({ id: String(i) })) } });
  assert.equal((await statoPdfPost(b.env, null, b.h)).abbinati?.[riga.slug], 'DhSUBITO');
  // un post che non esce da solo non viene mandato
  b.M.post = [postFinto('u3', 'Terzo', '2026-01-12', '12:50', { autoPublish: false })];
  assert.match((await pubblicaPost(b.env, b.h, { id: 'u3' }, adesso)).errore, /uscire da solo/);
});

test('caption: cambia solo il testo e il sito riconosce il post anche con un inizio nuovo', { skip: !riga }, async () => {
  const adesso = Date.parse('2026-01-10T09:00:00+01:00'), prima = riga.caption + '\n\nTesto';
  const b = banco([postFinto('u1', prima, '2026-01-12', '12:50'), postFinto('u22', 'Un altro post\n\nx', '2026-01-13', '12:50')]);
  await collega(b);
  const com = structuredClone(b.M.post[0]), cambia = (testo, p = b.M.post[0].text) => cambiaCaption(b.env, b.h, { id: 'u1', testo, prima: p }, adesso);
  for (const [t, m, p] of [['', /vuota/], ['a'.repeat(2201), /2200/], ['Un altro post x e poi altro', /Comincia come/], ['Nuova', /Nel frattempo/, 'vecchia'], ['x ' + '#a1 '.repeat(31), /30 hashtag/]]) {
    const r = await cambia(t, p); assert.equal(r.ok, false); assert.match(r.errore, m);
  }
  assert.equal(b.M.chiamate.includes('updateScheduledPost'), false);
  const nuova = 'Tutt’altro inizio, scritto dalla dashboard 😀\n\nTesto nuovo';
  const r = await cambia(nuova);
  assert.equal(r.ok, true, r.errore);
  for (const k of ['media', 'publicationDate', 'instagramData', 'autoPublish']) assert.deepEqual(b.M.post[0][k], com[k]);
  const p = r.quadro.post.find((x) => x.slug === riga.slug);
  assert.deepEqual([p.id, p.testo, p.stato], ['u1', nuova, 'in coda']);
  // il post esce con la caption nuova: il PDF si apre
  b.db.exec("DELETE FROM post_note WHERE chiave = 'controllo'");
  b.ig.push({ id: '9', shortcode: 'DhNUOVA', media_type: 'CAROUSEL_ALBUM', timestamp: '2026-01-12T11:51:00+0000', caption: nuova, children: { data: Array.from({ length: riga.slide }, (_, i) => ({ id: String(i) })) } });
  assert.equal((await statoPdfPost(b.env, null, b.h)).abbinati?.[riga.slug], 'DhNUOVA');
});

test('caption: tornando all’inizio di prima vale di nuovo la riga del sito', { skip: !riga }, async () => {
  const adesso = Date.parse('2026-01-10T09:00:00+01:00'), prima = riga.caption + '\n\nTesto';
  const b = banco([postFinto('u1', prima, '2026-01-12', '12:50')]);
  await collega(b);
  assert.equal((await cambiaCaption(b.env, b.h, { id: 'u1', testo: 'Inizio provvisorio', prima }, adesso)).ok, true);
  assert.equal((await b.h.archivio('/pdfpost-abbinati', {})).inizi.length, 1);
  assert.equal((await cambiaCaption(b.env, b.h, { id: 'u1', testo: prima, prima: 'Inizio provvisorio' }, adesso)).ok, true);
  assert.equal((await b.h.archivio('/pdfpost-abbinati', {})).inizi.length, 0);
});
