// Da eseguire dopo gli script dei capitoli condivisi, dalla radice del progetto.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, globSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import katex from 'katex';
import { BANCHE_DE, BANCHE_FR, compilaBanca } from '../src/lib/banca-eserciziario.mjs';
import { problemi } from './eserciziario/problemi-fisica.mjs';
import { schemaEserciziario } from '../src/lib/testi-eserciziario.mjs';
import { struttura } from '../src/plugins/struttura.mjs';

const pulisci = s => s.replace(/(\d)\{,\}(?=\d)/g, '$1.').replace(/\\text\{[^{}]*\}/g, '\\text{}').replace(/\s/g, '');
function controlla(tex) {
  katex.renderToString(tex, { strict: false, throwOnError: true, displayMode: true });
  assert.doesNotMatch(tex, /[\x00-\x08\x0b-\x1f]|undefined|@[a-z0-9]/i);
  // Il valore JavaScript NaN resta un errore anche nel testo. Le lettere
  // minuscole interne a parole come "dominante" sono invece prosa normale.
  assert.doesNotMatch(tex, /NaN/);
  assert.doesNotMatch(tex.replace(/\\text\{[^{}]*\}/g, ''), /nan/i);
  assert.doesNotMatch(tex, /\bnan\b/i);
  return pulisci(tex);
}
test('Controllo dei valori non numerici e dei termini in lingua naturale', () => {
  for (const parola of ['dominante', 'finance', 'Kostenanteile']) {
    assert.doesNotThrow(() => controlla(String.raw`\text{${parola}}`));
  }
  for (const valore of ['NaN', 'x=nan', '2NaN', 'NAN', String.raw`\text{NaN}`, String.raw`\text{valore nan}`]) {
    assert.throws(() => controlla(valore), assert.AssertionError);
  }
});
test('Sostituzioni in unità SI e angoli in gradi negli esempi di fisica', () => {
  const T=String.raw;
  const guide=[];
  const {serie,col}=problemi({gruppo(){},es(){},guida:(_,passi)=>guide.push(passi)});
  const valori=col('10 15 45 60 40 20 30');
  serie(1,'',[[T`\alpha:°`,valori]],T`\theta:°`,a=>90-a,'',T`90^\circ-@1`,'angoli');
  serie(1,'',[['d:m',valori]],'t:s',d=>d/3e8,'',T`\frac{@1}{@c}`,'tempo');
  assert.equal(guide[0].at(-2),T`\theta=90^\circ-30^\circ`);
  assert.equal(guide[0].at(-1),T`\theta=60^\circ`);
  assert.equal(guide[1].at(-3),T`t=\frac{d}{c}`);
  assert.equal(guide[1].at(-2),T`t=\frac{30}{(3{,}00\cdot10^{8})}\,\mathrm{s}`);
  assert.equal(guide[1].at(-1),T`t=1\cdot10^{-7}\,\mathrm{s}`);
});
function formule(s) {
  const parti = s.split('$');
  assert.equal(parti.length % 2, 1, s);
  return parti.filter((_,i) => i%2).map(controlla);
}
const percorsi = globSync('strumenti/eserciziario/corsi/*/*.mjs');
function controllaSchema(schema, lingua) {
  if (!schema) return;
  const localizzato = schemaEserciziario(schema, lingua);
  if (['de','fr'].includes(lingua) && schema.titolo) assert.notEqual(localizzato.titolo, schema.titolo);
  const figura = struttura(localizzato, lingua === 'en');
  assert.match(figura, /<svg [^>]+role="img" aria-label="[^"]+"/);
  assert.doesNotMatch(figura, /NaN|undefined|Infinity|katex-error/);
}
assert.ok(percorsi.length);
for (const [lingua, banche] of [['de', BANCHE_DE], ['fr', BANCHE_FR]]) {
  test('Eserciziari ' + lingua + ' verificati per materia e capitolo', () => {
    const id = percorsi.map(p => p.split('/').slice(-2).join('/').replace(/\.mjs$/, ''));
    assert.equal(id.filter(k => k.startsWith('analisi-3/') && banche.has(k)).length, 8);
    assert.equal(id.filter(k => k.startsWith('fisica-semestre-filtro/') && banche.has(k)).length, 7);
    for (const k of banche) assert.ok(id.includes(k), k);
    assert.ok(banche.size >= 298);
    if (process.env.ESERCIZIARI_COMPLETI === '1') assert.deepEqual(new Set(id), banche);
    for (const nome of ['banche','schemi']) {
      const testi = JSON.parse(readFileSync('src/data/eserciziario-' + nome + '-' + lingua + '.json', 'utf8'));
      for (const [it, testo] of Object.entries(testi)) {
        assert.ok(testo.trim(), it);
        assert.doesNotMatch(testo, /\bZX\d+|<unk>|undefined|▁/);
        assert.deepEqual(testo.match(/\$[^$]+\$/g), it.match(/\$[^$]+\$/g), it);
      }
    }
  });
}
for (const path of percorsi) {
  const id = path.split('/').slice(-2).join('/').replace(/\.mjs$/, '');
  const lingue = ['it', 'en', 'es'];
  if (BANCHE_DE.has(id)) lingue.push('de');
  if (BANCHE_FR.has(id)) lingue.push('fr');
  test(id + ' · tracce, livelli, guide, rimandi e formule ' + lingue.join('/').toUpperCase(), async () => {
    const banca = (await import(pathToFileURL(resolve(path)))).default;
    let riferimento;
    for (const lingua of lingue) {
      const origine = lingua === 'it' ? 'src/content' : 'src/content-' + lingua;
      const teoria = readFileSync(origine + '/teoria/' + id + '.md', 'utf8');
      const dati = compilaBanca(banca, lingua);
      const viste = new Set();
      const struttura = [];
      let n = 0;
      for (const p of dati.paragrafi) {
        const livelli = new Set();
        for (const a of p.teoria) assert.ok(teoria.includes('{#' + a + ' ') || teoria.includes('{#' + a + '}'), lingua + ' #' + a);
        struttura.push([p.slug, p.teoria]);
        assert.equal(p.guide.length,2);
        for (const g of p.guide) {
          assert.ok(g.passaggi.length >= 3, p.slug + ': mostrare i passaggi intermedi');
          if (['statica','meccanica-razionale','scienza-delle-costruzioni','idraulica'].includes(id.split('/')[0])) {
            assert.ok(g.schema, p.slug + ': disegno della guida');
          }
          if (g.schema) assert.ok(p.gruppi.some(gr => gr.schema === g.schema && gr.consegna === g.domanda));
          struttura.push([formule(g.domanda),g.passaggi.map(controlla),formule(g.spiegazione)]);
        }
        for (const g of p.gruppi) {
          controllaSchema(g.schema, lingua);
          struttura.push([formule(g.consegna),g.schema]);
          for (const e of g.esercizi) {
            assert.equal(e.n,++n);
            livelli.add(e.l);
            const t = e.t.slice(2,-2);
            if (['meccanica-razionale','scienza-delle-costruzioni','idraulica'].includes(id.split('/')[0])) {
              assert.match(e.r, /^\\begin\{gathered\}.+?=.+?\\\\.+?(?:=|\\simeq ).+?\\end\{gathered\}$/);
            }
            const chiave = g.consegna + ' ' + t.replace(/\s+/g,'');
            assert.ok(!viste.has(chiave), lingua + ' #' + n + ' doppione: ' + chiave);
            viste.add(chiave);
            struttura.push([e.n,e.l,controlla(t),controlla(e.r)]);
          }
        }
        assert.equal(livelli.size,3,p.slug);
      }
      if (!riferimento) riferimento = struttura;
      else {
        assert.equal(struttura.length,riferimento.length);
        struttura.forEach((v,i) => assert.deepEqual(v,riferimento[i],lingua + ' voce ' + i));
      }
    }
  });
}

