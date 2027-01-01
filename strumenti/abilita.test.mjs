// Grafico «Abilità e argomenti»: conti della pagina (src/lib/abilita.mjs) e dati dell'archivio (worker/livelli.mjs).
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { calcolaAbilita, calcolaArgomenti, daAllenare, prossimoArgomento, materieStudiate, menuMaterie, formaDi, daSempre, FORMA, GIORNI_PIENI } from '../src/lib/abilita.mjs';

import { carta, modelloCarta } from '../src/lib/radar-carta.mjs';

// L'archivio importa dati in TypeScript e JSON: come negli altri test, si prepara un pacchetto con rolldown.
const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'abilita-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export { creaTabelleLivelli, abilita, giornoRoma, esercizioRisolto } from ${JSON.stringify(join(root, 'worker/livelli.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { creaTabelleLivelli, abilita, giornoRoma, esercizioRisolto } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const MATERIA = {
  s: 'analisi-1', t: 'Analisi matematica 1', c: '#2f6f68',
  a: [
    { s: 'limiti', b: 'Limiti', t: 1, sv: 10, ve: 4, d: 90 },
    { s: 'derivate', b: 'Derivate', t: 1, sv: 10, ve: 6, d: 90 },
    { s: 'serie', b: 'Serie', t: 0, sv: 0, ve: 0, d: 0 },
  ],
};
const FATTI = {
  argomenti: { limiti: { teoria: true, schede: 5, esercizi: 4, domande: 45 }, derivate: { teoria: false, schede: 0, esercizi: 1, domande: 0 } },
  risposte: 60, corrette: 45, veloci: 9, giorni: 5, ultimo: 10,
};
const valore = (voci, chiave) => voci.find((v) => v.chiave === chiave).valore;

test('le sei abilità si calcolano sui totali della materia', () => {
  const voci = calcolaAbilita(MATERIA, FATTI);
  assert.deepEqual(voci.map((v) => v.chiave), ['teoria', 'svolti', 'dafare', 'velocita', 'precisione', 'costanza']);
  assert.equal(valore(voci, 'teoria'), 0.5); // un capitolo letto su due con la teoria
  assert.equal(valore(voci, 'svolti'), 0.25); // 5 schede su 20
  assert.equal(valore(voci, 'dafare'), 0.5); // 5 esercizi su 10
  assert.equal(valore(voci, 'velocita'), 0.2); // 9 veloci su 45 corrette
  assert.equal(valore(voci, 'precisione'), 0.75); // 45 corrette su 60 risposte
  assert.equal(valore(voci, 'costanza'), 5 / GIORNI_PIENI);
});

test('i conteggi oltre il totale non superano il massimo', () => {
  const tanti = { ...FATTI, giorni: 14, argomenti: { limiti: { teoria: true, schede: 99, esercizi: 99, domande: 999 }, derivate: { teoria: true, schede: 99, esercizi: 99, domande: 999 } } };
  for (const v of calcolaAbilita(MATERIA, tanti)) assert.ok(v.valore <= 1, v.chiave);
  for (const v of calcolaArgomenti(MATERIA, tanti)) assert.equal(v.valore, 1);
  assert.equal(prossimoArgomento(MATERIA, tanti), null);
});

test('una materia senza esercizi da fare né domande ha meno abilità', () => {
  const soloTeoria = { s: 'x', t: 'X', a: [{ s: 'a', b: 'A', t: 1, sv: 3, ve: 0, d: 0 }] };
  assert.deepEqual(calcolaAbilita(soloTeoria, undefined).map((v) => v.chiave), ['teoria', 'svolti', 'costanza']);
});

test('gli argomenti hanno la stessa media della pagina della materia', () => {
  const voci = calcolaArgomenti(MATERIA, FATTI);
  assert.deepEqual(voci.map((v) => v.chiave), ['limiti', 'derivate']); // il capitolo senza teoria resta fuori
  assert.equal(valore(voci, 'limiti'), (1 + 0.5 + 1 + 0.5) / 4);
  assert.equal(valore(voci, 'derivate'), (0 + 0 + 1 / 6 + 0) / 4);
});

