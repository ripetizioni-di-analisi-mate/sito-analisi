// Laboratorio privato. Il documento contiene soltanto markup locale e un programma fisso.
// Il modello può scegliere testi e una delle interazioni previste. Nessun campo diventa codice.
export const istruzioniLab = `Includi nel risultato una proprietà "spec" con un oggetto JSON per un prototipo privato.
Schema: {"tipo":"scheda","titolo":"Titolo breve","prima":"Testo di partenza","dopo":"Testo proposto","azione":"Apri esempio","esito":"Contenuto mostrato dopo il clic","voci":[],"corretta":0}.
Scegli un solo tipo. "ricerca" per la barra del capitolo e il ritorno alla materia, "fondo" per i link a piè di pagina (esempi fissi). Per "scheda" prepara una vera schermata con una sola azione reversibile. Per "percorso" fornisci da 2 a 6 passi brevi verificabili in voci. Per "quiz" scrivi la domanda in dopo, 2–5 risposte distinte in voci, l'indice corretto da zero in corretta, la spiegazione in esito. Titolo fino a 90 caratteri, prima e dopo fino a 360, azione 35, esito 350, voci 85 ciascuna. Usa dati fittizi, testi italiani da mostrare allo studente, nessun link, script, codice, dato personale o promessa di pagamento o pubblicazione. Se manca una schermata di partenza lascia prima vuoto.`;

const tipi = ['ricerca', 'fondo', 'scheda', 'quiz', 'percorso'];
const testo = (v, max) => typeof v === 'string'
  ? Array.from(v.slice(0, 2 * max).replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, max).join('') : '';
const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
function leggiSpec(p, input) {
  let s = input;
  if (typeof s === 'string') {
    try { s = s.length <= 12000 ? JSON.parse(s) : null; } catch { s = null; }
  }
  if (!s || typeof s !== 'object' || Array.isArray(s)) s = {};
  const nome = testo(p?.titolo, 90), chiave = (nome + ' ' + testo(p?.id, 100)).toLowerCase();
  const ricerca = /(?:ricerca|cerca nel capitolo)/.test(chiave) && /(?:barra|freccia|segue|seguono|capitolo|fissa)/.test(chiave);
  const fondo = /(?:fondo del sito|fondo pagina|p[iì]è? di pagina|footer)/.test(chiave);
  let tipo = ricerca ? 'ricerca' : fondo ? 'fondo' : tipi.includes(s.tipo) ? s.tipo : 'scheda';
  const voci = Array.isArray(s.voci) ? s.voci.slice(0, tipo === 'quiz' ? 5 : 6).map(v => testo(v, 85)) : [];
  const dopo = testo(s.dopo, 360), esito = testo(s.esito, 350);
  const elencoOk = voci.length >= 2 && voci.every(Boolean) && new Set(voci).size === voci.length;
  const quizOk = elencoOk && dopo && esito && Number.isInteger(s.corretta) && s.corretta >= 0 && s.corretta < voci.length;
  const incompleto = (tipo === 'quiz' && !quizOk) || (tipo === 'percorso' && !elencoOk);
  if (incompleto) tipo = 'scheda';
  const esempio = tipo === 'scheda' && (!dopo || !esito || incompleto);
  return {
    tipo, esempio, titolo: testo(s.titolo, 90) || nome || 'Nuova proposta',
    prima: testo(s.prima, 360) || 'La schermata di partenza non è disponibile per questa proposta.',
    dopo: dopo || testo(p?.testo, 360) || 'Questa proposta è ancora da definire.',
    azione: esempio ? 'Mostra il criterio di verifica' : testo(s.azione, 35) || 'Mostra esempio',
    esito: esempio ? testo(p?.verifica, 350) || 'Il criterio di verifica resta da definire.' : esito || 'Passaggi completati.',
    voci, corretta: tipo === 'quiz' ? s.corretta : null
  };
}