test('Virgole decimali e separatori delle coordinate nelle tre lingue', () => {
  function dati({parte,gruppo,es,guida}) {
    for (const slug of ['prima','seconda']) {
      const t = 'Calcolare $2{,}5t$.|Calculate $2{,}5t$.|Calcular $2{,}5t$.';
      parte(slug,'Prova|Test|Prueba',['a']);
      gruppo(t);
      es(1,'(1,2{,}5)','(1,2{,}5)');
      for(const k of [1,2]) guida(t,['x=2{,}5',String(k),'x=2{,}5'],t);
    }
  }
  for(const [lingua,num] of [['it','2{,}5'],['en','2.5'],['es','2{,}5']]) {
    const {gruppi:[g], guide:[guida]} = compilaBanca(dati, lingua).paragrafi[0];
    assert.ok(g.consegna.includes(num));
    assert.ok(guida.domanda.includes(num) && guida.spiegazione.includes(num));
    assert.equal(guida.passaggi[0], 'x='+num);
    assert.equal(g.esercizi[0].t, '$$(1,'+num+')$$');
    assert.equal(g.esercizi[0].r, '(1,'+num+')');
  }
});

test('Meccanica razionale · forma simbolica e arrotondamento dei risultati', async () => {
  const {problemi: meccanica} = await import('./eserciziario/problemi-meccanica.mjs');
  const tracce=[], guide=[];
  const {serie,col} = meccanica({gruppo(){},es:(_,t,r)=>tracce.push(r),guida:(_,p)=>guide.push(p)});
  const T=String.raw;
  const campi=[['F:N',col('1 -2 0 6 3 0.003 5')],['m:kg',col('3 3 5 4 3 3 3')]];
  serie(2,'',campi,'a:m/s^2',(f,m)=>f/m,'F=ma',T`\frac{@1}{@2}`,'moto');
  assert.equal(tracce[0],T`\begin{gathered}a=\frac{F}{m}\\a\simeq 0{,}33\,\mathrm{m/s^2}\end{gathered}`);
  assert.ok(tracce[1].includes(T`a\simeq -0{,}67`));
  assert.ok(tracce[3].includes(T`a=1{,}50`));
  assert.ok(tracce[5].includes(T`a=1\cdot10^{-3}`));
  assert.equal(guide[0].at(-3),T`a=\frac{F}{m}`);
  assert.equal(guide[0].at(-1),T`a\simeq 1{,}67\,\mathrm{m/s^2}`);
});

