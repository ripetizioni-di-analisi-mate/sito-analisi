// Prove di worker/entrate-esterne.mjs: lettura delle email «Hai ricevuto un nuovo ordine» di Hostinger
// (dati dell'acquirente inventati) e archivio in memoria.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import {
  leggiOrdineHostinger, leggiMessaggio, htmlInTesto, istanteRoma, riceviEmailOrdini,
  creaTabelleEntrateEsterne, archivioEntrateEsterne, datiEntrateEsterne, PRIMO_ORDINE,
} from '../worker/entrate-esterne.mjs';

const TABELLA = ` Hai ricevuto un nuovo ordine CARMINE ha ricevuto un nuovo ordine da Mario Rossi.

| |
| # Nuovo Ordine #1039 |
| 9 dicembre 2026 | 15:09 |
| CARMINE ha ricevuto un nuovo ordine da Mario Rossi. |
| [Visualizza l'ordine](https://ecommerce.hostinger.com/store/store_01ABCDEF/orders/edit?id=order_01XYZ123) |

| #### Riepilogo dell'ordine n. 1039 |
| |

| | Corso completo di Analisi 1 1 × €360.00 | €360.00 |
| |

| Subtotale (1 articoli) | €360.00 |
| Spedizione | €0.00 |
| Totale | €360.00 |

| Metodo di pagamento: *PayPal* |

| #### Informazioni sul cliente |
| Mario Rossi mario.rossi@example.com +390000000000 |`;

const SEMPLICE = `Nuovo Ordine #1035

16 settembre 2026 | 14:28

CARMINE ha ricevuto un nuovo ordine da mario rossi.

Visualizza l'ordine: https://ecommerce.hostinger.com/AbCdEf123/orders/edit?id=order_01M2N9

Riepilogo dell'ordine n. 1035

- Corso completo di Analisi 2
  1 x €192.00 = €192.00

Subtotale (1 articoli): €192.00
Spedizione: €0.00
Totale: €192.00

Metodo di pagamento: Klarna

Informazioni sul cliente

mario rossi
mario.rossi@example.com`;

const HTML = `<html><head><style>td{color:red}</style></head><body><table>
<tr><td><h1>Nuovo Ordine #1040</h1></td></tr><tr><td>3 luglio 2027 | 09:05</td></tr>
<tr><td><a href="https://ecommerce.hostinger.com/store/store_01ABCDEF/orders/edit?id=order_01HTML">Visualizza l&#39;ordine</a></td></tr>
<tr><td><h4>Riepilogo dell&#39;ordine n. 1040</h4></td></tr>
<tr><td>Corso completo di Algebra<br>2 &times; &euro;96.00</td><td>&euro;192.00</td></tr>
<tr><td>Subtotale (2 articoli)</td><td>&euro;192.00</td></tr><tr><td>Totale</td><td>&euro;192.00</td></tr>
<tr><td>Metodo di pagamento: <b>PayPal</b></td></tr><tr><td><h4>Informazioni sul cliente</h4></td></tr></table></body></html>`;

test('email in forma di tabella', () => {
  const o = leggiOrdineHostinger(TABELLA);
  assert.deepEqual(
    { ...o },
    {
      ordine: '1039', creato: '2026-12-09T14:09:00.000Z', prodotto: 'Corso completo di Analisi 1', importo: 360, metodo: 'PayPal',
      link: 'https://ecommerce.hostinger.com/store/store_01ABCDEF/orders/edit?id=order_01XYZ123',
    },
  );
});

test('email in testo semplice, ora legale', () => {
  const o = leggiOrdineHostinger(SEMPLICE);
  assert.equal(o.ordine, '1035');
  assert.equal(o.creato, '2026-09-16T12:28:00.000Z');
  assert.equal(o.prodotto, 'Corso completo di Analisi 2');
  assert.equal(o.importo, 192);
  assert.equal(o.metodo, 'Klarna');
});

test('email in HTML, più copie dello stesso corso', () => {
  const o = leggiOrdineHostinger(htmlInTesto(HTML));
  assert.equal(o.ordine, '1040');
  assert.equal(o.creato, '2027-07-03T07:05:00.000Z');
  assert.equal(o.prodotto, 'Corso completo di Algebra × 2');
  assert.equal(o.importo, 192);
  assert.equal(o.metodo, 'PayPal');
  assert.match(o.link, /order_01HTML$/);
});

test('testi che non sono ordini', () => {
  assert.equal(leggiOrdineHostinger('Il tuo dominio scade fra 30 giorni. Totale € 12,00'), null);
  assert.equal(leggiOrdineHostinger(''), null);
});

test('ora italiana', () => {
  assert.equal(istanteRoma(2026, 12, 9, 15, 9), '2026-12-09T14:09:00.000Z');
  assert.equal(istanteRoma(2026, 8, 30, 19, 2), '2026-08-30T17:02:00.000Z');
});

