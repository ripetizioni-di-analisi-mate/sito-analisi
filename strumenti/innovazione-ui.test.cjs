/* Da eseguire nella radice di sito-analisi, sulla revisione indicata nel rapporto.
   Prova le funzioni pure e il rendering con un DOM minimo. Non avvia il sito. */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const admin=fs.readFileSync('worker/admin.mjs','utf8');
const lib=fs.readFileSync('worker/innovazione.mjs','utf8');
function tra(s,da,a){let i=s.indexOf(da),j=s.indexOf(a,i+da.length);assert.ok(i>=0&&j>i,da);return s.slice(i,j)}
const codice=tra(lib,'const SQUADRA = [','const MAX_AGENTI')+
  tra(admin,'  function segnaAggiornato()', '  function mostraLogin()')+
  tra(admin,'  // ---------- Innovazione (', '  // Recensioni private degli studenti (');
const giorno=86400000;
function caso(){
  const ora=Date.now();
  const dati={scambi:[{da:'Marco',a:'Ada',quando:ora-30*giorno,testo:'Prova'}], lavoro:[{agente:'Marco',quando:ora-giorno,fatto:'Verifica conclusa',adesso:null},{agente:'Marco',quando:ora-30*giorno,adesso:'Verifica in corso'}], proposte:[], messaggi:[],temi:[],giri:[],memoria:[],decidere:0};
  const proposta={id:'p',testo:'Esempio',titolo:'Esempio',agente:'Marco',stato:'decidere',scelte:[{nome:'A',consigliata:true},{nome:'B'}]};
  const app={innerHTML:''}, nota={},header={}, x={
    '#in':app,'#in-nota':nota,'#in-testo':{value:'Quale scelta conviene?'},'#stato-agg':header,
    '#innovazione-nuove':{setAttribute(){}},'#in input[name=in-scelta]:checked':{value:'B',closest:()=>({dataset:{idea:'p'}})}
  };
  const ctx=vm.createContext({dati,nf:new Intl.NumberFormat('it-IT'),esc:x=>String(x||''),fa:x=>new Date(x).toISOString(),
    vista:'innovazione',aggiornato:new Date(),statoLeghe:{},$:k=>x[k]||null,$$:()=>[],avviso(){},
    fetch:async url=>({status:200,json:async()=>url.endsWith('scrivi')?{ok:true,risposta:null,agente:'Marco'}:dati})});
  const run=script=>vm.runInContext(script,ctx);
  run(codice+'\ndati.squadra=SQUADRA; INN.d=dati;');
  function apri(){dati.proposte=[proposta];dati.decidere=1;run("INN.aperta='p';");}
  async function chat(){apri();await run("innClic({target:{closest:q=>q==='#in-form [type=submit]'?{}:null},preventDefault(){}})");}
  return {run,ctx,dati,app,nota,header,apri,chat};
}
test('Un filo di 30 giorni fa non è recente',()=>{let b=caso();assert.equal(b.run('innFili()[0].fresco'),false)});
test('Una verifica conclusa non appare in corso',()=>{let b=caso();let t=b.run("INN.filo='Marco';innLato()");assert.ok(t.includes('Verifica conclusa')&&!t.includes('Verifica in corso'))});
test('Nessuna promessa di una risposta quando il servizio non risponde',async()=>{let b=caso();await b.chat();assert.match(b.nota.textContent,/salvato/i);assert.doesNotMatch(b.nota.textContent,/ti risponde con il prossimo giro/i)});
function restaB(b){assert.match(b.app.innerHTML,/value="B" checked/);assert.doesNotMatch(b.app.innerHTML,/value="A" checked/);}
test('La scelta B rimane dopo una chat',async()=>{let b=caso();await b.chat();restaB(b)});
test('La scelta B rimane dopo un aggiornamento automatico',async()=>{let b=caso();b.apri();b.run('innovazione()');await new Promise(r=>setImmediate(r));restaB(b)});
test('Aggiornamento fallito riconoscibile anche con dati precedenti',async()=>{let b=caso();b.ctx.fetch=async()=>{throw new Error('Dati assenti')};await b.run('caricaInn()');b.run('segnaAggiornato()');assert.match(b.header.textContent,/fallita/i)});
test('Una sintesi senza righe di diario appare nello storico',()=>{let b=caso();b.dati.lavoro=[];b.dati.giri=[{quando:Date.now(),sintesi:'Primo giro riuscito'}];assert.match(b.run("INN.arch='lavoro';innArchivio()"),/Primo giro riuscito/)});