// Diff da esaminare, mai applicato dal Worker. Conserva gli eventi e gli indici di CercaCapitolo.
const patchRicerca = `diff --git a/src/components/NavigazioneStudio.astro b/src/components/NavigazioneStudio.astro
--- a/src/components/NavigazioneStudio.astro
+++ b/src/components/NavigazioneStudio.astro
@@ -35,7 +35,7 @@
 const testoIndietro = lingua === 'fr' ? 'Retour' : lingua === 'de' ? 'Zurück' : es ? 'Volver' : en ? 'Back' : 'Torna indietro';
 const freccia = '<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 10h-11M9 4.5L3.5 10 9 15.5"/></svg>';
 ---
-{visibile && <>
+{visibile && <div class="studio-segue">
   <div class:list={["studio-percorso-desktop", { "studio-cinque": sezioni.length >= 5 }]}>
     <nav class="studio-sezioni" aria-label={lingua === 'fr' ? 'Sections de ce chapitre' : lingua === 'de' ? 'Abschnitte dieses Themas' : es ? 'Secciones del tema' : en ? 'Sections of this topic' : 'Sezioni di questo argomento'}>
       {indietro && <a class="studio-indietro" href={indietro} title={testoIndietro} aria-label={testoIndietro} set:html={freccia} />}
@@ -67,7 +67,7 @@
     </details>
   </div>
   <CercaCapitolo lingua={lingua} sezione={sezione} modo="mobile" />
-</>}
+</div>}
 <style>
   /* Riga delle sezioni a linguette (versione 1 scelta da Carmine il 19/11/2026): freccia indietro, sezioni,
      ricerca nel capitolo e Concentrazione solo con l'icona. Al telefono: freccia, «Percorso» e la ricerca sotto. */
@@ -110,6 +110,41 @@
     .studio-numero { display: grid; place-items: center; width: 1.2rem; height: 1.2rem; flex: none; font-size: .72rem; border: 1px solid var(--riga); border-radius: 50%; }
     a[aria-current] .studio-numero { border-color: currentColor; }
     .studio-salta { display: inline-block; margin: .4rem .4rem 0; color: var(--inchiostro-2); font-size: .78rem; text-decoration: none; }
   }
+  /* Mantiene gli stessi controlli e lo stesso indice di CercaCapitolo nelle quattro lingue. */
+  @media screen {
+    .studio-segue {
+      position: sticky;
+      top: var(--altezza-testata, 3.25rem);
+      z-index: 8;
+      background: var(--carta);
+      padding-block: .35rem;
+      margin-bottom: 1.25rem;
+      border-bottom: 1px solid var(--riga);
+    }
+    .studio-segue .studio-percorso-desktop { margin: 0; border: 0; }
+    .studio-segue :global(.cc-ris) { max-height: min(60dvh, calc(100dvh - 9rem)); }
+    :global(html:has(.studio-segue)) { scroll-padding-top: calc(var(--altezza-testata, 3.25rem) + 5rem); }
+  }
+  @media screen and (max-width: 40rem) {
+    .studio-segue { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .55rem; }
+    .studio-segue .studio-mobile { margin: 0; align-items: center; }
+    .studio-segue .studio-indietro { margin: 0; width: 2.75rem; height: 2.75rem; }
+    .studio-segue .studio-percorso-mobile { border: 0; }
+    .studio-segue .studio-percorso-mobile > summary { max-width: 28vw; overflow-wrap: anywhere; }
+    .studio-segue .studio-percorso-mobile > summary span { display: none; }
+    .studio-segue .studio-percorso-mobile[open] .studio-sezioni {
+      position: absolute; inset: 100% 0 auto; max-height: 55dvh; overflow-y: auto;
+      background: var(--carta); border: 1px solid var(--riga); padding: .5rem; z-index: 2;
+    }
+    .studio-segue :global(.cerca-capitolo-mobile) { min-width: 0; margin: 0; }
+    .studio-segue :global(.cerca-capitolo-mobile input) { font-size: 1rem; min-width: 0; }
+    .studio-segue :global(.cerca-capitolo-mobile .cc-ris) { left: auto; right: 0; width: min(26rem, 100vw - 3rem); }
+  }
+  @media screen and (max-height: 23rem) {
+    .studio-segue { position: relative; top: auto; }
+    .studio-segue :global(.cc-ris) { max-height: 45dvh; }
+  }
+  @media print { .studio-segue { display: none; } }
   @media print { .studio-percorso-desktop, .studio-mobile { display: none; } }
 </style>
`;

