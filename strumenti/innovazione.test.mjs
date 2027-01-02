// Innovazione (worker/innovazione.mjs): regole del giro, decisioni, conversazioni, confronto fra agenti, accesso, scambio con Drive.
// SQLite in memoria, Claude e Google finti. Prova il modulo da solo, senza il resto del Worker.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'innovazione-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * from ${JSON.stringify(join(root, 'worker/innovazione.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { creaTabelleInnovazione, archivioInnovazione, gestisciInnovazione, sincronizzaInnovazione, confronto, cicloInnovazione } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

globalThis.fetch=async()=>{throw new Error('Rete disabilitata nei test')};
const origine = 'https://ripetizionidianalisi.com';
function banco(t, risposte = []) {
  const db = new DatabaseSync(':memory:'); t.after(() => db.close());
  const o = {
    sql: { exec(q, ...p) {
      if (!p.length && !/^\s*SELECT/i.test(q)) { db.exec(q); return []; }
      const s = db.prepare(q); return s.columns().length ? s.all(...p) : (s.run(...p), []);
    } },
    righe(q, ...p) { return [...this.sql.exec(q, ...p)].map((r) => ({ ...r })); },
    riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; },
  };
  creaTabelleInnovazione(o.sql);
  db.exec(`CREATE TABLE visitatori (giorno TEXT, h TEXT); CREATE TABLE pagine (giorno TEXT, sezione TEXT, n INTEGER); CREATE TABLE ingressi (giorno TEXT, fonte TEXT, n INTEGER);
    CREATE TABLE utenti (email TEXT, nome TEXT, creato TEXT); CREATE TABLE acquisti (email TEXT, materia TEXT, importo REAL, creato TEXT, valuta TEXT); CREATE TABLE lezioni (materia TEXT, stato TEXT, importo REAL, creato TEXT); CREATE TABLE eventi (giorno TEXT, evento TEXT, materia TEXT, n INTEGER)`);
  const spesa = [];
  const aDO = async (_, p, c = {}) => {
    if (p === '/sg-ia-spesa') return { giorno: spesa, mese: spesa };
    if (p === '/sg-ia-conta') { spesa.push(c); return { ok: true }; }
    return JSON.parse(JSON.stringify(archivioInnovazione(o, p, c)));
  };
  const chieste = [];
  const fetchFn = async (u, init) => {
    assert.match(String(u), /^https:\/\/api\.anthropic\.com\//);
    chieste.push(JSON.parse(init.body)); const r = risposte.shift();
    return r === undefined ? new Response('{}', { status: 500 }) : Response.json({ content: [{ type: 'text', text: r }], usage: { input_tokens: 1000, output_tokens: 100 } });
  };
  const env = { ANTHROPIC_API_KEY: 'finta' };
  const inn = async (azione, corpo = {}, { da = origine, admin = true, prendi=fetchFn, cambioFn=fetch } = {}) => {
    const attese = [];
    const r = await gestisciInnovazione(new Request(origine + '/admin/innovazione?azione=' + azione, { method: 'POST', headers: { 'content-type': 'application/json', origin: da }, body: JSON.stringify(corpo) }), env,
      { waitUntil: (x) => attese.push(x) }, { aDO, fetchFn:prendi, cambioFn, leggiCookie: () => (admin ? 'x' : null), leggiToken: async () => ({ admin: true }) });
    await Promise.all(attese);
    return { stato: r.status, ...(await r.json()) };
  };
  return { db, env, aDO: (p, c) => aDO(env, p, c), grezzo: aDO, inn, chieste, fetchFn, spesa };
}
const idea = (id, altro = {}) => ({ id, agente: 'Sofia', titolo: 'Idea ' + id, testo: 't', prova: 'p', conti: 'c', obiezione: 'o', verifica: 'v', stato: 'decidere', ...altro });

test('un giro: senza prova non passa, al massimo tre decisioni, lo stesso file una volta sola', async (t) => {
  const b = banco(t);
  const giro = { sintesi: 's', proposte: [idea('a'), idea('b'), idea('senza', { prova: '' }), idea('c'), idea('d'), idea('x', { agente: 'Nessuno' }), idea('furba', { stato: 'approvata' })],
    scambi: [{ da: 'Sofia', a: 'Bruno', testo: 'Ti convince?', proposta: 'a' }, { da: 'Sofia', a: 'Sofia', testo: 'no' }, { da: 'Carmine', a: 'Ada', testo: 'falso' }],
    lavoro: [{ agente: 'Sofia', fatto: 'Ho provato la ricerca', risultato: 'Scompare scorrendo', adesso: 'Prepara il prima e il dopo' }, { agente: 'Nessuno', fatto: 'x' }, { agente: 'Ada', fatto: 'Ho scelto' }, { agente: 'Dario' }] };
  assert.deepEqual(await b.aDO('/inn-giro', { file: 'f1', giro }), { nuove: 5, scartate: 1, rimandate: 1, aggiornate: 0, scambi: 1, lavoro: 2, memoria: 0 });
  assert.equal((await b.aDO('/inn-giro', { file: 'f1', giro })).giaLetto, true);
  const d = await b.aDO('/inn-elenco');
  assert.deepEqual(Object.fromEntries(d.proposte.map((p) => [p.id, p.stato])), { a: 'decidere', b: 'decidere', c: 'decidere', d: 'coda', senza: 'scartata', furba: 'coda' });
  assert.match(d.proposte.find((p) => p.id === 'senza').motivo, /prova/);
  assert.deepEqual(d.lavoro.map((l) => l.agente), ['Ada', 'Sofia']);
});

