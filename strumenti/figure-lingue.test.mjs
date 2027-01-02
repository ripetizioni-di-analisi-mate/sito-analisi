import assert from 'node:assert/strict';
import test from 'node:test';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkDirective from 'remark-directive';
import remarkBlocchi from '../src/plugins/remark-blocchi.mjs';
import { etichettaFr, legendaFr } from '../src/plugins/figure-fr.mjs';
import { cursore } from '../src/plugins/cursore.mjs';
import { TIPI } from '../src/plugins/cursori-tipi.mjs';
import { simboli } from '../src/plugins/simboli.mjs';
import { CURVE, SIMBOLI, NOME_SIMBOLO, lettureSimboli } from '../src/plugins/simboli-tipi.mjs';

test('La cartella del contenuto seleziona il francese nelle figure e nelle legende', async () => {
  const processore = await createMarkdownProcessor({ remarkPlugins: [remarkDirective, remarkBlocchi] });
  const fileURL = new URL('file:///src/content-fr/teoria/statistica/prova.md');
  const md = [
    '::figura{tipo="opzione" celle="lettera:R"}',
    '::venn{tipo="due" nomi="studenti,laureati"}',
    '::grafico{nomi="età,quota" etichette="1,1,forza (N)"}',
    '::schema{nodi="A,0,0;B,6,0" aste="A-B" etichette="1,2,acqua"}',
    '::cursore{tipo="secante" valore=0}',
    '::simboli{curva="retta" simbolo=">"}',
  ].join('\n\n');
  const { code } = await processore.render(md, { fileURL });
  for (const texte of ['Figure', 'Diagramme de Venn', 'étudiants', 'diplômés', 'âge', 'part', 'force (N)',
    'Schéma de la structure', 'eau', 'taux d’accroissement', 'non défini pour h = 0', 'Courbe',
    'Symbole', 'les points situés au-dessus de la droite']) assert.ok(code.includes(texte), texte);
  assert.doesNotMatch(code, /undefined|NaN|katex-error/);
  assert.equal(etichettaFr('v_1'), 'v_1');
  assert.equal(legendaFr(String.raw`v_1+\mathrm{stato\ iniziale}`), String.raw`v_1+\text{état initial}`);
});

test('Il cursore conserva lingua e valori delle figure, anche nel punto di cambio', () => {
  for (const [tipo, t] of Object.entries(TIPI)) {
    const p = t.predefiniti;
    const html = cursore({ tipo, francese: true });
    assert.match(html, /&quot;fr&quot;:true/);
    assert.doesNotMatch(html, /undefined|NaN|katex-error/);
    for (const v of [p.min, p.valore, p.max]) {
      const fr = t.valori(p, v, false, false, false, true);
      const it = t.valori(p, v, false);
      for (const [k, n] of Object.entries(it)) {
        if (k !== 'testo' && k !== 'curva') assert.equal(fr[k], n, tipo + '.' + k);
      }
    }
  }
  const sezione = TIPI['sezione-orizzontale'];
  const curva = (v) => sezione.valori(sezione.predefiniti, v, false, false, false, true).curva;
  assert.equal(curva(0.5), 'parabole');
  assert.equal(curva(2.5), 'droite');
  const secante = TIPI.secante;
  assert.match(secante.valori(secante.predefiniti, 0, false, false, false, true).testo, /non défini/);
  assert.match(secante.legenda(secante.predefiniti, false, false, true), /sécante/);
});

test('Le sette curve e i sei simboli hanno la stessa lettura francese all’apertura e al cambio di selezione', () => {
  for (const [k, c] of CURVE.entries()) {
    for (const s of SIMBOLI) {
      const html = simboli({ francese: true, curva: c.id, simbolo: s });
      const { regione, frontiera } = lettureSimboli(k, s, false, false, false, true);
      assert.match(html, /&quot;fr&quot;:true/);
      assert.ok(html.includes('>' + c.fr + '</button>'));
      assert.ok(html.includes('aria-label="' + NOME_SIMBOLO.fr[s] + '"'));
      assert.ok(html.includes(regione) && html.includes(frontiera));
      assert.ok(frontiera.includes(['=', '<=', '>='].includes(s) ? 'trait plein' : 'pointillés'));
      assert.doesNotMatch(html, /undefined|NaN|katex-error/);
    }
  }
});
