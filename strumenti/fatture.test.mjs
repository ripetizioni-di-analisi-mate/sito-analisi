// Fatture in Cloud: cliente già presente con lo stesso codice fiscale (21/12/2026).
// La studentessa scrive il suo nome con il codice fiscale del padre, che su Fatture in Cloud è già un cliente:
// la fattura va al padre, senza creare un cliente nuovo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { creaFatturaFic, personaFic } from '../worker/fatture.mjs';

const CF_PADRE = 'CRCCST70A01F839X';
const padre = {
  id: 900, type: 'person', name: 'Cristian Croce', first_name: 'Cristian', last_name: 'Croce', tax_code: CF_PADRE,
  address_street: 'Via Roma 1', address_postal_code: '81033', address_city: 'Casal di Principe', address_province: 'CE',
  country: 'Italia', country_iso: 'IT', email: 'padre@example.com', ei_code: '0000000',
};

function banco({ clienti = [padre] } = {}) {
  const chiamate = [];
  const vero = globalThis.fetch;
  globalThis.fetch = async (u, init = {}) => {
    const url = new URL(String(u));
    const m = init.method || 'GET';
    const corpo = init.body ? JSON.parse(init.body) : null;
    chiamate.push({ m, p: url.pathname, q: url.searchParams.get('q'), corpo });
    const unico = url.pathname.match(/^\/c\/7\/entities\/clients\/(\d+)$/);
    if (unico) {
      const c = clienti.find((x) => x.id === Number(unico[1]));
      return c ? Response.json({ data: c }) : Response.json({ error: { message: 'not found' } }, { status: 404 });
    }
    if (url.pathname === '/c/7/entities/clients' && m === 'GET') {
      const cf = (url.searchParams.get('q') || '').match(/'([A-Z0-9]+)'/)?.[1];
      return Response.json({ data: clienti.filter((c) => c.tax_code === cf) });
    }
    if (url.pathname === '/c/7/entities/clients' && m === 'POST') {
      if (clienti.some((c) => c.tax_code === corpo.data.tax_code)) return Response.json({ error: { message: 'codice fiscale già presente' } }, { status: 409 });
      return Response.json({ data: { id: 501 } });
    }
    if (url.pathname === '/c/7/issued_documents' && m === 'POST') return Response.json({ data: { id: 77 } });
    return Response.json({ error: 'inatteso ' + url.pathname }, { status: 500 });
  };
  const impostazioni = { fic_azienda: '7', fic_modello: JSON.stringify({ vat: 0, conto: 3, vat_kind: 'I', numeration: '', bollo: false }) };
  const aDO = async (_env, _p, { chiave }) => ({ valore: impostazioni[chiave] });
  return { chiamate, aDO, env: { FIC_TOKEN: 't' }, fine: () => { globalThis.fetch = vero; } };
}

const ludovica = personaFic({ nome: 'Ludovica', cognome: 'Croce', cf: CF_PADRE.toLowerCase(), indirizzo: 'Via Roma 1', cap: '81033', comune: 'Casal di Principe', provincia: 'CE', paese: 'IT' }, { email: 'ludovica@example.com' });
const fattura = (b, extra = {}) => creaFatturaFic(b.env, b.aDO, { persona: ludovica, data: '2026-12-21', importo: 75, voce: 'Lezioni', metodo: 'carta', email: 'ludovica@example.com', ...extra });

test('codice fiscale già su Fatture in Cloud: fattura al cliente esistente, nessun cliente nuovo', async () => {
  const b = banco();
  try {
    const { cliente } = await fattura(b);
    assert.equal(cliente, 900);
    assert.ok(!b.chiamate.some((c) => c.m === 'POST' && c.p === '/c/7/entities/clients'));
    const doc = b.chiamate.find((c) => c.m === 'POST' && c.p === '/c/7/issued_documents').corpo.data;
    assert.equal(doc.entity.id, 900);
    assert.equal(doc.entity.name, 'Cristian Croce');
    assert.equal(doc.entity.first_name, 'Cristian');
    assert.equal(doc.entity.tax_code, CF_PADRE);
  } finally { b.fine(); }
});

test('cliente già collegato allo studente: si usa la sua anagrafica', async () => {
  const b = banco();
  try {
    const { cliente } = await fattura(b, { cliente: 900 });
    assert.equal(cliente, 900);
    const doc = b.chiamate.find((c) => c.m === 'POST' && c.p === '/c/7/issued_documents').corpo.data;
    assert.equal(doc.entity.name, 'Cristian Croce');
    assert.ok(!b.chiamate.some((c) => c.m === 'GET' && c.p === '/c/7/entities/clients'), 'nessuna ricerca se il cliente collegato va bene');
  } finally { b.fine(); }
});

test('codice fiscale nuovo: si crea il cliente con i dati del sito, come prima', async () => {
  const b = banco({ clienti: [] });
  try {
    const { cliente } = await fattura(b);
    assert.equal(cliente, 501);
    const doc = b.chiamate.find((c) => c.m === 'POST' && c.p === '/c/7/issued_documents').corpo.data;
    assert.equal(doc.entity.name, 'Ludovica Croce');
  } finally { b.fine(); }
});

test('cliente collegato con un codice fiscale diverso: si cerca quello nuovo', async () => {
  const altro = { ...padre, id: 901, name: 'Altra Persona', tax_code: 'RSSMRA80A01H501U' };
  const b = banco({ clienti: [padre, altro] });
  try {
    const { cliente } = await fattura(b, { cliente: 901 });
    assert.equal(cliente, 900);
  } finally { b.fine(); }
});
