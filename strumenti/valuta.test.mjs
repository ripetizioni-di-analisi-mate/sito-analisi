// Scritture degli studenti accettate dal correttore degli esercizi da fare (dalle segnalazioni di errori).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { compilaChiave, confrontaMulti, senzaUnitaScritta } from '../worker/valuta.mjs';
const chiave = (materia, id) => JSON.parse(JSON.stringify(compilaChiave(JSON.parse(fs.readFileSync(new URL(`../src/data/chiavi/${materia}.json`, import.meta.url)))[id])));
const prova = (k, si, no) => {
  for (const s of si) assert.equal(confrontaMulti([s].flat(), k).esito, 'giusta', `da accettare: ${s}`);
  for (const s of no) assert.notEqual(confrontaMulti([s].flat(), k).esito, 'giusta', `da rifiutare: ${s}`);
};
test('sin x = 1/2: valori, soluzione generale, gradi, parole fra i valori', () => prova(chiave('precorso', 'goniometriche/1'),
  ['pi/6; 5pi/6', 'π/6, 5π/6', 'pi/6 oppure 5pi/6', 'x = pi/6 + 2kpi; x = 5pi/6 + 2kpi', 'π/6+2kπ, 5π/6+2kπ', 'x=π/6+2kπ oppure x=5π/6+2kπ con k∈Z', 'pi/6 + 2n*pi e 5pi/6 + 2n*pi', '30°; 150°', '30°+k360°; 150°+k360°'],
  ['pi/6', 'pi/6; 7pi/6', 'pi/6 + kpi; 5pi/6 + kpi', 'pi/6 + 2kpi', '30; 150', 'pi/3 + 2kpi; 5pi/6 + 2kpi']));
test('5^x = 2: logaritmo con la base', () => prova(chiave('precorso', 'esponenziali/4'),
  ['log_5(2)', 'log_5 2', 'log5(2)', 'log5 2', 'log_{5}(2)', 'log₅2', 'log₅(2)', 'log in base 5 di 2', 'x = log5(2)', 'ln2/ln5', 'log(2)/log(5)'],
  ['log_2(5)', 'log2(5)', 'log(2)', '2/5']));
test('∛512: radice cubica', () => prova(chiave('matematica-da-zero', 'potenze-e-radici/13'),
  [['8', '384'], ['8 cm', '384 cm²'], ['∛512', '384'], ['∛(512)', '384'], ['³√512', '384'], ['√[3](512)', '384'], ['cbrt(512)', '6*8^2']],
  [['3√512', '384'], ['8', '64']]));
test('le unità di misura restano riconosciute', () => {
  assert.equal(senzaUnitaScritta('12 m/s'), '12');
  assert.equal(senzaUnitaScritta('3 pile'), '3');
  assert.equal(senzaUnitaScritta('pi/6 + 2kpi'), 'pi/6 + 2kpi');
});
