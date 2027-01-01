// Prove di worker/email-regole.mjs: i testi mostrati in dashboard sono quelli che partono davvero.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'email-regole-'));
const entry = join(tmp, 'entry.mjs'), bundle = join(tmp, 'bundle.mjs');
writeFileSync(entry, ['email-regole', 'promemoria', 'saluto-iscritti', 'avvisi-lega', 'offerta-nuovi-iscritti', 'auguri'].map((m) => `export * from ${JSON.stringify(join(root, 'worker', m + '.mjs'))};`).join('\n'));
execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { chiaviTesti, testoOriginale, controllaTesto, giorniStudio, prossimoOrario, inOrario, giorniSpentiPrima, pausaMassima, leggiRegole, salvaRegole, MESSAGGI, strumentiRegole, riempi, componiPromemoria, componiSaluto, componiAvvisoLega, componiOfferta24h, componiAuguri, paragrafi, pasqua, festaDiOggi, FESTE } = await import(pathToFileURL(bundle));
after(() => rmSync(tmp, { recursive: true, force: true }));

test('ogni testo originale è valido e, salvato uguale, dà la stessa email', () => {
  const chiavi = chiaviTesti();
  assert.equal(chiavi.filter((k) => /^studio\/it\/\d/.test(k)).length, 63);
  for (const k of chiavi) {
    const o = testoOriginale(k), c = controllaTesto(k, o.oggetto, o.testo), testi = { [k]: o };
    assert.equal(c.originale, true, k);
    const [tipo, lingua, fase, n] = k.split('/');
    for (const nome of ['Andrea', '']) {
      const u = { nome, lingua, email: 'xk7@esempio.test' };
      const con = (t) => {
        if (tipo === 'saluto') return componiSaluto(u, 'L', t.saluto).text;
        if (tipo === 'auguri') return componiAuguri(u, { festa: fase, anno: 2027 }, 'L', t, { paragrafi, riempi }).text;
        if (tipo === 'lega') return componiAvvisoLega({ ...u, lega: 2, da: 1, a: 4 }, 'L', t).text;
        if (tipo === 'lega-ora') return componiAvvisoLega({ ...u, lega: 2, a: 4 }, 'L', t).text;
        if (tipo === 'offerta') return componiOfferta24h(u, { percentuale: 20, scade: 1798400000000, link: 'K', disattiva: 'L', testi: t }).text;
        return componiPromemoria({ ...u, exp: 0, materia: 'analisi-1', argomento: 'limiti', giorni: 1000 }, {}, 'L',
          { testi: t, ...(fase === 'ultima' ? {} : { scelta: { fase: Number(fase), n: Number(n) } }) }).testo;
      };
      // Nella lega e nell'offerta il titolo fisso lascia il posto all'oggetto quando il testo è modificato.
      const corpo = (x) => (['lega', 'offerta'].includes(tipo) ? x.split('\n\n').slice(2).join('\n\n') : x);
      assert.equal(corpo(con(testi)), corpo(con({})), k);
      assert.doesNotMatch(con(testi), /[{}]|undefined|\bnull\b/, k);
    }
  }
});

// Archivio minimo: una riga di email_config per tipo.
function archivio(salvate = {}, env = {}) {
  const righe = new Map(Object.entries(salvate).map(([t, r]) => ['regole/' + t, JSON.stringify(r)]));
  return { env, riga: (q, k) => (righe.has(k) ? { valore: righe.get(k) } : undefined), sql: { exec: (q, k, v) => righe.set(k, v) }, righe };
}
const giorni = (ar) => giorniStudio(leggiRegole(ar, 'studio'));
const TUTTI = [1, 2, 3, 4, 5, 6, 7];

test('frequenza di partenza: 35 email in 56 giorni, con le pause', () => {
  const g = giorni(archivio());
  assert.equal(g.length, 35);
  assert.deepEqual(g.slice(0, 12), [1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16]);
  assert.deepEqual(g.slice(-3), [52, 54, 56]);
});

test('le regole salvate con i vecchi menu danno gli stessi giorni', () => {
  const PASSI = { giorno: () => true, pausa: (g) => g % 7 !== 3 && g % 7 !== 0, alterni: (g) => g % 2 === 0, tre: (g) => g % 3 === 0, settimana: (g) => g % 7 === 0, nessuna: () => false };
  for (const primo of Object.keys(PASSI)) for (const poi of ['giorno', 'alterni', 'tre', 'nessuna']) for (const fino of [30, 56, 90]) {
    const prima = Array.from({ length: fino }, (_, i) => i + 1).filter((g) => PASSI[g <= 30 ? primo : poi](g));
    assert.deepEqual(giorni(archivio({ studio: { primo, poi, fino: String(fino) } })), prima, [primo, poi, fino].join());
  }
  // Solo la prima regola cambiata dalla tabella: le altre erano quelle di partenza.
  assert.deepEqual(leggiRegole(archivio({ studio: { primo: 'tre' } }), 'studio'), { fasce: [{ dal: 1, al: 30, n: 1, m: 3 }, { dal: 31, al: 56, n: 1, m: 2 }], giorni: TUTTI, dalle: 8, alle: 21 });
  assert.deepEqual(leggiRegole(archivio({ lega: { massimo: 'due' } }), 'lega'), { n: 2, m: 7, posizioni: 1, giorni: TUTTI, dalle: 0, alle: 24 });
  assert.deepEqual(leggiRegole(archivio({ saluto: { attesa: '72', oraria: '50', orario: '17-21' } }), 'saluto'), { attesa: 3, unita: 'giorni', oraria: 50, giorni: TUTTI, dalle: 17, alle: 21 });
  assert.equal(leggiRegole(archivio({ offerta: { sconto: '15' } }), 'offerta').sconto, 15);
  assert.equal(leggiRegole(archivio({}, { SALUTI_ORA: '40' }), 'saluto').oraria, 40);
});