test('abilità da allenare e prossimo argomento portano a una pagina vera', () => {
  assert.deepEqual(daAllenare(MATERIA, FATTI), { chiave: 'velocita', sezione: 'domande', href: '/analisi-1/limiti/domande' });
  assert.deepEqual(daAllenare(MATERIA, { ...FATTI, veloci: 45 }, '/en'), { chiave: 'svolti', sezione: 'esercizi-svolti', href: '/en/analisi-1/limiti/esercizi-svolti' });
  assert.equal(daAllenare({ ...MATERIA, pd: '' }, FATTI, '/en').href, '/analisi-1/limiti/domande');
  // Tutti i capitoli cominciati: il più indietro.
  assert.deepEqual(prossimoArgomento(MATERIA, FATTI), { chiave: 'derivate', nome: 'Derivate', href: '/analisi-1/derivate/teoria' });
  // Un capitolo mai aperto viene prima di uno più indietro.
  const altro = { ...MATERIA, a: [...MATERIA.a, { s: 'integrali', b: 'Integrali', t: 1, sv: 8, ve: 2, d: 90 }] };
  assert.equal(prossimoArgomento(altro, FATTI).chiave, 'integrali');
});

test('nel menu entrano solo le materie studiate, dalla più recente', () => {
  const catalogo = [MATERIA, { s: 'fisica-1', t: 'Fisica 1', a: [] }, { s: 'analisi-2', t: 'Analisi matematica 2', a: [] }];
  const risposta = { materie: {
    'analisi-1': FATTI,
    'fisica-1': { argomenti: { cinematica: { teoria: true, schede: 0, esercizi: 0, domande: 0 } }, risposte: 0, corrette: 0, veloci: 0, giorni: 1, ultimo: 20 },
    'analisi-2': { argomenti: {}, risposte: 0, corrette: 0, veloci: 0, giorni: 0, ultimo: 0 },
    'materia-tolta': FATTI,
  } };
  assert.deepEqual(materieStudiate(catalogo, risposta).map((m) => m.s), ['fisica-1', 'analisi-1']);
  assert.deepEqual(materieStudiate(catalogo, {}), []);
});

test('il menu per tutti mette prima le materie dello studente e segna quelle bloccate', () => {
  const catalogo = [
    { s: 'precorso', t: 'Precorso', g: 'Università', p: 1, a: [] },
    { s: 'analisi-1', t: 'Analisi matematica 1', g: 'Università', p: 1, a: [] },
    { s: 'fisica-1', t: 'Fisica 1', g: 'Università', p: 1, a: [] },
    { s: 'matematica-da-zero', t: 'Matematica zero', g: 'Percorso per principianti', p: 0, a: [] },
  ];
  const risposta = { materie: { 'fisica-1': { ...FATTI, ultimo: 5 } } };
  const m = menuMaterie(catalogo, risposta, ['analisi-1']);
  assert.deepEqual(m.tue.map((t) => t.s), ['fisica-1', 'analisi-1']); // studiata, poi quella dell'account
  assert.deepEqual(m.gruppi.map((g) => [g.nome, g.materie.map((t) => t.s)]), [['Università', ['precorso']], ['Percorso per principianti', ['matematica-da-zero']]]);
  assert.equal(m.iniziale.s, 'fisica-1');
  assert.deepEqual(catalogo.map((t) => m.bloccata(t)), [true, false, true, false]); // gratuita con l'account: mai bloccata
  // Account nuovo: nessuna materia «tua», si parte dalla prima del catalogo e tutto il catalogo è nel menu.
  const nuovo = menuMaterie(catalogo, { materie: {} }, []);
  assert.deepEqual(nuovo.tue, []);
  assert.equal(nuovo.iniziale.s, 'precorso');
  assert.equal(nuovo.gruppi.flatMap((g) => g.materie).length, 4);
});