const qp = (s) => [...new TextEncoder().encode(s)].map((b) => (b > 126 || b === 61 ? '=' + b.toString(16).toUpperCase().padStart(2, '0') : String.fromCharCode(b))).join('');
const messaggio = (da, oggetto, html) => [
  'Received: by mx.example', `From: ${da}`, `Subject: ${oggetto}`, 'MIME-Version: 1.0',
  'Content-Type: multipart/alternative; boundary="confine42"', '', '--confine42',
  'Content-Type: text/html; charset="UTF-8"', 'Content-Transfer-Encoding: quoted-printable', '', qp(html), '--confine42--', '',
].join('\r\n');

test('messaggio MIME con HTML in quoted-printable', () => {
  const m = leggiMessaggio(messaggio('CARMINE <noreply@account.hostinger.com>', '=?UTF-8?B?SGFpIHJpY2V2dXRvIHVuIG51b3ZvIG9yZGluZQ==?=', HTML));
  assert.match(m.da, /noreply@account\.hostinger\.com/);
  assert.equal(m.oggetto, 'Hai ricevuto un nuovo ordine');
  assert.equal(leggiOrdineHostinger(m.testo).importo, 192);
});

// archivio in memoria con la stessa interfaccia del Durable Object
function archivio() {
  const db = new DatabaseSync(':memory:');
  const o = {
    sql: { exec: (q, ...p) => (p.length ? db.prepare(q).run(...p) : db.exec(q)) },
    righe: (q, ...p) => db.prepare(q).all(...p),
    riga: (q, ...p) => db.prepare(q).get(...p) ?? null,
    copiaDati: 'piena',
  };
  creaTabelleEntrateEsterne(o.sql);
  return o;
}

test('archivio: registra una volta sola, scarta gli ordini precedenti arrivati per email', () => {
  const o = archivio();
  const ordine = leggiOrdineHostinger(TABELLA);
  assert.deepEqual(archivioEntrateEsterne(o, '/ee-registra', { ...ordine, origine: 'email' }), { ok: true, ordine: '1039' });
  assert.equal(o.copiaDati, null);
  assert.equal(archivioEntrateEsterne(o, '/ee-registra', { ...ordine, origine: 'email' }).doppio, true);
  assert.equal(archivioEntrateEsterne(o, '/ee-registra', { ...leggiOrdineHostinger(SEMPLICE), origine: 'email' }).vecchio, true);
  assert.equal(PRIMO_ORDINE, 1039);
  const dati = datiEntrateEsterne(o);
  assert.equal(dati.length, 1);
  assert.equal(dati[0].importo, 360);
  assert.equal(JSON.stringify(dati).includes('Rossi'), false);
  assert.ok(archivioEntrateEsterne(o, '/ee-registra', { ordine: 'x', importo: 'abc', creato: ordine.creato }).errore);
  archivioEntrateEsterne(o, '/ee-elimina', { id: dati[0].id });
  assert.equal(archivioEntrateEsterne(o, '/ee-elenco', {}).righe.length, 0);
});

test('email in arrivo: ordine inoltrato da Gmail, mittenti estranei, conferma di Gmail', async () => {
  const o = archivio();
  const aDO = async (_env, p, c) => archivioEntrateEsterne(o, p, c);
  const env = { EMAIL_AVVISI: 'Docente@Example.com, altro@example.com' };
  const posta = (busta, testo) => ({ from: busta, rawSize: testo.length, raw: new Response(testo).body });
  const ordine = messaggio('CARMINE <noreply@account.hostinger.com>', 'Hai ricevuto un nuovo ordine', HTML);
  assert.deepEqual(await riceviEmailOrdini(posta('estraneo@example.org', ordine), env, aDO), { scartata: 'mittente' });
  assert.deepEqual(await riceviEmailOrdini(posta('docente+caf_=ordini=sito@example.com', ordine), env, aDO), { ok: true, ordine: '1040' });
  assert.deepEqual(await riceviEmailOrdini(posta('docente@example.com', messaggio('Truffa <a@b.c>', 'Hai ricevuto un nuovo ordine', HTML)), env, aDO), { scartata: 'mittente' });
  const conferma = messaggio('Gmail Team <forwarding-noreply@google.com>', '(#123456789) Conferma inoltro Gmail',
    '<p>Apri <a href="https://mail-settings.google.com/mail/vf-abc123-XYZ">questo link</a></p>');
  assert.deepEqual(await riceviEmailOrdini(posta('forwarding-noreply@google.com', conferma), env, aDO), { conferma: true });
  const elenco = archivioEntrateEsterne(o, '/ee-elenco', {});
  assert.equal(elenco.righe.length, 1);
  assert.equal(elenco.avvisi[0].link, 'https://mail-settings.google.com/mail/vf-abc123-XYZ');
  assert.ok(elenco.ultimaEmail);
});
