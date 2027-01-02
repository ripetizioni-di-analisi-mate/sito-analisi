// Exécution locale sans réseau, sans clés de paiement et sans envoi de messages.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sezioneTest, testiTest } from '../src/data/test-lingue.mjs';
import { MATERIE_FR_COMPLETE } from '../src/data/materiali-fr.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'worker-fr-'));
after(() => rmSync(tmp, { recursive: true, force: true }));
const entry = join(tmp, 'entry.mjs'), bundle = join(tmp, 'bundle.mjs');
const moduli = ['index', 'aula', 'studio-guidato', 'studio-guidato-fr', 'spazio', 'email-regole', 'avvisi-lega',
  'promemoria', 'offerta-nuovi-iscritti', 'orientamento', 'regali', 'inviti', 'assistente', 'programma'];
writeFileSync(entry, moduli.map((m) =>
  `export ${m === 'index' ? '{ default as worker }' : '*'} from ${JSON.stringify(join(root, 'worker', m + '.mjs'))};`
).join('\n'));
execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { worker, gestisciAula, titoliFr, guidatoFr, capitoli, materieGuidate, abilitaDi, esito, creaStato, prossima, registra,
  chiaviTesti, componiPromemoria, componiOfferta24h, componiAvvisoLega, tipoRisorsaOrientamento, proteggiOrientamento,
  spazioHome, fraseConsegna, gestisciInviti, rispondiAssistente, analizzaDocumento } = await import(pathToFileURL(bundle));
const origin = 'https://ripetizionidianalisi.com';
const get = (path) => new Request(origin + path);
const post = (path, body = {}) => new Request(origin + path, { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify({ lingua: 'fr', ...body }) });
const api = (req, env = {}) => worker.fetch(req, env, { waitUntil() {} });
const materia = 'analisi-1', argomento = 'limiti';

test('La home mostra i progressi in francese e la registrazione segnala gli errori in francese', async () => {
  const box = spazioHome({ livello: 2, perc: 30, exp: 175, mancano: 25 }, 'Ada', false, 'fr');
  assert.match(box['.spazio-studente .ss-mancano'].html, /Encore 25 XP.*niveau 3/);
  const r = await api(post('/api/registrati', { email: 'adresse-incomplete' }));
  assert.equal(r.status, 400);
  assert.match((await r.json()).errore, /adresse e-mail/);
});

test('Il catalogo dello studio guidato in francese conserva le abilità e i capitoli', () => {
  assert.ok(MATERIE_FR_COMPLETE.length >= 35);
  for (const m of MATERIE_FR_COMPLETE) {
    assert.ok(guidatoFr(m) && titoliFr.nomi[m], m);
    if (!materieGuidate().includes(m)) continue;
    for (const a of capitoli(m)) {
      const tradotte = abilitaDi(m, a, 'fr');
      assert.equal(tradotte.length, abilitaDi(m, a).length, m + '/' + a);
      assert.ok(titoliFr[m]?.[a] && tradotte.every(Boolean), m + '/' + a);
    }
  }
  const s = creaStato({ materia, argomento });
  s.lingua = 'fr';
  while (prossima(s)) {
    registra(s, true);
    assert.ok(s.n <= 30);
  }
  assert.match(esito(s, titoliFr).sintesi, /aucune lacune.*Limites et continuité/);
});

test('Studio guidato e duelli rispettano le autorizzazioni per gli ospiti in francese', async () => {
  const r = await api(post('/api/studio-guidato/inizia', { materia, argomento }));
  assert.equal(r.status, 401);
  assert.match((await r.json()).errore, /compte gratuit/);
  const ospite = await api(get('/api/studio-guidato?lingua=fr&materia=analisi-1'), { STUDIO_GUIDATO_OSPITI: '1', STUDIO_GUIDATO_TUTTI: '1' });
  assert.equal((await ospite.json()).ospite, true);
  const d = await api(post('/api/duelli/lobby'));
  assert.equal(d.status, 401);
  assert.match((await d.json()).errore, /Connecte-toi/);
});

test('Bocconi e TOLC mostrano il percorso francese e mantengono riservate le simulazioni', async () => {
  assert.equal(sezioneTest('Matematica di base', 'fr'), 'Mathématiques de base');
  assert.equal(testiTest('fr')('IT', 'EN', 'ES', 'DE', 'FR'), 'FR');
  for (const p of ['bocconi', 'tolc-i', 'tolc-e', 'tolc-s', 'tiec']) {
    const r = await api(post('/api/' + p + '/inizia', { prova: '1' }));
    assert.equal(r.status, 403, p);
    const json = await r.json();
    assert.match(json.errore, /examen[s]? blanc/);
    assert.match(json.sblocca, /^\/fr\/.*\/sblocca$/);
  }
});