test('Scienza delle costruzioni · precisione di piccoli valori di energia e freccia', async () => {
  const {problemiStrutture} = await import('./eserciziario/problemi-meccanica.mjs');
  const risposte=[];
  const {serie,col}=problemiStrutture({gruppo(){},es:(_,t,r)=>risposte.push(r)});
  const valori=col('0.03125 0.000123456 -0.035167 0 0.33 1.2345 12');
  serie(1,'',[['d:m',valori]],'v:m',d=>d,null,'@1');
  assert.ok(risposte[0].includes('v=0{,}03125'));
  assert.ok(risposte[1].includes('v\\simeq 1{,}235\\cdot10^{-4}'));
  assert.ok(risposte[2].includes('v\\simeq -0{,}03517'));
  assert.ok(risposte[3].includes('v=0\\,'));
});

test('Idraulica · peso specifico, densità, viscosità e cifre significative', async () => {
  const {problemiIdraulica} = await import('./eserciziario/problemi-meccanica.mjs');
  const righe=[], esempi=[];
  const {serie,col}=problemiIdraulica({gruppo(){},es:(_,t,r)=>righe.push(r),guida:(_,g)=>esempi.push(g)});
  const T=String.raw;
  const h=['h:m',col('1.23 0.000321 0.32 12.9 1 4 2')];
  serie(1,'',[h],'p:kPa',h=>9.81*h,'p=\\gamma h',T`@gamma\cdot @1`,'pressione');
  assert.ok(righe[0].includes(T`p\simeq 12{,}1`));
  assert.ok(righe[1].includes(T`p\simeq 3{,}15\cdot10^{-3}`));
  assert.ok(righe[3].includes(T`p\simeq 127`));
  assert.equal(esempi[0].at(-3),T`p=\gamma\cdot h`);
  assert.equal(esempi[0].at(-2),T`p=(9{,}81)\cdot 2\,\mathrm{kPa}`);
  serie(2,'',[h],'a:kg/s',h=>1000*1e-6*h,'a=\\rho\\nu h',T`@rho\cdot @nu\cdot @1`,'viscosità');
  assert.equal(esempi[1].at(-3),T`a=\rho\cdot \nu\cdot h`);
  assert.equal(esempi[1].at(-2),T`a=(1000)\cdot (10^{-6})\cdot 2\,\mathrm{kg/s}`);
});

