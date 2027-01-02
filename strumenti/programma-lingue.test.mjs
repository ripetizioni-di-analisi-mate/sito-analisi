// Sul sito costruito oppure su una selezione di materie con le cinque lingue.
// Il controllo degli eserciziari è facoltativo per consentire traduzioni in corso.
// Esempio: DIST_CORSI=dist VERIFICA_ESERCIZIARI=1 node --test strumenti/programma-lingue.test.mjs
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { BOCCONI } from '../src/data/bocconi.mjs';
import { conAccount } from '../src/data/con-account.mjs';
import { MATERIE_ES_COMPLETE } from '../src/data/materiali-es.mjs';
import { STUDIO_GUIDATO } from '../src/data/studio-guidato.mjs';
import { TOLC } from '../src/data/tolc.mjs';

const dist = process.env.DIST_CORSI || 'dist';
const verificaEserciziari = process.env.VERIFICA_ESERCIZIARI === '1';
const lingue = ['it', 'en', 'es', 'de', 'fr'];
const percorso = (l, m) => join(dist, l === 'it' ? '' : l, m + '.html');
const materie = MATERIE_ES_COMPLETE.filter((m) => lingue.some((l) => existsSync(percorso(l, m))));

test('ogni programma offre le stesse azioni di studio in tutte le lingue', {
  skip: !process.env.DIST_CORSI && !materie.length,
}, async (t) => {
  assert.ok(materie.length, 'Nessuna pagina di materia trovata');
  for (const m of materie) {
    await t.test(m, () => {
      let italiano;
      for (const lingua of lingue) {
        const path = percorso(lingua, m);
        const pref = lingua === 'it' ? '' : '/' + lingua;
        const html = readFileSync(path, 'utf8');
        const corpo = html.split(`data-programma-materia="${m}"`)[1]?.split('</main>')[0];
        const programma = corpo?.split('class="pm-perc"')[1]?.split('</ol>')[0];
        assert.ok(programma, path);
        const link = [...corpo.split('class="pm-dopo"')[0].matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>/g)];
        const percorsi = link.map((a) => a[1]);
        const corso = pref + '/' + m;
        assert.equal(percorsi.includes(`${pref}/studio-guidato/${m}`), Object.hasOwn(STUDIO_GUIDATO, m), path);
        const oggi = link.find((a) => a[1] === corso + '/ripasso-di-oggi/domande');
        assert.match(oggi?.[0] ?? '', /solo-collegati/, path);
        assert.doesNotMatch(oggi[0], /\bhidden\b/, path);
        assert.ok(corpo.includes('data-pm-ripasso'), path);
        if (m === BOCCONI.slug) {
          for (const id of ['diagnostico', 'simulazioni']) assert.ok(percorsi.includes(corso + '/simulazione#' + id), path);
        } else {
          assert.ok(percorsi.includes(corso + '/simulazione'), path);
        }
        if (Object.hasOwn(TOLC, m)) {
          const nota = corpo.match(/<aside class="nota-tolc"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
          assert.ok(nota?.includes(`href="${corso}/simulazione"`), path);
          assert.equal((nota.match(/<dt\b/g) || []).length, TOLC[m].sezioni.length, path);
          assert.ok(nota.includes(TOLC[m].fonte), path);
          assert.doesNotMatch(nota, /undefined/, path);
        }
        if (conAccount(m)) {
          assert.ok(corpo.includes('class="riquadro-stato"'), path);
          assert.ok(corpo.replaceAll('&amp;', '&').includes(pref + '/accedi?nuovo=1&dopo=' + encodeURIComponent(corso)), path);
        }
        const studi = [...programma.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*data-voce="([^"]+)"/g)]
          .filter(([, , voce]) => verificaEserciziari || voce !== 'eserciziario')
          .map(([, url, voce]) => {
            assert.ok(url.startsWith(corso + '/'), path + ' → ' + url);
            return [voce, url.slice(pref.length)];
          });
        assert.ok(studi.length, path);
        italiano ??= studi;
        assert.deepEqual(studi, italiano, path);
      }
    });
  }
});