test('decide solo Carmine: gli agenti non approvano e un no non si ripropone', async (t) => {
  const b = banco(t);
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('a', { scelte: [{ nome: 'Uno', consigliata: true }, { nome: 'Due' }] }), idea('b')] } });
  await b.aDO('/inn-giro', { file: 'f2', giro: { aggiorna: [{ id: 'a', stato: 'approvata' }, { id: 'b', stato: 'online' }] } });
  assert.equal((await b.aDO('/inn-conta')).decidere, 2);
  assert.equal((await b.inn('decidi', { id: 'a', esito: 'si' })).stato, 409, 'serve l’alternativa');
  assert.equal((await b.inn('decidi', { id: 'a', esito: 'si', scelta: 'Due' })).decidere, 1);
  assert.equal((await b.inn('decidi', { id: 'b', esito: 'no' })).decidere, 0);
  await b.aDO('/inn-giro', { file: 'f3', giro: { proposte: [idea('b')], aggiorna: [{ id: 'b', stato: 'decidere' }, { id: 'a', stato: 'online', messaggio: 'È online.' }] } });
  const d = await b.inn('elenco');
  assert.deepEqual(d.proposte.map((p) => [p.id, p.stato, p.scelta]).sort(), [['a', 'approvata', 'Due'], ['b', 'no', null]]);
  assert.equal(d.messaggi[0].chi, 'Sofia');
  assert.match(d.messaggi[0].testo, /da confermare/);
  assert.ok((await b.inn('stato',{id:'a',stato:'online',url:'https://ripetizionidianalisi.com/analisi-1/'})).ok);
  assert.equal((await b.inn('decidi', { id: 'a', esito: 'riapri' })).stato, 409);
  assert.equal((await b.inn('decidi', { id: 'b', esito: 'riapri' })).decidere, 1);
});

test('Carmine scrive e l’agente risponde; se Claude non risponde il messaggio resta', async (t) => {
  const b = banco(t, ['Hai ragione, al telefono lascio solo la lente.']);
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('a')] } });
  const r = await b.inn('scrivi', { id: 'a', testo: 'Al telefono toglie spazio' });
  assert.equal(r.risposta, 'Hai ragione, al telefono lascio solo la lente.'); assert.equal(r.agente, 'Sofia');
  assert.match(b.chieste[0].messages[0].content, /Carmine: Al telefono toglie spazio/);
  const s = await b.inn('scrivi', { id: 'a', testo: 'E al computer?' });
  assert.equal(s.ok, true); assert.equal(s.risposta, null);
  const d = await b.inn('elenco');
  assert.deepEqual(d.messaggi.map((m) => m.chi), ['Carmine', 'Sofia', 'Carmine']);
  assert.equal(d.proposte[0].stato, 'decidere', 'scrivere non decide');
  assert.equal((await b.inn('scrivi', { id: 'a', testo: '  ' })).stato, 400);
});

test('confronto: domanda, consiglio, conclusione; una domanda senza risposta non si salva', async (t) => {
  const b = banco(t, ['Che ne pensi?', 'Prima conta le ricerche.', 'Va bene, chiedo il dato.', 'Domanda']);
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('a', { stato: 'coda' })] } });
  assert.deepEqual(await confronto(b.env, b.grezzo, b.fetchFn), { scambi: 3, idea: 'a' });
  assert.deepEqual((await b.aDO('/inn-elenco')).scambi.map((s) => s.da + '>' + s.a), ['Sofia>Elena', 'Elena>Sofia', 'Sofia>Elena']);
  assert.match(b.chieste[1].messages[0].content, /Sofia a Elena: Che ne pensi\?/);
  assert.deepEqual(await confronto(b.env, b.grezzo, b.fetchFn), { scambi: 0 });
  assert.match(b.chieste[3].system[0].text, /Scrivi a Nina/, 'ogni volta un collega diverso');
});

test('agente nuovo: lo propone solo Vito ed entra in squadra solo con il sì', async (t) => {
  const b = banco(t, ['Ecco.']), nuovoAgente = { nome: 'Irene', ruolo: 'Traduzioni', compito: 'Porta il sito in altre lingue.', fa: ['Controlla le pagine tradotte'] };
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('n1', { nuovoAgente }), idea('n2', { agente: 'Vito', nuovoAgente: { ...nuovoAgente, nome: 'Marco' } }), idea('n3', { agente: 'Vito', nuovoAgente }), idea('n4', { agente: 'Vito', nuovoAgente })],
    lavoro: [{ agente: 'Irene', fatto: 'non c’è ancora' }] } });
  let d = await b.inn('elenco');
  assert.deepEqual(d.proposte.map((p) => p.id).sort(), ['n3', 'n4']); assert.equal(d.squadra.length, 14); assert.ok(d.squadra.some(x=>x.nome==='Enrico')); assert.equal(d.lavoro.length, 0);
  assert.equal((await b.inn('decidi', { id: 'n3', esito: 'si' })).stato, 200);
  assert.equal((await b.inn('decidi', { id: 'n4', esito: 'si' })).stato, 409, 'nome già in squadra');
  await b.aDO('/inn-giro', { file: 'f2', giro: { proposte: [idea('i1', { agente: 'Irene', stato: 'coda' })] } });
  d = await b.inn('elenco');
  assert.equal(d.squadra.at(-1).nome, 'Irene'); assert.equal(d.proposte.find((p) => p.id === 'n3').stato, 'tenuta'); assert.equal(d.proposte.find((p) => p.id === 'i1').agente, 'Irene');
});

