// Pagina dello studente del corso dal vivo: lo stato del pagamento (25/12/2026, Carmine: «poterle vedere non significa
// regolare»). Con una lezione svolta e non saldata lo stato non è mai «In regola», anche sotto la soglia delle 5 lezioni.
import test from 'node:test';
import assert from 'node:assert/strict';
import { riassunto, visibili } from '../src/scripts/corso-dal-vivo.mjs';

const isc = (quadro, stato = 'attivo', tipo = 'gruppo') => ({ stato, corso: { id: 'c', nome: 'Gruppo', tipo, prezzo: tipo === 'gruppo' ? 15 : 40, ogni: tipo === 'gruppo' ? 5 : 1 },
  quadro: { colore: 'verde', nonPagate: 0, lezioniNonPagate: 0, dovuto: 0, daPagare: 0, credito: 0, prezzo: 15, arretrate: { daPagare: 0 }, ...quadro } });

test('gruppo: lezioni non saldate sotto la soglia non sono «In regola»', () => {
  for (const n of [1, 3, 4]) {
    const r = riassunto(isc({ colore: 'verde', nonPagate: n, lezioniNonPagate: n, dovuto: n * 15, daPagare: n * 15 }));
    assert.equal(r.etichetta, 'Da saldare');
    assert.equal(r.colore, 'giallo');
    assert.equal(r.totale, n * 15);
    assert.equal(r.urgente, true); // compare «Paga X €»
  }
});

test('«In regola» solo a chi non deve nulla; in anticipo e in ritardo restano', () => {
  assert.equal(riassunto(isc({})).etichetta, 'In regola');
  assert.equal(riassunto(isc({})).urgente, false);
  assert.equal(riassunto(isc({ credito: 2 })).etichetta, 'Pagato in anticipo');
  assert.equal(riassunto(isc({ colore: 'giallo', nonPagate: 5, lezioniNonPagate: 5, dovuto: 75, daPagare: 75 })).etichetta, 'Da saldare');
  const rosso = riassunto(isc({ colore: 'rosso', nonPagate: 7, lezioniNonPagate: 7, dovuto: 105, daPagare: 105 }));
  assert.equal(rosso.etichetta, 'In ritardo');
  assert.equal(rosso.colore, 'rosso');
});

test('lezioni precedenti chieste e corso lasciato', () => {
  assert.equal(riassunto(isc({ arretrate: { daPagare: 24, prezzo: 12 }, daPagare: 24 })).etichetta, 'Da saldare');
  const uscito = isc({ colore: 'giallo', nonPagate: 2, lezioniNonPagate: 2, dovuto: 30, daPagare: 30 }, 'uscito');
  assert.equal(riassunto(uscito).etichetta, 'Da saldare');
  assert.equal(riassunto(isc({ colore: 'uscito' }, 'uscito')).etichetta, 'Corso lasciato');
  assert.equal(visibili({ iscrizioni: [uscito, isc({ colore: 'uscito' }, 'uscito')] }).length, 1);
});