test('l’archivio riassume per materia ciò che ha fatto lo studente', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec: (testo, ...valori) => (valori.length ? db.prepare(testo).run(...valori) : db.exec(testo)) };
  creaTabelleLivelli(sql);
  const ar = { sql, righe: (testo, ...valori) => db.prepare(testo).all(...valori), riga: (testo, ...valori) => db.prepare(testo).get(...valori) };
  const io = 'studente@test.invalid';
  const ora = Date.now();
  const giorno = 86400000;
  const vista = (email, materia, argomento, tipo, n, quando) => sql.exec('INSERT INTO viste (email, materia, argomento, tipo, n, quando) VALUES (?, ?, ?, ?, ?, ?)', email, materia, argomento, tipo, n, quando);
  const risposta = (email, domanda, materia, argomento, quando, corretta, veloce) => sql.exec(
    'INSERT INTO risposte (email, domanda, materia, argomento, giorno, quando, corretta, veloce, punti, token, valida) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)',
    email, domanda, materia, argomento, giornoRoma(quando), quando, corretta, veloce, corretta ? 10 : 0, `${email}-${domanda}-${quando}`);
  vista(io, 'analisi-1', 'limiti', 'teoria', 0, ora - 3 * giorno);
  vista(io, 'analisi-1', 'limiti', 'esercizi-svolti', 1, ora - 3 * giorno);
  vista(io, 'analisi-1', 'limiti', 'esercizi-svolti', 2, ora - 2 * giorno);
  vista(io, 'fisica-1', 'cinematica', 'teoria', 0, ora - 40 * giorno); // fuori dalle due settimane della costanza
  sql.exec('INSERT INTO esercizi (email, id, materia, argomento, quando) VALUES (?, ?, ?, ?, ?)', io, 'analisi-1/limiti/4', 'analisi-1', 'limiti', ora - giorno);
  risposta(io, 'analisi-1/limiti/1', 'analisi-1', 'limiti', ora - giorno, 1, 1);
  risposta(io, 'analisi-1/limiti/1', 'analisi-1', 'limiti', ora, 1, 0); // la stessa domanda indovinata due volte conta una volta nel capitolo
  risposta(io, 'analisi-1/limiti/2', 'analisi-1', 'limiti', ora, 0, 0);
  vista('altro@test.invalid', 'analisi-2', 'curve', 'teoria', 0, ora);

  const { materie, giorniCostanza } = abilita(ar, { email: io });
  assert.equal(giorniCostanza, 14);
  assert.deepEqual(Object.keys(materie).sort(), ['analisi-1', 'fisica-1']);
  assert.deepEqual(materie['analisi-1'].argomenti, { limiti: { teoria: true, schede: 2, esercizi: 1, domande: 1 } });
  assert.equal(materie['analisi-1'].forma, 1); // ha studiato oggi e nei tre giorni prima
  // Fisica 1: un solo giorno di studio, 40 giorni fa; da allora 39 giorni senza studio (oggi non è ancora finito).
  assert.equal(materie['fisica-1'].forma, Math.round(formaDi([giornoRoma(ora - 40 * giorno)], giornoRoma(ora)) * 1000) / 1000);
  assert.ok(materie['fisica-1'].forma > .19 && materie['fisica-1'].forma < .22);
  assert.deepEqual([materie['analisi-1'].risposte, materie['analisi-1'].corrette, materie['analisi-1'].veloci], [3, 2, 1]);
  assert.equal(materie['analisi-1'].giorni, 4); // tre giorni fa, due giorni fa, ieri, oggi
  assert.equal(materie['analisi-1'].ultimo, ora);
  assert.equal(materie['fisica-1'].giorni, 0);
  assert.equal(materie['fisica-1'].argomenti.cinematica.teoria, true);
  db.close();
});

