import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { etichetteEserciziEn, unitaEn } from '../src/data/etichette-esercizi-en.ts';
import { risultatoDaEsercizio } from '../worker/valuta.mjs';

const chiavi = new Map(globSync('src/data/chiavi/*.json').map(file => [
  file.split('/').pop().replace(/\.json$/, ''), JSON.parse(readFileSync(file, 'utf8'))
]));
const formule = testo => (testo.replaceAll('{,}', '.').match(/\$[^$]+\$/g) || []).sort();
const prosa = testo => testo.replace(/\$[^$]+\$/g, '').trim();

test('Etichette e opzioni inglesi in tutte le chiavi ordinarie', t => {
  let n = 0, campi = 0, opzioni = 0;
  for (const [materia, voci] of chiavi) {
    const diz = etichetteEserciziEn[materia] ?? {};
    for (const [id, dati] of Object.entries(voci)) {
      for (const campo of dati.campi) {
        const scelte = campo.opzioni ?? [];
        const percorso = materia + '/' + id;
        campi++;
        opzioni += scelte.length;
        for (const s of [campo.e, ...scelte]) {
          if (!s) continue;
          const parole = prosa(s);
          // Simboli dei profili idraulici e grandezze con unità SI non richiedono traduzione.
          if (/\p{L}/u.test(parole) && !/^(?:[MSHA][123]|in kN(?: m|\/m)?|Area|Volume)$/.test(parole)) {
            assert.ok(diz[s]?.trim(), percorso + ' — ' + s);
            n++;
          }
          if (diz[s]) {
            assert.ok(!/@\d/.test(diz[s]), percorso + ' — ' + s);
            assert.deepEqual(formule(diz[s]), formule(s.replace('\\text{medio}', '\\text{avg}').replace('p^{\\mathrm{ass}}', 'p^{\\mathrm{abs}}')), percorso + ' — ' + s);
          }
        }
        // Le opzioni devono restare distinguibili e l'indice della risposta non cambia.
        const tradotte = scelte.map(s => diz[s] ?? s);
        assert.equal(new Set(tradotte).size, scelte.length, percorso + ' — ' + scelte);
        if (scelte.length) assert.equal(tradotte.indexOf(diz[campo.v] ?? campo.v), scelte.indexOf(campo.v));
      }
    }
  }
  t.diagnostic(chiavi.size + ' materie, ' + campi + ' campi, ' + opzioni + ' opzioni, ' + n + ' testi verificati');
});

test('Unità tradotte nelle risposte singole e multiple', t => {
  const controlla = (u, id) => {
    if (u && /\p{Ll}{3,}/u.test(u) && !/^(mol|rad|min)(?:$|[\/^])/.test(u)) {
      assert.ok(unitaEn[u], id + ' — ' + u);
    }
  };
  for (const [materia, voci] of chiavi) for (const [id, dati] of Object.entries(voci)) {
    for (const campo of dati.campi) controlla(campo.u, materia + '/' + id);
  }
  const file = globSync('src/content/dafare/*/*/*.md');
  assert.ok(file.length);
  for (const nome of file) controlla(risultatoDaEsercizio(readFileSync(nome, 'utf8'))?.u, nome);
  t.diagnostic(file.length + ' esercizi esaminati');
});

test('Termini dipendenti dal contesto e campi del teorema di Cauchy', () => {
  assert.equal(etichetteEserciziEn['matematica-generale']['Ragione $d$'], 'Common difference $d$');
  assert.equal(etichetteEserciziEn['matematica-generale']['Ragione $q$'], 'Common ratio $q$');
  assert.equal(etichetteEserciziEn['analisi-2']['è contenuto strettamente in esso'], 'is a proper subset of it');
  assert.equal(etichetteEserciziEn['analisi-2']['coincide con esso'], 'coincides with it');
});