test('Statistica · code normali, correzione di Bonferroni e traduzione della decisione', async () => {
  const banca = (await import('./eserciziario/corsi/statistica/test-di-ipotesi.mjs')).default;
  for (const [lingua,dec,esito] of [['it','{,}','Non rifiutare'],['en','.','Do not reject'],['es','{,}','No rechazar']]) {
    const parti = compilaBanca(banca,lingua).paragrafi;
    const coda = parti.find(p=>p.slug==='decisione').guide[1];
    const bonferroni = parti.find(p=>p.slug==='varianza').guide[1];
    assert.equal(coda.passaggi.at(-1), 'p\\simeq 0'+dec+'0349');
    assert.ok(bonferroni.passaggi.at(-1).includes('p_B=0'+dec+'063'));
    assert.ok(bonferroni.passaggi.at(-1).includes(esito));
  }
});

test('Statistica · intervalli, esiti multipli e precisione dei risultati', async () => {
  const {inferenza} = await import('./eserciziario/inferenza.mjs');
  const {risposta,intervallo} = inferenza({});
  assert.equal(risposta('[I]',intervallo(-2.5,0.5)), 'I=[-3;\\,-2]');
  assert.equal(risposta('[I]',intervallo(0,1/3)), 'I\\simeq [-0{,}3333;\\,0{,}3333]');
  assert.equal(risposta('r n',[-0.00125,12]), '\\begin{gathered}r\\simeq -0{,}0013\\\\n=12\\end{gathered}');
  assert.throws(()=>risposta('[I]',[20,10]));
  assert.throws(()=>risposta('s',NaN));
});

test('Geometria del primo anno · didascalia e nome accessibile delle figure in ogni lingua', async () => {
  for (const capitolo of ['geometria-piano-triangoli','parallele-e-quadrilateri','dati-e-statistica']) {
    const banca = (await import('./eserciziario/corsi/matematica-superiori-1/'+capitolo+'.mjs')).default;
    const parti = compilaBanca(banca).paragrafi;
    for (const item of parti.flatMap(p=>[...p.gruppi,...p.guide])) {
      const schema=item.schema;
      if (capitolo==='dati-e-statistica'&&!schema) continue;
      assert.ok(schema);
      for (const [lingua,t] of [['it',schema.titolo],['en',schema.titoloEn],['es',schema.titoloEs]]) {
        const html=struttura({...schema,spagnolo:lingua==='es'},lingua==='en');
        assert.ok(t && html.includes('aria-label="'+t+'"') && html.includes('<figcaption>'+t+'</figcaption>'),t);
      }
    }
  }
});