test('la forma scende del 4% nei giorni senza studio e risale di 15 punti nei giorni di studio', () => {
  assert.deepEqual(FORMA, { perde: .04, recupera: .15 });
  const vicino = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, `${x} ≠ ${y}`);
  vicino(formaDi([], '2026-12-23'), 1);
  vicino(formaDi(['2026-12-23'], '2026-12-23'), 1);
  vicino(formaDi(['2026-12-22'], '2026-12-23'), 1); // oggi non è finito: non toglie niente
  vicino(formaDi(['2026-12-20'], '2026-12-23'), .96 ** 2); // 21 e 22 senza studio
  vicino(formaDi(['2026-11-25'], '2026-12-23'), .96 ** 27);
  // Ripresa: dopo 27 giorni fermi, tre giorni di studio di fila rimettono 45 punti.
  vicino(formaDi(['2026-11-23', '2026-12-21', '2026-12-22', '2026-12-23'], '2026-12-23'), .96 ** 27 + .45);
  // Non supera mai 1, e un giorno nel futuro non conta.
  vicino(formaDi(['2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-30'], '2026-12-23'), 1);
});

test('con la forma tutto il grafico si restringe insieme, tranne la costanza', () => {
  const pieni = calcolaAbilita(MATERIA, FATTI);
  const oggi = calcolaAbilita(MATERIA, { ...FATTI, forma: .5 });
  for (const v of oggi) {
    const p = valore(pieni, v.chiave);
    assert.ok(Math.abs(v.valore - (v.chiave === 'costanza' ? p : p * .5)) < 1e-9, v.chiave);
  }
  const capitoli = calcolaArgomenti(MATERIA, { ...FATTI, forma: .5 });
  calcolaArgomenti(MATERIA, FATTI).forEach((c, i) => assert.ok(Math.abs(capitoli[i].valore - c.valore * .5) < 1e-9));
  assert.deepEqual(calcolaAbilita(MATERIA, daSempre({ ...FATTI, forma: .5 })), pieni);
  assert.deepEqual(calcolaAbilita(MATERIA, { ...FATTI, forma: 1 }), pieni);

  // Le frasi tengono i numeri da sempre e spiegano perché la percentuale è più bassa.
  const base = { lingua: 'it', materia: MATERIA, giorni: 14, secondi: 60 };
  const ferma = modelloCarta({ ...base, scheda: 'abilita', scelta: 'teoria', fatti: { ...FATTI, forma: .5 } });
  assert.match(ferma.titolo, /Teoria · 25%/);
  assert.match(ferma.dettaglio, /^Hai aperto 1 capitolo di teoria su 2\. Il grafico si restringe/);
  const piena = modelloCarta({ ...base, scheda: 'abilita', scelta: 'teoria', fatti: FATTI });
  assert.equal(piena.dettaglio, 'Hai aperto 1 capitolo di teoria su 2.');
  const costanza = modelloCarta({ ...base, scheda: 'abilita', scelta: 'costanza', fatti: { ...FATTI, forma: .5 } });
  assert.doesNotMatch(costanza.dettaglio, /si restringe/);
  const capitolo = modelloCarta({ ...base, scheda: 'argomenti', scelta: 'limiti', fatti: { ...FATTI, forma: .5 } });
  assert.match(capitolo.dettaglio, /si restringe/);
  assert.match(modelloCarta({ ...base, lingua: 'en', scheda: 'abilita', scelta: 'teoria', fatti: { ...FATTI, forma: .5 } }).dettaglio, /The chart shrinks/);
});

