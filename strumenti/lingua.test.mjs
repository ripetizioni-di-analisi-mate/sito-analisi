import test from 'node:test';
import assert from 'node:assert/strict';
import { versoCatalogoStudio } from '../worker/catalogo-studio.mjs';
import { linguaBrowser, versoLaLinguaGiusta } from '../worker/lingua.mjs';

const env = { ASSETS: { fetch: () => Response.json({
  de: ['/', '/analisi-1', '/fisica-zero/lavoro-ed-energia/teoria'],
  es: ['/', '/analisi-1', '/fisica-zero/lavoro-ed-energia/teoria'],
  fr: ['/', '/analisi-1', '/fisica-zero/lavoro-ed-energia/teoria'],
  en: ['/', '/analisi-1', '/analisi-1/limiti/teoria', '/matematica-da-zero', '/matematica-da-zero/numeri-naturali/eserciziario'],
}) } };

async function destinazione(path, { lingua = 'de-DE,de;q=0.9,en;q=0.8', cookie = '', agente = 'Mozilla/5.0', method = 'GET', paese = 'DE' } = {}) {
  const url = new URL(path, 'https://ripetizionidianalisi.com');
  const req = new Request(url, { method, headers: { 'accept-language': lingua, cookie, 'user-agent': agente } });
  Object.defineProperty(req, 'cf', { value: paese ? { country: paese } : undefined });
  const r = await versoLaLinguaGiusta(req, env, url);
  return r?.headers.get('location') ?? null;
}

test('la lingua del browser rispetta le priorità e riconosce i tag regionali', () => {
  assert.equal(linguaBrowser('en-US;q=0.7,de-CH;q=0.9'), 'de');
  assert.equal(linguaBrowser('de;q=0,it-IT;q=0.8'), 'it');
});

test('il tedesco si apre soltanto per pagine presenti e conserva i parametri', async () => {
  assert.equal(await destinazione('/'), '/de');
  assert.equal(await destinazione('/analisi-1?ref=prova'), '/de/analisi-1?ref=prova');
  assert.equal(await destinazione('/fisica-zero/lavoro-ed-energia/teoria'), '/de/fisica-zero/lavoro-ed-energia/teoria');
  assert.equal(await destinazione('/analisi-1/limiti/teoria'), '/en/analisi-1/limiti/teoria');
  assert.equal(await destinazione('/prenota'), null);
});

test('lo spagnolo rispetta la disponibilità del materiale e la scelta esplicita', async () => {
  const spagnolo = { lingua: 'es-MX,es;q=0.9,en;q=0.8' };
  assert.equal(linguaBrowser('es-419;q=0.9,de;q=0.8'), 'es');
  assert.equal(await destinazione('/', spagnolo), '/es');
  assert.equal(await destinazione('/analisi-1?ref=prova', spagnolo), '/es/analisi-1?ref=prova');
  assert.equal(await destinazione('/fisica-zero/lavoro-ed-energia/teoria', spagnolo), '/es/fisica-zero/lavoro-ed-energia/teoria');
  assert.equal(await destinazione('/analisi-1/limiti/teoria', spagnolo), '/en/analisi-1/limiti/teoria');
  assert.equal(await destinazione('/analisi-1/limiti/teoria?lingua=it', spagnolo), null);
  assert.equal(await destinazione('/argomento-inesistente', spagnolo), null);
  assert.equal(await destinazione('/es', { lingua: 'it-IT' }), null);
  assert.equal(await destinazione('/es/analisi-1?lingua=es', { cookie: 'lingua=de' }), null);
  assert.equal(await destinazione('/de/analisi-1', { cookie: 'lingua=es' }), '/es/analisi-1');
});

test('il francese riconosce le varianti regionali e mantiene i link ai contenuti disponibili', async () => {
  const francese = { lingua: 'fr-CA,fr;q=0.9,en;q=0.8' };
  assert.equal(linguaBrowser('fr-CH;q=0.9,de;q=0.8'), 'fr');
  assert.equal(await destinazione('/', francese), '/fr');
  assert.equal(await destinazione('/analisi-1?ref=prova', francese), '/fr/analisi-1?ref=prova');
  assert.equal(await destinazione('/fisica-zero/lavoro-ed-energia/teoria', francese), '/fr/fisica-zero/lavoro-ed-energia/teoria');
  assert.equal(await destinazione('/analisi-1/limiti/teoria', francese), '/en/analisi-1/limiti/teoria');
  assert.equal(await destinazione('/fr/analisi-1?lingua=fr', { cookie: 'lingua=es' }), null);
  assert.equal(await destinazione('/es/analisi-1', { cookie: 'lingua=fr' }), '/fr/analisi-1');
});

test('i link diretti e le scelte esplicite funzionano in tutte le lingue', async () => {
  assert.equal(await destinazione('/de', { lingua: 'it-IT' }), null);
  assert.equal(await destinazione('/de', { cookie: 'lingua=it' }), '/');
  assert.equal(await destinazione('/de', { cookie: 'lingua=en' }), '/en');
  assert.equal(await destinazione('/de/fisica-zero/lavoro-ed-energia/teoria', { cookie: 'lingua=en' }), null);
  assert.equal(await destinazione('/en/analisi-1', { lingua: 'it-IT' }), null);
  assert.equal(await destinazione('/analisi-1', { lingua: 'nl-NL' }), '/en/analisi-1');
  assert.equal(await destinazione('/analisi-1/limiti/teoria?lingua=it'), null);
  assert.equal(await destinazione('/', { cookie: 'lingua=%e' }), '/de');
});