const stile = `
:root{--carta:#faf9f6;--beige:#f1eee7;--bordo:#e1dcd2;--nero:#23302e;--secondo:#59645f;--verde:#214f50;--ui:"Source Sans 3",system-ui,sans-serif;--libro:"Source Serif 4",Georgia,serif}
*{box-sizing:border-box}
body{margin:0;background:#fff;color:var(--nero);font:15px/1.45 var(--ui)}
[hidden]{display:none!important}
button,input,select{font:inherit;color:inherit;min-width:0}
button,select{cursor:pointer;background:transparent;border:0;border-radius:6px;padding:8px 11px;min-height:40px}
button:hover,select:hover{background:#e8eeeb}
:focus-visible{outline:2px solid #995a24;outline-offset:2px}
svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle;flex:none}
.banco{max-width:1060px;margin:auto;padding:10px}
.comandi,.gruppo,.riga,.capo,.trova,.vie{display:flex;align-items:center}
.comandi{flex-wrap:wrap;gap:8px;font-size:14px}
.gruppo{border:1px solid #ccd6d2;padding:3px;border-radius:9px;gap:2px}
.comandi button{font-weight:600;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:6px;min-height:36px}
[aria-pressed=true],.primario{background:var(--verde);color:white}
[aria-pressed=true]:hover,.primario:hover{background:#183c3d}
#reset{margin-left:auto;color:var(--verde);border:1px solid var(--bordo)}
#guida{color:var(--secondo);margin:9px 0 11px;min-height:22px;font-size:14px}
.scena{border:1px solid #d5dad6;padding:10px;background:#edf0ee;border-radius:10px}
#quadro{margin:auto;position:relative;width:100%;border:1px solid #d3d5cb;background:var(--carta);border-radius:7px;overflow:hidden;container-type:inline-size}
#quadro.telefono{max-width:385px;border:4px solid #273633;border-radius:22px}
#pagina{height:clamp(335px,calc(100dvh - 174px),680px);overflow-y:auto;overscroll-behavior:contain;scrollbar-color:#abb9b3 transparent;scrollbar-width:thin;overflow-wrap:anywhere;position:relative}
.capo{height:45px;padding:0 4%;position:sticky;top:0;background:#fcfbf8;z-index:5;box-shadow:0 1px 5px #342f2912;justify-content:space-between;gap:12px}
.capo b{font:700 17px var(--libro)}
.capo span{color:var(--secondo);font-size:13px}
.riga{z-index:4;gap:10px;padding:6px 0;border-bottom:1px solid var(--bordo);background:var(--carta);max-width:42rem;margin:auto;width:92%}
.dopo .riga{position:sticky;top:45px}
.tondo{border:1px solid #d9d7ce;flex:none;width:40px;padding:0;border-radius:50%;display:grid;place-items:center}
.vie{gap:12px;flex:1}
.vie button{padding:9px 0;font-size:14px;border:0;border-radius:0;border-bottom:2px solid transparent;white-space:nowrap;color:var(--secondo)}
.vie [aria-current]{color:var(--verde);border-color:currentColor;font-weight:bold}
#percorso{display:none}
.trova{flex:1;background:#fff;border:1px solid #c8cfc9;border-radius:999px;max-width:260px;min-width:0;gap:4px;padding:2px 6px 2px 11px}
.trova:focus-within{box-shadow:0 0 0 2px var(--verde)}
.trova input{flex:1;width:100%;min-height:32px;padding:2px;border:0;background:transparent;outline:0;font-size:15px}
.trova button{flex:none;padding:0;width:30px;min-height:32px;display:grid;place-items:center}
#conta{font-size:12px;white-space:nowrap;color:var(--secondo)}
#su{position:absolute;bottom:15px;right:13px;background:#fff;box-shadow:0 2px 7px #23302e20;color:var(--verde);z-index:3}
#su:hover{border-color:var(--verde)}
article{width:min(90%,42rem);margin:auto;padding:24px 0 65px;font:18px/1.58 var(--libro)}
h1,h2,h3{line-height:1.2;font-family:var(--libro);text-wrap:balance}
h1{font-size:30px;margin:0 0 14px}
h2{font-size:23px;margin:30px 0 12px}
p{margin:12px 0}
.formula{text-align:center;font-size:1.15em;margin:19px 0;letter-spacing:.015em}
.esempio{border-left:3px solid #a8762b;padding:4px 0 4px 18px;margin:24px 0}
.esempio b,.piccolo{font:600 14px/1.4 var(--ui);color:#785735;display:block;margin-bottom:5px}
mark{background:#f3e2ad;color:inherit}
mark.corrente{background:#fcc550;outline:1px solid #98610e}
article button,article label,article output,.risposta{font:16px/1.45 var(--ui)}
.scelta{display:flex;align-items:center;gap:12px;padding:12px 5px;border-bottom:1px solid var(--bordo);cursor:pointer}
.scelta input{accent-color:var(--verde);width:18px;height:18px;flex:none;margin:0}
.risposta{border-left:3px solid #2f6f68;padding:10px 14px;background:#edf2ed;margin-top:18px}
.primario{padding:10px 18px;margin:12px 0 0}
.bottoni{display:flex;gap:8px;flex-wrap:wrap}
.piede{border-top:1px solid var(--bordo);padding:16px 5%;font-size:14px;color:var(--secondo)}
.colonne{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:15px}
.piede h3{margin:0 0 5px;color:var(--nero);font-size:19px}
.piede button{text-align:left;padding:5px 9px 5px 0;color:var(--verde);text-decoration:underline;text-underline-offset:3px}
.colonne button{display:block;width:100%;min-height:35px}
#ritorno{border:1px solid var(--verde);color:var(--verde)}
#indice{background:var(--carta);position:absolute;inset:0;overflow:auto;z-index:9}
#indice ol{padding:0 0 0 20px}
#indice li{border-bottom:1px solid var(--bordo)}
#indice button{font-weight:600;color:var(--verde);text-align:left}
[role=note]{font-size:13px;color:var(--secondo);margin:9px 0 0}
@container(max-width:640px){
 .vie{display:none}#percorso{display:block;width:28%;padding:5px 0;font-size:14px}
 .riga{gap:7px}.trova{max-width:none}.trova input{font-size:16px}
 .prima .riga{flex-wrap:wrap}.prima .trova{flex:0 0 100%}
 .riga:focus-within #percorso,.riga.attiva #percorso{display:none}
 .riga:has(#percorso:focus) #percorso,.riga:has(#indietro:focus):not(.attiva) #percorso{display:block}
 article{font-size:17px}h1{font-size:25px}h2{font-size:21px}.capo b{font-size:16px}
}
@container(max-width:340px){.riga #percorso{width:25%}.trova{gap:1px;padding-left:7px}.trova button{width:27px}.capo span{display:none}}
@media(max-width:630px){.banco{padding:6px}.comandi{gap:6px;font-size:13px}.comandi button{padding:5px 9px}.scena{padding:5px}#reset{margin-left:0}#pagina{height:clamp(320px,calc(100dvh - 212px),630px)}}
@media(max-width:438px){.comandi button{padding:4px 8px}.gruppo svg{display:none}.comandi .gruppo:last-of-type{margin-left:auto}#reset{min-height:31px}}
`;