test('memoria: parola chiave di Carmine, appunti degli agenti, proposta collegata', async (t) => {
  const b = banco(t, ['Ci penso.']);
  assert.equal((await b.inn('tema', { parola: 'colore del sito' })).ok, true);
  assert.equal((await b.inn('tema', { parola: 'Colore del sito' })).stato, 400, 'niente doppioni');
  assert.equal((await b.inn('tema', { parola: ' ' })).stato, 400);
  assert.equal((await b.inn('tema', { id: 1, testo: 'Non verde' })).ok, true);
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('colore', { tema: 1 }), idea('altra', { tema: 99 })],
    memoria: [{ tema: 1, chi: 'Sofia', testo: 'Il fondo è crema' }, { tema: 99, chi: 'Sofia', testo: 'tema falso' }, { chi: 'Bruno', testo: 'Il glossario è stato tolto' }, { chi: 'Carmine', testo: 'finto' }] } });
  const d = await b.inn('elenco');
  assert.deepEqual(d.memoria.map((m) => [m.tema, m.chi]), [[1, 'Carmine'], [1, 'Sofia'], [null, 'Bruno']]);
  assert.deepEqual(d.proposte.map((p) => [p.id, p.tema]).sort(), [['altra', null], ['colore', 1]]);
  await b.inn('scrivi', { id: 'colore', testo: 'Dimmi' });
  assert.match(b.chieste[0].messages[0].content, /Carmine su «colore del sito»: Non verde[\s\S]*Bruno: Il glossario/);
  await b.inn('tema', { id: 1, chiudi: true }); assert.ok((await b.inn('elenco')).temi[0].chiuso);
  await b.inn('tema', { parola: 'colore del sito' }); assert.equal((await b.inn('elenco')).temi[0].chiuso, null, 'riscritto: si riapre');
});

test('obiettivo e gusti: li riempie il primo giro, poi li cambia solo Carmine e li legge ogni agente', async (t) => {
  const b = banco(t, ['Ecco.']);
  await b.aDO('/inn-giro', { file: 'f1', giro: { profilo: { obiettivo: 'Utilità', gusti: 'Ama il poco testo' }, proposte: [idea('a')] } });
  await b.aDO('/inn-giro', { file: 'f2', giro: { profilo: { obiettivo: 'Altro', gusti: 'Altro' } } });
  assert.deepEqual((await b.inn('elenco')).profilo, { obiettivo: 'Utilità', gusti: 'Ama il poco testo' });
  await b.inn('profilo', { gusti: 'Poche parole' });
  assert.deepEqual((await b.aDO('/inn-stato')).profilo, { obiettivo: 'Utilità', gusti: 'Poche parole' });
  await b.inn('scrivi', { id: 'a', testo: 'Dimmi' });
  assert.match(b.chieste[0].system[0].text, /Obiettivo di tutti: Utilità[\s\S]*Poche parole/);
});

test('tetto di spesa, accesso riservato, numeri senza dati personali', async (t) => {
  const b = banco(t, ['x']);
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('a')] } });
  for (const azione of ['elenco', 'conta', 'decidi', 'scrivi', 'tema', 'profilo']) assert.equal((await b.inn(azione, { id: 'a', esito: 'si', testo: 'x' }, { admin: false })).stato, 401);
  assert.equal((await b.inn('elenco', {}, { da: 'https://altro.invalid' })).stato, 403);
  b.spesa.push({ modello: 'inn:claude-opus-5-6', tin: 600000, tout: 0 });
  assert.equal((await b.inn('scrivi', { id: 'a', testo: 'ciao' })).risposta, null); assert.equal(b.chieste.length, 0);
  b.db.exec("INSERT INTO utenti VALUES ('studente-uno', 'Studente Uno', datetime('now')); INSERT INTO acquisti VALUES ('studente-uno', 'analisi-1', 49, datetime('now'),'EUR')");
  const s = await b.aDO('/inn-stato');
  assert.equal(s.numeri.iscritti.ultimi30, 1);
  assert.deepEqual(s.numeri.acquisti.ultimi30, [{ materia: 'analisi-1', n: 1, euro: 49 }]);
  assert.equal(s.numeri.visitatori.precedenti30, 0);
  assert.doesNotMatch(JSON.stringify(s), /studente-uno|Studente Uno/);
});

test('senza Google collegato la sezione non si ferma', async (t) => {
  const b = banco(t);
  const r = await sincronizzaInnovazione(b.env, async (e, p, c) => (p.startsWith('/inn-') ? b.grezzo(e, p, c) : {}));
  assert.deepEqual(r, { collegato: false });
});

