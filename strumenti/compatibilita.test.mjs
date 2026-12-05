// Prove locali del calcolo e del protocollo: nessuna richiesta ai modelli o all'archivio di produzione.
import assert from 'node:assert/strict';
import { test, after } from 'node:test';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const radice = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const temporanea = mkdtempSync(join(tmpdir(), 'compatibilita-prove-'));
const compila = async (file, nome) => {
  const destinazione = join(temporanea, `${nome}.mjs`);
  execFileSync(process.execPath, [join(radice, 'node_modules/rolldown/bin/cli.mjs'), join(radice, file), '--file', destinazione, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: radice });
  return import(pathToFileURL(destinazione).href);
};
const { elencoProgramma, codifica, leggiRiga, valutaRichieste, gestisciCompatibilita, rivalutaEsitoArchiviato, ISTRUZIONI_CONFRONTO, creaTabelleCompatibilita, archivioCompatibilita } = await compila('worker/compatibilita.mjs', 'worker');
const { riconosciMateriaCompito } = await compila('worker/materia-compito.mjs', 'materia');
const { dettagliScheda, dettagliTeoria } = await compila('src/lib/catalogo-compatibilita.ts', 'catalogo');
const { MATERIE_COMPATIBILITA } = await compila('src/data/compatibilita.ts', 'materie');
const { trovaVoceTeoria, riferimentiNominati } = await compila('worker/riscontro-teoria.mjs', 'riscontro');
after(() => rmSync(temporanea, { recursive: true, force: true }));

const cat = {
  materia: 'analisi-1', titolo: 'Analisi matematica 1', argomenti: [{
    slug: 'integrali', titolo: 'Integrali',
    schede: [{ n: 4, titolo: 'Integrali per parti', parole: ['integrazione per parti'], metodi: ['formula di integrazione per parti'], tracce: ['Calcolare $\\int x e^x dx$.'] }],
    teoria: [
      { ancora: 'per-parti', titolo: 'Integrazione per parti', tipo: 'teorema', contenuto: 'La formula per integrare un prodotto.', dimostrazione: true },
      { ancora: 'teorema', titolo: 'Teorema senza dimostrazione', tipo: 'teorema', contenuto: 'Enunciato.', dimostrazione: false },
      { ancora: 'teorema-fondamentale', titolo: 'Teorema fondamentale del calcolo', tipo: 'teorema', contenuto: 'La funzione integrale ha derivata uguale alla funzione integranda.', dimostrazione: true },
      { ancora: 'formula-fondamentale', titolo: 'Formula fondamentale del calcolo', tipo: 'teorema', contenuto: 'Valutazione di una primitiva agli estremi.', dimostrazione: false },
    ],
  }],
};
const { codici } = codifica(cat, false);
const valuta = (...righe) => valutaRichieste('analisi-1', cat, codici, righe.map((r) => typeof r === 'string' ? leggiRiga(r) : r));

test('la materia esplicita nel titolo corregge una selezione sbagliata', () => {
  for (const [titolo, materia] of [
    ['Analisi Matematica I', 'analisi-1'], ['Analisi matematica 2', 'analisi-2'],
    ['Algebra lineare e geometria analitica', 'algebra-lineare'],
    ['Fisica generale I', 'fisica-1'], ['Fisica II', 'fisica-2'], ['Matematica generale', 'matematica-generale'],
  ]) {
    const scelto = materia === 'fisica-1' ? 'analisi-1' : 'fisica-1';
    assert.deepEqual(riconosciMateriaCompito(`Prova scritta di ${titolo}. Esercizio 1.`, scelto, MATERIE_COMPATIBILITA), { materia, fonte: 'titolo' });
  }
});

test('senza titolo servono indizi distinti e i programmi sovrapposti mantengono la scelta', () => {
  for (const [testo, materia] of [
    ['Calcolare il limite, la derivata e un integrale.', 'analisi-1'],
    ['Calcolare le derivate parziali di f(x,y), la Hessiana e gli integrali doppi.', 'analisi-2'],
    ['Studiare la matrice: determinante, autovalori e autovettori.', 'algebra-lineare'],
    ['Applicare le leggi di Newton, calcolare accelerazione ed energia cinetica.', 'fisica-1'],
    ['Calcolare campo elettrico, campo magnetico e capacita del condensatore.', 'fisica-2'],
    ['Determinare costo marginale ed elasticita della domanda al prezzo dato.', 'matematica-generale'],
  ]) assert.equal(riconosciMateriaCompito(testo, 'algebra-lineare', MATERIE_COMPATIBILITA).materia, materia);
  for (const testo of ['Calcolare un integrale.', 'Analisi 1 e Analisi 2', 'Fisica 1/2', 'TOLC: limite e derivata, studio di funzione.']) {
    assert.equal(riconosciMateriaCompito(testo, 'fisica-1', MATERIE_COMPATIBILITA).materia, 'fisica-1');
  }
  assert.equal(riconosciMateriaCompito('Calcolare limite, derivata e integrale.', 'matematica-generale', MATERIE_COMPATIBILITA).materia, 'matematica-generale');
  assert.equal(riconosciMateriaCompito('Fisica II', 'analisi-1', ['analisi-1']).materia, 'analisi-1');
});

test('correggere la materia conserva testo letto e immagini del compito', () => {
  const db = new DatabaseSync(':memory:');
  try {
    const o = {
      sql: { exec: (q, ...p) => p.length ? db.prepare(q).run(...p) : db.exec(q) },
      riga: (q, ...p) => db.prepare(q).get(...p), righe: (q, ...p) => db.prepare(q).all(...p),
    };
    creaTabelleCompatibilita(o.sql);
    archivioCompatibilita(o, '/comp-compito-nuovo', { id: 'compito', materia: 'fisica-1', letto: 'Analisi matematica I', pagine: ['data:image/png;base64,AQID'] });
    archivioCompatibilita(o, '/comp-compito-esito', { id: 'compito', materia: 'analisi-1', testo: 'Calcolare la derivata', compatibilita: 100, richieste: 1, esito: '[]' });
    const salvato = o.riga('SELECT * FROM compiti WHERE id = ?', 'compito');
    assert.equal(salvato.materia, 'analisi-1');
    assert.equal(salvato.letto, 'Analisi matematica I');
    assert.equal(salvato.pagine, 1);
    assert.deepEqual([...o.riga('SELECT dati FROM compiti_pagine WHERE compito = ?', 'compito').dati], [1, 2, 3]);
  } finally { db.close(); }
});

test('la copertura distingue contenuti assenti, parziali e completi', () => {
  assert.equal(valuta('1|-|E|-|-|-|Risolvere una PDE stocastica').compatibilita, 0);
  assert.equal(valuta('1|-|E|A1|-|-|Studiare un integrale').compatibilita, 90);
  assert.equal(valuta('1|-|E|A1|S1|-|Integrare un prodotto per parti').compatibilita, 100);
});

test('l’arrotondamento riserva il 100% ai documenti coperti per intero', () => {
  const righe = Array.from({ length: 30 }, (_, i) => `${i + 1}|E|A1|S1|-|Integrale per parti ${i + 1}`);
  assert.equal(valuta(...righe).compatibilita, 100);
  assert.equal(valuta(...righe, '31|T|A1|T2|-|Dimostrare il teorema').compatibilita, 99);
});

test('le formulazioni equivalenti di Algebra lineare recuperano le fonti reali', () => {
  const reale = catalogoTeoriaReale('algebra-lineare');
  const { codici } = codifica(reale, true);
  const prova = trovaVoceTeoria(codici.T, 'Dimostrare il teorema di Rouché-Capelli per matrici a scala');
  assert.equal(prova?.voce.ancora, 'rouche-capelli');
  assert.equal(prova?.voce.dimostrazione, true);
  assert.equal(trovaVoceTeoria(codici.T, 'Algoritmo di Gauss per la riduzione a scala')?.voce.ancora, 'algoritmo-di-gauss');
  assert.equal(trovaVoceTeoria(codici.T, 'Teorema di estensione affine'), null);
});

test('il metodo spiegato nella teoria può coprire un calcolo', () => {
  const esito = valuta('1|-|E|A1|T1|-|Applicare la formula per parti');
  assert.equal(esito.compatibilita, 100);
  assert.equal(esito.richieste[0].voce.link, '/analisi-1/integrali/teoria#per-parti');
  assert.match(codifica(cat, false).testo, /T1 Integrazione per parti/);
});

test('una dimostrazione non presente resta coperta solo in parte', () => {
  assert.equal(valuta('1|-|T|A1|T2|-|Enunciare e dimostrare il teorema').compatibilita, 90);
  assert.equal(valuta('1|-|T|A1|T1|-|Dimostrare la formula per parti').compatibilita, 100);
});

