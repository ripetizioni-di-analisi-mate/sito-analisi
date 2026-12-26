// Riquadro delle lezioni in home: le due fonti (orario dell'Aula e prenotazione a pagamento) portate alla stessa forma.
//   node --test strumenti/lezioni-home.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { giorniDaAula, giorniDaSito, giornoBreve, giornoLungo, durataTesto } from '../src/scripts/lezioni-home.mjs';

test('orario dell’Aula: giorni e ore in ordine, chiave dell’ora per prenotare', () => {
  const g = giorniDaAula(['2026-12-29T09', '2026-12-28T16', '2026-12-28T09', 'non valida', '2027-01-02T18']);
  assert.deepEqual(g.map((x) => x.g), ['2026-12-28', '2026-12-29', '2027-01-02']);
  assert.deepEqual(g[0].ore, [{ h: '9:00', k: '2026-12-28T09' }, { h: '16:00', k: '2026-12-28T16' }]);
  assert.deepEqual(giorniDaAula(undefined), []);
});

test('prenotazione a pagamento: stesse ore del calendario di /prenota, chiave = istante di inizio', () => {
  const g = giorniDaSito([{ inizio: 1798470000000, giorno: '2026-12-28', ora: '16:00' }, { inizio: 1798444800000, giorno: '2026-12-28', ora: '09:00' },
    { inizio: 1, giorno: 'ieri', ora: '9' }, null]);
  assert.equal(g.length, 1);
  assert.deepEqual(g[0].ore, [{ h: '9:00', k: '1798444800000' }, { h: '16:00', k: '1798470000000' }]);
});

test('date e durata scritte per esteso', () => {
  assert.equal(giornoLungo('2026-12-28'), 'lunedì 28 dicembre');
  assert.equal(giornoBreve('2027-01-02'), 'sab 2 gen');
  assert.equal(durataTesto(60), '1 ora');
  assert.equal(durataTesto(120), '2 ore');
  assert.equal(durataTesto(45), '45 minuti');
});