const icone = {
  ritorno: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  su: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
  cerca: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  prec: '<path d="m6 15 6-6 6 6"/>', succ: '<path d="m6 9 6 6 6-6"/>',
  computer: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M7 21h10"/>',
  telefono: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
};
const icona = n => '<svg aria-hidden="true" viewBox="0 0 24 24">' + icone[n] + '</svg>';
const testata = '<header class="capo"><b>Ripetizioni di Analisi</b><span>Analisi 1</span></header>';
const teoria = `<h1>La derivata in un punto</h1>
<p>Quanto cambia l’altezza di una curva quando ti sposti un poco verso destra? Per misurarlo, parti da un punto di ascissa <i>a</i> e scegli un secondo punto, di ascissa <i>a + h</i>.</p>
<h2>La pendenza della secante</h2>
<p>Dividi la variazione dell’ordinata per la distanza orizzontale con segno. Per ogni incremento diverso da zero ottieni il rapporto incrementale.</p>
<div class="formula">[f(a + h) − f(a)] / h</div>
<p>Se il rapporto tende a un limite finito quando <i>h</i> tende a zero, la funzione è derivabile in <i>a</i>. Il limite è la derivata <i>f′(a)</i>.</p>
<h2>Un esempio con una parabola</h2>
<p>Per <i>f(x) = x²</i> fissiamo il primo punto in (2, 4). Il secondo punto ha ordinata (2 + h)². Sviluppiamo il quadrato e semplifichiamo il rapporto.</p>
<div class="formula">[(2 + h)² − 4] / h = 4 + h</div>
<p>Con un passo di 0,1 si ottiene 4,1. Con un passo di −0,1 si ottiene 3,9. Da entrambe le direzioni la pendenza si avvicina a 4.</p>
<h2 id="meta">La retta tangente</h2>
<p>La tangente passa per il punto (2, 4) e ha pendenza 4. Per trovare la sua equazione basta usare la forma punto-pendenza della retta.</p>
<div class="formula">y − 4 = 4(x − 2)</div>
<p>Otteniamo <i>y = 4x − 4</i>. Il termine costante è negativo, anche se il punto di contatto è nel primo quadrante.</p>
<div class="esempio"><b>Prova tu</b>Usa la tangente per stimare il quadrato di 2,01. Quanto dista la tua stima dal valore esatto?</div>
<h2>Quanto vale l’errore?</h2>
<p>La stima è 4,04. Il quadrato esatto è 4,0401. L’errore è appena un decimillesimo, perché la differenza tra la parabola e la tangente è il quadrato dello spostamento.</p>
<div class="formula">x² − (4x − 4) = (x − 2)²</div>
<p>Se dimezzi lo spostamento, l’errore diventa quattro volte più piccolo. Per questo la retta è una buona approssimazione vicino al punto di contatto.</p>
<h2>Una tangente orizzontale</h2>
<p>Nel vertice della parabola la derivata si annulla. Il vertice è anche un punto di minimo. Le due proprietà vanno sempre insieme?</p>
<p>Considera invece <i>g(x) = x³</i>. La derivata si annulla in zero, ma la funzione continua a crescere da entrambi i lati. In questo caso il punto è un flesso.</p>`;