test('sessioni di studio ed esercizi risolti di nuovo fanno risalire la forma', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec: (testo, ...valori) => (valori.length ? db.prepare(testo).run(...valori) : db.exec(testo)) };
  creaTabelleLivelli(sql);
  sql.exec('CREATE TABLE utenti (email TEXT PRIMARY KEY, exp INTEGER DEFAULT 0, nome TEXT, lega INTEGER, soprannome TEXT, pubblico INTEGER, pid TEXT)');
  const ar = { sql, righe: (testo, ...valori) => db.prepare(testo).all(...valori), riga: (testo, ...valori) => db.prepare(testo).get(...valori) };
  const io = 'studente@test.invalid';
  sql.exec('INSERT INTO utenti (email) VALUES (?)', io);
  const ora = Date.now(), giorno = 86400000;
  const forma = () => abilita(ar, { email: io }).materie['analisi-1'].forma;
  sql.exec('INSERT INTO viste (email, materia, argomento, tipo, n, quando) VALUES (?, ?, ?, ?, ?, ?)', io, 'analisi-1', 'limiti', 'teoria', 0, ora - 30 * giorno);
  sql.exec('INSERT INTO esercizi (email, id, materia, argomento, quando) VALUES (?, ?, ?, ?, ?)', io, 'analisi-1/limiti/4', 'analisi-1', 'limiti', ora - 30 * giorno);
  const ferma = forma();
  assert.equal(ferma, Math.round(.96 ** 29 * 1000) / 1000);

  // Una sessione di studio di ieri su quella materia: un giorno di studio in più.
  sql.exec('INSERT INTO sessioni (email, inizio, ultimo, materia, argomento, minuti) VALUES (?, ?, ?, ?, ?, 12)', io, ora - giorno, ora - giorno, 'analisi-1', 'limiti');
  const ieri = forma();
  assert.equal(ieri, Math.round((.96 ** 28 + .15) * 1000) / 1000);
  // Una sessione senza minuti né risposte, o di una materia mai aperta, non conta.
  sql.exec('INSERT INTO sessioni (email, inizio, ultimo, materia, argomento, minuti) VALUES (?, ?, ?, ?, ?, 0)', io, ora - 2 * giorno, ora - 2 * giorno, 'analisi-1', 'limiti');
  sql.exec('INSERT INTO sessioni (email, inizio, ultimo, materia, argomento, minuti) VALUES (?, ?, ?, ?, ?, 9)', io, ora, ora, 'fisica-1', 'cinematica');
  assert.equal(forma(), ieri);
  assert.equal(abilita(ar, { email: io }).materie['fisica-1'], undefined);

  // Risolvere di nuovo lo stesso esercizio oggi: niente EXP, ma è un giorno di studio.
  const esito = esercizioRisolto(ar, { email: io, id: 'analisi-1/limiti/4', materia: 'analisi-1', argomento: 'limiti', lingua: 'it' });
  assert.equal(esito.punti, 0);
  assert.equal(esito.motivo, 'gia-risolto');
  assert.equal(forma(), Math.round((.96 ** 28 + .30) * 1000) / 1000);
  db.close();
});

const opzioni = { lingua: 'it', scheda: 'abilita', materia: MATERIA, fatti: FATTI, giorni: 14, secondi: 60 };

test('Carta mostra le sei percentuali e distingue un dato assente da uno zero', () => {
  const pannello = carta(opzioni);
  assert.equal((pannello.match(/class="hx-num"/g) || []).length, 6);
  assert.match(pannello, /aria-label="Velocità 20%"/);
  assert.match(pannello, /aria-label="Precisione 75%"/);
  const senza = modelloCarta({ ...opzioni, fatti: undefined });
  assert.equal(valore(senza.voci, 'velocita'), null);
  assert.equal(valore(senza.voci, 'precisione'), null);
  const prova = modelloCarta({ ...opzioni, fatti: { ...FATTI, corrette: 0, veloci: 0 } });
  assert.equal(valore(prova.voci, 'precisione'), 0);
  assert.equal(valore(prova.voci, 'velocita'), null);
});