test('In coda non si può promuovere a decisione un’idea priva di prove, conti e criterio',async t=>{
  const b=banco(t);
  await b.aDO('/inn-giro',{file:'1',giro:{proposte:[idea('a',{stato:'coda',prova:'',conti:'',verifica:''})]}});
  await b.aDO('/inn-giro',{file:'2',giro:{aggiorna:[{id:'a',stato:'decidere'}]}});
  assert.equal((await b.aDO('/inn-conta')).decidere,0);
});
test('La riapertura di una quarta decisione non deve superare il limite di tre',async t=>{
  const b=banco(t);
  await b.aDO('/inn-giro',{file:'1',giro:{proposte:['a','b','c'].map(x=>idea(x))}});
  await b.inn('decidi',{id:'a',esito:'no'});
  await b.aDO('/inn-giro',{file:'2',giro:{proposte:[idea('d')]}});
  await b.inn('decidi',{id:'a',esito:'riapri'});
  assert.equal((await b.aDO('/inn-conta')).decidere,3);
});
test('Una proposta identica già rifiutata non deve riapparire con un nuovo identificativo',async t=>{
  const b=banco(t);
  const a=idea('a',{titolo:'Glossario',testo:'Creare un glossario degli integrali'});
  await b.aDO('/inn-giro',{file:'1',giro:{proposte:[a]}});
  await b.inn('decidi',{id:'a',esito:'no'});
  await b.aDO('/inn-giro',{file:'2',giro:{proposte:[{...a,id:'b'}]}});
  assert.equal((await b.aDO('/inn-conta')).decidere,0);
});
test('Le proposte in attesa restano visibili dopo 300 righe di archivio',async t=>{
  const b=banco(t);
  await b.aDO('/inn-giro',{file:'0',giro:{proposte:[idea('iniziale')]}});
  b.db.exec("UPDATE inn_proposte SET mosso=1 WHERE id='iniziale'");
  for(let i=0;i<15;i++) await b.aDO('/inn-giro',{file:String(i+1),giro:{proposte:Array.from({length:20},(_,j)=>idea('x'+(i*20+j),{stato:'scartata'}))}});
  const stato=await b.aDO('/inn-elenco');
  assert.equal(stato.proposte.filter(x=>x.stato==='decidere').length,stato.decidere);
});
function driveFinto(t,b,mode){
  const files=[{name:'stato.json',id:'s',ownedByMe:true}];
  const giro={name:'giro-imp.json',id:'g',size:80,ownedByMe:true};
  const real=globalThis.fetch;
  t.after(()=>{globalThis.fetch=real});
  let error=mode==='errore', tentativi=0;
  globalThis.fetch=async (url,opt)=>{
    if(url.includes('oauth2.googleapis.com/token'))return Response.json({access_token:'sintetico',expires_in:1});
    if(url.includes('upload/drive/'))return Response.json({id:'s'});
    if(url.includes('/files/g?')){tentativi++;if(error)return Response.json({error:{code:503}},{status:503});return Response.json({sintesi:'Prova',proposte:[idea('g')]})}
    if(url.includes('drive/v3/files?')){
      if(mode==='pagine') return Response.json(url.includes('pageToken=pagina2')?{files:[giro]}:{files:[...files,...Array.from({length:99},(_,i)=>({name:'altro'+i,id:'a'+i,ownedByMe:true}))],nextPageToken:'pagina2'});
      return Response.json({files:[...files,giro]});
    }
    throw new Error('URL inatteso nella simulazione');
  };
  const env={GOOGLE_CLIENT_ID:'sintetico',GOOGLE_CLIENT_SECRET:'sintetico'};
  const aDO=(e,p,c)=>p==='/pren-impostazione'?{valore:'finto'}:b.grezzo(e,p,c);
  return {async run(){await b.aDO('/inn-conf',{chiave:'cartella',valore:'cartella-test'});return sincronizzaInnovazione(env,aDO)}, ripristina(){error=false}, tentativi:()=>tentativi};
}
test('Drive, un errore 503 deve lasciare la consegna disponibile per il tentativo successivo',async t=>{
  const b=banco(t), d=driveFinto(t,b,'errore');
  await d.run();d.ripristina(); await d.run();
  assert.equal((await b.aDO('/inn-conta')).decidere,1);
  assert.equal(d.tentativi(),2);
});
test('Drive, la nuova consegna in posizione 101 viene letta',async t=>{
  const b=banco(t),d=driveFinto(t,b,'pagine');await d.run();
  assert.equal((await b.aDO('/inn-conta')).decidere,1);
});
test('Ispezione del contesto, la chat usa un modello condiviso e include solo le misure aggregate del sito',async t=>{
  const b=banco(t,['Risposta A','Risposta B']);
  b.db.exec("INSERT INTO acquisti VALUES ('fittizio','analisi-1',7654.32,date('now'),'EUR')");
  await b.aDO('/inn-giro',{file:'a',giro:{proposte:[idea('a'),idea('b',{agente:'Marco'})]}});
  for(const id of ['a','b']) await b.inn('scrivi',{id,testo:'Quanto abbiamo incassato su Analisi 1?'});
  assert.equal(b.chieste.length,2);
  assert.equal(b.chieste[0].model,b.chieste[1].model);
  assert.notEqual(b.chieste[0].system[0].text,b.chieste[1].system[0].text);
  assert.equal((await b.aDO('/inn-stato')).numeri.acquisti.ultimi30[0].euro,7654.32);
  for(const x of b.chieste){assert.ok(!x.tools?.length);assert.match(JSON.stringify(x),/7\.?654,32/);assert.doesNotMatch(JSON.stringify(x),/fittizio/);}
});
test('I clic sul pagamento restano visibili anche con 80 campagne più frequenti',async t=>{
  const b=banco(t);
  for(let i=0;i<80;i++)b.db.prepare("INSERT INTO eventi VALUES(date('now'),'campagna',?,7)").run('campagna-'+i);
  b.db.exec("INSERT INTO eventi VALUES(date('now'),'ap-clic','analisi-1',3),(date('now'),'fine-anteprima','analisi-1',2),(date('now'),'tasto','analisi-1',1)");
  const ev=(await b.aDO('/inn-stato')).numeri.percorsoAcquisto.ultimi30;
  assert.equal(ev.filter(x=>['ap-clic','fine-anteprima','tasto'].includes(x.evento)).length,3);
});
test('Lezioni pagate e acquisti digitali sono entrambi rappresentati e separati',async t=>{
  const b=banco(t);
  b.db.exec("INSERT INTO lezioni VALUES ('analisi-1','pagata',50,date('now')),('analisi-1','annullata',35,date('now')); INSERT INTO acquisti VALUES ('fittizio','analisi-1',20,date('now'),'EUR')");
  const d=(await b.aDO('/inn-stato')).numeri;
  assert.equal(d.acquisti.ultimi30[0].euro,20);
  assert.equal(d.lezioniPagate?.ultimi30?.[0]?.euro,50);
});
test('EUR e USD non si sommano',async t=>{
  const b=banco(t);
  b.db.exec("INSERT INTO acquisti VALUES ('fittizio','analisi-1',20,date('now'),'eur'),('fittizio','analisi-1',30,date('now'),'USD')");
  const d=(await b.aDO('/inn-stato')).numeri;
  assert.equal(d.acquisti.ultimi30[0].euro,20);
  assert.deepEqual(d.acquistiAltreValute.ultimi30,[{materia:'analisi-1',codice:'USD',n:1,importo:30}]);
});