test('Geometria del secondo anno · figure e risultati esatti con radicali e pi greco', async()=>{
  for (const capitolo of ['circonferenza-e-poligoni','equivalenza-e-aree','pitagora-e-teoremi-di-euclide','similitudine-e-talete']) {
    const banca = (await import('./eserciziario/corsi/matematica-superiori-2/'+capitolo+'.mjs')).default;
    const parti = compilaBanca(banca).paragrafi;
    for(const item of parti.flatMap(p=>[...p.gruppi,...p.guide])) {
      assert.ok(item.schema?.titoloEn && item.schema?.titoloEs);
      assert.equal(item.schema.etichetteGrandi,1);
    }
    const guida = slug=>parti.find(p=>p.slug===slug).guide.at(-1).passaggi.at(-1);
    if(capitolo==='circonferenza-e-poligoni') {
      assert.ok(guida('settori').includes('160\\pi\\,\\mathrm{cm}^2'));
      assert.ok(guida('regolari').includes('96\\sqrt3\\,\\mathrm{cm}^2'));
    }
    if(capitolo==='pitagora-e-teoremi-di-euclide') {
      assert.ok(guida('notevoli').includes('75\\sqrt{3}\\,\\mathrm{cm}^2'));
    }
  }
});

test('Coniche del terzo anno · assi, segni, punti comuni e didascalie',async()=>{
  for(const capitolo of ['ellisse','iperbole','trasformazioni-e-coniche']){
    const banca=(await import('./eserciziario/corsi/matematica-superiori-3/'+capitolo+'.mjs')).default;
    const parti=compilaBanca(banca).paragrafi;
    const schemi=parti.flatMap(p=>p.gruppi.map(g=>g.schema)).filter(Boolean);
    assert.ok(schemi.length>=3);
    for(const s of schemi){
      for(const [lingua,t] of [['it',s.titolo],['en',s.titoloEn],['es',s.titoloEs]]){
        const html=struttura({...s,spagnolo:lingua==='es'},lingua==='en');
        assert.ok(t && html.includes('aria-label="'+t+'"') && html.includes('<figcaption>'+t+'</figcaption>'));
      }
    }
    const guida=(id,i)=>parti.find(p=>p.slug===id).guide[i].passaggi.at(-1);
    if(capitolo==='ellisse')assert.equal(guida('traslate',1),'(-5;-14),\\quad (-5;10)');
    if(capitolo==='iperbole')assert.equal(guida('omografica',0),'(x+3)(y-2)=-7');
    if(capitolo==='trasformazioni-e-coniche'){
      const es=parti.find(p=>p.slug==='intersezioni').gruppi[2].esercizi;
      assert.ok(es.some(e=>e.r.includes('(0;')));
      assert.ok(es.some(e=>e.r.includes('\\pm')));
      assert.equal(guida('intersezioni',1),'(-3;8),\\quad (3;8)');
    }
  }
});

test('Quarto anno · figure, misure cubiche e valori principali',async()=>{
  for(const capitolo of ['trigonometria','geometria-solida','funzioni-goniometriche','disequazioni-goniometriche']){
    const banca=(await import('./eserciziario/corsi/matematica-superiori-4/'+capitolo+'.mjs')).default;
    const parti=compilaBanca(banca).paragrafi;
    const items=parti.flatMap(p=>[...p.gruppi,...p.guide]);
    const schemi=items.map(g=>g.schema).filter(Boolean);
    assert.ok(schemi.length>=3);
    if(['trigonometria','geometria-solida'].includes(capitolo))assert.equal(schemi.length,items.length);
    for(const s of schemi){
      for(const [lingua,t] of [['it',s.titolo],['en',s.titoloEn],['es',s.titoloEs]]){
        const html=struttura({...s,spagnolo:lingua==='es'},lingua==='en');
        assert.ok(t && html.includes('aria-label="'+t+'"') && html.includes('<figcaption>'+t+'</figcaption>'));
      }
    }
    const fine=id=>parti.find(p=>p.slug===id).guide.at(-1).passaggi.at(-1);
    if(capitolo==='geometria-solida')assert.equal(fine('sfera'),'V=768\\pi\\,\\mathrm{cm}^3');
    if(capitolo==='funzioni-goniometriche')assert.equal(fine('inverse'),'-\\frac{3\\pi}{8}');
    if(capitolo==='trigonometria')assert.equal(fine('seni'),'n=2');
  }
});

