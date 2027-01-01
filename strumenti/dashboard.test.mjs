// Dashboard del sito: sette voci nel menu, ogni pagina una volta sola e con la sua funzione, niente Semrush.
import test from 'node:test';
import assert from 'node:assert/strict';
import { paginaAdmin } from '../worker/admin.mjs';
import { gestisciProvaSemrush } from '../worker/prova-semrush.mjs';

const html = paginaAdmin(['a'], [{ slug: 'a', titolo: 'A', breve: 'A', colore: '#123456', prezzo: 1, argomenti: [] }]);

test('il menu ha sette voci e il codice del browser è valido', () => {
  assert.equal(html.match(/data-area="/g).length, 7 + 1); // le sette voci e il selettore usato da segnaNuovi
  assert.doesNotThrow(() => new Function(html.match(/<script>([\s\S]*?)<\/script>/)[1]));
});

test('Semrush non c’è più e il vecchio indirizzo porta alla dashboard', async () => {
  assert.doesNotMatch(html, /semrush/i);
  const r = await gestisciProvaSemrush(new Request('https://sito.test/admin/semrush'), {}, {}, '/admin/semrush');
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), 'https://sito.test/admin/sito');
  assert.equal(await gestisciProvaSemrush(new Request('https://sito.test/x'), {}, {}, '/x'), null);
});