test('2.0 · il pannello mantiene le idee precedenti e apre tutte le azioni soltanto all’amministratore',async t=>{
  const b=banco(t);
  await b.aDO('/inn-giro',{file:'inizio',giro:{proposte:[idea('vecchia')]}});
  const d=await b.inn('elenco');
  assert.equal(d.centro.versione,'2.0');
  assert.equal(d.centro.valutazioni.length,14);
  assert.equal(d.proposte.length,1);
  assert.equal(d.centro.priorita[0].id,'vecchia');
  for(const a of ['sincronizza','ciclo','fonte','ricerca','rimuovi-fonte','studia','incarico','artefatto','completa','risultato','proponi','stato','layout']){
    assert.equal((await b.inn(a,{},{admin:false})).stato,401);
    assert.equal((await b.inn(a,{},{da:'https://esempio.test'})).stato,403);
  }
});
test('2.0 · Enrico produce un prototipo privato dalla chat e Nina aspetta le due misure reali',async t=>{
  const b=banco(t);
  await b.aDO('/inn-giro',{file:'f1',giro:{proposte:[idea('cerca',{titolo:'Barra di ricerca e freccia che seguono chi legge'})]}});
  const r=await b.inn('scrivi',{id:'cerca',testo:'Mi fai vedere una anteprima?'});
  assert.equal(r.agente,'Enrico');assert.ok(r.incarico);
  const a=await b.inn('artefatto',{id:r.incarico});
  assert.match(a.html,/inn-verifica/);assert.match(a.sorgente,/NavigazioneStudio/);assert.equal(b.chieste.length,0);
  const nina=()=>b.inn('incarico',{id:'cerca',agente:'Nina',richiesta:'Verifica'});
  assert.equal((await nina()).stato,'Da verificare');
  for(const larghezza of [390,1280]){
    assert.ok((await b.inn('layout',{id:r.incarico,larghezza,azioni:7,corpo:600,overflow:false})).ok);
  }
  assert.equal((await nina()).stato,'Completato');
  const d=await b.inn('elenco');
  assert.equal(d.proposte[0].stato,'decidere');assert.ok(!JSON.stringify(d).includes('<!doctype html>'));
});
test('2.0 · i controlli manuali non approvano, non chiamano IA e non creano due volte la stessa anteprima',async t=>{
  const b=banco(t);
  await b.aDO('/inn-giro',{file:'f1',giro:{proposte:[idea('a',{titolo:'Barra di ricerca fissa'})]}});
  await b.inn('decidi',{id:'a',esito:'si'});
  const richieste=[];
  const prendi=async(url,opt)=>{richieste.push(url);assert.equal(opt.redirect,'manual');return new Response('Programma e integrazione per parti. '.repeat(20),{headers:{'content-type':'text/html'}})};
  for(let i=0;i<2;i++)assert.equal((await cicloInnovazione(b.env,b.grezzo,{prendi})).ok,true);
  const d=await b.inn('elenco');
  assert.equal(d.centro.fonti.length,5);assert.equal(richieste.length,5);assert.ok(d.centro.fonti.every(f=>f.esito==='Prima lettura'));
  assert.equal(d.centro.incarichi.filter(x=>x.anteprima).length,1);assert.equal(d.proposte[0].stato,'approvata');assert.equal(b.chieste.length,0);
});
test('2.0 · Dario calcola il pareggio senza chiamata a pagamento',async t=>{
 const b=banco(t);
 await b.aDO('/inn-giro',{file:'f1',giro:{proposte:[idea('a')]}});
 const r=await b.inn('incarico',{id:'a',agente:'Dario',richiesta:'Quante unità?',economia:{valuta:'EUR',prezzoNetto:40,costoVariabileUnitario:15,costiFissi:501}});
 assert.match(r.messaggio,/21/);assert.equal(b.chieste.length,0);
});
test('2.0 · un tema produce una scheda in coda, si passa alla decisione solo con prove e si chiude con una misura',async t=>{
 const b=banco(t,[JSON.stringify({titolo:'Esempio',testo:'Ipotesi',prova:'',conti:'',verifica:''})]);
 await b.inn('tema',{parola:'Semplificare la ricerca'});
 assert.equal((await b.inn('proponi',{id:1})).ok,true);
 const id=(await b.inn('elenco')).proposte[0].id;
 assert.ok((await b.inn('stato',{id,stato:'decidere'})).errore);
 assert.ok((await b.inn('completa',{id,prova:'Test di lettura',conti:'2 ore di lavoro',verifica:'Quota con esito a 14 giorni'})).ok);
 assert.ok((await b.inn('stato',{id,stato:'decidere'})).ok);
 assert.ok((await b.inn('decidi',{id,esito:'si'})).ok);
 assert.ok((await b.inn('stato',{id,stato:'online',url:'https://ripetizionidianalisi.com/analisi-1'})).ok);
 assert.ok((await b.inn('stato',{id,stato:'tenuta'})).errore);
 assert.ok((await b.inn('risultato',{id,indicatore:'Quota con esito',prima:'3%',dopo:'5%',nota:'Dati sintetici'})).ok);
 assert.ok((await b.inn('stato',{id,stato:'tenuta'})).ok);
 assert.equal((await b.inn('elenco')).centro.valutazioni.find(x=>x.nome==='Ada').verificate,1);
});
test('2.0 · fonti, segnale di abbandono, riapertura di una scheda già messa in coda',async t=>{
 const b=banco(t);
 assert.ok((await b.inn('fonte',{tipo:'Didattica',titolo:'Corso',url:'https://www.unibo.it/it'})).ok);
 assert.ok((await b.inn('fonte',{tipo:'Didattica',titolo:'Corso',url:'http://www.unibo.it/it'})).errore);
 b.db.exec("INSERT INTO eventi VALUES(date('now'),'tasto','analisi-1',21)");
 const d=await b.inn('elenco'),s=d.centro.segnali.find(x=>x.agente==='Marco');assert.ok(s);
 assert.ok((await b.inn('studia',{id:s.id})).ok);assert.ok((await b.inn('studia',{id:s.id})).errore);
 const e=await b.inn('elenco');assert.equal(e.proposte.filter(x=>x.stato==='coda').length,1);
});