test('Quinto anno · grafici localizzati, derivata inversa e ottimizzazione',async()=>{
  for(const [capitolo,id,risultato] of [
    ['derivate','inversa',"g'(-3)=\\frac{1}{8}"],
    ['teoremi-calcolo-differenziale','cauchy','c=12'],
    ['studio-di-funzione','problemi','x=5,\\quad V_{\\max}=2000']
  ]){
    const banca=(await import('./eserciziario/corsi/matematica-superiori-5/'+capitolo+'.mjs')).default;
    const parti=compilaBanca(banca).paragrafi;
    const figure=parti.flatMap(p=>[...p.gruppi,...p.guide]).map(g=>g.schema).filter(Boolean);
    assert.ok(new Set(figure.map(s=>s.titolo)).size>=2);
    for(const s of figure){
      for(const [lingua,t] of [['it',s.titolo],['en',s.titoloEn],['es',s.titoloEs]]){
        const html=struttura({...s,spagnolo:lingua==='es'},lingua==='en');
        assert.ok(t && html.includes('aria-label="'+t+'"') && html.includes('<figcaption>'+t+'</figcaption>'));
      }
    }
    assert.equal(parti.find(p=>p.slug===id).guide.at(-1).passaggi.at(-1),risultato);
    if(capitolo==='studio-di-funzione'){
      const passi=parti.find(p=>p.slug==='stazionari').guide.at(-1).passaggi;
      assert.notEqual(passi[0],passi[1]);
    }
  }
});

test('Fisica del primo anno · scale, versi e limiti di validità nelle tre lingue',async()=>{
  for(const [capitolo,id,risultato] of [
    ['proporzionalita-e-grafici','scale','x=37{,}5\\,\\mathrm{mm}'],
    ['vettori','moduli','s_y=-35\\,\\mathrm{m}'],
    ['forze','limiti','x=12\\,\\mathrm{cm}']
  ]){
    const banca=(await import('./eserciziario/corsi/fisica-superiori-1/'+capitolo+'.mjs')).default;
    for(const lingua of ['it','en','es']){
      const parti=compilaBanca(banca,lingua).paragrafi;
      const figure=parti.flatMap(p=>p.gruppi).map(g=>g.schema).filter(Boolean);
      assert.ok(new Set(figure.map(s=>s.titolo)).size>=5);
      for(const s of figure){
        const t={it:s.titolo,en:s.titoloEn,es:s.titoloEs}[lingua];
        const html=struttura({...s,spagnolo:lingua==='es'},lingua==='en');
        assert.ok(t && html.includes('aria-label="'+t+'"') && html.includes('<figcaption>'+t+'</figcaption>'));
      }
      const p=parti.find(p=>p.slug===id);
      assert.equal(p.guide.at(-1).passaggi.at(-1),lingua==='en'?risultato.replace('{,}','.'):risultato);
      if(capitolo==='forze'){
        const risultati=p.gruppi.at(-1).esercizi.map(e=>e.r);
        assert.equal(risultati.filter(r=>r.includes('<')).length,3);
        assert.ok(risultati.includes('x=9\\,\\mathrm{cm}'));
      }
    }
  }
});

test('Le due coppie disegnate sulla barra hanno momenti di segno opposto',async()=>{
  const banca=(await import('./eserciziario/corsi/fisica-superiori-1/equilibrio-corpo-rigido.mjs')).default;
  const p=compilaBanca(banca).paragrafi.find(p=>p.slug==='coppie');
  for(const {schema:s} of p.gruppi.slice(1)){
    const nodi=new Map(s.nodi.split(';').map(r=>r.split(',')).map(([n,x])=>[n,Number(x)]));
    const giu=new Map(s.forze.split(';').map(r=>r.split(',')).map(([n,,dy,f])=>{
      assert.ok(Number(dy)<0);
      return [f,nodi.get(n)??Number(n.split(' ')[0])];
    }));
    const su=new Map(s.frecce.split(';').map(r=>r.split(',')).map(([x,y,,fine,f])=>{
      assert.ok(Number(fine)>Number(y));
      return [f,Number(x)];
    }));
    assert.ok(su.get('F')>giu.get('F'));
    assert.ok(su.get('G')<giu.get('G'));
  }
});

