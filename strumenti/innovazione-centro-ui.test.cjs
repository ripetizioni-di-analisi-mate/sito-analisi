// Prove del pannello 2.0. I test usano un DOM minimo, dati fittizi e nessuna rete.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const admin=fs.readFileSync('worker/admin.mjs','utf8');
const lib=fs.readFileSync('worker/innovazione.mjs','utf8');
function parte(file,da,a) {
  const i=file.indexOf(da),j=file.indexOf(a,i+da.length);
  assert.ok(i>=0&&j>i);
  return file.slice(i,j);
}
const codice=parte(lib,'const SQUADRA = [','const MAX_AGENTI')+
 parte(admin,'  function segnaAggiornato()', '  function mostraLogin()')+
 parte(admin,'  // ---------- Innovazione (', '  // Recensioni private degli studenti (');
const ora=Date.now();
function ambiente(lang='it') {
  const p={id:'a',agente:'Sofia',titolo:'Studio',stato:'coda',testo:'Esempio',scelte:[],mosso:ora};
  const centro={versione:'2.0',priorita:[{...p,motivo:'Prima prova'}],segnali:[p],fonti:[{id:'src',titolo:'Pagina',url:'https://example.org/studio',tipo:'Didattica',esito:'Letta',quando:ora}],
    valutazioni:[{nome:'Sofia',idee:1,verificate:1}],sync:{esito:'Parziale',dettaglio:'Da verificare'},ciclo:{esito:'Completato',quando:ora},
    indicatori:[{titolo:'Visite',valore:0}],incarichi:[{id:'inc',proposta:'a',agente:'Enrico',stato:'Completato',titolo:'Ricerca',anteprima:true}],limiti:['Esempio'],risultati:[]};
  const dati={centro,proposte:[p],scambi:[],lavoro:[],messaggi:[],temi:[{id:2,parola:'Tema'}],giri:[],memoria:[],decidere:0};
  const app={innerHTML:'',dataset:{},setAttribute(){}},notifica={classList:{toggle(){}},textContent:''};
  const richieste=[], finestre=[{contentWindow:{},dataset:{schermo:'telefono'},setAttribute(){}},{contentWindow:{},dataset:{schermo:'computer'},setAttribute(){}}];
  const eventi={},postazione={dataset:{}},dialog={open:false,addEventListener(k,f){this[k]=f},showModal(){this.open=true},setAttribute(){},remove(){}};
  const elementi={'#in':app,'#in-notifica':notifica,'#in-nota':{},'#in-testo':{value:'Prova'},'#stato-agg':{dataset:{}},'#innovazione-nuove':{setAttribute(){}},
    '.in-postazione':postazione,'[data-layout="390"]':{classList:{toggle(){}}},'[data-layout="1280"]':{classList:{toggle(){}}}};
  const document={documentElement:{lang},createElement:()=>dialog,body:{appendChild(){}}};
  const window={addEventListener(k,f){eventi[k]=f},removeEventListener(k){delete eventi[k]}};
  const ctx=vm.createContext({dati,document,window,URL,matchMedia:()=>({matches:false}),nf:new Intl.NumberFormat('it-IT'),esc:x=>String(x??'').replace(/</g,'&lt;'),fa:()=>'',vista:'innovazione',console,
    FormData:class {constructor(f){return Object.entries(f.valori)}},
    $:s=>elementi[s]||null,$$:s=>s==='iframe'?finestre:[],
    avviso(){},fetch:async(url,init)=>{
     const azione=url.split('=').at(-1),corpo=JSON.parse(init.body);
     richieste.push([azione,corpo]);
     return {status:200,ok:true,json:async()=>azione==='elenco'?dati:azione==='artefatto'?{html:'<!doctype html><p>Prova</p>',nomeFile:'prova.txt',sorgente:'Esempio'}:{ok:true,messaggio:'Operazione completata'}};
    }});
  const run=s=>vm.runInContext(s,ctx);
  run(codice+'\ndati.squadra=SQUADRA; INN.d=dati;');
  function pagina(s){run("INN.aperta=null; INN.sezione='"+s+"'; disegnaInn()");return app.innerHTML}
  function idea(){run("INN.aperta='a';disegnaInn()");return app.innerHTML}
  return {run,pagina,idea,p,centro,app,eventi,finestre,richieste,notifica,elementi,dialog,ctx};
}