test('2.0 · confronto automatico solo con 14+14 giornate complete, senza doppioni, giorno di rilascio o approvazione automatica',async t=>{
  const b=banco(t);
  await b.aDO('/inn-giro',{file:'x',giro:{proposte:[idea('misura')]}});
  await b.inn('decidi',{id:'misura',esito:'si'});
  assert.ok((await b.inn('stato',{id:'misura',stato:'online',url:'https://ripetizionidianalisi.com/analisi-1/'})).ok);
  const giorno=86400000, t0=Date.now()-16*giorno;
  b.db.prepare("UPDATE inn_online SET quando=?").run(t0);
  for(let i=-14;i<=14;i++){
    if(i===14)continue;
    b.db.prepare("INSERT INTO pagine VALUES(?,'analisi-1',?)").run(new Date(t0+i*giorno).toISOString().slice(0,10),i<0?10:i>0?12:500);
  }
  await b.aDO('/inn-v2-ricarica');
  assert.equal((await b.inn('elenco')).centro.risultati.length,0);
  b.db.prepare("INSERT INTO pagine VALUES(?,'analisi-1',12)").run(new Date(t0+14*giorno).toISOString().slice(0,10));
  await b.aDO('/inn-v2-ricarica');await b.aDO('/inn-v2-ricarica');
  await b.aDO('/inn-giro',{file:'y',giro:{aggiorna:[{id:'misura',stato:'tenuta'}]}});
  const d=await b.inn('elenco');
  assert.deepEqual(d.centro.risultati.map(x=>[x.prima,x.dopo]),[['140','168']]);
  assert.equal(d.proposte[0].stato,'online');
});

test('2.0 · fonti molto lunghe o troncate preservano il lavoro di Enrico e non espongono indirizzi',async t=>{
  const b=banco(t);
  await b.aDO('/inn-giro',{file:'x',giro:{proposte:[idea('cerca',{titolo:'Barra di ricerca fissa'})]}});
  await b.inn('decidi',{id:'cerca',esito:'si'});
  const pagine=[
    '<main>Programma di esame. '+ 'a'.repeat(240000)+' '+ 'Integrali ed equazioni. '.repeat(40)+' prova@esempio.org</main>',
    '<html><head><script>'+'z'.repeat(380000),
    '<nav>Menu</nav><main>'+ 'Esercizi e studio. '.repeat(40)+'<script>'+ 'abc'.repeat(150000),
    '<main>'+ 'Esame di analisi. '.repeat(70)+'</main><p>prova@esempio.org</p>',
    'A'.repeat(340000)
  ];
  let prima=true;
  const prendi=async()=>{
    prima=prima&&!!b.db.prepare('SELECT id FROM inn_incarichi WHERE materiale IS NOT NULL').get();
    return new Response(pagine.shift(),{headers:{'content-type':'text/html'}});
  };
  const inizio=performance.now();
  const r=await cicloInnovazione(b.env,b.grezzo,{prendi});
  assert.ok(prima);assert.ok(r.ok);assert.match(r.messaggio,/3 su 5/);
  const a=await b.inn('elenco');assert.equal(a.centro.ciclo.esito,'Parziale');
  assert.equal(a.centro.incarichi.filter(x=>x.anteprima).length,1);
  const estratti=b.db.prepare('SELECT estratto FROM inn_fonti').all().map(x=>x.estratto).join(' ');
  assert.doesNotMatch(estratti,/@|[az]{50}/);
  assert.ok(performance.now()-inizio<3000);
});