test('codici inesistenti e proprietà ereditate non sono fonti', () => {
  assert.equal(valuta('1|-|E|A1|S999|-|Calcolare un integrale').compatibilita, 90);
  assert.equal(valuta({ esercizio: '1', testo: 'Una richiesta', livello: 'stesso', argomento: 'toString', scheda: 'constructor' }).compatibilita, 0);
});

test('i punteggi dei singoli punti sono rispettati (8 punti coperti su 10)', () => {
  const esito = valuta('1|a|E|-|-|P2|Richiesta estranea', '1|b|E|A1|S1|P8|Integrare per parti');
  assert.equal(esito.compatibilita, 80);
  assert.equal(esito.perPunti, true);
  assert.deepEqual(esito.richieste.map((r) => r.peso), [2, 8]);
  assert.equal(esito.quote.stesso + esito.quote.argomento, 80);
});

test('il totale di un esercizio non viene moltiplicato per il numero di punti', () => {
  const esito = valuta('1|a|E|A1|S1|E6|Primo integrale', '1|b|E|A1|S1|E6|Secondo integrale', '2|-|E|-|-|E4|Richiesta estranea');
  assert.equal(esito.compatibilita, 60);
  assert.deepEqual(esito.richieste.map((r) => r.peso), [3, 3, 4]);
});

test('punteggi incompleti o incoerenti usano pesi uguali', () => {
  assert.equal(valuta('1|a|E|A1|S1|P8|Integrare per parti', '1|b|E|-|-|-|Richiesta estranea').perPunti, false);
  assert.equal(valuta('1|a|E|A1|S1|E8|Integrare per parti', '1|b|E|-|-|E4|Richiesta estranea').perPunti, false);
});

test('un totale e un punteggio specifico distribuiscono solo il residuo', () => {
  const esito = valuta('1|a|E|A1|S1|P8|Integrare per parti', '1|b|E|-|-|E10|Richiesta estranea');
  assert.equal(esito.compatibilita, 80);
  assert.deepEqual(esito.richieste.map((r) => r.peso), [8, 2]);
});

test('duplicati e risposte vuote non alterano la copertura', () => {
  const r = '1|-|E|A1|S1|-|Integrare per parti';
  assert.equal(valuta(r, r).richieste.length, 1);
  const vuoto = valutaRichieste('analisi-1', cat, codici, []);
  assert.equal(vuoto.compatibilita, 0);
  assert.equal(vuoto.perPunti, false);
});

test('i separatori nei valori assoluti restano nella formula', () => {
  assert.equal(leggiRiga('1|a|E|A1|S1|P2,5|Calcolare $|x|$').testo, 'Calcolare $|x|$');
  assert.equal(leggiRiga('1|a|E|A1|S1|P2,5|Calcolare $|x|$').punti, 2.5);
});

test('il formato compatto a sei campi conserva parte, tipo e punteggio', () => {
  const r = leggiRiga('1a|E|A1|S1|p2,5|Calcolare $|x|$');
  assert.equal(r.esercizio, '1');
  assert.equal(r.parte, 'a');
  assert.equal(r.punti, 2.5);
  assert.equal(r.puntiTipo, 'parte');
  assert.equal(r.testo, 'Calcolare $|x|$');
  assert.equal(leggiRiga('2|T|A1|T1|6|Enunciare la formula').tipo, 'teoria');
});

test('gli estratti provengono dalle spiegazioni e dalle tracce effettive', () => {
  const corpo = readFileSync(join(radice, 'src/content/svolti/analisi-1/limiti/4.md'), 'utf8').replace(/^---[\s\S]*?---/, '');
  const dettagli = dettagliScheda(corpo);
  assert.equal(dettagli.tracce.length, 3);
  assert.ok(dettagli.tracce.some((t) => t.includes('\\lim')));
  assert.ok(dettagli.metodi.includes('cambio di variabile'));
  for (const metodo of dettagli.metodi) assert.ok(corpo.includes(`**${metodo}**`));
  const teoria = readFileSync(join(radice, 'src/content/teoria/analisi-1/limiti.md'), 'utf8');
  assert.equal(dettagliTeoria(teoria, 'unicita-del-limite').dimostrazione, true);
  assert.equal(dettagliTeoria(teoria, 'intorno').dimostrazione, false);
});

test('cataloghi diversi della stessa materia non condividono una codifica obsoleta', () => {
  const altro = structuredClone(cat);
  altro.argomenti[0].schede[0].titolo = 'Titolo aggiornato';
  assert.match(codifica(altro, false).testo, /Titolo aggiornato/);
  assert.doesNotMatch(codifica(cat, false).testo, /Titolo aggiornato/);
});