test('si salvano numeri liberi, si rifiutano quelli impossibili', () => {
  const ar = archivio({ studio: { primo: 'tre' } });
  const fasce = [{ dal: 2, al: 10, n: 3, m: 4 }, { dal: 40, al: 200, n: 1, m: 30 }];
  assert.deepEqual(salvaRegole(ar, 'studio', { fasce, giorni: [5, 1] }).regole, { fasce, giorni: [1, 5], dalle: 8, alle: 21 });
  assert.deepEqual(leggiRegole(ar, 'studio').fasce, fasce);
  for (const [tipo, r] of [
    ['studio', { fasce: [] }], ['studio', { fasce: [{ dal: 1, al: 10, n: 8, m: 7 }] }], ['studio', { fasce: [{ dal: 9, al: 3, n: 1, m: 1 }] }],
    ['studio', { fasce: [{ dal: 1, al: 10, n: 1, m: 1 }, { dal: 10, al: 20, n: 1, m: 1 }] }], ['studio', { fasce: [{ dal: 1, al: 366, n: 1, m: 1 }] }],
    ['studio', { giorni: [] }], ['studio', { giorni: [1, 1] }], ['studio', { dalle: 9, alle: 9 }], ['studio', { dalle: 8.5 }], ['studio', { fasce: [{ dal: '1', al: 10, n: 1, m: 1 }] }],
    ['saluto', { attesa: 73 }], ['saluto', { attesa: 31, unita: 'giorni' }], ['saluto', { oraria: 101 }], ['lega', { n: 0 }], ['lega', { posizioni: null }], ['offerta', { sconto: 51 }], ['toString', {}],
  ]) assert.ok(salvaRegole(ar, tipo, r).errore, tipo + JSON.stringify(r));
  assert.deepEqual(leggiRegole(ar, 'studio').fasce, fasce);
  for (const [tipo, m] of Object.entries(MESSAGGI)) assert.equal(strumentiRegole().problema(tipo, m.partenza), '', tipo);
});

test('la funzione che la dashboard inserisce nella pagina è completa da sola', () => {
  const R = new Function('return (' + strumentiRegole.toString() + ')')()();
  assert.equal(R.riassunto('studio', MESSAGGI.studio.partenza), '35 email in 56 giorni di assenza');
  assert.equal(R.riassunto('lega', { n: 2, m: 7, posizioni: 3 }), 'Al massimo 2 ogni 7 giorni, se scende di almeno 3 posizioni');
  assert.equal(R.orario({ giorni: [1, 3], dalle: 9, alle: 13 }), 'lun, mer, dalle 9 alle 13');
});

test('giorni e ore italiani, anche oltre la mezzanotte', () => {
  const sera = Date.parse('2026-12-27T20:30:00Z'); // domenica, 21:30 in Italia
  const r = (dalle, alle, g = TUTTI) => ({ giorni: g, dalle, alle });
  assert.equal(inOrario(r(8, 21), sera), false);
  assert.equal(inOrario(r(0, 24), sera), true);
  assert.equal(inOrario(r(0, 24, [1, 2, 3, 4, 5, 6]), sera), false);
  assert.equal(new Date(prossimoOrario(r(9, 13), sera)).toISOString(), '2026-12-28T08:00:00.000Z');
  assert.equal(new Date(prossimoOrario(r(9, 13, [6]), sera)).toISOString(), '2027-01-02T08:00:00.000Z');
  assert.equal(prossimoOrario(r(8, 21), sera - 3600000), sera - 3600000);
  const lunedi = sera + 12 * 3600000;
  assert.equal(giorniSpentiPrima(r(0, 24, [1, 2, 3, 4, 5]), lunedi), 2);
  assert.equal(giorniSpentiPrima(r(0, 24, [1]), lunedi), 6);
  assert.equal(giorniSpentiPrima(r(0, 24), lunedi), 0);
  assert.equal(pausaMassima(r(0, 24, [1])), 6);
  assert.equal(pausaMassima(r(0, 24, [1, 2, 3, 4, 5])), 2);
  assert.equal(pausaMassima(r(0, 24)), 0);
});

test('senza nome cadono anche le virgole', () => {
  assert.equal(riempi('Ciao {nome},', {}), 'Ciao,');
  assert.equal(riempi('{nome}, il {sconto} oggi', { sconto: '30%' }), 'Il 30% oggi');
  assert.equal(riempi('{nome}, ¿diez minutos hoy?', {}), '¿Diez minutos hoy?');
});

test('calendario delle feste, Pasqua compresa', () => {
  assert.deepEqual([2024, 2025, 2026, 2027, 2028, 2030].map(pasqua), [[3, 31], [4, 20], [4, 5], [3, 28], [4, 16], [4, 21]]);
  assert.equal(festaDiOggi(Date.parse('2026-12-31T23:30:00Z')).chiave, '2027/capodanno'); // in Italia è già il 1º gennaio
  assert.equal(festaDiOggi(Date.parse('2027-08-15T22:30:00Z')), null);
  assert.deepEqual(strumentiRegole().feste.map(([id]) => id), FESTE);
});