const richiestaIA={id:'a',agente:'OpenAI',richiesta:'Verifica i dati.'};
const configurazioneIA=async t=>{
  const b=banco(t);
  await b.aDO('/inn-giro',{file:'origine-ia',giro:{proposte:[idea('a',{titolo:'Studio guidato',prova:'Metti a confronto due periodi'})]}});
  b.env.OPENAI_API_KEY='chiave-di-prova';
  return b;
};
const esitoAI=(extra={})=>Response.json({
  model:'gpt-6.2-sol',status:'completed',service_tier:'default',
  usage:{input_tokens:4000,output_tokens:200,input_tokens_details:{cached_tokens:1000,cache_write_tokens:1000,cache_write_tokens_details:{ttl_30m_tokens:700,ttl_12h_tokens:300}}},
  output:[{type:'reasoning',summary:[]},{type:'message',role:'assistant',content:[{type:'output_text',text:'Misurare le conclusioni separando ospiti e iscritti.'}]}],...extra
});
test('OpenAI · senza chiave si vede il contatore ma nessun tentativo o ripiego su Claude',async t=>{
  const b=await configurazioneIA(t); delete b.env.OPENAI_API_KEY;
  const x=await b.inn('elenco');
  assert.equal(x.centro.openai.configurato,false);
  assert.equal(x.centro.openai.percentualeEur,0);
  assert.equal(x.squadra.filter(a=>a.nome==='OpenAI').length,1);
  assert.match((await b.inn('incarico',richiestaIA)).errore,/collegare/);
  assert.equal(b.chieste.length,0);
  assert.equal((await b.aDO('/inn-elenco')).centro.incarichi.length,0);
});
test('OpenAI · unico invio esplicito, solo scheda e misure, ricalcolo in USD e in euro e nessuna decisione',async t=>{
  const b=await configurazioneIA(t),oggi=new Date().toISOString().slice(0,10);
  const cambioFn=async url=>{
    assert.equal(url,'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml');
    return new Response("<Cube><Cube time='"+oggi+"'><Cube currency='USD' rate='1.25'/></Cube></Cube>");
  };
  await b.inn('elenco',{},{cambioFn});
  await b.aDO('/inn-profilo',{gusti:'Memoria riservata'});
  await b.aDO('/inn-scrivi',{id:'a',chi:'Carmine',testo:'Conversazione riservata'});
  const richieste=[];
  const prendi=async(url,opt)=>{richieste.push({url,opt});return esitoAI()};
  const x=await b.inn('incarico',{...richiestaIA,richiesta:'Valuta test@esempio.org sk-segreto +39 3331234567.'},{prendi});
  assert.equal(x.stato,'Completato');assert.match(x.messaggio,/ospiti/);
  assert.equal(richieste.length,1);
  const {url,opt}=richieste[0],corpo=JSON.parse(opt.body);
  assert.equal(url,'https://api.openai.com/v1/responses');assert.equal(opt.redirect,'error');
  assert.equal(opt.headers.authorization,'Bearer chiave-di-prova');
  assert.equal(corpo.store,false);assert.equal(corpo.model,'gpt-6.2-sol');assert.equal(corpo.max_output_tokens,1600);
  assert.equal(corpo.tools,undefined);assert.match(corpo.input,/Studio guidato/);
  assert.doesNotMatch(opt.body,/riservata|segreto|esempio.org|3331234567|chiave-di-prova/);
  const d=await b.inn('elenco'), c=d.centro.openai;
  assert.equal(d.proposte[0].stato,'decidere');assert.equal(c.configurato,true);
  assert.equal(c.chiamate,1);assert.equal(c.entrata,4000);assert.equal(c.uscita,200);
  assert.equal(c.usd,0.00935);assert.ok(Math.abs(c.eur-0.00748)<1e-10);
  assert.ok(Math.abs(c.percentualeEur-0.001496)<1e-10);assert.ok(Math.abs(c.percentualeUsd-0.00187)<1e-10);
  assert.equal(d.messaggi.at(-1).chi,'OpenAI');assert.equal(b.spesa.length,0);
  assert.doesNotMatch(JSON.stringify(d),/chiave-di-prova/);
  assert.equal((await b.aDO('/inn-stato')).centro,undefined);
});
test('OpenAI · solo un utente autenticato può chiedere un parere, il browser non scrive token o cambio',async t=>{
  const b=await configurazioneIA(t);
  for(const a of ['ai-prenota','ai-registra','ai-cambio'])assert.equal((await b.inn(a,{id:'x',stato:'completato'})).stato,404);
  assert.equal((await b.inn('incarico',richiestaIA,{admin:false})).stato,401);
  assert.equal((await b.inn('incarico',richiestaIA,{da:'https://esempio.org'})).stato,403);
  assert.equal((await b.aDO('/inn-elenco')).centro.openai.chiamate,0);
  assert.equal(b.chieste.length,0);
});
test('OpenAI · il consumo incompleto è registrato, quello di una risposta persa resta incerto, un rifiuto non viene addebitato',async t=>{
  const b=await configurazioneIA(t);
  const chiama=prendi=>b.inn('incarico',richiestaIA,{prendi});
  const no=await chiama(async()=>new Response('dettagli privati',{status:429}));
  assert.equal(no.stato,'Bloccato');assert.doesNotMatch(no.messaggio,/dettagli privati/);
  assert.equal((await b.aDO('/inn-elenco')).centro.openai.incerti,0);
  assert.equal((await chiama(async()=>esitoAI({status:'incomplete'}))).stato,'Bloccato');
  assert.equal((await chiama(async()=>{throw Error('interrotto')})).stato,'Bloccato');
  assert.equal((await chiama(async()=>esitoAI({usage:null}))).stato,'Bloccato');
  const c=(await b.inn('elenco')).centro.openai;
  assert.equal(c.chiamate,1);assert.equal(c.incerti,2);assert.equal(c.eur,null);
  assert.equal(b.chieste.length,0);
});
test('OpenAI · la firma di un parere è riservata al revisore, un giro esterno non può produrlo o addebitarlo',async t=>{
  const b=await configurazioneIA(t);
  await b.aDO('/inn-giro',{file:'esempio',giro:{proposte:[idea('x',{agente:'OpenAI'})],lavoro:[{agente:'OpenAI',fatto:'lavorato'}],scambi:[{da:'OpenAI',a:'Luca',testo:'Messaggio'}]}});
  const d=await b.inn('elenco');
  assert.equal(d.proposte.length,1);assert.equal(d.lavoro.length,0);assert.equal(d.scambi.length,0);
  assert.equal(d.centro.openai.chiamate,0);
});


