import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analizzaDocumento } from '../worker/programma.mjs';

for (const [lingua, titolo, metadati, capitoli, fine, esercizi] of [
  ['en', 'Course syllabus', 'Instructor: Jane Doe\nCredits: 9', ['Limits and continuity', 'Partial derivatives', 'Double integrals'], 'Learning objectives', ['Find the limit', 'Compute the integral', 'Prove the theorem']],
  ['de', 'Prüfungsstoff', 'Dozentin: Eva Müller\nLeistungspunkte: 9', ['Grenzwerte und Stetigkeit', 'Partielle Ableitungen', 'Doppelintegrale'], 'Lernziele', ['Bestimme den Grenzwert', 'Berechnen Sie das Integral', 'Beweisen Sie den Satz']],
  ['es', 'Temario', 'Profesora: Ana García\nCréditos: 9', ['Límites y continuidad', 'Derivadas parciales', 'Integrales dobles'], 'Objetivos', ['Halla el límite', 'Calcula la integral', 'Demuestra el teorema']],
]) {
  test(`Programma ${lingua} senza le righe amministrative, nella lingua del documento`, () => {
    const risultato = analizzaDocumento([metadati, titolo, ...capitoli.map((c) => '- ' + c), fine, 'Lorem ipsum dolor sit amet.'].join('\n'));
    assert.equal(risultato.tipo, 'programma');
    assert.deepEqual(risultato.voci.map((v) => v.testo), capitoli);
  });
  test(`Riconoscimento delle richieste operative ${lingua}`, () => {
    const risultato = analizzaDocumento(esercizi.map((e, i) => `${i + 1}. ${e}.`).join('\n'));
    assert.equal(risultato.tipo, 'esame');
    assert.equal(risultato.richieste, esercizi.length);
  });
}

import { riconosciMateriaCompito } from '../worker/materia-compito.mjs';

test('La correzione della materia legge titoli inglesi, tedeschi e spagnoli senza scambiare i corsi misti', () => {
  const confronta = (titolo) => riconosciMateriaCompito(titolo, 'analisi-1', ['analisi-1','analisi-2','algebra-lineare','fisica-2']);
  for (const titolo of ['Lineare Algebra', 'Linear algebra', 'Álgebra lineal']) assert.equal(confronta(titolo).materia, 'algebra-lineare');
  for (const titolo of ['Physik II', 'Physics II', 'Física general 2']) assert.equal(confronta(titolo).materia, 'fisica-2');
  for (const titolo of ['Analysis 2', 'Mathematische Analysis II', 'Mathematical Analysis II', 'Análisis matemático 2']) assert.equal(confronta(titolo).materia, 'analisi-2');
  for (const titolo of ['Analysis I und II', 'Allgemeine Physik 1 und 2', 'Calculus I and II', 'Cálculo 1 y 2']) assert.equal(confronta(titolo).fonte, null);
});