test('Pannello 2.0, tutte le sezioni, ritorno e zero distinto da un dato assente',()=>{
  const b=ambiente();
  assert.match(b.pagina('idee'),/Le priorità di Ada/);
  assert.match(b.pagina('analisi'),/Visite<\/dt><dd><b>0<\/b>/);
  assert.match(b.pagina('fonti'),/Verifica fonte/);
  assert.match(b.pagina('squadra'),/Enrico/);
  assert.match(b.pagina('memoria'),/Prepara proposta/);
  assert.match(b.pagina('archivio'),/Lavoro svolto/);
  assert.match(b.pagina('idee'),/Parziale/);
  assert.match(b.pagina('analisi'),/Da verificare/);
});
test('Versione inglese delle azioni del centro',()=>{
  const b=ambiente('en');
  assert.match(b.pagina('fonti'),/Check source/);
  assert.match(b.pagina('analisi'),/Site metrics/);
  assert.match(b.idea(),/Create preview/);
});
test('Prove, registrazione del link e chiusura solo dopo una misura successiva alla pubblicazione',()=>{
  const b=ambiente();
  assert.match(b.idea(),/Completa le prove/);
  assert.doesNotMatch(b.idea(),/data-stato="decidere"/);
  Object.assign(b.p,{prova:'Evidenza',conti:'Valutazione',verifica:'Test'});
  assert.match(b.idea(),/data-stato="decidere"/);
  b.p.stato='approvata';
  assert.match(b.idea(),/Registra modifica già online/);
  b.p.stato='online';b.centro.risultati.push({proposta:'a',quando:ora-100,prima:0,dopo:4});
  assert.doesNotMatch(b.idea(),/data-stato="tenuta"/);
  b.centro.risultati[0].quando=ora+100;
  assert.match(b.idea(),/data-stato="tenuta"/);
});
test('Lo stesso pannello aggiorna i dati dopo l’analisi',async()=>{
  const b=ambiente();
  b.pagina('idee');
  await b.run("innOperazione('ciclo',{})");
  assert.deepEqual(b.richieste.map(([azione])=>azione),['ciclo','elenco']);
  assert.match(b.app.innerHTML,/Spunti dai dati/);
});
test('I collegamenti pubblici richiedono HTTPS e le fonti non vengono interpretate come HTML',async()=>{
  const b=ambiente();
  b.centro.fonti.push({titolo:'<h1>Test</h1>',url:'http://example.org/privato'});
  const html=b.pagina('fonti');
  assert.match(html,/href="https:\/\/example.org\/studio"/);
  assert.doesNotMatch(html,/<h1>Test|href="http:/);
  await b.run("innOperazione('fonte',{url:'http://example.org/nuova'})");
  assert.equal(b.richieste.length,0);
});
test('Dario riceve valori numerici incluso il costo nullo, senza inventare le unità mancanti',async()=>{
  const b=ambiente();
  b.idea();
  b.ctx.form={dataset:{modulo:'incarico'},reset(){},valori:{agente:'Dario',richiesta:'Pareggio',prezzoNetto:'30.50',costoVariabileUnitario:'0',costiFissi:'80',unitaAggiuntive:''}};
  await b.run('innInvia({target:{closest:()=>form},preventDefault(){}})');
  assert.deepEqual(b.richieste[0],['incarico',{id:'a',agente:'Dario',richiesta:'Pareggio',economia:{valuta:'EUR',prezzoNetto:30.5,costoVariabileUnitario:0,costiFissi:80}}]);
});
test('Le due anteprime isolate salvano solo misure valide, pertinenti e cambiate',async()=>{
  const b=ambiente();b.idea();
  await b.run("innMostra('assente')");
  assert.equal(b.richieste.length,0);
  await b.run("innMostra('inc')");
  assert.equal(b.dialog.open,true);
  assert.equal((b.dialog.innerHTML.match(/sandbox="allow-scripts"/g)||[]).length,2);
  assert.doesNotMatch(b.dialog.innerHTML,/allow-same-origin/);
  for(const f of b.finestre) assert.match(f.srcdoc,/default-src 'none'/);
  const invia=(source,larghezza,overflow=false)=>b.eventi.message({source,data:{tipo:'inn-verifica',larghezza,overflow,azioni:5,corpo:300}});
  const a=b.finestre[0].contentWindow, c=b.finestre[1].contentWindow;
  invia({},390);invia(a,1280);invia(c,390);invia(c,1280,'false');
  assert.equal(b.richieste.length,1);
  invia(a,390);invia(c,1280);invia(a,390);invia(c,1280,true);
  assert.deepEqual(b.richieste.slice(1).map(([nome,x])=>[nome,x.id,x.larghezza,x.overflow]),[['layout','inc',390,false],['layout','inc',1280,false],['layout','inc',1280,true]]);
  b.dialog.close();
  assert.equal(b.eventi.message,undefined);
});
test('Consumi: euro e token in cima e nella pagina, dollari senza cambio, dati assenti distinti da zero',()=>{
  const b=ambiente(), z={n:0,token:0,usd:0}, v={n:2,token:5200000,usd:2.5};
  const k={limiti:{giorno:2,mese:30},cambio:{usd:1.25,giorno:'2027-01-01'},senzaMisura:1,api:{oggi:v,settimana:v,mese:v,giorni:[{giorno:'2027-01-01',...v}]},giri:{oggi:v,settimana:v,mese:v,elenco:[{quando:ora,token:5200000,usd:2.5}]}};
  b.ctx.k=k; b.run('dati.consumi=k');
  const h=b.pagina('consumi');
  assert.match(h,/Consumo di oggi/); assert.match(h,/2,00\s€/); assert.match(h,/5,2 mln token/); assert.match(h,/senza misura: 1/);
  k.cambio=null; assert.match(b.pagina('consumi'),/2,50\s(?:USD|\$)/);
  k.api=null; k.giri={oggi:z,settimana:z,mese:z,elenco:[]};
  assert.match(b.pagina('consumi'),/crediti API non leggibili/); assert.match(b.pagina('consumi'),/Nessun giro ha ancora misurato/);
});