test('consumi: token dei giri e crediti API separati, misure incomplete ignorate, euro con il cambio letto', async (t) => {
  const b = banco(t), ieri = new Date(Date.now() - 86400000).toISOString().slice(0, 10), oggi = new Date().toISOString().slice(0, 10);
  let k = (await b.inn('elenco')).consumi;
  assert.equal(k.api, null); // senza contatore non si mostra zero
  assert.equal(k.cambio, null);
  b.db.exec(`CREATE TABLE sg_ia (giorno TEXT, modello TEXT, chiamate INTEGER, tin INTEGER, tout INTEGER);
    INSERT INTO sg_ia VALUES ('${oggi}','inn:claude-opus-5-6',3,100000,10000),('${ieri}','inn:claude-opus-5-6',1,50000,0),('${oggi}','pi:claude-sonnet-5-5',9,900000,900000)`);
  const giro = (consumo) => ({ sintesi: 'Fatto', consumo });
  await b.aDO('/inn-giro', { file: 'a', giro: giro({ richieste: 40, entrata: 1000, scrittura: 200000, rilettura: 5000000, uscita: 30000 }) });
  await b.aDO('/inn-giro', { file: 'b', giro: giro({ richieste: 40, entrata: 1000, scrittura: 'molti', rilettura: 1, uscita: 5 }) });
  await b.aDO('/inn-giro', { file: 'c', giro: giro() });
  await b.aDO('/inn-conf', { chiave: 'cambio', valore: JSON.stringify({ usd: 1.25, giorno: oggi, letto: Date.now() }) });
  k = (await b.inn('elenco')).consumi;
  assert.ok(Math.abs(k.api.oggi.usd - 0.6) < 1e-9);
  assert.equal(k.api.oggi.n, 3);
  assert.equal(k.api.settimana.token, 160000);
  assert.equal(k.giri.oggi.n, 1);
  assert.equal(k.giri.oggi.token, 5231000);
  assert.ok(Math.abs(k.giri.oggi.usd - 3.204) < 1e-9);
  assert.equal(k.senzaMisura, 2);
  assert.deepEqual(k.cambio, { usd: 1.25, giorno: oggi });
});

test('iscritti per lingua e ordini pagati per Paese: solo conteggi', async (t) => {
  const b = banco(t);
  const oggi = new Date().toISOString();
  b.db.exec(`ALTER TABLE utenti ADD COLUMN lingua TEXT; CREATE TABLE ordini_stripe (id TEXT, email TEXT, in_centesimi INTEGER, fatturazione TEXT, pagato TEXT)`);
  const u = b.db.prepare('INSERT INTO utenti (email, nome, creato, lingua) VALUES (?, ?, ?, ?)');
  u.run('a@prova.it', 'A', oggi, 'it'); u.run('b@prova.it', 'B', oggi, 'it'); u.run('c@prova.it', 'C', oggi, 'es'); u.run('d@prova.it', 'D', oggi, null);
  const r = b.db.prepare('INSERT INTO ordini_stripe VALUES (?, ?, ?, ?, ?)');
  r.run('1', 'a@prova.it', 4900, JSON.stringify({ nome: 'Anna', paese: 'IT' }), oggi);
  r.run('2', 'c@prova.it', 4410, JSON.stringify({ nome: 'Carla', paese: 'ES' }), oggi);
  r.run('3', 'b@prova.it', 5500, JSON.stringify({ nome: 'Bruno', paese: 'IT' }), null);
  const { numeri } = await b.aDO('/inn-stato');
  assert.deepEqual(numeri.iscrittiPerLingua.ultimi30, [{ lingua: 'it', n: 2 }, { lingua: 'es', n: 1 }, { lingua: 'nd', n: 1 }]);
  assert.deepEqual(numeri.acquistiPerPaese.ultimi30, [{ paese: 'ES', ordini: 1, euro: 44.1 }, { paese: 'IT', ordini: 1, euro: 49 }]);
  assert.ok(!/prova\.it|Anna|Carla/.test(JSON.stringify(numeri)));
});