test('Carta apre una prima scheda esistente e rispetta lingua, quiz e accesso', () => {
  const materia = { ...MATERIA, a: MATERIA.a.map((a) => ({ ...a, prima: true })), pd: '' };
  const fatti = { ...FATTI, argomenti: { ...FATTI.argomenti, derivate: { ...FATTI.argomenti.derivate, teoria: true } } };
  const corso = { ...opzioni, materia, fatti, lingua: 'en', scelta: 'svolti' };
  const attivo = modelloCarta(corso);
  assert.equal(attivo.href, '/en/analisi-1/derivate/esercizi-svolti/1');
  assert.match(attivo.dettaglio, /5 of 20 worked example sheets/);
  assert.equal(modelloCarta({ ...corso, scelta: 'precisione' }).href, '/analisi-1/limiti/domande');
  assert.equal(modelloCarta({ ...corso, bloccata: true }).href, '/en/analisi-1/sblocca');
  assert.doesNotMatch(carta({ ...corso, bloccata: true }), /role="button"/);
  assert.equal(modelloCarta({ ...corso, scheda: 'argomenti', scelta: 'limiti' }).href, '/en/analisi-1/limiti/teoria');
});

test('Carta mantiene la legenda per materie ridotte e protegge le etichette', () => {
  const materia = { ...MATERIA, t: 'A & B', a: MATERIA.a.map((a) => ({ ...a, ve: 0, d: 0 })) };
  const ridotta = carta({ ...opzioni, materia });
  assert.match(ridotta, /A &amp; B/);
  assert.equal((ridotta.match(/class="hx-voce"/g) || []).length, 3);
  assert.doesNotMatch(ridotta, /NaN|undefined|Infinity/);
});

for (const [lingua, nome, abilita, argomenti, velocita, sblocca] of [
  ['it', 'Limiti', 'Abilità', 'Argomenti', 'Velocità', 'Sblocca'],
  ['en', 'Limits', 'Skills', 'Topics', 'Speed', 'Unlock'],
  ['es', 'Límites', 'Habilidades', 'Temas', 'Rapidez', 'Desbloquear'],
  ['de', 'Grenzwerte', 'Kompetenzen', 'Themen', 'Tempo', 'Freischalten'],
]) {
  test(`Esagono in ${lingua} · tab, sei dettagli, collegamenti e accesso`, () => {
    const pref = lingua === 'it' ? '' : '/' + lingua;
    const base = pref + '/analisi-1';
    const materia = { ...MATERIA, pd: pref, a: MATERIA.a.map((a) => ({ ...a, b: a.s === 'limiti' ? nome : a.b })) };
    const dati = { ...opzioni, lingua, materia };
    const html = carta(dati);
    assert.ok(html.includes('aria-label="' + abilita + ' · '));
    assert.ok(html.includes('aria-label="' + velocita + ' 20%"'));
    assert.equal((html.match(/class="hx-num"/g) || []).length, 6);
    for (const [scelta, sezione] of Object.entries({
      teoria: 'teoria', svolti: 'esercizi-svolti', dafare: 'esercizi',
      velocita: 'domande', precisione: 'domande', costanza: '',
    })) {
      const m = modelloCarta({ ...dati, scelta });
      assert.ok(m.dettaglio);
      assert.ok(m.href.startsWith(base));
      assert.ok(m.href.endsWith(sezione ? '/' + sezione : base));
      assert.doesNotMatch(carta({ ...dati, scelta }), /NaN|undefined|Infinity/);
    }
    const temi = { ...dati, scheda: 'argomenti', scelta: 'limiti' };
    assert.equal(modelloCarta(temi).t.argomenti, argomenti);
    assert.ok(modelloCarta(temi).titolo.startsWith(nome + ' · '));
    assert.equal(modelloCarta(temi).href, base + '/limiti/teoria');
    const chiusa = { ...dati, bloccata: true, scelta: 'velocita' };
    assert.equal(modelloCarta(chiusa).link, sblocca);
    assert.equal(modelloCarta(chiusa).href, base + '/sblocca');
    assert.doesNotMatch(carta(chiusa), /role="button"/);
  });
}