function lettore() {
  return `<div class="riga">
<button id="indietro" class="tondo" title="Torna alla materia" aria-label="Torna alla materia">${icona('ritorno')}</button>
<nav class="vie" aria-label="Percorso"><button data-sezione="teoria" aria-current="page">Teoria</button><button data-sezione="svolti">Svolti</button><button data-sezione="esercizi">Da fare</button></nav>
<select id="percorso" aria-label="Percorso"><option value="teoria">Teoria</option><option value="svolti">Svolti</option><option value="esercizi">Da fare</option></select>
<div role="search" class="trova">${icona('cerca')}<input id="cerca" type="search" autocomplete="off" maxlength="60" aria-label="Cerca nel capitolo" placeholder="Cerca nel capitolo">
<span id="conta" role="status"></span>
<button id="prec" hidden aria-label="Risultato precedente">${icona('prec')}</button><button id="succ" hidden aria-label="Risultato successivo">${icona('succ')}</button></div></div>
<article id="teoria" class="lezione">${teoria}</article>
<article id="svolti" class="lezione" hidden><h1>Derivate · Esercizi svolti</h1><h2>Una tangente di pendenza 6</h2><p>In quale punto della parabola di equazione <i>y = x²</i> la tangente ha pendenza 6?</p><p>La derivata è 2x. Ponendo 2x = 6 otteniamo x = 3. Sostituendo nella parabola troviamo il punto (3, 9).</p><div class="formula">y − 9 = 6(x − 3)</div><p>La retta cercata ha equazione <i>y = 6x − 9</i>.</p></article>
<article id="esercizi" class="lezione" hidden><h1>Derivate · Esercizi da fare</h1><p>Scrivi l’equazione della tangente alla parabola <i>y = x²</i> nel punto di ascissa −1.</p><details><summary>Mostra soluzione</summary><p>La pendenza è −2 e il punto di contatto è (−1, 1). La retta ha equazione <i>y = −2x − 1</i>.</p></details></article>`;
}
const pannello = `<button id="su" class="tondo" aria-label="Torna su" title="Torna su" hidden>${icona('su')}</button>
<div id="indice" role="dialog" aria-modal="true" aria-labelledby="titoloIndice" hidden><article>
<span class="piccolo">Analisi 1</span><h1 id="titoloIndice">Derivate</h1>
<p>Scegli da dove proseguire.</p><ol><li><button data-sezione="teoria">Teoria</button></li><li><button data-sezione="svolti">Esercizi svolti</button></li><li><button data-sezione="esercizi">Esercizi da fare</button></li></ol>
<button id="ritorno">Riprendi dal punto di lettura</button></article></div>`;

