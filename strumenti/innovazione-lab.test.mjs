import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { Script } from 'node:vm';
import { existsSync, readFileSync } from 'node:fs';
import { laboratorio, istruzioniLab } from '../worker/innovazione-lab.mjs';

const sofia = {titolo:'Barra di ricerca e freccia che seguono chi legge',agente:'Sofia'};
const quiz = {tipo:'quiz',titolo:'Derivate',prima:'Calcolo della derivata',dopo:'Quanto vale f′(2) se f(x) = x²?',voci:['2','4','8'],corretta:1,esito:'f′(x) = 2x.'};
const script = html => html.match(/<script>([\s\S]*?)<\/script>/)[1];

test('La proposta di Sofia usa un prototipo specifico, con ritorno alla materia distinto da Torna su',()=>{
  const {tipo,nomeFile,html,sorgente,verifiche} = laboratorio(sofia, {tipo:'scheda'});
  assert.equal(tipo,'ricerca');
  assert.equal(nomeFile,'ricerca-capitolo.patch');
  for(const id of ['indietro','su','percorso','cerca','conta','meta','prec','succ','indice','ritorno'])assert.ok(html.includes('id="'+id+'"'));
  assert.ok(html.includes('Cerca «tangente»'));
  assert.ok(verifiche.every(v => v.ok === true));
  assert.match(sorgente,/^diff --git a\/src\/components\/NavigazioneStudio\.astro/);
  assert.match(sorgente,/^\+ +position: sticky;/m);
  assert.doesNotMatch(sorgente,/^\+.*(?:<script|onload|fetch\(|https?:)/m);
  assert.ok(istruzioniLab.length<1400);
});

// Nel repository completo viene confrontato ogni contesto col vero componente, senza scrivere file.
test('Tutti gli hunk della patch sono coerenti e riproducibili sul componente corrente se presente',()=>{
  const base = new URL('../src/components/NavigazioneStudio.astro',import.meta.url);
  const originale = existsSync(base) ? readFileSync(base,'utf8').replace(/\r/g,'').split('\n') : null;
  const righe=laboratorio(sofia).sorgente.trimEnd().split('\n').slice(3);
  let numero=0;
  while(righe.length){
    const [,inizio,n,,m]=righe.shift().match(/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@$/);
    const prima=[],dopo=[];
    while(righe.length && !righe[0].startsWith('@@')){
      const r=righe.shift();
      if(r[0]!=='+')prima.push(r.slice(1));
      if(r[0]!=='-')dopo.push(r.slice(1));
    }
    assert.equal(prima.length,+n);assert.equal(dopo.length,+m);
    if(originale)assert.deepEqual(originale.slice(+inizio-1,+inizio-1 + +n),prima);
    numero++;
  }
  assert.equal(numero,3);
});

test('Il programma è sempre identico, valido, autorizzato dalla CSP e privo di rete',()=>{
  const fisso=script(laboratorio(sofia).html);
  const hash=createHash('sha256').update(fisso).digest('base64');
  new Script(fisso);
  for(const s of [quiz,{tipo:'fondo'},{tipo:'percorso',voci:['a','b']},{tipo:'scheda',dopo:'testo',esito:'prova'},{tipo:'ricerca'}]){
    const r=laboratorio({},JSON.stringify(s));
    assert.equal(r.tipo,s.tipo);assert.ok(r.verifiche.every(v=>v.ok));
    assert.equal(script(r.html),fisso);
    assert.ok(r.html.includes("script-src 'sha256-"+hash+"'"));
    assert.match(r.html,/default-src 'none'.*connect-src 'none'.*form-action 'none'/);
    assert.doesNotMatch(fisso,/(?:fetch\(|XMLHttpRequest|sendBeacon|localStorage|eval\(|new Function|innerHTML)/);
    if(s.tipo!=='ricerca')assert.equal(r.sorgente,r.html);
  }
});

test('I testi ricevuti restano solo testo, anche nei titoli, nelle risposte e negli errori',()=>{
  const pericolo = '</title><script>window.test=1</script><img src=x onerror=alert(1)>';
  const opzioni = {...quiz,titolo:pericolo,prima:pericolo,dopo:pericolo,esito:pericolo,voci:[pericolo,'4'],html:'EXTRA_DA_IGNORARE'};
  const r=laboratorio({id:'../../file',titolo:pericolo},opzioni);
  assert.equal(r.nomeFile,'prototipo-quiz.html');assert.equal(r.tipo,'quiz');
  assert.equal(r.html.match(/<script>/g).length,1);
  assert.doesNotMatch(r.html,/<img|EXTRA_DA_IGNORARE|<script>window.test/);
  assert.match(r.html,/&lt;script&gt;/);
  assert.equal(script(r.html),script(laboratorio(sofia).html));
  assert.ok(r.verifiche.every(c=>c.ok));
});

test('Spec incompleta o invalida non inventa un esercizio verificato',()=>{
  for (const spec of [null,'{...',' '.repeat(13000),[],{tipo:'constructor'}, {...quiz,corretta:6},{...quiz,voci:['4','4']},{tipo:'percorso',voci:['1']}]) {
    const r=laboratorio(null,spec);
    assert.equal(r.tipo,'scheda');assert.match(r.html,/Bozza da completare/);
    assert.ok(!r.verifiche.at(-1).ok);assert.doesNotMatch(r.html,/type="radio"/);
  }
});

test('La prova del quiz è realmente interattiva e comunica al genitore solo le misure',()=>{
  const {html}=laboratorio({},quiz);
  const el=()=>({hidden:false,offsetHeight:30,classList:{toggle(){}},setAttribute(){},getBoundingClientRect:()=>({top:0})});
  const nodi=Object.fromEntries(['quadro','pagina','guida','azione','reset','esito','spiegazione','valutazione'].map(k=>[k,el()]));
  nodi.pagina.clientHeight=500;nodi.esito.hidden=true;
  const voci=quiz.voci.map((v,i)=>({type:'radio',checked:false,hasAttribute:k=>k==='data-esatta'&&i===quiz.corretta}));
  const messaggi=[];
  const doc={getElementById:k=>nodi[k],querySelectorAll:s=>s==='input[name=voce]'?voci:s==='button,a,input'?[...voci,nodi.azione]:[],
    documentElement:{scrollWidth:360},body:{innerText:'riservato'}};
  new Script(script(html)).runInNewContext({document:doc,window:{addEventListener(){}},parent:{postMessage:v=>messaggi.push(v)},
    innerWidth:360,requestAnimationFrame:f=>f(),setTimeout:f=>f(),clearTimeout(){}},{timeout:1000});
  assert.equal(messaggi[0].tipo,'inn-verifica');
  assert.deepEqual(Object.keys(messaggi[0]).sort(),['azioni','corpo','larghezza','overflow','tipo']);
  assert.ok(!JSON.stringify(messaggi).includes('riservato'));
  nodi.azione.onclick();assert.match(nodi.valutazione.textContent,/Scegli/);
  voci[0].checked=true;voci[0].onchange();nodi.azione.onclick();assert.match(nodi.valutazione.textContent,/rivedere/);
  voci[0].checked=false;voci[1].checked=true;voci[1].onchange();nodi.azione.onclick();assert.match(nodi.valutazione.textContent,/corretta/);
});