test('I promemoria e le comunicazioni sulle leghe e sulle offerte usano la lingua scelta', () => {
  const u = { nome: 'Ada', email: 'ada@example.invalid', lingua: 'fr' };
  const lingua = chiaviTesti().filter((k) => /^studio\/fr\/\d/.test(k));
  assert.equal(lingua.length, 63);
  const promemoria = componiPromemoria({ ...u, materia, argomento, giorni: 2 }, {}, 'X');
  assert.match(promemoria.testo, /\/fr\/analisi-1\/limiti\/domande/);
  assert.match(promemoria.testo, /Bonjour Ada,/);
  const avviso = componiAvvisoLega({ ...u, lega: 0, da: 1, a: 2 }, 'X');
  assert.match(avviso.text, /Pythagore/);
  assert.match(avviso.text, /\/fr\/lega/);
  const offerta = componiOfferta24h(u, { percentuale: 15, scade: 1798400000000, link: 'L', disattiva: 'X' });
  assert.match(offerta.text, /réduction/);
  assert.doesNotMatch(offerta.text, /undefined|\{[^}]+\}/);
});

test('Acquisti, regali e inviti mantengono il francese', async () => {
  const ordine = await api(get('/api/acquisti/stato?lingua=fr'));
  assert.equal(ordine.status, 503);
  assert.match((await ordine.json()).errore, /paiement/);
  const regalo = await api(get('/api/regalo?l=fr'));
  assert.equal(regalo.status, 404);
  assert.match((await regalo.json()).errore, /Aucun cadeau/);
  assert.match(fraseConsegna({ consegna: 'email', email: 'x@example.invalid', giorno: '2027-01-19' }, 'fr'), /19 janvier 2027/);
  const invito = '/invito/ABCD1234';
  const redir = await gestisciInviti(get(invito + '?lingua=fr'), {}, {}, invito, {});
  assert.equal(redir.headers.get('location'), '/fr/invito');
});

test('I test di orientamento riservati conservano la protezione GM', async () => {
  const path = '/fr/orientamento/studio';
  assert.equal(tipoRisorsaOrientamento(path), 'pagina');
  const r = await proteggiOrientamento(get(path), {}, { tokenSessione: async () => null }, 'pagina');
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), '/fr/accedi?dopo=' + encodeURIComponent(path));
});

test('L’assistente segnala gli errori in francese e il lettore di programmi riconosce le sezioni', async () => {
  const r = await rispondiAssistente(post('/api/assistente'), {}, null);
  assert.equal(r.status, 503);
  assert.match((await r.json()).errore, /indisponible/);
  const voci = analizzaDocumento('Année universitaire 2027\nProgramme du cours\n- Continuité des fonctions\n- Suites et séries numériques\nBibliographie\n- Traité de mathématiques').voci;
  assert.ok(voci.some((v) => /Continuité/.test(v.testo)));
  assert.doesNotMatch(JSON.stringify(voci), /universitaire|Bibliographie|Traité/);
});

test('Iscrizione individuale, corso in gruppo e prenotazione hanno la conferma in francese', async (t) => {
  const conferme = [], lavori = [];
  const email = 'ada@example.invalid';
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    if (url !== 'https://api.resend.com/emails') throw new Error('Nessuna rete nei test');
    conferme.push(JSON.parse(opts.body));
    return Response.json({ id: 'prova-' + conferme.length });
  });
  const env = {
    RESEND_API_KEY: 'simulazione',
    ARCHIVIO: { idFromName: () => 'locale', get: () => ({ fetch: async () => Response.json({ ok: true }) }) },
  };
  const ctx = { waitUntil: (p) => lavori.push(p) };
  const h = {
    utenteCollegato: async () => ({ email, nome: 'Ada' }),
    emailValida: (x) => x === email,
    normalizza: (x) => x,
    json: (d, status = 200) => Response.json(d, { status }),
    aDO: async (_, tipo, dati) => {
      if (tipo === '/aula-studente-email') return { studente: { id: 'utente' } };
      if (tipo === '/aula-invito') return { individuali: dati.codice === 'sito' };
      if (tipo === '/aula-iscrivi-link') return { ok: true, nuovo: true, corso: 'i' };
      if (tipo === '/aula-iscrivi') return { ok: true, corso: 'g' };
      if (tipo === '/aula-orario-prenota') return { ok: true, id: 'p', k: dati.k, corso: { materia: 'Analyse I' } };
      return {};
    },
  };
  const iscrizione = { nome: 'Ada', cognome: 'Gialli', telefono: '333 1112222', accetto: true, cf: '12345678903',
    indirizzo: 'Via Roma 1', cap: '81033', comune: 'Casal di Principe', provincia: 'CE', paese: 'IT', materia: 'Analyse I' };
  const chiama = (path, corpo) => gestisciAula(post(path, corpo), env, ctx, path, h);
  for (const codice of ['sito', 'gruppo']) {
    assert.equal((await chiama('/api/aula/iscriviti', { ...iscrizione, codice })).status, 200);
  }
  assert.equal((await chiama('/api/aula/orario/prenota', { k: '2027-01-19T15', corso: 'i' })).status, 200);
  await Promise.all(lavori);
  assert.equal(conferme.length, 3);
  assert.match(conferme[0].text, /\/fr\/account#prenota-lezione/);
  assert.match(conferme[1].text, /\/fr\/corso-dal-vivo\?c=g/);
  assert.match(conferme[2].text, /mardi 19 janvier.*15:00.*16:00/);
  for (const m of conferme) {
    assert.match(m.html, /<html lang="fr">/);
    assert.deepEqual(m.to, [email]);
  }
});