function catalogoTeoriaReale(materia) {
  const cartella = join(radice, 'src/content/teoria', materia);
  return { materia, titolo: materia, argomenti: readdirSync(cartella).filter((f) => f.endsWith('.md')).sort().map((file) => {
    const corpo = readFileSync(join(cartella, file), 'utf8');
    return { slug: file.replace(/\.md$/, ''), titolo: file, schede: [], teoria: [...corpo.matchAll(/^:{3,4}(definizione|teorema|proposizione)\{#([\w-]+)[^}]*?titolo="([^"]+)"/gm)]
      .map((r) => ({ tipo: r[1], ancora: r[2], titolo: r[3], ...dettagliTeoria(corpo, r[2]) })) };
  }) };
}

test('il compito fotografato è coperto al 100% anche se il modello omette massimi, minimi e grafico', () => {
  const reale = catalogoTeoriaReale('analisi-1');
  const studio = reale.argomenti.find((a) => a.slug === 'studio-di-funzione');
  const integrali = reale.argomenti.find((a) => a.slug === 'integrali');
  for (const [arg, numeri] of [[studio, [1, 7]], [integrali, [2, 4]]]) {
    arg.schede = numeri.map((n) => {
      const corpo = readFileSync(join(radice, 'src/content/svolti/analisi-1', arg.slug, `${n}.md`), 'utf8');
      return { n, titolo: /^titolo: (.+)$/m.exec(corpo)[1], parole: [], ...dettagliScheda(corpo) };
    });
  }
  const { codici } = codifica(reale, false);
  const ca = (a) => Object.entries(codici.A).find(([, v]) => v.slug === a)[0];
  const cs = (a, n) => Object.entries(codici.S).find(([, v]) => v.argomento === a && v.n === n)[0];
  const f = String.raw`$f(x)=\frac{\sqrt{2\cos x-1}}{\sin x}$`;
  const operazioni = ['Determinare il dominio', 'Individuare la periodicità', 'Studiare il segno', 'Studiare gli estremi del dominio e i punti di singolarità', 'Determinare gli asintoti verticali, orizzontali e obliqui', 'Studiare la monotonia', 'Ricerca massimi e minimi relativi e assoluti', 'Disegnare il grafico della funzione'];
  const grezze = operazioni.map((op, i) => leggiRiga(`1${'abcdefgh'[i]}|E|${ca(studio.slug)}|${i < 6 ? cs(studio.slug, 7) : '-'}|-|${op} di ${f}`));
  grezze.push(leggiRiga(`2|E|${ca(integrali.slug)}|${cs(integrali.slug, 4)}|-|Calcolare $\\int_1^2 \\frac{x-2}{x(x-1)} dx$`));
  grezze.push(leggiRiga(`3|E|${ca(integrali.slug)}|${cs(integrali.slug, 2)}|-|Calcolare $\\int e^x(x^2-1) dx$`));
  const e = valutaRichieste('analisi-1', reale, codici, grezze);
  assert.equal(e.compatibilita, 100);
  assert.equal(e.richieste.length, 10);
  assert.deepEqual(e.conteggi, { stesso: 10, argomento: 0, nessuno: 0 });
  assert.match(e.richieste[6].voce.link, /#massimi-minimi-assoluti$/);
  assert.match(e.richieste[7].voce.link, /#grafico-qualitativo$/);
  const archivio = { materia: 'analisi-1', compatibilita: 90, esito: JSON.stringify(grezze.map((r, i) => ({ e: r.esercizio, p: r.parte, t: r.testo, l: [6, 7].includes(i) ? 'argomento' : 'stesso', a: i < 8 ? studio.slug : integrali.slug }))) };
  const aggiornato = rivalutaEsitoArchiviato(archivio, reale);
  assert.equal(aggiornato.compatibilita, 100);
  assert.ok(JSON.parse(aggiornato.esito).every((r) => r.l === 'stesso'));
  assert.equal(archivio.compatibilita, 90, 'il confronto originale non viene sovrascritto');
});

test('il compito con esponenziale e radice recupera il grafico presente', () => {
  const reale = catalogoTeoriaReale('analisi-1');
  for (const [slug, numeri] of [['insiemi', [9, 16]], ['limiti', [8]], ['derivate', [2, 7]], ['serie', [3]], ['integrali', [3]]]) {
    reale.argomenti.find((a) => a.slug === slug).schede = numeri.map((n) => {
      const corpo = readFileSync(join(radice, 'src/content/svolti/analisi-1', slug, `${n}.md`), 'utf8');
      return { n, titolo: /^titolo: (.+)$/m.exec(corpo)[1], parole: [], ...dettagliScheda(corpo) };
    });
  }
  const { codici } = codifica(reale, false);
  const righe = [
    ['1a', 'insiemi', 9, String.raw`Determinare il dominio naturale di $f(x)=e^{-4x}\sqrt{e^{3x}-e^{2x}}$`],
    ['1b', 'insiemi', 16, 'Studiare le intersezioni con gli assi e il segno di $f(x)$'],
    ['1c', 'limiti', 8, 'Ricercare gli asintoti di $f(x)$'],
    ['1d', 'derivate', 2, 'Calcolare la derivata prima, monotonia ed estremi relativi di $f(x)$'],
    ['1e', 'studio-di-funzione', null, 'Disegnare il grafico della funzione $f(x)$'],
    ['2a', 'serie', 3, String.raw`Studiare il carattere della serie $\sum_{n=1}^{\infty}\cos^7(\pi n)\log\left(\frac{n+1}{n}\right)$`],
    ['2b', 'serie', 3, String.raw`Studiare il carattere della serie $\sum_{n=1}^{\infty}\frac{\sqrt{n}\arctan x+1}{n^3+2}$`],
    ['3', 'derivate', 7, String.raw`Calcolare $\lim_{x\to1}\frac{(1+\log x)^{\log x}-1}{(x-1)^2}$`],
    ['4', 'integrali', 3, String.raw`Risolvere l'integrale $\int\frac{\cos^3 x}{1+\sin^2 x}dx$`],
  ];
  const grezze = righe.map(([numero, slug, n, testo]) => {
    const a = Object.entries(codici.A).find(([, v]) => v.slug === slug)[0];
    const s = n ? Object.entries(codici.S).find(([, v]) => v.argomento === slug && v.n === n)[0] : '-';
    return leggiRiga(`${numero}|E|${a}|${s}|-|${testo}`);
  });
  const senzaGrafico = structuredClone(reale);
  const studio = senzaGrafico.argomenti.find((a) => a.slug === 'studio-di-funzione');
  studio.teoria = studio.teoria.filter((v) => v.ancora !== 'grafico-qualitativo');
  const parziale = valutaRichieste('analisi-1', senzaGrafico, codifica(senzaGrafico, false).codici, grezze);
  assert.equal(parziale.compatibilita, 99, 'il riferimento mancante pesa come copertura parziale');
  const completo = valutaRichieste('analisi-1', reale, codici, grezze);
  assert.equal(completo.compatibilita, 100);
  assert.deepEqual(completo.conteggi, { stesso: 9, argomento: 0, nessuno: 0 });
  assert.match(completo.richieste[4].voce.link, /studio-di-funzione\/teoria#grafico-qualitativo$/);
  const archivio = { materia: 'analisi-1', compatibilita: 94, esito: JSON.stringify(parziale.richieste.map((r) => ({ e: r.esercizio, p: r.parte, t: r.testo, l: r.livello, a: r.argomento?.slug }))) };
  const aggiornato = rivalutaEsitoArchiviato(archivio, reale);
  assert.equal(aggiornato.compatibilita, 100);
  assert.equal(JSON.parse(aggiornato.esito)[4].l, 'stesso');
  assert.equal(archivio.compatibilita, 94);
});

test('le operazioni dello studio recuperano i metodi presenti anche in capitoli diversi', () => {
  const reale = catalogoTeoriaReale('analisi-1');
  for (const [slug, testo] of [
    ['studio-di-funzione', 'Determinare il dominio e il segno di f(x)'],
    ['limiti', 'Ricercare gli asintoti di f(x)'],
    ['derivate', 'Calcolare la derivata prima, la monotonia e gli estremi relativi di f(x)'],
    ['studio-di-funzione', 'Ricercare massimi e minimi e disegnare il grafico della funzione f(x)'],
  ]) {
    const codici = codifica(reale, false).codici;
    const argomento = Object.entries(codici.A).find(([, a]) => a.slug === slug)[0];
    const e = valutaRichieste('analisi-1', reale, codici, [{ esercizio: '1', tipo: 'esercizio', testo, argomento }]);
    assert.equal(e.compatibilita, 100, testo);
    assert.ok(e.richieste[0].riferimenti.length > 0);
    for (const r of e.richieste[0].riferimenti) assert.ok(Object.values(codici.T).some((v) => r.link.endsWith(`/${v.argomento}/teoria#${v.ancora}`)));
  }
  const incompleto = structuredClone(reale);
  incompleto.argomenti.find((a) => a.slug === 'derivate').teoria = [];
  const codici = codifica(incompleto, false).codici;
  const argomento = Object.entries(codici.A).find(([, a]) => a.slug === 'studio-di-funzione')[0];
  assert.equal(valutaRichieste('analisi-1', incompleto, codici, [{ esercizio: '1', tipo: 'esercizio', testo: 'Calcolare la derivata prima e gli estremi relativi di f(x)', argomento }]).compatibilita, 90);
});

test('il riscontro degli estremi richiede i criteri effettivi e non promuove contenuti diversi', () => {
  const reale = catalogoTeoriaReale('analisi-1');
  const studio = reale.argomenti.find((a) => a.slug === 'studio-di-funzione');
  const { codici } = codifica(reale, false);
  const argomento = Object.entries(codici.A).find(([, a]) => a.slug === studio.slug)[0];
  for (const testo of ['Ricerca massimi e minimi di f(x,y)', 'Massimi e minimi vincolati con Lagrange', 'Disegnare il grafico e risolvere una equazione differenziale', 'Massimi e minimi di una funzione complessa', 'Studiare un integrale', 'Enunciare e dimostrare il criterio degli estremi']) {
    const e = valutaRichieste('analisi-1', reale, codici, [{ esercizio: '1', tipo: 'esercizio', testo, argomento }]);
    assert.equal(e.compatibilita, 90, testo);
  }
  const incompleto = structuredClone(reale);
  incompleto.argomenti.find((a) => a.slug === studio.slug).teoria = studio.teoria.filter((v) => v.ancora !== 'criterio-derivata-prima');
  const e = valutaRichieste('analisi-1', incompleto, codifica(incompleto, false).codici, [{ esercizio: '1', tipo: 'esercizio', testo: 'Ricerca massimi e minimi relativi e assoluti di f(x)', argomento }]);
  assert.equal(e.compatibilita, 90);
  const storico = { materia: 'analisi-1', compatibilita: 40, esito: JSON.stringify([{ t: 'Massimi e minimi vincolati', l: 'argomento', a: studio.slug }, { t: 'PDE stocastica', l: 'nessuno' }]) };
  assert.equal(rivalutaEsitoArchiviato(storico, reale), storico);
  assert.equal(rivalutaEsitoArchiviato({ ...storico, esito: '{' }, reale).esito, '{');
});

test('le regole considerano la combinazione dei metodi senza richiedere un esercizio identico', () => {
  const regole = ISTRUZIONI_CONFRONTO('Analisi 1', '', false);
  assert.match(regole, /combina più procedimenti presenti/);
  assert.match(regole, /Non pretendere che una sola scheda contenga la soluzione completa/);
  assert.match(regole, /manca davvero un procedimento necessario/);
});

test('il teorema fondamentale viene recuperato anche senza codice o con la formula sbagliata', () => {
  const reale = catalogoTeoriaReale('analisi-1'), codici = codifica(reale, true).codici;
  const [formula] = Object.entries(codici.T).find(([, v]) => v.ancora === 'formula-fondamentale');
  const richiesta = { esercizio: '1', tipo: 'teoria', testo: 'Enunciato e dimostrazione del teorema fondamentale del calcolo integrale', livello: 'argomento' };
  for (const riferimento of [null, formula]) {
    const e = valutaRichieste('analisi-1', reale, codici, [{ ...richiesta, teoria: riferimento }]);
    assert.equal(e.compatibilita, 100);
    assert.ok(e.richieste[0].voce.link.endsWith('#teorema-fondamentale'));
  }
  assert.match(riferimentiNominati(codici.T, richiesta.testo), /Teorema fondamentale del calcolo \[enunciato e dimostrazione presenti\]/);
});

test('le dimostrazioni presenti nei corsi restano coperte anche se il modello non le abbina', (t) => {
  let verificati = 0;
  for (const materia of MATERIE_COMPATIBILITA) {
    const reale = catalogoTeoriaReale(materia), codici = codifica(reale, true).codici;
    for (const a of reale.argomenti) {
      const codiceA = Object.entries(codici.A).find(([, v]) => v.slug === a.slug)[0];
      for (const v of a.teoria.filter((v) => v.dimostrazione)) {
        if (a.teoria.filter((x) => x.titolo.toLowerCase() === v.titolo.toLowerCase()).length !== 1) continue;
        const e = valutaRichieste(materia, reale, codici, [{ esercizio: '1', tipo: 'teoria', testo: `Enunciare e dimostrare ${v.titolo}`, argomento: codiceA, livello: 'argomento' }]);
        assert.equal(e.compatibilita, 100, `${materia}/${a.slug} — ${v.titolo}`);
        assert.ok(e.richieste[0].voce.link.endsWith(`#${v.ancora}`), `${materia}/${a.slug} — riferimento di ${v.titolo}`);
        verificati++;
      }
    }
  }
  assert.ok(verificati >= 200, 'La prova deve comprendere il catalogo reale dei corsi universitari');
  t.diagnostic(`${verificati} dimostrazioni verificate nelle ${MATERIE_COMPATIBILITA.length} materie abilitate`);
});

test('nomi distinti, nomi ambigui e richieste composite non vengono confusi', () => {
  const voci = {
    T1: { titolo: 'Teorema di Cauchy', argomento: 'derivate', dimostrazione: true },
    T2: { titolo: 'Teorema fondamentale del calcolo', argomento: 'integrali', dimostrazione: true },
    T3: { titolo: 'Formula fondamentale del calcolo', argomento: 'integrali', dimostrazione: false },
  };
  assert.equal(trovaVoceTeoria(voci, 'Enunciare e dimostrare il teorema di Cauchy-Schwarz'), null);
  assert.equal(trovaVoceTeoria(voci, 'Enunciare il fondamentale del calcolo'), null);
  assert.equal(trovaVoceTeoria(voci, 'Enunciare Cauchy e il teorema fondamentale del calcolo'), null);
  assert.equal(trovaVoceTeoria(voci, 'Formula fondamentale del calcolo: enunciato e dimostrazione').codice, 'T3');
});

test('una richiesta di enunciato è teorica anche se il modello la classifica come esercizio', () => {
  const reale = catalogoTeoriaReale('analisi-1'), codici = codifica(reale, true).codici;
  const e = valutaRichieste('analisi-1', reale, codici, [{ esercizio: '1', tipo: 'esercizio', testo: 'Enunciare e dimostrare il teorema di Rolle', livello: 'argomento' }]);
  assert.equal(e.compatibilita, 100);
  assert.equal(e.richieste[0].tipo, 'teoria');
});

test('un calcolo che cita un enunciato conserva la scheda svolta pertinente', () => {
  const e = valuta({ esercizio: '1', tipo: 'esercizio', argomento: 'A1', scheda: 'S1', testo: 'Usare l’enunciato della formula per parti per calcolare un integrale' });
  assert.equal(e.compatibilita, 100);
  assert.equal(e.richieste[0].tipo, 'esercizio');
  assert.equal(e.richieste[0].scheda.n, 4);
});

const riga = '1|-|E|A1|S1|-|Integrare un prodotto per parti\n';
async function confronto(risposta, materia = 'analisi-1', assetOk = true, testoEsame = 'Esercizio 1. Calcolare un integrale per parti.') {
  const chiamate = [], attese = [], modelli = [];
  const env = {
    ASSETS: { fetch: async () => assetOk ? Response.json(cat) : new Response('', { status: 503 }) },
    AI: { run: async (modello, input) => {
      modelli.push({ modello, input });
      return typeof risposta === 'function' ? risposta(modello, input, modelli.length) : { response: risposta };
    } },
  };
  const h = {
    aDO: async (_env, percorso, dati) => { chiamate.push({ percorso, dati }); return { ok: true, rimasti: 3 }; },
    json: (dati, status = 200, headers) => Response.json(dati, { status, headers }),
    utenteCollegato: async () => null,
    catalogoDomande: async () => ({}),
  };
  const req = new Request('https://esempio.test/api/compatibilita/confronta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ materia, testo: testoEsame }) });
  const res = await gestisciCompatibilita(req, env, { waitUntil: (p) => attese.push(p) }, '/api/compatibilita/confronta', h);
  const testo = await res.text();
  await Promise.all(attese);
  const eventi = testo.trim().split('\n').filter(Boolean).map((r) => JSON.parse(r));
  return { res, eventi, chiamate, modelli };
}

test('un confronto completo restituisce fonti, percentuale e un solo salvataggio', async () => {
  const { eventi, chiamate } = await confronto(`${riga}FINE_CONFRONTO|1`);
  assert.equal(eventi.at(-1).fine.compatibilita, 100);
  assert.equal(chiamate.filter((x) => x.percorso === '/comp-compito-esito').length, 1);
});

test('un programma senza esercizi restituisce argomenti e fonti teoriche, senza pretendere dimostrazioni', async () => {
  const testo = 'Programma del corso di Analisi matematica I\n1. Teorema fondamentale del calcolo.\n2. Formula fondamentale del calcolo.';
  const { eventi, chiamate } = await confronto('TIPO_DOCUMENTO|PROGRAMMA\n1|T|A1|T3|-|Teorema fondamentale del calcolo\n2|T|A1|T4|-|Formula fondamentale del calcolo\nFINE_CONFRONTO', 'analisi-1', true, testo);
  const e = eventi.at(-1).fine;
  assert.equal(e.tipoDocumento, 'programma');
  assert.equal(e.compatibilita, 100);
  assert.equal(e.richieste.length, 2);
  assert.ok(e.richieste.every((r) => r.voce?.link.startsWith('/analisi-1/integrali/teoria#')));
  assert.equal(e.perPunti, false);
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-conta').length, 1);
  const salvato = chiamate.find((c) => c.percorso === '/comp-compito-esito');
  assert.ok(JSON.parse(salvato.dati.esito).every((r) => r.d === 'programma'));
});

test('un elenco senza intestazione può essere riconosciuto come programma', async () => {
  const { eventi } = await confronto('TIPO_DOCUMENTO|PROGRAMMA\n1|T|A1|T3|-|Teorema fondamentale del calcolo\n2|T|A1|T4|-|Formula fondamentale del calcolo\nFINE_CONFRONTO', 'analisi-1', true, 'Teorema fondamentale del calcolo; formula fondamentale del calcolo.');
  assert.equal(eventi.find((e) => e.tipoDocumento)?.tipoDocumento, 'programma');
  assert.equal(eventi.at(-1).fine.tipoDocumento, 'programma');
});

test('il programma nominale provato online resta riconoscibile quando il modello omette o confonde il tipo', async () => {
  const testo = 'Limiti di funzioni. Continuità. Teorema degli zeri. Derivate. Teorema di Rolle. Formula di Taylor. Integrali definiti. Teorema fondamentale del calcolo. Integrazione per parti.';
  for (const intestazione of ['', 'TIPO_DOCUMENTO|ESAME\n']) {
    const { eventi } = await confronto(`${intestazione}1|T|A1|T3|-|Teorema fondamentale del calcolo\nFINE_CONFRONTO`, 'analisi-1', true, testo);
    assert.equal(eventi.at(-1).fine.tipoDocumento, 'programma');
  }
  for (const elenco of ['Limiti, derivate, integrali', 'Limiti; derivate; integrali']) {
    const { eventi } = await confronto('1|T|A1|T3|-|Teorema fondamentale del calcolo\nFINE_CONFRONTO', 'analisi-1', true, elenco);
    assert.equal(eventi.at(-1).fine.tipoDocumento, 'programma');
  }
});

test('richieste di calcolo e domande teoriche non diventano programmi per la sola punteggiatura', async () => {
  for (const testo of [
    'Calcolare un integrale. Determinare la derivata. Studiare il limite.',
    'Enunciare Rolle. Dimostrare Taylor. Definire la continuità.',
    'Calcola un integrale. Trova una primitiva. Giustifica la risposta.',
    'Si consideri la funzione f. Si mostri la continuità. Si provi il risultato.',
    'La funzione è continua? Derivabile? Integrabile?',
  ]) {
    const { eventi } = await confronto(`${riga}FINE_CONFRONTO`, 'analisi-1', true, testo);
    assert.equal(eventi.at(-1).fine.tipoDocumento, 'esame', testo);
  }
});

test('CFU, ore e numeri del programma non pesano sulla copertura e gli argomenti assenti restano visibili', async () => {
  const { eventi } = await confronto('TIPO_DOCUMENTO|PROGRAMMA\n1|T|A1|T3|8|Teorema fondamentale del calcolo\n2|T|-|-|2|Equazioni differenziali stocastiche\nFINE_CONFRONTO', 'analisi-1', true, 'Syllabus di Analisi matematica I. 8 CFU: teorema fondamentale del calcolo; 2 ore: equazioni differenziali stocastiche.');
  const e = eventi.at(-1).fine;
  assert.equal(e.compatibilita, 50);
  assert.equal(e.perPunti, false);
  assert.deepEqual(e.richieste.map((r) => r.peso), [1, 1]);
  assert.equal(e.richieste[1].livello, 'nessuno');
  assert.equal(e.richieste[1].voce, null);
});

test('una dimostrazione esplicitamente richiesta nel programma deve essere presente', async () => {
  const { eventi } = await confronto('TIPO_DOCUMENTO|PROGRAMMA\n1|T|A1|T4|-|Dimostrare la formula fondamentale del calcolo\nFINE_CONFRONTO', 'analisi-1', true, 'Programma del corso. Formula fondamentale del calcolo con dimostrazione.');
  assert.equal(eventi.at(-1).fine.compatibilita, 90);
  const senza = await confronto('TIPO_DOCUMENTO|PROGRAMMA\n1|T|A1|T4|-|Formula fondamentale del calcolo senza dimostrazione\nFINE_CONFRONTO', 'analisi-1', true, 'Programma del corso. Formula fondamentale del calcolo senza dimostrazione.');
  assert.equal(senza.eventi.at(-1).fine.compatibilita, 100);
});

test('un modello senza intestazione mantiene il riconoscimento dal titolo del programma', async () => {
  const { eventi } = await confronto('1|T|A1|T3|-|Teorema fondamentale del calcolo\nFINE_CONFRONTO', 'analisi-1', true, 'Programma di Analisi matematica I. Teorema fondamentale del calcolo.');
  assert.equal(eventi.at(-1).fine.tipoDocumento, 'programma');
  const esame = await confronto(`${riga}FINE_CONFRONTO`, 'analisi-1', true, 'Esercizio 1. Calcolare un integrale per parti anche se fuori programma.');
  assert.equal(esame.eventi.at(-1).fine.tipoDocumento, 'esame');
});

test('il recupero di un programma sostituisce le voci incomplete senza contare la riga del tipo', async () => {
  const { eventi, modelli, chiamate } = await confronto((_m, _i, n) => ({ response: n === 1
    ? 'TIPO_DOCUMENTO|PROGRAMMA\n1|T|A1|T3|-|Voce provvisoria\n'
    : 'TIPO_DOCUMENTO|PROGRAMMA\n1|T|A1|T4|-|Formula fondamentale del calcolo\nFINE_CONFRONTO' }), 'analisi-1', true, 'Programma del corso. Formula fondamentale del calcolo.');
  assert.equal(modelli.length, 2);
  assert.ok(eventi.some((e) => e.ricomincia));
  assert.equal(eventi.at(-1).fine.tipoDocumento, 'programma');
  assert.equal(eventi.at(-1).fine.richieste.length, 1);
  assert.equal(eventi.at(-1).fine.richieste[0].testo, 'Formula fondamentale del calcolo');
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-conta').length, 1);
});

async function letturaDocumento(testo, pagine = ['data:image/png;base64,AQID']) {
  const chiamate = [], attese = [], modelli = [];
  const env = { AI: { run: async (modello, input) => {
    modelli.push(input);
    return typeof testo === 'function' ? testo(modello, input, modelli.length) : { response: testo };
  } } };
  const h = {
    aDO: async (_env, percorso, dati) => { chiamate.push({ percorso, dati }); return { ok: true }; },
    json: (dati, status = 200, headers) => Response.json(dati, { status, headers }),
    utenteCollegato: async () => null,
  };
  const req = new Request('https://esempio.test/api/compatibilita/leggi', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ materia: 'analisi-1', pagine }) });
  const res = await gestisciCompatibilita(req, env, { waitUntil: (p) => attese.push(p) }, '/api/compatibilita/leggi', h);
  const dati = await res.json();
  await Promise.all(attese);
  return { res, dati, chiamate, modelli };
}

test('foto e PDF trascritti come programma vengono accettati e conservati senza esercizi', async () => {
  const programma = 'Programma di Analisi matematica I\nLimiti, derivate e integrali.';
  const { res, dati, chiamate, modelli } = await letturaDocumento(programma);
  assert.equal(res.status, 200);
  assert.equal(dati.testo, programma);
  assert.ok(dati.id);
  assert.equal(chiamate.find((c) => c.percorso === '/comp-compito-nuovo').dati.letto, programma);
  assert.match(modelli[0].messages[0].content[0].text, /programma.*syllabus/);
});

test('una foto senza contenuti utili viene rifiutata e rimborsata', async () => {
  for (const segnale of ['NESSUN_CONTENUTO', 'NESSUN_ESERCIZIO']) {
    const { res, chiamate } = await letturaDocumento(segnale);
    assert.equal(res.status, 422);
    assert.equal(chiamate.filter((c) => c.percorso === '/comp-rimborso').length, 1);
    assert.ok(chiamate.every((c) => c.percorso !== '/comp-compito-nuovo'));
  }
});

test('una pagina illeggibile viene ritentata e non viene esclusa dal testo in silenzio', async () => {
  const pagina1 = 'data:image/png;base64,AQID', pagina2 = 'data:image/png;base64,BAUG';
  const { res, dati, modelli, chiamate } = await letturaDocumento((_m, input) => ({ response:
    input.messages[0].content[1].image_url.url === pagina1 ? 'Esercizio 1. Determinare il dominio.' : 'PAGINA_ILLEGGIBILE',
  }), [pagina1, pagina2]);
  assert.equal(res.status, 422);
  assert.match(dati.errore, /pagina 2/);
  assert.equal(dati.verificaPersonale, true);
  assert.equal(modelli.length, 3);
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-rimborso').length, 1);
  assert.ok(chiamate.every((c) => c.percorso !== '/comp-compito-nuovo'));
});

test('una trascrizione tagliata al limite viene sostituita con una lettura completa', async () => {
  const testo = 'Esercizio 1. Calcolare il limite della successione.';
  const { res, dati, modelli } = await letturaDocumento((_m, _i, n) => n === 1
    ? { response: 'Esercizio 1. Calcolare il', finish_reason: 'length' } : { response: testo });
  assert.equal(res.status, 200);
  assert.equal(dati.testo, testo);
  assert.ok(modelli[0].max_tokens > 1800);
});

test('un programma troppo lungo non viene troncato e confrontato solo in parte', async () => {
  const { res, dati, chiamate } = await letturaDocumento('Programma del corso. ' + 'Argomento; '.repeat(4000));
  assert.equal(res.status, 422);
  assert.match(dati.errore, /una sezione alla volta/);
  assert.ok(!dati.testo);
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-rimborso').length, 1);
});

test('il confronto usa la materia corretta, la comunica e consuma un solo controllo', async () => {
  const { eventi, chiamate, modelli } = await confronto(`${riga}FINE_CONFRONTO|1`, 'fisica-1', true, 'Prova scritta di Analisi Matematica I. Esercizio 1. Calcolare un integrale per parti.');
  assert.equal(eventi[0].materiaCorretta.materiaScelta, 'fisica-1');
  const e = eventi.at(-1).fine;
  assert.equal(e.materia, 'analisi-1');
  assert.equal(e.correzioneMateria.titolo, 'Analisi matematica 1');
  assert.equal(e.compatibilita, 100);
  assert.ok(e.richieste[0].scheda.link.startsWith('/analisi-1/'));
  assert.equal(chiamate.find((c) => c.percorso === '/comp-compito-esito').dati.materia, 'analisi-1');
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-conta').length, 1);
  assert.equal(modelli.length, 1);
});

test('il risultato API corregge il riferimento confuso dal modello prima del salvataggio', async () => {
  const { eventi, chiamate } = await confronto('1|T|A1|T4|6|Enunciare e dimostrare il teorema fondamentale del calcolo integrale\nFINE_CONFRONTO|1');
  assert.equal(eventi.at(-1).fine.compatibilita, 100);
  assert.ok(eventi.at(-1).fine.richieste[0].voce.link.endsWith('#teorema-fondamentale'));
  const salvato = chiamate.find((c) => c.percorso === '/comp-compito-esito');
  assert.equal(salvato.dati.compatibilita, 100);
  assert.equal(JSON.parse(salvato.dati.esito)[0].l, 'stesso');
});

test('un confronto troncato non pubblica percentuali e restituisce il controllo', async () => {
  const { eventi, chiamate } = await confronto(riga);
  assert.ok(eventi.some((x) => x.r));
  assert.ok(eventi.at(-1).errore);
  assert.ok(eventi.every((x) => !x.fine));
  assert.equal(chiamate.filter((x) => x.percorso === '/comp-compito-esito').length, 0);
  assert.equal(chiamate.filter((x) => x.percorso === '/comp-rimborso').length, 1);
});

test('un numero finale incoerente non produce una percentuale', async () => {
  const { eventi } = await confronto(`${riga}FINE_CONFRONTO|2`);
  assert.ok(eventi.at(-1).errore);
  assert.ok(eventi.every((x) => !x.fine));
});

test('il confronto comprende tutte le ottanta richieste consentite', async () => {
  const righe = Array.from({ length: 80 }, (_, i) => `${i + 1}|-|E|A1|S1|-|Integrale ${i + 1}`).join('\n');
  const { eventi } = await confronto(`${righe}\nFINE_CONFRONTO|80`);
  assert.equal(eventi.at(-1).fine.richieste.length, 80);
});

test('un programma scritto in prosa viene diviso in voci e confrontato per intero', async () => {
  // Programma di Matematica I caricato il 18/11/2026: il modello ne aveva confrontate 12 voci su 97 (esito 50%).
  const documento = readFileSync(join(radice, 'strumenti/compatibilita-programma-prosa.txt'), 'utf8');
  const voci = elencoProgramma(documento);
  assert.equal(voci.length, 98);
  assert.ok(voci.every((v) => !/universit|dipartimento|asterisco|cfu/i.test(v.testo) && !v.testo.includes('*')));
  assert.equal(voci[0].sezione, 'Nozioni di base: i numeri e le funzioni reali');
  assert.equal(voci.find((v) => v.testo.startsWith('Teoremi di confronto')).testo, 'Teoremi di confronto (teorema della permanenza del segno e corollari; teorema dei carabinieri)');
  assert.equal(voci.at(-1).testo, 'Serie alternate e criterio di Leibniz');
  const risposta = (_m, input) => {
    const ids = [...input.messages[1].content.matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]));
    return { response: `${ids.map((id) => `${id}|T|A1|T1|-|Voce ${id}`).join('\n')}\nFINE_CONFRONTO` };
  };
  const { eventi, modelli } = await confronto(risposta, 'analisi-1', true, documento);
  const esito = eventi.at(-1).fine;
  assert.equal(esito.tipoDocumento, 'programma');
  assert.equal(esito.richieste.length, 98);
  assert.equal(esito.compatibilita, 100);
  assert.equal(modelli.length, 7);
  // Un compito e un elenco breve restano sul confronto ordinario.
  assert.deepEqual(elencoProgramma('Esercizio 1. Calcolare il limite. Esercizio 2. Studiare la funzione. Esercizio 3. Calcolare. Es 4. Trovare. Es 5. Dire. Es 6. Fare.'), []);
  assert.deepEqual(elencoProgramma('Teorema fondamentale del calcolo; formula fondamentale del calcolo.'), []);
});

test('quaranta voci di un elenco di dimostrazioni restano nel risultato anche dopo un tentativo parziale', async () => {
  const voci = ['Teorema fondamentale del calcolo', 'Formula fondamentale del calcolo', ...Array.from({ length: 38 }, (_, i) => `Voce di teoria ${i + 3}`)];
  const documento = `# Elenco dimostrazioni di teoria\n## Integrali\n${voci.map((v) => `- ${v}`).join('\n')}`;
  const risposta = (_m, input, n) => {
    const ids = [...input.messages[1].content.matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]));
    const righe = (n === 1 ? ids.slice(0, 2) : ids).map((id) => `${id}|T|${id <= 2 ? 'A1' : '-'}|-|-|Sintesi ${id}`);
    return { response: `TIPO_DOCUMENTO|ESAME\n${righe.join('\n')}\nFINE_CONFRONTO` };
  };
  const { eventi, modelli, chiamate } = await confronto(risposta, 'analisi-1', true, documento);
  const esito = eventi.at(-1).fine;
  assert.equal(esito.tipoDocumento, 'programma');
  assert.equal(esito.richieste.length, 40);
  assert.deepEqual(esito.richieste.map((r) => r.testo), voci);
  assert.deepEqual(esito.conteggi, { stesso: 1, argomento: 1, nessuno: 38 });
  // 3 gruppi, più il secondo modello per il primo gruppo, più la rilettura delle 39 voci senza un contenuto preciso (3 gruppi).
  // Le chiamate per le materie vicine (voci non coperte cercate altrove) si contano a parte.
  const principale = modelli.filter((x) => x.input.messages[0].content.includes('di Analisi matematica 1.'));
  assert.equal(principale.length, 7);
  assert.ok(modelli.length > principale.length, 'le voci non coperte si cercano anche nelle materie vicine');
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-compito-esito').length, 1);
});