test('gli studenti in Italia o con l\'italiano fra le lingue restano in italiano', async () => {
  // Telefono in inglese, studente in Italia (link della bio di Instagram): niente inglese automatico.
  assert.equal(await destinazione('/', { lingua: 'en-US,en;q=0.9', paese: 'IT' }), null);
  assert.equal(await destinazione('/analisi-1/limiti/teoria', { lingua: 'en-GB', paese: 'IT' }), null);
  assert.equal(await destinazione('/analisi-1', { lingua: 'ro-RO,ro;q=0.9', paese: 'IT' }), null);
  // L'italiano come seconda lingua del browser basta, anche all'estero.
  assert.equal(await destinazione('/analisi-1', { lingua: 'en-GB,en;q=0.9,it;q=0.8', paese: 'GB' }), null);
  // All'estero, senza italiano, resta il comportamento di prima.
  assert.equal(await destinazione('/analisi-1', { lingua: 'en-US,en;q=0.9', paese: 'US' }), '/en/analisi-1');
  // La scelta esplicita (cookie) vince anche in Italia.
  assert.equal(await destinazione('/analisi-1', { lingua: 'it-IT', paese: 'IT', cookie: 'lingua=en' }), '/en/analisi-1');
  assert.equal(await destinazione('/en/analisi-1', { lingua: 'en-US', paese: 'IT' }), null);
});

test('il link inglese al corso e al quaderno prevale sulla lingua dedotta, ma rispetta la scelta salvata', async () => {
  for (const path of ['/matematica-da-zero', '/matematica-da-zero/numeri-naturali/eserciziario']) {
    const link = '/en' + path + '?ref=studio';
    for (const paese of ['IT','VA','SM','GB']) {
      assert.equal(await destinazione(link, { lingua: 'it-IT', paese }), null);
      assert.equal(await destinazione(link, { lingua: 'en-GB', paese }), null);
    }
    assert.equal(await destinazione(link, { cookie: 'lingua=it' }), path + '?ref=studio');
    assert.equal(await destinazione(link, { cookie: 'lingua=en' }), null);
    assert.equal(await destinazione(link + '&lingua=en', { cookie: 'lingua=it' }), null);
    assert.equal(await destinazione(link, { agente: 'Googlebot' }), null);
  }
});

test('i robot, gli asset e le API non vengono reindirizzati', async () => {
  assert.equal(await destinazione('/', { agente: 'Googlebot' }), null);
  assert.equal(await destinazione('/', { method: 'POST' }), null);
  assert.equal(await destinazione('/api/accedi'), null);
  assert.equal(await destinazione('/de/api/accedi', { cookie: 'lingua=it' }), null);
  assert.equal(await destinazione('/de/indice-ricerca.json'), null);
});

test('la scelta di un catalogo conserva la lingua compatibile', () => {
  for (const [path, attesa] of [
    ['/de?catalogo=IT&lingua=de', '/de?lingua=de'],
    ['/es?catalogo=IT&lingua=es', '/es?lingua=es'],
    ['/fr?catalogo=IT&lingua=fr', '/fr?lingua=fr'],
    ['/en?catalogo=IT&lingua=en', '/en?lingua=en'],
  ]) {
    const url = new URL(path, 'https://ripetizionidianalisi.com');
    const req = new Request(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
    assert.equal(versoCatalogoStudio(req, url)?.headers.get('location'), attesa);
  }
});

test('con il catalogo USA sospeso la lingua resta indipendente dal paese e dalla scelta salvata', async () => {
  for (const path of ['/', '/en', '/?catalogo=US']) {
    const url = new URL(path, 'https://ripetizionidianalisi.com');
    const req = new Request(url, { headers: { 'user-agent': 'Mozilla/5.0', 'accept-language': 'en-US', cookie: 'catalogo_studio=US' } });
    Object.defineProperty(req, 'cf', { value: { country: 'US' } });
    assert.equal(versoCatalogoStudio(req, url), null);
  }
  assert.equal(await destinazione('/', { lingua: 'en-US' }), '/en');
});

test('i vecchi link del catalogo USA rimandano temporaneamente al catalogo inglese', () => {
  for (const [path, method, agente, attesa] of [
    ['/us?catalogo=US&ref=prova', 'GET', 'Mozilla/5.0', '/en?ref=prova'],
    ['/us.html', 'GET', 'Googlebot', '/en'],
    ['/us/high-school/algebra-1', 'HEAD', 'curl', '/en'],
    ['/us/calculus-1/practice-exam', 'GET', 'Mozilla/5.0', '/en'],
  ]) {
    const url = new URL(path, 'https://ripetizionidianalisi.com');
    const req = new Request(url, { method, headers: { 'user-agent': agente } });
    const risposta = versoCatalogoStudio(req, url);
    assert.equal(risposta?.status, 302);
    assert.equal(risposta?.headers.get('location'), attesa);
    assert.match(risposta?.headers.get('cache-control') ?? '', /no-store/);
  }
});

test('ai motori e agli strumenti SEO il parametro «lingua» porta all\'indirizzo pulito', async () => {
  const motore = { agente: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' };
  assert.equal(await destinazione('/analisi-1/limiti/teoria?lingua=it', motore), '/analisi-1/limiti/teoria');
  assert.equal(await destinazione('/?lingua=en', { agente: 'Mozilla/5.0 (compatible; SemrushBot/7~bl)' }), '/');
  assert.equal(await destinazione('/analisi-1?ref=x&lingua=it', motore), '/analisi-1?ref=x');
  assert.equal(await destinazione('/?catalogo=IT&lingua=en', motore), null);
  assert.equal(await destinazione('/analisi-1', motore), null);
});
