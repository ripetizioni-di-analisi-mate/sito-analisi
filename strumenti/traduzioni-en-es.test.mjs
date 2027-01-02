// Verifiche locali sugli originali, prima della build. Non richiedono credenziali.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { TOLC } from '../src/data/tolc.mjs';
import { gestisciTolcI } from '../worker/tolc-i.mjs';
import { DATI_ES } from '../worker/studio-guidato-es.mjs';
import { DATI_EN } from '../worker/studio-guidato-en.mjs';
import classi from '../src/data/studio-guidato-livelli.json' with { type: 'json' };
import errori from '../src/data/studio-guidato-errori.json' with { type: 'json' };
import rimandi from '../src/data/studio-guidato-rimandi.json' with { type: 'json' };

const leggi = (file) => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8');
// MCD e mcm hanno le sigle GCD e LCM in inglese, e i decimali hanno il punto. Manteniamo il confronto esatto degli operandi.
const matematica = (s, lingua = 'it') => [...s.matchAll(/\$\$[\s\S]*?\$\$|\$[^$\n]+?\$/g)].map((x) => {
  const formula = x[0].replace(/\\text\{[^{}]*\}/g, 'TEXT');
  return lingua === 'en' ? formula.replaceAll('\\mathrm{GCD}', '\\mathrm{MCD}').replaceAll('\\mathrm{LCM}', '\\mathrm{mcm}').replace(/(\d)\.(?=\d)/g, '$1{,}') : formula;
});
const sezioni = (s) => [...s.matchAll(/^(?:#{2,4} |::+[a-z]*|[-+] |\||\$\$|<\/?div)/gm)].map((x) => x[0]);
const opzioni = (s) => [...s.matchAll(/^- (?:[A-E]\) )?(.+)$/gm)].map((x) => x[1].trim());
const lettere = (s) => [...s.matchAll(/^(?:Risposta|Answer|Respuesta) ([A-E])/gm)].map((x) => x[1]);
const ancore = (s) => [...s.matchAll(/\{#([^ ]+)/g)].map((x) => x[1]);
for (const lingua of ['en', 'es']) {
  test(lingua + ' · schede, quiz, formule e guide dell’eserciziario', () => {
    for (const radice of ['teoria/tolc-e', 'svolti/tolc-e', 'dafare/tolc-e', 'domande/tolc-e', 'eserciziario']) {
      const tutti = readdirSync(new URL('../src/content/' + radice, import.meta.url), { recursive: true }).filter((p) => p.endsWith('.md'));
      assert.ok(tutti.length);
      for (const f of tutti) {
        const path = radice + '/' + f;
        const it = parseFrontmatter(leggi('content/' + path));
        const loc = parseFrontmatter(leggi('content-' + lingua + '/' + path));
        const a = it.content, b = loc.content;
        assert.deepEqual(matematica(b, lingua), matematica(a), path);
        assert.deepEqual(sezioni(b), sezioni(a), path);
        assert.deepEqual(ancore(b), ancore(a), path);
        for (const k of ['teoria', 'gratis', 'corretta']) assert.deepEqual(loc.frontmatter[k], it.frontmatter[k], path);
        for (const k of ['titolo', 'sommario']) if (it.frontmatter[k]) assert.ok(loc.frontmatter[k]?.trim(), path);
        assert.equal(loc.frontmatter.parole?.length, it.frontmatter.parole?.length, path);
        assert.ok((loc.frontmatter.parole ?? []).every((x) => typeof x === 'string'), path);
        if (radice === 'domande/tolc-e' || radice === 'dafare/tolc-e') {
          assert.equal(opzioni(b).length, 5, path);
          assert.doesNotMatch(b, /^- (?:[-+*] |[0-9]+[.)] )/m, path);
          assert.equal(new Set(opzioni(b)).size, 5, path);
          if (f.startsWith('inglese/')) assert.deepEqual(opzioni(a), opzioni(b), path);
          if (radice === 'domande/tolc-e') assert.match(b, lingua === 'en' ? /^## Explanation$/m : /^## Explicación$/m, path);
          else {
            assert.deepEqual(lettere(b), lettere(a), path);
            // Una lettera corretta non basta se il testo della soluzione è stato tradotto a parte.
            const risposta = b.match(/^(?:Answer|Respuesta) ([A-E]): (.+)$/m);
            assert.ok(risposta, path);
            const scelta = opzioni(b)['ABCDE'.indexOf(risposta[1])];
            const normalizza = (testo) => testo.trim().replace(/\.$/, '');
            assert.equal(normalizza(risposta[2]), normalizza(scelta), path);
          }
        }
      }
    }
  });
  test(lingua + ' · abilità, errori tipici e materiali dello Studio guidato', () => {
    const dati = lingua === 'en' ? DATI_EN : DATI_ES;
    for (const [k, ab] of Object.entries(classi.abilita)) {
      assert.equal(dati.abilita[k]?.length, ab.length, k);
      assert.equal(dati.rimandi[k]?.length, rimandi[k].length, k);
      for (const [i, voce] of dati.rimandi[k].entries()) {
        assert.ok(voce.t.every((v) => v.id && v.titolo), k);
        assert.deepEqual(voce.s.map((v) => v.n), rimandi[k][i].s.map((v) => v.n), k);
        assert.deepEqual(voce.b, rimandi[k][i].b, k);
      }
    }
    for (const [k, gruppo] of Object.entries(errori.errori)) {
      for (const x of gruppo) assert.ok(dati.errori[k]?.some((e) => e.id === x.id && e.nome && e.fatto), k + '/' + x.id);
    }
  });
  for (const [materia, conf] of Object.entries(TOLC)) {
    test(lingua + ' · prova completa, cambio lingua e correzione di ' + materia, async () => {
      const argomenti = {};
      for (const a of conf.sezioni.flatMap((x) => x.argomenti)) {
        const base = 'content-' + lingua + '/domande/' + materia + '/' + a;
        argomenti[a] = readdirSync(new URL('../src/' + base, import.meta.url)).filter((f) => f.endsWith('.md')).map((f) => {
          const { frontmatter, content } = parseFrontmatter(leggi(base + '/' + f));
          const [testo, spiegazione] = content.split(/^## .+$/m);
          return { id: a + '/' + parseInt(f), testo, scelte: opzioni(testo), corretta: frontmatter.corretta, spiegazione };
        });
      }
      const h = {
        json: (body, status) => ({ body, status }), utenteCollegato: async () => null,
        domandeDi: async (_env, m, l) => { assert.equal(m, materia); return l === lingua ? { argomenti } : { argomenti: {} }; },
        firmaToken: async (_env, d) => JSON.stringify(d), leggiToken: async (_env, token) => JSON.parse(token),
      };
      const api = (path, body) => gestisciTolcI({ method: 'POST', json: async () => ({ lingua, ...body }) }, { VENDITA: '0' }, '/api/' + materia + '/' + path, h);
      const { body, status } = await api('inizia', { inglese: true });
      assert.equal(status, 200);
      assert.deepEqual(body.sezioni.map((x) => x.domande.length), conf.sezioni.map((x) => x.numero));
      assert.ok(body.sezioni.every((x) => x.domande.every((q) => !('corretta' in q) && !('spiegazione' in q))));
      const risposte = body.sezioni.map((x) => x.domande.map((q) => argomenti[q.id.split('/')[0]].find((d) => d.id === q.id).corretta - 1));
      assert.equal((await api('correggi', { token: body.token, risposte, lingua: 'it' })).status, 400);
      const result = await api('correggi', { token: body.token, risposte });
      assert.equal(result.status, 200);
      assert.equal(result.body.tiec?.corrette ?? result.body.punti, conf.quesiti);
      assert.ok(result.body.sezioni.every((x) => x.esiti.every((q) => q.spiegazione?.trim())));
    });
  }
}