function piede() {
  const gruppi = [['Studia','Tutte le materie','Ripetizioni online','Prezzi'],['Conosci il sito','Chi sono','Recensioni','Contatti'],['Informazioni','Privacy','Termini'],['Lingua','English','Español','Deutsch']];
  const tasti = v => v.map(n => '<button data-link>'+n+'</button>').join('');
  return `<article><h1>Ripetizioni di Analisi</h1><p>Sei arrivato alla fine di una pagina. Prova a raggiungere i contatti o a cambiare lingua.</p></article>
<footer class="piede"><div data-prima hidden>${tasti(['Chi sono','Recensioni','Ripetizioni online','Tutte le materie','Prezzi','Contatti','Privacy','Termini','English','Español','Deutsch'])}</div>
<div data-dopo class="colonne">${gruppi.map(([titolo,...v])=>'<section><h3>'+titolo+'</h3>'+tasti(v)+'</section>').join('')}</div>
<p id="destinazione" role="status"></p></footer>`;
}
function scheda(s) {
  const quiz = s.tipo === 'quiz', lista = s.tipo === 'percorso';
  const scelte = quiz || lista ? s.voci.map((v,i) =>
    '<label class="scelta"><input type="'+(quiz?'radio':'checkbox')+'" name="voce" value="'+i+'"'+(i===s.corretta?' data-esatta':'')+'>'+esc(v)+'</label>').join('') : '';
  return `<article><span class="piccolo">${s.esempio ? 'Bozza da completare' : quiz ? 'Domanda di prova' : lista ? 'Percorso di esempio' : 'Prototipo'}</span><h1>${esc(s.titolo)}</h1>
<p data-prima hidden>${esc(s.prima)}</p><section data-dopo><p>${esc(s.dopo)}</p>${scelte}
<button class="primario" id="azione" aria-controls="esito" aria-expanded="false">${quiz?'Verifica risposta':lista?'Controlla i progressi':esc(s.azione)}</button>
<div class="risposta" id="esito" role="status" hidden><b id="valutazione"></b><span id="spiegazione">${esc(s.esito)}</span></div></section></article>`;
}