test('un elenco con una riga ripetuta e una voce mancante arriva lo stesso al risultato', async () => {
  // Il modello divide una voce in due righe e ne salta una: le righe lette restano, la voce saltata
  // si richiede di nuovo e, se il modello non la restituisce, si abbina per nome.
  const documento = '1. Limiti\n2. Derivate\n3. Integrali';
  const { eventi, chiamate } = await confronto('1|T|A1|-|-|Limiti\n1|T|A1|-|-|Duplicato\n3|T|A1|-|-|Integrali\nFINE_CONFRONTO', 'analisi-1', true, documento);
  const esito = eventi.at(-1).fine;
  assert.deepEqual(esito.richieste.map((r) => r.testo), ['Limiti', 'Derivate', 'Integrali']);
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-rimborso').length, 0);
});

test('se il modello non restituisce nessuna delle voci, non si produce una percentuale', async () => {
  const documento = '1. Limiti\n2. Derivate\n3. Integrali';
  const { eventi, chiamate } = await confronto('7|T|A1|-|-|Altro\nFINE_CONFRONTO', 'analisi-1', true, documento);
  assert.ok(eventi.at(-1).verificaPersonale);
  assert.ok(eventi.every((e) => !e.fine));
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-rimborso').length, 1);
  assert.ok(chiamate.every((c) => c.percorso !== '/comp-compito-esito'));
});

