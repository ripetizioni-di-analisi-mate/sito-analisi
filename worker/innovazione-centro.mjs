// Innovazione 2.0. I dati operativi rimangono nel Durable Object amministrativo.
import { analizzaDati } from './innovazione-dati.mjs';
import { riepilogoCampagne } from './provenienza.mjs';

const fontiIniziali = [
  ['Concorrenti', 'YouMath · esercizi e materiali', 'https://www.youmath.it/ebook-e-libri-di-youmath.html'],
  ['Didattica', 'Bologna · Analisi matematica T-1', 'https://www.unibo.it/it/studiare/insegnamenti-competenze-trasversali-moocs/insegnamenti/insegnamento/2026/532452'],
  ['Didattica', 'Milano-Bicocca · prove di Analisi I', 'https://elearning.unimib.it/course/info.php?id=36448'],
  ['Bandi', 'Invitalia · Smart&Start Italia', 'https://www.invitalia.it/incentivi-e-strumenti/smartstart-italia/cosa-finanzia'],
  ['Legale', 'Your Europe · diritto di recesso', 'https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_it.htm']
];
export const fonteRuolo = {Luca:'Concorrenti', Paolo:'Bandi', Elena:'Didattica', Livia:'Legale', Giulia:'Pubblicità'};
const tipi = new Set(Object.values(fonteRuolo));
const testo = (s,n=250)=> typeof s==='string' ? s.replace(/[\x00-\x1f]+/g,' ').trim().slice(0,n) : '';
const leggi = (s,d=null)=>{try{return JSON.parse(s || 'null')??d}catch{return d}};
const conf = (o,k)=>leggi(o.riga('SELECT valore FROM inn_conf WHERE chiave=?','v2-'+k)?.valore);
function salva(o,k,x){o.sql.exec('INSERT OR REPLACE INTO inn_conf(chiave,valore) VALUES(?,?)','v2-'+k,JSON.stringify(x))}
function tocca(o){o.sql.exec("INSERT OR REPLACE INTO inn_conf(chiave,valore) VALUES('cambiato',?)",String(Date.now()))}
const idNuovo = ()=>crypto.randomUUID();
const errore = errore=>({errore});
const ok = messaggio=>({ok:true,messaggio});
export function creaCentro(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS inn_incarichi(id TEXT PRIMARY KEY, proposta TEXT, agente TEXT, titolo TEXT, stato TEXT, esito TEXT, quando INTEGER, tipo TEXT, verifiche TEXT, materiale TEXT);
    CREATE INDEX IF NOT EXISTS inn_inc_prop ON inn_incarichi(proposta, quando DESC);
    CREATE TABLE IF NOT EXISTS inn_fonti(id TEXT PRIMARY KEY, tipo TEXT, titolo TEXT, url TEXT UNIQUE, quando INTEGER, esito TEXT, estratto TEXT, controllo TEXT);
    CREATE TABLE IF NOT EXISTS inn_risultati(id TEXT PRIMARY KEY, proposta TEXT, indicatore TEXT, prima TEXT, dopo TEXT, nota TEXT, quando INTEGER);
    CREATE TABLE IF NOT EXISTS inn_online(proposta TEXT PRIMARY KEY, url TEXT, quando INTEGER);
    CREATE TABLE IF NOT EXISTS inn_misure(giorno TEXT PRIMARY KEY, valori TEXT);
  `);
  if(![...sql.exec("SELECT chiave FROM inn_conf WHERE chiave='v2-iniziale'")].length){
    for(const [i,[tipo,titolo,url]] of fontiIniziali.entries())sql.exec("INSERT OR IGNORE INTO inn_fonti VALUES(?,?,?,?,0,'Da leggere','','')",'iniziale-'+i,tipo,titolo,url);
    sql.exec("INSERT OR IGNORE INTO inn_conf VALUES('v2-iniziale','1')");
  }
}
// Solo documenti pubblici. Niente credenziali, indirizzi di rete, URL firmati o redirect.
export function urlPubblico(value, interno=false){
  try{
    if(typeof value!=='string'||value.length>650)return '';
    const u=new URL(value.trim()), h=u.hostname;
    if(u.protocol!=='https:'||u.port||u.username||u.password||!/^([a-z0-9][a-z0-9-]*\.)+[a-z]{2,30}$/.test(h))return '';
    if(/(^|\.)(localhost|internal|local|home|lan|arpa|invalid|test|onion|nip\.io|sslip\.io|localtest\.me)$/.test(h)||/(^|\/)admin(?:\/|$)/i.test(decodeURIComponent(u.pathname)))return '';
    const proprio=['ripetizionidianalisi.com','www.ripetizionidianalisi.com'].includes(h);
    if(interno!==proprio)return '';
    if([...u.searchParams].some(([k,v])=>!/^(id|lang|page|anno|year|corso|course|p|codice)$/i.test(k)||!/^[a-zA-Z0-9_-]{1,60}$/.test(v)))return '';
    u.hash='';return u.href;
  }catch{return ''}
}

// Una sola scansione. Anche se la pagina si interrompe in mezzo a uno script
// o contiene una stringa base64, nessun tentativo riparte da ogni carattere.
function frammentiPagina(body) {
  const parti=[], esclusi=new Set(['head','script','style','svg','footer','nav','noscript','header','template']);
  const html=body.replace(/[A-Z]/g,c=>c.toLowerCase());
  let da=0,lunghezza=0,main=false,tag=0;
  function aggiungi(f){
    const t=f.replace(/&nbsp;|&#160;|&amp;/gi,' ');
    for(const parola of t.split(/\s+/)){
      if(!parola||parola.length>120)continue;
      parti.push(parola.includes('@')?'[omesso]':parola);
      lunghezza+=parola.length+1;
      if(lunghezza>=80000)break;
    }
  }
  while(da<body.length && lunghezza<80000 && ++tag<=20000){
    const i=body.indexOf('<',da);
    if(i===-1){aggiungi(body.slice(da));break}
    if(i>da)aggiungi(body.slice(da,i));
    if(html.startsWith('<!--',i)){
      const end=html.indexOf('-->',i+4);
      if(end===-1)break;
      da=end+3;continue;
    }
    const fine=body.indexOf('>',i+1);
    if(fine===-1)break;
    const nome=html.slice(i+1,Math.min(fine,i+36)).match(/^\/?[a-z0-9:-]+/)?.[0];
    da=fine+1;
    if(nome==='main'){main=true;parti.length=0;lunghezza=0;continue}
    if(nome==='/main'&&main)break;
    if(!esclusi.has(nome)||body[fine-1]==='/')continue;
    const chiusura=html.indexOf('</'+nome,da);
    if(chiusura===-1)break;
    const fineGruppo=html.indexOf('>',chiusura+2+nome.length);
    if(fineGruppo===-1)break;
    da=fineGruppo+1;
  }
  return parti.join(' ').slice(0,80000);
}

export async function leggiFonte(f,prendi=fetch){
  const url=urlPubblico(f.url);
  const ko=esito=>({id:f.id,esito,estratto:'',controllo:''});
  if(!url)return ko('Indirizzo non ammesso');
  try {
    const r=await prendi(url,{redirect:'manual',headers:{accept:'text/html,text/plain;q=0.8'},signal:AbortSignal.timeout(8500)});
    if(!r.ok||r.redirected)return ko('Pagina non letta · HTTP '+r.status);
    if(!/^text\/(html|plain)/i.test(r.headers.get('content-type')||''))return ko('Serve una pagina HTML o di testo');
    const reader=r.body?.getReader();
    if(!reader)return ko('Corpo assente');
    let body='',n=0;
    const decoder=new TextDecoder();
    try{while(n<350000){const {done,value}=await reader.read();if(done)break;const frag=value.subarray(0,350000-n);n+=frag.length;body+=decoder.decode(frag,{stream:true})}}finally{reader.cancel().catch(()=>{})}
    const testo=frammentiPagina(body);
    if(testo.length<120||/just a moment|enable javascript and cookies|access denied/i.test(testo.slice(0,250)))return ko('Pagina senza contenuto leggibile');
    const focus={Concorrenti:/prezz|€|euro|eserciz|pacchett/i,Didattica:/programm|scritto|oral[ei]|integral|ser[iu]|esame/i,Legale:/recess|acquisto|digitale/i,Bandi:/scadenz|bando|incentiv|finanzi|requisit/i,Pubblicità:/campagn|pubblicit|attribuzion/i}[f.tipo];
    const pezzi=[];
    for(let i=0;i<testo.length;){
      const spazio=testo.indexOf(' ',i+155),fine=spazio<0?testo.length:spazio;
      pezzi.push(testo.slice(i,fine));i=fine+1;
    }
    const estratto=(pezzi.filter(x=>focus?.test(x)).slice(0,7).join(' ')||testo.slice(0,1000)).slice(0,1400);
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(estratto));
    const controllo=Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join('');
    return {id:f.id,estratto,controllo,esito:!f.controllo?'Prima lettura':f.controllo===controllo?'Estratto invariato':'Estratto cambiato'};
  }catch{return ko('Lettura non riuscita')}
}
const listaFonti=o=>o.righe('SELECT * FROM inn_fonti ORDER BY quando ASC,id LIMIT 30');
const sceltaFonte=o=>listaFonti(o).map(({estratto,controllo,...r})=>r);
const elencoIncarichi=o=>o.righe("SELECT id,proposta,agente,titolo,stato,esito,quando,tipo,verifiche,materiale IS NOT NULL AS anteprima FROM inn_incarichi ORDER BY quando DESC, rowid DESC LIMIT 100").map(r=>({...r,...(r.stato==='In corso'&&Date.now()-r.quando>180000?{stato:'Bloccato',esito:'Tempo scaduto. Verifica e riprova.'}:{}),verifiche:leggi(r.verifiche,[]),anteprima:!!r.anteprima}));
const risultati=o=>o.righe('SELECT * FROM inn_risultati ORDER BY quando DESC LIMIT 150');
const registrato=(o,id)=>o.riga('SELECT * FROM inn_proposte WHERE id=?',String(id||''));
const val=(o,sq)=>{
 const a=o.righe(`SELECT agente,COUNT(*) AS idee,SUM(stato IN ('approvata','in-corso','online','tenuta','tolta')) AS approvate,
 SUM(EXISTS(SELECT 1 FROM inn_risultati r WHERE r.proposta=p.id)) AS verificate,SUM(stato='tenuta') AS tenute FROM inn_proposte p GROUP BY agente`);
 const b=o.righe("SELECT agente,COUNT(*) AS incarichi FROM inn_incarichi WHERE stato='Completato' GROUP BY agente");
 return sq.map(({nome})=>({nome,idee:0,approvate:0,verificate:0,tenute:0,incarichi:0,...a.find(x=>x.agente===nome),...b.find(x=>x.agente===nome)}));
};
export function analisi(o,nums){
  let a;
  try{a=analizzaDati(o,nums)}catch{a={indicatori:[],segnali:[],limiti:['Analisi parziale. Controllare le tabelle delle metriche.'],contesto:''}}
  const meta=conf(o,'meta');
  if(meta?.campagne?.length && Date.now()-meta.quando<36*3600000){
    try{
      const pag=riepilogoCampagne(o,30);
      for(const x of meta.campagne.slice(0,6)){
        const d=pag.find(c=>c.campagna===x.campagna);
        const info={titolo:'Meta · '+x.campagna, valore:x.speso.toFixed(2)+' '+x.valuta+' spesi',
          nota:'30 giorni · '+(d?d.paganti+' paganti attribuiti · '+Number(d.incasso).toFixed(2)+' € lordi'+(x.valuta==='EUR'&&x.speso>0?' · ROAS '+(d.incasso/x.speso).toFixed(2)+'×':''):'Nessun abbinamento con la campagna alla registrazione')};
        a.indicatori.push(info);a.contesto+='\n'+[info.titolo,info.valore,info.nota].join(' · ');
      }
    }catch{a.limiti.push('Impossibile abbinare la spesa alle registrazioni.')}
  }else if(meta)a.limiti.push(meta.errore||'Dati di spesa Meta assenti o da aggiornare.');
  return a;
}
const vuoto={quando:0,esito:'In attesa',dettaglio:'Nessun tentativo registrato.'};
function stato(o,k){
  const st=conf(o,k)||vuoto;
  return st.esito==='In corso'&&Date.now()-st.quando>180000?{...st,esito:'Errore',dettaglio:'Operazione interrotta. Riprova.'}:st;
}
export function centro(o,a,sq){
  return {versione:'2.0',ora:Date.now(),sync:stato(o,'sync'),ciclo:stato(o,'ciclo'),ultimoGiro:o.riga("SELECT MAX(quando) AS t FROM inn_giri WHERE file NOT LIKE 'interno-%'")?.t||null,
    indicatori:a.indicatori,limiti:a.limiti,segnali:a.segnali,incarichi:elencoIncarichi(o),valutazioni:val(o,sq),fonti:sceltaFonte(o),risultati:risultati(o),
    budget:'Le chiamate IA di Innovazione si fermano alle soglie di 2 $ al giorno e 30 $ al mese. I giri usano il piano Claude e si leggono in Consumi.',online:o.righe('SELECT * FROM inn_online ORDER BY quando DESC LIMIT 100')};
}
export function contestoOperativo(o,a,proposta){
  const fonti=listaFonti(o).filter(x=>x.estratto&&Date.now()-x.quando<=8*86400000).sort((a,b)=>b.quando-a.quando).slice(0,12);
  return {dati:a.contesto,limiti:a.limiti.slice(0,6),fonti:fonti.map(x=>({tipo:x.tipo,titolo:x.titolo,url:x.url,quando:new Date(x.quando).toISOString(),estratto:x.estratto.slice(0,700)})),
    incarichi:elencoIncarichi(o).filter(x=>x.proposta===proposta).slice(0,6).map(x=>[x.agente,x.stato,x.esito.slice(0,480)]),
    risultati:risultati(o).filter(x=>x.proposta===proposta).slice(0,5),rilevato:new Date().toISOString()};
}
export function prontezza(p) {
  return ['prova','conti','verifica'].every(k=>testo(p[k],500).length>0 && !/^(?:da (?:fare|vedere|definire|verificare)|n\/?d|nessun dato|manca|[-.?…]+)$/i.test(p[k].trim()));
}
export function priorita(o){
  return o.righe("SELECT id,titolo,agente,stato,prova,conti,verifica,obiezione,tema FROM inn_proposte WHERE stato IN ('coda','decidere') ORDER BY creato ASC LIMIT 300")
    .map(p=>{const pronto=prontezza(p),scelto=!!p.tema,strumentato=/[0-9]/.test(p.prova||'');
      return {id:p.id,titolo:p.titolo,agente:p.agente,ordine:(p.stato==='decidere'?16:0)+(pronto?8:0)+(scelto?4:0)+(strumentato?2:0)+(p.obiezione?1:0),
        motivo:[p.stato==='decidere'?'Decisione aperta':pronto?'Scheda compilata':'Servono altri dati',scelto?'tema richiesto':'',strumentato?'prova con riferimento numerico':'',p.obiezione?'obiezione presente':''].filter(Boolean).join(' · ')};
    }).sort((a,b)=>b.ordine-a.ordine).slice(0,3);
}
// La copia è limitata a questo archivio e scade dopo dieci minuti.
export function fotografia(o,calcola,forza=false){
  const ora=Date.now();
  if(!forza && o.innCopia && ora-o.innCopia.al<600000)return o.innCopia;
  const numeri=calcola(o), dati=analisi(o,numeri);
  o.innCopia={al:ora,dati,numeri};return o.innCopia;
}
function archivia(o,c){
  const id=c.id||idNuovo(),ora=Date.now();
  const opera=c.materiale && c.materiale.html && c.materiale.sorgente ? JSON.stringify(c.materiale):null;
  if(opera && opera.length>200000)return errore('Anteprima troppo grande.');
  const verifiche=JSON.stringify((c.verifiche||[]).slice(0,24));
  o.sql.exec('INSERT OR REPLACE INTO inn_incarichi VALUES(?,?,?,?,?,?,?,?,?,?)',id,c.proposta||null,c.agente,testo(c.titolo,150),c.stato,testo(c.esito,3500),ora,testo(c.tipo,80),verifiche,opera);
  if(c.stato!=='In corso'){
    o.sql.exec('INSERT INTO inn_lavoro(agente,fatto,risultato,adesso,quando) VALUES(?,?,?,NULL,?)',c.agente,testo(c.titolo,150),testo(c.esito,650),ora);
    if(c.proposta)o.sql.exec('INSERT INTO inn_messaggi(proposta,chi,testo,quando) VALUES(?,?,?,?)',c.proposta,c.agente,testo(c.esito,1500),ora);
    tocca(o);
  }
  return {...ok(c.esito),id,stato:c.stato};
}
// Confronto descrittivo su sezioni già misurate, senza introdurre nuovi tracciamenti.
function misuraSezioni(o,ora){
  const giorno=86400000, data=t=>new Date(t).toISOString().slice(0,10);
  let numero=0;
  const righe=o.righe(`SELECT l.* FROM inn_online l JOIN inn_proposte p ON p.id=l.proposta
    WHERE p.stato='online' AND l.quando<? AND NOT EXISTS
    (SELECT 1 FROM inn_risultati r WHERE r.id='auto14-'||l.proposta)
    ORDER BY l.quando DESC LIMIT 50`,Math.floor(ora/giorno)*giorno-14*giorno);
  for(const r of righe){
    const path=new URL(r.url).pathname.replace(/^\/+|\/+$/g,'').replace(/^(en|es|de|fr)\//,'');
    if(path&&!/^[a-z0-9-]+(?:\/[a-z0-9-]+)?$/.test(path))continue;
    const sezione=path||'home',d=data(r.quando),partenza=data(r.quando-14*giorno),fine=data(r.quando+14*giorno);
    const v=o.riga(`SELECT SUM(CASE WHEN giorno<? THEN n END) AS prima,SUM(CASE WHEN giorno>? THEN n END) AS dopo,
        COUNT(DISTINCT giorno) AS giorni FROM pagine WHERE giorno BETWEEN ? AND ? AND giorno<>? AND sezione=?`,d,d,partenza,fine,d,sezione);
    // Un giorno senza riga può corrispondere a uno zero o a una raccolta interrotta.
    if(v.giorni!==28||v.prima<=0||v.dopo<=0)continue;
    const nota='Archivio pagine · '+sezione+' · dal '+partenza+' al '+fine+' UTC, escluso il '+d+'. Lingue aggregate ove previsto. Le visualizzazioni da sole non dimostrano un effetto della modifica.';
    o.sql.exec('INSERT OR IGNORE INTO inn_risultati VALUES(?,?,?,?,?,?,?)','auto14-'+r.proposta,r.proposta,'Visualizzazioni della sezione in 14 giorni',String(v.prima),String(v.dopo),nota,ora);
    numero++;
  }
  if(numero)tocca(o);
  return numero;
}
export function archivioCentro(o,p,c,api){
  const ora=Date.now(), id=testo(String(c.id||''),100);
  const foto=()=>fotografia(o,api.numeri);
  const sq=()=>api.squadra(o);
  function idea(){return registrato(o,id)}
  switch(p) {
    case '/inn-v2-registrazione': {
      if(c.blocco){
        const st=stato(o,c.chiave);
        if(st.esito==='In corso')return {occupato:true};
      }
      salva(o,c.chiave,{quando:ora,esito:c.esito,dettaglio:c.dettaglio});
      return {ok:true};
    }
    case '/inn-v2-ricarica':{
      if(c.meta)salva(o,'meta',c.meta);
      const snap=fotografia(o,api.numeri,true);
      const a=snap.dati, oggi=new Date(ora).toISOString().slice(0,10);
      o.sql.exec('INSERT OR REPLACE INTO inn_misure VALUES (?,?)',oggi,JSON.stringify(a.indicatori));
      o.sql.exec("DELETE FROM inn_misure WHERE giorno < date('now','-180 days')");
      const misure=misuraSezioni(o,ora);
      const messaggio=a.indicatori.length+' indicatori consultati. '+a.segnali.length+' segnali da approfondire.'+(misure?' Confronti a 14 giorni · '+misure+'.':'');
      const esito=a.indicatori.length?'Completato':'Parziale';
      if(!c.inCiclo)salva(o,'ciclo',{quando:ora,esito,dettaglio:messaggio});
      if(!conf(o,'analisi-'+oggi)){
        // Un solo resoconto del ciclo locale al giorno, a prescindere dai refresh manuali.
        salva(o,'analisi-'+oggi,ora);
        archivia(o,{agente:'Ada',tipo:'Analisi',titolo:'Controllo dei dati del sito',esito:messaggio,stato:a.indicatori.length?'Completato':'Da verificare'});
      }
      return {...ok(messaggio),segnali:a.segnali,esito};
    }
    case '/inn-v2-piano':{
      return {fonti:listaFonti(o).map(({estratto,...r})=>r),proposte:o.righe(`SELECT p.id,p.titolo,p.agente FROM inn_proposte p
        WHERE p.stato='approvata' AND (p.agente='Sofia' OR p.agente='Enrico')
        AND NOT EXISTS(SELECT 1 FROM inn_incarichi i WHERE i.proposta=p.id AND (i.materiale IS NOT NULL OR i.quando>?))
        ORDER BY p.deciso LIMIT 2`,ora-86400000),
        tema:o.riga(`SELECT t.id FROM inn_temi t WHERE t.chiuso IS NULL AND NOT EXISTS(SELECT 1 FROM inn_proposte p WHERE p.tema=t.id)
         ORDER BY t.creato ASC LIMIT 1`)?.id};
    }
    case '/inn-v2-fonte':{
      const url=urlPubblico(c.url), titolo=testo(c.titolo,110);
      if(!titolo||!url||!tipi.has(c.tipo))return errore('Indica titolo, categoria e URL HTTPS pubblico diretto, senza parametri privati.');
      if(o.riga('SELECT id FROM inn_fonti WHERE url=?',url))return errore('La fonte è già presente.');
      if(o.riga('SELECT COUNT(*) AS n FROM inn_fonti').n>=30)return errore('Sono già presenti 30 fonti. Rimuovi quelle inutilizzate.');
      const nuovo=idNuovo();
      o.sql.exec("INSERT INTO inn_fonti VALUES(?,?,?,?,0,'Da leggere','','')",nuovo,c.tipo,titolo,url);
      return {...ok('Fonte aggiunta. Seleziona la lettura per verificarla subito.'),id:nuovo};
    }
    case '/inn-v2-leggi':return o.riga('SELECT id,tipo,url,controllo FROM inn_fonti WHERE id=?',id)||errore('Fonte non trovata.');
    case '/inn-v2-rimuovi-fonte':o.sql.exec('DELETE FROM inn_fonti WHERE id=?',id);return ok('Fonte rimossa dal monitoraggio.');
    case '/inn-v2-fonte-esito':{
      const f=o.riga('SELECT tipo,titolo,controllo FROM inn_fonti WHERE id=?',id);
      if(!f)return errore('Fonte non trovata.');
      o.sql.exec('UPDATE inn_fonti SET quando=?,esito=?,estratto=?,controllo=? WHERE id=?',ora,c.esito,c.estratto,c.controllo||f.controllo,id);
      const agente=Object.keys(fonteRuolo).find(k=>fonteRuolo[k]===f.tipo);
      if(agente && c.controllo && c.controllo!==f.controllo)archivia(o,{agente,stato:'Da verificare',tipo:'Fonte',titolo:f.titolo,esito:c.esito+'. Controllare il documento originale prima di decidere.'});
      return ok(c.esito);
    }
    case '/inn-v2-contesto':{
      const r=api.proposta(idea()),tema=c.tema?o.riga('SELECT * FROM inn_temi WHERE id=? AND chiuso IS NULL',Number(c.tema)||0):null;
      if(!r&&!tema)return errore('Proposta o tema aperto non trovato.');
      const a=foto().dati;
      return {proposta:r,tema,squadra:sq(),profilo:api.profilo(o),memoria:api.memoriaPer(o,tema?.id||r?.tema),priorita:priorita(o),valutazioni:val(o,sq()),
        operativo:contestoOperativo(o,a,id),segnali:a.segnali,ultima:elencoIncarichi(o).find(x=>x.proposta===id&&x.anteprima)||null,
        messaggi:r?o.righe('SELECT chi,testo FROM inn_messaggi WHERE proposta=? ORDER BY id DESC LIMIT 10',id).reverse():[]};
    }
    case '/inn-v2-incarico':return archivia(o,c);
    case '/inn-v2-artefatto':{
      const m=leggi(o.riga('SELECT materiale FROM inn_incarichi WHERE id=?',id)?.materiale);
      return m||errore('Nessuna anteprima collegata a questo incarico.');
    }
    case '/inn-v2-layout':{
      const r=o.riga('SELECT verifiche FROM inn_incarichi WHERE id=? AND materiale IS NOT NULL',id);
      if(!r||!Number.isInteger(c.larghezza)||c.larghezza<250||c.larghezza>4096||typeof c.overflow!=='boolean'||![c.azioni,c.corpo].every(n=>Number.isSafeInteger(n)&&n>=0))return errore('Misure non valide.');
      const tipo=c.larghezza<=600?'Telefono':'Computer',nome=tipo+' · '+c.larghezza+' px · '+c.azioni+' comandi'+(c.overflow?' · contenuto fuori schermo':' · larghezza corretta');
      const v=leggi(r.verifiche,[]), esito=!c.overflow&&c.azioni>0&&c.corpo>40;
      if(v.some(x=>x.nome===nome&&x.ok===esito))return ok('Controllo già registrato.');
      const nuove=[...v.filter(x=>!x.nome.startsWith(tipo+' · ')),{nome,ok:esito}];
      o.sql.exec('UPDATE inn_incarichi SET verifiche=? WHERE id=?',JSON.stringify(nuove),id);
      return ok('Misura del riquadro registrata.');
    }
    case '/inn-v2-studia':{
      const s=foto().dati.segnali.find(x=>x.id===id);
      if(!s)return errore('Segnale non più attuale. Aggiorna i dati.');
      const x=api.chiave('controllo-'+s.id);
      if(registrato(o,x))return errore('Il segnale è già in archivio. Apri la proposta esistente.');
      const res=api.accogliGiro(o,'interno-'+idNuovo(),{proposte:[{...s,id:x,stato:'coda'}]});
      return res.nuove?ok('Nuova scheda in coda, pronta per il confronto.'):errore('Idea già scartata o incompleta.');
    }
    case '/inn-v2-proposta':{
      const t=o.riga('SELECT * FROM inn_temi WHERE id=? AND chiuso IS NULL',Number(c.tema)||0);
      if(!t)return errore('Questo tema è chiuso o assente.');
      if(o.riga("SELECT id FROM inn_proposte WHERE tema=? AND stato NOT IN ('scartata','no','tolta')",t.id))return errore('C’è già una proposta collegata al tema.');
      const res=api.accogliGiro(o,'interno-'+idNuovo(),{proposte:[{...c.scheda,tema:t.id,id:'tema-'+t.id+'-'+ora,stato:'coda',agente:'Ada',nuovoAgente:null}]});
      return res.nuove?ok('Proposta inserita in coda. Verifica le prove con la squadra.'):errore('Scheda non valida o già rifiutata.');
    }
    case '/inn-v2-completa':{
      if(idea()?.stato!=='coda')return errore('Si possono completare soltanto le proposte in coda.');
      const campi=['prova','conti','obiezione','verifica'].map(k=>testo(c[k],500));
      if(!campi[0]||!campi[1]||!campi[3])return errore('Servono prova, conti e criterio di verifica.');
      o.sql.exec('UPDATE inn_proposte SET prova=?,conti=?,obiezione=?,verifica=?,mosso=? WHERE id=?',...campi,ora,id);
      tocca(o);return ok('Scheda completata.');
    }
    case '/inn-v2-stato':{
      const r=idea();
      if(!r)return errore('Proposta assente.');
      if(c.stato==='decidere' && r.stato==='coda'){
        if(!prontezza(r))return errore('Completa le prove, i conti e la verifica prima di decidere.');
        if(api.daDecidere(o)>=3)return errore('Ci sono già tre decisioni aperte.');
      }else if(c.stato==='online'&&['approvata','in-corso'].includes(r.stato)){
        const url=urlPubblico(c.url,true);
        if(!url)return errore('Serve un indirizzo pubblico del sito già pubblicato.');
        o.sql.exec('INSERT OR REPLACE INTO inn_online VALUES(?,?,?)',id,url,ora);
      }else if(['tenuta','tolta'].includes(c.stato)&&r.stato==='online'){
        if(!o.riga('SELECT id FROM inn_risultati WHERE proposta=? AND quando>=?',id,r.mosso))return errore('Registra prima una verifica successiva alla pubblicazione.');
      }else return errore('Passaggio non consentito. Ricarica la scheda.');
      o.sql.exec('UPDATE inn_proposte SET stato=?,mosso=? WHERE id=?',c.stato,ora,id);tocca(o);return ok('Stato registrato. Il sito pubblico non è stato modificato.');
    }
    case '/inn-v2-risultato':{
      const r=idea();
      if(!r||!['approvata','in-corso','online'].includes(r.stato))return errore('Prima occorre approvare la proposta.');
      const valori=[testo(c.indicatore,100),testo(String(c.prima??''),90),testo(String(c.dopo??''),90),testo(c.nota,450)];
      if(!valori[0]||!valori[1]||!valori[2])return errore('Indica misura e valori prima e dopo.');
      o.sql.exec('INSERT INTO inn_risultati VALUES(?,?,?,?,?,?,?)',idNuovo(),id,...valori,ora);
      tocca(o);return ok('Verifica manuale registrata.');
    }
  }
  return null;
}