test('Fisica del secondo anno · tempi positivi e incidenza critica',async()=>{
  for(const [capitolo,id,risultato] of [
    ['moto-uniforme','inseguimento','v=28\\,\\mathrm{m/s}'],
    ['moto-accelerato','verticale','t_A=2\\,\\mathrm{s},\\quad t_B=5\\,\\mathrm{s}'],
    ['moti-nel-piano','corrente','t=20\\,\\mathrm{s}']
  ]){
    const banca=(await import('./eserciziario/corsi/fisica-superiori-2/'+capitolo+'.mjs')).default;
    const parti=compilaBanca(banca).paragrafi;
    assert.equal(parti.find(p=>p.slug===id).guide.at(-1).passaggi.at(-1),risultato);
  }
  const ottica=(await import('./eserciziario/corsi/fisica-superiori-2/rifrazione-lenti.mjs')).default;
  for(const [lang,caso] of [['it','incidenza critica'],['en','critical incidence'],['es','incidencia crítica']]){
    const p=compilaBanca(ottica,lang).paragrafi.find(p=>p.slug==='soglia');
    const risposte=p.gruppi.at(-1).esercizi.map(e=>e.r);
    assert.ok(risposte.some(s=>s.includes('=n_2')&&s.includes(caso)));
    for(const segno of ['<','>'])assert.ok(risposte.some(s=>s.includes(segno+'n_2')&&!s.includes(caso)));
  }
});

test('Le cinque lingue della stessa serie preservano testo matematico e didascalia', async () => {
  const { geometria } = await import('./eserciziario/figure-scuola.mjs')
  function esempio(b) {
    const { figura } = geometria(b)
    for (const slug of ['a','b']) {
      const t = 'Misura $2{,}5$.|Measure $2{,}5$.|Mide $2{,}5$.|Miss $2{,}5$.|Mesurer $2{,}5$.'
      b.parte(slug,['Segmento','Segment','Segmento','Strecke','Segment'],['retta'])
      b.schema(figura('Retta|Line|Recta|Gerade|Droite','0,0 1,1','0,0,A'))
      b.gruppo(t)
      b.es(1,'x=2{,}5','x=2{,}5')
      for (let k=0;k<2;k++) b.guida(t,['x','2{,}5','x=2{,}5'],t)
    }
  }
  const p = compilaBanca(esempio,'de').paragrafi[0]
  assert.equal(p.titolo,'Strecke')
  assert.equal(p.guide[0].domanda,'Miss $2{,}5$.')
  assert.equal(p.guide[0].schema.titoloDe,'Gerade · Nicht maßstabsgetreu')
  const fr = compilaBanca(esempio,'fr').paragrafi[0]
  assert.equal(fr.titolo,'Segment')
  assert.equal(fr.guide[0].domanda,'Mesurer $2{,}5$.')
  const figura = struttura(schemaEserciziario(fr.guide[0].schema,'fr'))
  assert.match(figura,/aria-label="Droite · Figure non à l’échelle"/)
  assert.ok(figura.includes('<figcaption>Droite · Figure non à l’échelle</figcaption>'))
  assert.throws(()=>schemaEserciziario({titolo:'Voce non tradotta'},'fr'),/Didascalia fr mancante/)
  assert.throws(()=>compilaBanca(b=>b.parte('a','Voce non tradotta|Word|Voz|Wort',['a']),'fr'),/traduzione fr mancante/)
  assert.equal(compilaBanca(esempio,'en').paragrafi[0].gruppi[0].consegna,'Measure $2.5$.')
  assert.throws(()=>compilaBanca(b=>b.parte('a','Voce|Word|Voz|',['a']),'de'),/Traduzione incompleta/)
})