// Non interpolare alcun contenuto di proposta o del modello in questo programma.
const programma = String.raw`'use strict';
(function(){
  const id = s => document.getElementById(s);
  const tutti = s => Array.from(document.querySelectorAll(s));
  const quadro=id('quadro'), pagina=id('pagina'), ricerca=id('cerca');
  let telefono=innerWidth<585, dopo=true, sezione='teoria', trovati=[], corrente=-1, timer;
  function segnala(){
    if (parent===window) return;
    clearTimeout(timer);
    timer=setTimeout(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      parent.postMessage({tipo:'inn-verifica',larghezza:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth+2,azioni:document.querySelectorAll('button,a,input').length,corpo:document.body.innerText.trim().length},'*');
    })),90);
  }
  window.addEventListener('resize',segnala);
  function attiva(gruppo,stato){
    for(const el of tutti('[data-'+gruppo+']')) el.setAttribute('aria-pressed',String(el.getAttribute('data-'+gruppo)===stato));
  }
  const alto = el => el.getBoundingClientRect().top - pagina.getBoundingClientRect().top;
  function posiziona(el,y){ pagina.scrollTop += alto(el)-y; }
  function guida(){
    if (ricerca) id('guida').textContent=dopo?'Cerca «tangente» mentre leggi. La freccia a sinistra riapre la materia.':'Per ritrovare la ricerca e la freccia devi risalire in cima al capitolo.';
  }
  function layout(){
    const a=ricerca && Array.from(id(sezione).children).find(el=>alto(el)+el.offsetHeight>110);
    const y=a && alto(a), inCima=pagina.scrollTop<3;
    quadro.classList.toggle('telefono',telefono);
    quadro.classList.toggle('dopo',dopo);
    quadro.classList.toggle('prima',!dopo);
    attiva('vista',telefono?'telefono':'computer');
    attiva('modo',dopo?'dopo':'prima');
    for (const el of tutti('[data-prima]')) el.hidden=dopo;
    for (const el of tutti('[data-dopo]')) el.hidden=!dopo;
    if (a && !inCima) posiziona(a,y);
    guida(); segnala();
  }
  tutti('[data-vista]').forEach(t=>t.onclick=()=>{telefono=t.dataset.vista==='telefono';layout()});
  tutti('[data-modo]').forEach(t=>t.onclick=()=>{dopo=t.dataset.modo==='dopo';layout();if(id('destinazione'))id('destinazione').textContent=''});
  if(ricerca){
    const riga=document.querySelector('.riga'), conta=id('conta');
    function pulisci(){
      for(const m of trovati){const p=m.parentNode;m.replaceWith(document.createTextNode(m.textContent));p.normalize()}
      trovati=[];corrente=-1;conta.textContent='';
      id('prec').hidden=id('succ').hidden=true;riga.classList.remove('attiva');
    }
    function mostra(passo){
      if(!trovati.length)return;
      if(corrente>=0)trovati[corrente].classList.remove('corrente');
      corrente=(corrente+passo+trovati.length)%trovati.length;
      const m=trovati[corrente];m.classList.add('corrente');
      conta.textContent=(corrente+1)+'/'+trovati.length;
      if(dopo || passo!==0)posiziona(m,Math.max(125,pagina.clientHeight*.46));
    }
    function cerca(){
      pulisci();
      const parola=ricerca.value.trim();
      if(parola.length<2)return;
      const nodi=[], w=document.createTreeWalker(id(sezione),NodeFilter.SHOW_TEXT);
      while(w.nextNode())if(!w.currentNode.parentElement.closest('details:not([open])'))nodi.push(w.currentNode);
      for(const nodo of nodi){
        const str=nodo.data, min=str.toLowerCase(), q=parola.toLowerCase(), frag=document.createDocumentFragment();
        let k=0, j;
        while((j=min.indexOf(q,k))!==-1){
          frag.append(str.slice(k,j));const m=document.createElement('mark');
          m.textContent=str.slice(j,j+q.length);frag.append(m);trovati.push(m);k=j+q.length;
        }
        if(k){frag.append(str.slice(k));nodo.replaceWith(frag)}
      }
      riga.classList.add('attiva');
      if(!trovati.length){conta.textContent='Nessuno';return}
      corrente=0;
      id('prec').hidden=id('succ').hidden=trovati.length<2;
      if(dopo){const i=trovati.findIndex(m=>alto(m)>102);if(i>=0)corrente=i}
      mostra(0);
    }
    ricerca.addEventListener('input',cerca);
    ricerca.addEventListener('keydown',e=>{
      if(e.key==='Escape'){ricerca.value='';pulisci()}
      if(e.key==='Enter'){e.preventDefault();if(!dopo && corrente>=0 && pagina.scrollTop<30)posiziona(trovati[corrente],140);else mostra(e.shiftKey?-1:1)}
    });
    id('prec').onclick=()=>mostra(-1);id('succ').onclick=()=>mostra(1);
    function chiudiIndice(){
      id('indice').hidden=true;pagina.inert=false;id('indietro').focus({preventScroll:true});
    }
    function scegli(s){
      if(!id('indice').hidden)chiudiIndice();
      pulisci();ricerca.value='';sezione=s;
      for(const a of tutti('.lezione'))a.hidden=a.id!==s;
      for(const t of tutti('.vie button')){
        if(t.dataset.sezione===s)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current');
      }
      id('percorso').value=s;pagina.scrollTop=0;guida();
    }
    id('indietro').onclick=()=>{pagina.inert=true;id('indice').hidden=false;id('ritorno').focus({preventScroll:true})};
    id('ritorno').onclick=chiudiIndice;
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!id('indice').hidden)chiudiIndice()});
    tutti('[data-sezione]').forEach(t=>t.onclick=()=>scegli(t.dataset.sezione));
    id('percorso').onchange=e=>scegli(e.target.value);
    id('su').onclick=()=>{pagina.scrollTop=0;id('indietro').focus({preventScroll:true})};
    pagina.onscroll=()=>{id('su').hidden=pagina.scrollTop<180};
    id('reset').onclick=()=>{scegli('teoria');posiziona(id('meta'),124)};
  } else {
    tutti('[data-link]').forEach(t=>t.onclick=()=>{
      const dest=id('destinazione');dest.textContent='Destinazione simulata · '+t.textContent;posiziona(dest,pagina.clientHeight-70)
    });
    const az=id('azione'),out=id('esito'),opzioni=tutti('input[name=voce]');
    if(az){
      const inizio=az.textContent;
      const chiudi=()=>{az.textContent=inizio;out.hidden=true;az.setAttribute('aria-expanded','false')};
      opzioni.forEach(t=>t.onchange=chiudi);
      az.onclick=()=>{
        if(!out.hidden){chiudi();return}
        const risposte=opzioni.filter(t=>t.checked),quiz=opzioni[0] && opzioni[0].type==='radio';
        const finito=quiz ? risposte.length===1 : risposte.length===opzioni.length;
        id('valutazione').textContent=quiz ? (!finito?'Scegli una risposta.':risposte[0].hasAttribute('data-esatta')?'Risposta corretta. ':'Risposta da rivedere. ') : (opzioni.length?risposte.length+' di '+opzioni.length+' passaggi completati. ':'');
        id('spiegazione').hidden=!finito;out.hidden=false;az.setAttribute('aria-expanded','true');az.textContent='Chiudi';
        if(alto(out)+out.offsetHeight>pagina.clientHeight)posiziona(az,78);
        segnala();
      };
    }
    id('reset').onclick=()=>{
      for(const t of opzioni)t.checked=false;
      if(out&&!out.hidden)az.click();if(id('destinazione'))id('destinazione').textContent='';
      pagina.scrollTop=0;segnala();
    };
  }
  layout();if(ricerca)requestAnimationFrame(()=>id('reset').click());
})();`;