test('oltre ottanta richieste si segnala l’errore senza troncare il compito', async () => {
  const righe = Array.from({ length: 81 }, (_, i) => `${i + 1}|-|E|A1|S1|-|Integrale ${i + 1}`).join('\n');
  const { eventi } = await confronto(`${righe}\nFINE_CONFRONTO|81`);
  assert.ok(eventi.at(-1).errore);
  assert.ok(eventi.every((x) => !x.fine));
});

test('l’ultimo evento SSE viene letto anche senza ritorno a capo', async () => {
  const { eventi } = await confronto(() => new ReadableStream({ start(c) {
    c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ response: `${riga}FINE_CONFRONTO|1` })}`)); c.close();
  } }));
  assert.equal(eventi.at(-1).fine.compatibilita, 100);
});

test('un modello può concludere con stop senza ripetere il segnale testuale', async () => {
  const { eventi } = await confronto(() => ({ choices: [{ message: { content: '1|E|-|-|30|Risolvere un problema fuori programma' }, finish_reason: 'stop' }] }));
  assert.equal(eventi.at(-1).fine.compatibilita, 0);
});

test('DONE conclude uno streaming valido anche senza segnale testuale', async () => {
  const { eventi } = await confronto(() => new ReadableStream({ start(c) {
    c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ response: riga })}\n\ndata: [DONE]\n\n`)); c.close();
  } }));
  assert.equal(eventi.at(-1).fine.compatibilita, 100);
});

