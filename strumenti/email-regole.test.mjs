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
writeFileSync(entry, ['email-regole', 'promemoria', 'saluto-iscritti', 'avvisi-lega', 'offerta-nuovi-iscritti'].map((m) => `export * from ${JSON.stringify(join(root, 'worker', m + '.mjs'))};`).join('\n'));
execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { chiaviTesti, testoOriginale, controllaTesto, giorniStudio, prossimoOrario, inOrario, riempi, componiPromemoria, componiSaluto, componiAvvisoLega, componiOfferta24h } = await import(pathToFileURL(bundle));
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

test('frequenza di partenza: 35 email in 56 giorni, con le pause', () => {
  const g = giorniStudio({ primo: 'pausa', poi: 'alterni', fino: '56' });
  assert.equal(g.length, 35);
  assert.deepEqual(g.slice(0, 12), [1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16]);
  assert.deepEqual(g.slice(-3), [52, 54, 56]);
  assert.equal(giorniStudio({ primo: 'giorno', poi: 'alterni', fino: '30' }).length, 30);
  assert.deepEqual(giorniStudio({ primo: 'nessuna', poi: 'nessuna', fino: '90' }), []);
});

test('orario italiano, anche oltre la mezzanotte', () => {
  const sera = Date.parse('2026-12-27T20:30:00Z'); // 21:30 in Italia
  assert.equal(inOrario('8-21', sera), false);
  assert.equal(inOrario('sempre', sera), true);
  assert.equal(new Date(prossimoOrario('9-13', sera)).toISOString(), '2026-12-28T08:00:00.000Z');
  assert.equal(prossimoOrario('8-21', sera - 3600000), sera - 3600000);
});

test('senza nome cadono anche le virgole', () => {
  assert.equal(riempi('Ciao {nome},', {}), 'Ciao,');
  assert.equal(riempi('{nome}, il {sconto} oggi', { sconto: '30%' }), 'Il 30% oggi');
  assert.equal(riempi('{nome}, ¿diez minutos hoy?', {}), '¿Diez minutos hoy?');
});