const csp = "default-src 'none'; script-src 'sha256-d6CZmPTRxp4jQHKrxlpUcvNGKBTlLivYE88n4gJTDv0='; style-src 'unsafe-inline'; connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-src 'none'";
export function laboratorio(p, spec) {
  const s = leggiSpec(p, spec), { tipo } = s;
  const ricerca = tipo === 'ricerca', fondo = tipo === 'fondo';
  const guida = ricerca ? 'Cerca «tangente» mentre leggi.' : fondo ? 'Confronta i collegamenti in fondo alla pagina. Ogni destinazione è simulata.' :
    s.esempio ? 'Bozza basata sulla proposta. Mancano ancora i contenuti per una prova completa.' : 'Confronta le due viste e prova i comandi su dati di esempio.';
  const html = `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Prova privata · ${esc(s.titolo)}</title><style>${stile}</style></head>
<body><main class="banco"><div class="comandi">
<div class="gruppo" role="group" aria-label="Confronto"><button data-modo="prima" aria-pressed="false">Prima</button><button data-modo="dopo" aria-pressed="true">Dopo</button></div>
<div class="gruppo" role="group" aria-label="Formato"><button data-vista="telefono" aria-pressed="false">${icona('telefono')}Telefono</button><button data-vista="computer" aria-pressed="true">${icona('computer')}Computer</button></div>
<button id="reset">${ricerca?'A metà capitolo':'Ricomincia'}</button></div>
<div id="guida" aria-live="polite">${guida}</div>
<div class="scena"><div id="quadro" class="dopo"><div id="pagina" role="region" aria-label="Anteprima scorrevole" tabindex="0">
${testata}${ricerca ? lettore() : fondo ? piede() : scheda(s)}</div>${ricerca ? pannello : ''}</div></div>
<p role="note">Prototipo privato · Dati di esempio · Le azioni restano in questa anteprima.</p></main>
<script>${programma}</script></body></html>`;
  const sorgente = ricerca ? patchRicerca : html;
  const verifiche = [
    { nome:'Anteprima senza richieste di rete', ok:html.includes("default-src 'none'") && html.includes("connect-src 'none'") && !/<(?:iframe|link|img|object|embed|form)\b|\s(?:src|href)\s*=/i.test(html.replace(/<script>[\s\S]*?<\/script>/g,'' ).replace(/>[^<]+</g,'><')) },
    { nome:'Solo il programma del laboratorio', ok:html.split('<script>').length===2 && html.includes('<script>'+programma+'</script>') },
    { nome:'Comandi Prima e Dopo, telefono e computer', ok:['data-modo="prima"', 'data-modo="dopo"', 'data-vista="telefono"', 'data-vista="computer"'].every(x=>html.includes(x)) },
    ricerca ? { nome:'Modifica proposta per NavigazioneStudio.astro', ok:sorgente.includes('position: sticky') && sorgente.includes('studio-segue') && !sorgente.includes('+<script') }
      : { nome:'Contenuti disponibili per la simulazione', ok:!s.esempio }
  ];
  return { html, sorgente, nomeFile:ricerca?'ricerca-capitolo.patch':'prototipo-'+tipo+'.html', verifiche, tipo };
}