test('il limite di token del modello non viene scambiato per un esame completo', async () => {
  const { eventi } = await confronto(() => new ReadableStream({ start(c) {
    c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify({ response: `${riga}FINE_CONFRONTO|1\n` })}\n\ndata: ${JSON.stringify({ choices: [{ finish_reason: 'length' }] })}\n\n`)); c.close();
  } }));
  assert.ok(eventi.at(-1).errore);
  assert.ok(eventi.every((x) => !x.fine));
});

test('un catalogo temporaneamente indisponibile viene ritentato', async () => {
  // Idraulica non è fra le materie vicine di nessun'altra: il suo catalogo non è ancora in memoria.
  const primo = await confronto(`${riga}FINE_CONFRONTO|1`, 'idraulica', false);
  assert.equal(primo.res.status, 503);
  const secondo = await confronto(`${riga}FINE_CONFRONTO|1`, 'idraulica', true);
  assert.equal(secondo.eventi.at(-1).fine.compatibilita, 100);
});

const flusso = (...eventi) => new ReadableStream({ start(c) {
  for (const e of eventi) c.enqueue(new TextEncoder().encode(`data: ${typeof e === 'string' ? e : JSON.stringify(e)}\n\n`));
  c.close();
} });

test('il riepilogo finale con il testo cumulativo non duplica le richieste', async () => {
  const testo = `${riga}FINE_CONFRONTO|1\n`;
  const { eventi, modelli } = await confronto(() => flusso(
    { choices: [{ delta: { content: testo }, finish_reason: null }] },
    { response: testo, usage: { completion_tokens: 30 } },
    '[DONE]',
  ));
  assert.equal(eventi.at(-1).fine.richieste.length, 1);
  assert.equal(eventi.filter((e) => e.r).length, 1);
  assert.equal(modelli.length, 1);
});

test('stop nel formato response conferma la conclusione del trasporto', async () => {
  const { eventi } = await confronto(() => flusso({ response: riga }, { response: '', finish_reason: 'stop' }));
  assert.equal(eventi.at(-1).fine.compatibilita, 100);
});

test('response.completed conclude anche le risposte nel formato Responses', async () => {
  const { eventi } = await confronto(() => flusso(
    { type: 'response.output_text.delta', delta: riga }, { type: 'response.completed' },
  ));
  assert.equal(eventi.at(-1).fine.compatibilita, 100);
});

test('response.incomplete non pubblica un risultato anche se contiene il segnale testuale', async () => {
  const { eventi, chiamate } = await confronto(() => flusso(
    { type: 'response.output_text.delta', delta: `${riga}FINE_CONFRONTO|1\n` }, { type: 'response.incomplete' },
  ));
  assert.ok(eventi.at(-1).errore);
  assert.ok(eventi.every((e) => !e.fine));
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-rimborso').length, 1);
});

test('un errore dopo la prima riga attiva il secondo modello e sostituisce il tentativo', async () => {
  const { eventi, chiamate, modelli } = await confronto((_modello, _input, n) => n === 1
    ? flusso({ response: riga }, { choices: [{ finish_reason: 'length' }] })
    : { response: '1|E|A1|S1|6|Nuova analisi completa\n2|E|-|-|4|Problema fuori programma\nFINE_CONFRONTO|2' });
  assert.equal(modelli.length, 2);
  assert.notEqual(modelli[0].modello, modelli[1].modello);
  const ripresa = eventi.findIndex((e) => e.ricomincia);
  assert.ok(ripresa > 0);
  const esito = eventi.at(-1).fine;
  assert.equal(esito.compatibilita, 60);
  assert.equal(esito.richieste.length, 2);
  assert.equal(esito.richieste[0].testo, 'Nuova analisi completa');
  assert.equal(eventi.slice(ripresa + 1).filter((e) => e.r).length, 2);
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-conta').length, 1);
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-rimborso').length, 0);
  const salvataggi = chiamate.filter((c) => c.percorso === '/comp-compito-esito');
  assert.equal(salvataggi.length, 1);
  assert.equal(salvataggi[0].dati.richieste, 2);
});

test('un conteggio incoerente viene recuperato senza conservare le righe del primo tentativo', async () => {
  const { eventi, modelli } = await confronto((_modello, _input, n) => ({ response: `${riga}FINE_CONFRONTO|${n === 1 ? 2 : 1}` }));
  assert.equal(modelli.length, 2);
  assert.equal(eventi.filter((e) => e.ricomincia).length, 1);
  assert.equal(eventi.at(-1).fine.richieste.length, 1);
});

test('il fallimento di entrambi i modelli rimborsa una volta e non salva una percentuale', async () => {
  const { eventi, chiamate, modelli } = await confronto(() => flusso({ response: riga }));
  assert.equal(modelli.length, 2);
  assert.ok(eventi.at(-1).errore);
  assert.ok(eventi.every((e) => !e.fine));
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-conta').length, 1);
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-rimborso').length, 1);
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-compito-esito').length, 0);
});

test('il segnale finale non richiede al modello di ricontare i sottopunti', async () => {
  const testo = 'Esercizio 1. a) Integrare per parti. b) Calcolare un secondo integrale.\nEsercizio 2. Calcolare un terzo integrale.';
  const { eventi, modelli } = await confronto('1a|E|A1|S1|-|Primo integrale\n1b|E|A1|S1|-|Secondo integrale\n2|E|A1|S1|-|Terzo integrale\nFINE_CONFRONTO', 'analisi-1', true, testo);
  assert.equal(eventi.at(-1).fine.richieste.length, 3);
  assert.equal(modelli.length, 1);
  assert.doesNotMatch(modelli[0].input.messages[0].content, /FINE_CONFRONTO\|/);
});

test('un esercizio numerato mancante fa recuperare l’analisi, anche con un segnale finale valido', async () => {
  const testo = 'Esercizio 1. Calcolare un integrale.\nEsercizio 2. Calcolare un secondo integrale.';
  const { eventi, modelli, chiamate } = await confronto((_m, _i, n) => ({ response: n === 1 ? `${riga}FINE_CONFRONTO` : `${riga}2|E|A1|S1|-|Secondo integrale\nFINE_CONFRONTO` }), 'analisi-1', true, testo);
  assert.equal(modelli.length, 2);
  assert.equal(eventi.at(-1).fine.richieste.length, 2);
  assert.equal(chiamate.filter((c) => c.percorso === '/comp-compito-esito').length, 1);
});

test('gli esercizi saltati dal modello si richiedono da soli, con il loro testo, e tornano al loro posto', async () => {
  const testo = 'Esercizio 1. Calcolare un integrale.\nEsercizio 2. Calcolare un secondo integrale.\nEsercizio 3. a) Calcolare un limite. b) Studiare una serie.';
  const { eventi, modelli } = await confronto((_m, input, n) => {
    if (n === 1) return { response: `${riga}3a|E|A1|S1|-|Limite\nFINE_CONFRONTO` };
    assert.match(input.messages[1].content, /soltanto gli esercizi 2, 3/);
    assert.doesNotMatch(input.messages[1].content, /Esercizio 1\./);
    return { response: '2|-|E|A1|S1|-|Secondo integrale\n3a|E|A1|S1|-|Limite\n3b|E|A1|S1|-|Serie\nFINE_CONFRONTO' };
  }, 'analisi-1', true, testo);
  assert.equal(modelli.length, 2);
  assert.equal(modelli[0].modello, modelli[1].modello, 'la ripresa usa lo stesso modello');
  assert.ok(eventi.some((e) => e.ricomincia));
  assert.deepEqual(eventi.at(-1).fine.richieste.map((r) => `${r.esercizio}${r.parte || ''}`), ['1', '2', '3a', '3b']);
});

test('sottopunti chiamati con i numeri invece delle lettere non sono sottopunti saltati', async () => {
  const testo = 'Esercizio 1. a) Integrare per parti. b) Calcolare un secondo integrale.\nEsercizio 2. Calcolare un terzo integrale.';
  const { eventi, modelli } = await confronto('1|1|E|A1|S1|-|Primo integrale\n1|2|E|A1|S1|-|Secondo integrale\n2|-|E|A1|S1|-|Terzo integrale\nFINE_CONFRONTO', 'analisi-1', true, testo);
  assert.equal(modelli.length, 1);
  assert.equal(eventi.at(-1).fine.richieste.length, 3);
});

test('righe numerate «2.1» sono sottopunti dell’esercizio 2, non un esercizio diverso', async () => {
  const testo = 'Esercizio 0. 1. Risolvere un integrale. 2. Calcolare un secondo integrale.\nEsercizio 1. Calcolare un terzo integrale.';
  const { eventi, modelli } = await confronto('0.1|E|A1|S1|-|Primo integrale\n0.2|E|A1|S1|-|Secondo integrale\n1|-|E|A1|S1|-|Terzo integrale\nFINE_CONFRONTO', 'analisi-1', true, testo);
  assert.equal(modelli.length, 1);
  assert.deepEqual(eventi.at(-1).fine.richieste.map((r) => `${r.esercizio}${r.parte || ''}`), ['01', '02', '1']);
});

test('un compito con esercizi e punteggi non si rifiuta perché un solo modello lo dice non universitario', async () => {
  const testo = 'Metodi matematici\nEsercizio 1. Calcolare per quali valori di t la serie converge. (6 punti)\nEsercizio 2. Calcolare gli autovalori della matrice. (6 punti)';
  const due = '1|-|E|A1|S1|-|Serie di potenze\n2|-|E|A1|S1|-|Autovalori\nFINE_CONFRONTO';
  const { eventi, modelli } = await confronto((_m, _i, n) => ({ response: n === 1 ? 'NON_UNIVERSITARIO' : due }), 'analisi-1', true, testo);
  assert.equal(modelli.length, 2);
  assert.notEqual(modelli[0].modello, modelli[1].modello);
  assert.equal(eventi.at(-1).fine.richieste.length, 2);
  const rifiuto = await confronto('NON_UNIVERSITARIO', 'analisi-1', true, testo);
  assert.equal(rifiuto.res.status, 422);
});

test('due risposte che saltano un esercizio non producono una percentuale', async () => {
  const testo = 'Esercizio 1. Calcolare un integrale.\nEsercizio 2. Calcolare un secondo integrale.';
  const { eventi } = await confronto(`${riga}FINE_CONFRONTO`, 'analisi-1', true, testo);
  assert.ok(eventi.at(-1).errore);
  assert.ok(eventi.every((e) => !e.fine));
  assert.deepEqual(eventi.at(-1).diagnostica, [{ codice: 'ESERCIZI' }, { codice: 'ESERCIZI' }]);
});

test('un riepilogo cumulativo privo dei consumi non ripete le righe già ricevute', async () => {
  const testo = `${riga}FINE_CONFRONTO\n`;
  const { eventi, modelli } = await confronto(() => flusso({ response: testo }, { response: testo }, '[DONE]'));
  assert.equal(eventi.at(-1).fine.richieste.length, 1);
  assert.equal(eventi.filter((e) => e.r).length, 1);
  assert.equal(modelli.length, 1);
});

test('la diagnostica non espone il contenuto degli errori del fornitore', async () => {
  const { res, eventi } = await confronto(() => { throw new Error('Testo riservato del fornitore con dati personali'); });
  assert.equal(res.status, 502);
  assert.doesNotMatch(JSON.stringify(eventi), /Testo riservato|dati personali/);
  assert.deepEqual(eventi[0].diagnostica, [{ codice: 'MODELLO' }, { codice: 'MODELLO' }]);
});

test('Analisi 2 recupera continuità applicata e disegni con le schede del corso', () => {
  const capitolo = 'funzioni-di-piu-variabili';
  const materiali = [6, 8].map((n) => {
    const corpo = readFileSync(join(radice, 'src/content/svolti/analisi-2', capitolo, n + '.md'), 'utf8');
    return { n, titolo: corpo.match(/^titolo: (.+)$/m)[1], parole: [], ...dettagliScheda(corpo) };
  });
  const catalogo = { argomenti: [{
    slug: capitolo, titolo: 'Funzioni di più variabili', schede: materiali,
    teoria: [{ ancora: 'continuita-due-variabili', titolo: 'Funzione continua', tipo: 'definizione', contenuto: 'Il limite coincide con il valore della funzione.', dimostrazione: false }],
  }] };
  const { codici } = codifica(catalogo, false);
  const documento = [
    'Esercizio 5. Calcolare un integrale.',
    'Esercizio 6. I due insiemi sono (x-1)^2+(y+1)^2 ≤ 4 e (x+1)^2+(y-1)^2 ≤ 4.',
    'Esercizio 7. Disegnare l’intersezione di due domini non specificati.',
  ].join('\n');
  const confronta = (righe) => valutaRichieste('analisi-2', catalogo, codici, righe.map(leggiRiga), null, {}, documento);
  const esito = confronta([
    String.raw`4a|T|A1|T1|p2|Dimostrare che $f(x,y)=\frac{x^4-y^3}{x^2+y^2}$ è continua in $(0,0)$`,
    String.raw`4b|E|-|-|p2|Disegnare l’insieme $D=\{(x,y): \left|x\right|\leq y\leq 2\}$`,
    String.raw`6a|E|-|-|p3|Disegnare $\Omega=\Omega_1\cap\Omega_2$ e la curva $\gamma=\partial\Omega$`,
  ]);
  assert.equal(esito.compatibilita, 100);
  assert.deepEqual(esito.richieste.map((r) => r.scheda?.n), [6, 8, 8]);
  assert.ok(esito.richieste.every((r) => r.tipo === 'esercizio'));
  assert.deepEqual(confronta([
    '4d|T|A1|T1|-|Enunciare e dimostrare il teorema sulla continuità delle funzioni di due variabili',
    '6b|E|-|-|-|Calcolare l’integrale curvilineo lungo il bordo dell’intersezione dei dischi',
    '7a|E|-|-|-|Disegnare l’intersezione dei due domini',
    '7b|E|-|-|-|Dimostrare che f(x,y) è uniformemente continua',
  ]).richieste.map((r) => r.livello), ['argomento', 'nessuno', 'nessuno', 'nessuno']);
});

// ---------- Claude (worker/compatibilita-claude.mjs) ----------
const flussoClaude = (testo, motivo = 'end_turn') => {
  const eventi = [
    { type: 'message_start', message: { usage: { input_tokens: 1000, cache_read_input_tokens: 0 } } },
    ...testo.match(/[\s\S]{1,40}/g).map((t) => ({ type: 'content_block_delta', delta: { type: 'text_delta', text: t } })),
    { type: 'message_delta', delta: { stop_reason: motivo }, usage: { output_tokens: 50 } },
    { type: 'message_stop' },
  ];
  return new Response(eventi.map((e) => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`).join(''), { headers: { 'content-type': 'text/event-stream' } });
};
async function conClaude(rispostaClaude, rispostaGratuita, testoEsame = 'Esercizio 1. Calcolare un integrale per parti.') {
  const richieste = [], gratuiti = [], chiamate = [], attese = [];
  const originale = globalThis.fetch;
  globalThis.fetch = async (url, init) => { richieste.push({ url: String(url), corpo: JSON.parse(init.body) }); return rispostaClaude(richieste.length); };
  try {
    const env = {
      ANTHROPIC_API_KEY: 'chiave-di-prova',
      ASSETS: { fetch: async () => Response.json(cat) },
      AI: { run: async (modello, input) => { gratuiti.push({ modello, input }); return { response: rispostaGratuita }; } },
    };
    const h = {
      aDO: async (_env, percorso, dati) => { chiamate.push({ percorso, dati }); return percorso === '/sg-ia-spesa' ? { giorno: [], mese: [] } : { ok: true, rimasti: 3 }; },
      json: (dati, status = 200, headers) => Response.json(dati, { status, headers }),
      utenteCollegato: async () => null, catalogoDomande: async () => ({}),
    };
    const req = new Request('https://esempio.test/api/compatibilita/confronta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ materia: 'analisi-1', testo: testoEsame }) });
    const res = await gestisciCompatibilita(req, env, { waitUntil: (x) => attese.push(x) }, '/api/compatibilita/confronta', h);
    const corpo = await res.text();
    await Promise.all(attese);
    return { res, richieste, gratuiti, chiamate, eventi: corpo.trim().split('\n').filter(Boolean).map((r) => JSON.parse(r)) };
  } finally { globalThis.fetch = originale; }
}

test('con la chiave di Anthropic il confronto lo fa Claude, con il catalogo in cache e la spesa nel contatore', async () => {
  const { eventi, richieste, gratuiti, chiamate } = await conClaude(() => flussoClaude(`TIPO_DOCUMENTO|ESAME\n${riga}FINE_CONFRONTO`), 'non usato');
  assert.equal(eventi.at(-1).fine.compatibilita, 100);
  assert.equal(gratuiti.length, 0);
  assert.equal(richieste.length, 1);
  assert.equal(richieste[0].url, 'https://api.anthropic.com/v1/messages');
  assert.equal(richieste[0].corpo.model, 'claude-opus-5-5');
  assert.deepEqual(richieste[0].corpo.output_config, { effort: 'high' });
  assert.equal(richieste[0].corpo.stream, true);
  assert.deepEqual(richieste[0].corpo.system[0].cache_control, { type: 'ephemeral' });
  assert.match(richieste[0].corpo.system[0].text, /Catalogo/);
  assert.equal(richieste[0].corpo.messages[0].role, 'user');
  const spesa = chiamate.filter((c) => c.percorso === '/sg-ia-conta');
  assert.equal(spesa.length, 1);
  assert.equal(spesa[0].dati.modello, 'compat:claude-opus-5-5');
  assert.equal(spesa[0].dati.tout, 50);
});

test('se Claude dà errore si passa al modello successivo, fino ai modelli gratuiti', async () => {
  const { eventi, richieste, gratuiti } = await conClaude(() => new Response('sovraccarico', { status: 529 }), `${riga}FINE_CONFRONTO`);
  assert.equal(eventi.at(-1).fine.compatibilita, 100);
  assert.deepEqual(richieste.map((r) => r.corpo.model), ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5']);
  assert.equal(gratuiti.length, 1);
});

test('una risposta di Claude tagliata dal limite dei token non produce un risultato parziale', async () => {
  const { eventi, gratuiti } = await conClaude(() => flussoClaude(riga, 'max_tokens'), `${riga}FINE_CONFRONTO`);
  assert.equal(eventi.at(-1).fine.compatibilita, 100);
  assert.equal(gratuiti.length, 1, 'il risultato viene dal modello di riserva');
});
