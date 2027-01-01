// Dashboard riservata (/admin): pagina unica con viste a schede.
// I dati arrivano da /admin/api/*; il codice del browser è la funzione `cliente`, inserita nella pagina come sorgente.
import { TIPI_EMAIL } from './storico-email.mjs';
import { FONTI_CHATGPT, TESTI_PROVENIENZA } from './provenienza.mjs';
import { PERIODI_DASHBOARD, SEMPRE } from './periodi.mjs';
import { strumentiRegole } from './email-regole.mjs';

const ICONE = {
  panoramica: '<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 7h6V4h-6z"/>',
  studenti: '<path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20"/><circle cx="10" cy="8" r="3.5"/><path d="M20 20v-1.5a3.5 3.5 0 0 0-2.6-3.4M15.5 4.6a3.5 3.5 0 0 1 0 6.8"/>',
  vendite: '<path d="M17.5 6.5A7 7 0 1 0 17.5 17.5"/><path d="M4 10.5h9M4 13.5h9"/>',
  traffico: '<path d="M4 19V5M4 19h16"/><path d="m7 15 4-4 3 3 5-6"/>',
  messaggi: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  innovazione: '<path d="M9 18h6M10 21h4M8.5 15.2a6 6 0 1 1 7 0c-.6.5-.9 1-.9 1.8H9.4c0-.8-.3-1.3-.9-1.8z"/>',
  strumenti: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7V20h3.3l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.4 2.4-2.4-.6-.6-2.4z"/>',
  aggiorna: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',
  esci: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l4-4-4-4M14 12H4"/>',
  lezioni: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M9 14h2M13 14h2M9 17h2"/>',
  sito: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  post: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v4.5l3 1.8"/>',
};
const icona = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONE[n]}</svg>`;

// Voci del menu: [id, nome, [[pagina, nome della linguetta], …]]. Ogni pagina ha il suo indirizzo /admin/sito#pagina,
// la prima è quella che si apre dal menu. Per aggiungere una pagina: una riga qui e la sua funzione in `disegna`.
const AREE = [
  ['panoramica', 'Panoramica', [['panoramica', 'Panoramica']]],
  ['innovazione', 'Innovazione', [['innovazione', 'Innovazione']]],
  ['studenti', 'Studenti', [['studenti', 'Elenco'], ['leghe', 'Leghe'], ['compiti', 'Compiti caricati'], ['gruppi', 'Iscritti ai gruppi'], ['lezioni', 'Lezioni prenotate']]],
  ['vendite', 'Vendite', [['vendite', 'Incassi'], ['codici', 'Codici sconto'], ['benvenuto', 'Sconto di benvenuto']]],
  ['traffico', 'Traffico', [['traffico', 'Visite'], ['acquisto', 'Acquisti e inserzioni'], ['studio', 'Studio guidato'], ['guida', 'Guida per l’esame'], ['tutorial', 'Tutorial'], ['pdf', 'PDF scaricati']]],
  ['messaggi', 'Messaggi', [['risposte', 'Mail degli studenti'], ['recensioni', 'Recensioni'], ['segnalazioni', 'Errori segnalati'], ['email', 'Email automatiche'], ['registro', 'Email inviate']]],
  ['post', 'Post in attesa', [['post', 'Post in attesa']]],
  ['strumenti', 'Strumenti', [['strumenti', 'Strumenti']]],
];

export function paginaAdmin(aPagamento, materie, lingua = 'it') {
  const info = materie.map((m) => ({ slug: m.slug, titolo: m.titolo, breve: m.breve, colore: m.colore, prezzo: m.prezzo, argomenti: Object.fromEntries(m.argomenti.map((a) => [a.slug, a.breve])) }));
  // Poche voci (01/01/2027, Carmine: «troppo dispersivo, metti tutto assieme»). Scelta B: le altre pagine si aprono nel
  // menu sotto la loro voce; al telefono, dove il menu è la barra in basso, sono linguette in cima alla pagina (#schede).
  const segno = (id) => (id === 'risposte' || id === 'recensioni' ? `<b class="da-leggere" data-segno="${id}" hidden></b>` : '');
  const nav = AREE.map(([id, t, pagine]) => `<a href="#${pagine[0][0]}" data-area="${id}"${pagine.length > 1 ? ` aria-expanded="false" aria-controls="sotto-${id}"` : ''}>${icona(id)}<span>${t}</span>${id === 'messaggi' ? '<b class="da-leggere" id="messaggi-nuovi" hidden></b>' : id === 'innovazione' ? '<b class="da-leggere" id="innovazione-nuove" hidden></b>' : ''}${pagine.length > 1 ? '<svg class="apri" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>' : ''}</a>${pagine.length > 1 ? `<div class="sotto" id="sotto-${id}" hidden>${pagine.map(([p, n]) => `<a href="#${p}" data-pagina="${p}"><span>${n}</span>${segno(p)}</a>`).join('')}</div>` : ''}`).join('');
  return `<!doctype html><html lang="${lingua === 'en' ? 'en' : 'it'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex"><meta name="theme-color" content="#1c2625">
<title>Dashboard · Ripetizioni di Analisi</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap">
<style>
:root{
  --fondo:#f4f2ec;--pannello:#fff;--pannello-2:#faf9f5;--ink:#1f2b2a;--ink-2:#5d6967;--ink-3:#8b9593;--riga:#e6e1d6;--riga-2:#efebe2;
  --acc:#2f6f68;--acc-tenue:#e3efec;--su:#2e7d4f;--giu:#b23c2a;--avviso:#a8762b;--barra:#1c2625;--barra-ink:#c9d3d0;--barra-att:#fff;
  --ombra:0 1px 2px rgba(28,38,37,.05),0 4px 16px rgba(28,38,37,.05);
  --acc-ink:#fff;--c1:#2f6f68;--c2:#3b5f8f;--c3:#6b5ca5;--c4:#2e7d4f;--c5:#a8762b;--c6:#d6336c;
  --ui:'Source Sans 3',system-ui,-apple-system,'Segoe UI',sans-serif;--num:'Source Serif 4',Georgia,serif;color-scheme:light}
@media (prefers-color-scheme:dark){:root{
  --fondo:#111615;--pannello:#192120;--pannello-2:#1d2625;--ink:#e6ebe8;--ink-2:#a3aeab;--ink-3:#75817e;--riga:#2b3533;--riga-2:#232c2b;
  --acc:#6fb8ad;--acc-tenue:#1e3532;--su:#6cc28f;--giu:#e3826f;--avviso:#d9a85a;--barra:#0c1110;--barra-ink:#9aa7a4;--barra-att:#fff;
  --ombra:0 1px 2px rgba(0,0,0,.3);--acc-ink:#0d1a18;--c1:#5fb3a8;--c2:#7fa3d6;--c3:#a596e0;--c4:#62c08a;--c5:#d9a85a;--c6:#f06595;color-scheme:dark}}
*{box-sizing:border-box}html,body{height:100%;overflow-x:hidden}
body{margin:0;background:var(--fondo);color:var(--ink);font:15px/1.5 var(--ui);-webkit-font-smoothing:antialiased}
button,input,select{font:inherit;color:inherit}
a{color:var(--acc)}
[hidden]{display:none!important}
.num,.kpi b,.cifra{font-family:var(--num);font-variant-numeric:tabular-nums}
td,th,.tab{font-variant-numeric:tabular-nums}

/* struttura */
.app{display:grid;grid-template-columns:15rem minmax(0,1fr);min-height:100%}
.lato{background:var(--barra);color:var(--barra-ink);padding:1.2rem .8rem;display:flex;flex-direction:column;gap:.25rem;position:sticky;top:0;height:100vh}
.marchio{display:flex;align-items:center;gap:.6rem;color:#fff;font-weight:700;padding:.2rem .6rem 1.2rem;font-size:1rem;line-height:1.2}
.marchio i{width:2rem;height:2rem;border-radius:9px;background:linear-gradient(135deg,#3d8a81,#2f6f68);display:grid;place-items:center;font:600 1.05rem var(--num);font-style:italic;color:#fff;flex:none}
.marchio small{display:block;font-weight:400;color:var(--barra-ink);font-size:.78rem}
.lato nav{display:grid;gap:.15rem;align-content:start;overflow-y:auto;min-height:0;scrollbar-width:thin}
.lato nav .apri{width:.95rem;height:.95rem;margin-left:auto;opacity:.6;transition:transform .15s}
.lato nav .da-leggere:not([hidden])+.apri{margin-left:0}
.lato nav a[aria-expanded=true] .apri{transform:rotate(90deg)}
.lato .sotto{display:grid;gap:.05rem;margin:.1rem 0 .4rem 1.25rem;padding-left:.55rem;border-left:1px solid rgba(255,255,255,.14)}
.lato .sotto a{padding:.36rem .7rem;font-size:.92rem}
.lato .sotto a.qui{color:#fff;font-weight:700;background:rgba(255,255,255,.06)}
/* Interruttore Sito | Aula (16/12/2026, richiesta di Carmine: l'Aula al pari della dashboard, subito visibile) */
.interr-dash{display:flex;background:rgba(255,255,255,.07);border-radius:10px;padding:3px;margin:0 .2rem 1rem}
.lato .interr-dash a{flex:1;justify-content:center;padding:.45rem .5rem;border-radius:8px;font-weight:600;gap:.4rem}
.lato .interr-dash a.sel{background:#fff;color:#0f172a}
.lato .interr-dash a:not(.sel){color:#fff}
.lato nav a.aula-tel{display:none}
.lato a{display:flex;align-items:center;gap:.7rem;padding:.55rem .7rem;border-radius:8px;color:var(--barra-ink);text-decoration:none;font-weight:500}
.lato a svg{width:1.15rem;height:1.15rem;flex:none}
.lato a:hover{background:rgba(255,255,255,.06);color:#fff}
.lato a.attiva{background:rgba(111,184,173,.16);color:var(--barra-att)}
.lato a.attiva svg{color:#8fd0c5}
/* mail degli studenti da leggere, accanto a «Email e risposte» (31/12/2026) */
.lato .da-leggere{margin-left:auto;background:#c8402c;color:#fff;border-radius:99px;min-width:1.35rem;padding:0 .4rem;font-size:.78rem;font-weight:700;line-height:1.35rem;text-align:center}
.lato .fondo-lato{margin-top:auto;display:grid;gap:.15rem;border-top:1px solid rgba(255,255,255,.08);padding-top:.6rem}
.lato .fondo-lato button{all:unset;display:flex;align-items:center;gap:.7rem;padding:.55rem .7rem;border-radius:8px;cursor:pointer;color:var(--barra-ink);font-weight:500}
.lato .fondo-lato button:hover{background:rgba(255,255,255,.06);color:#fff}
.lato .fondo-lato svg{width:1.15rem;height:1.15rem}
main{padding:1.4rem clamp(16px,3vw,2.2rem) 3rem;min-width:0}
.testa{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:1.3rem}
.testa h1{font:600 1.55rem/1.2 var(--num);margin:0;letter-spacing:-.01em}
.testa .stato-agg{color:var(--ink-3);font-size:.85rem;display:flex;align-items:center;gap:.4rem}
.testa .stato-agg::before{content:"";width:.5rem;height:.5rem;border-radius:50%;background:var(--su);box-shadow:0 0 0 3px color-mix(in srgb,var(--su) 20%,transparent)}
.testa .destra{margin-left:auto;display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}
.segmenti{display:inline-flex;max-width:100%;overflow-x:auto;background:var(--pannello);border:1px solid var(--riga);border-radius:9px;padding:3px}
.segmenti button{border:0;background:none;padding:.3rem .75rem;border-radius:6px;cursor:pointer;color:var(--ink-2);font-weight:600;font-size:.88rem}
.linguette{display:flex;gap:.4rem;flex-wrap:wrap;margin:0 0 1rem}
.linguette button{border:1px solid var(--riga);background:var(--pannello);color:var(--ink-2);border-radius:999px;padding:.4rem 1rem;font-weight:600;font-size:.92rem;cursor:pointer}
.linguette button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--acc-ink)}
.schede{display:none;gap:1.5rem;overflow-x:auto;border-bottom:1px solid var(--riga);margin:-.4rem 0 1.2rem}
.schede a{flex:none;padding:.5rem 0 .6rem;border-bottom:3px solid transparent;margin-bottom:-1px;color:var(--ink-2);font-weight:600;text-decoration:none;white-space:nowrap}
.schede a:hover{color:var(--ink)}
.schede a.sel{color:var(--ink);border-bottom-color:var(--acc)}
.schede b{margin-left:.4rem;background:#c8402c;color:#fff;border-radius:99px;min-width:1.25rem;padding:0 .35rem;font-size:.75rem;line-height:1.25rem;display:inline-block;text-align:center}
.piede-tab{padding:.7rem 1.2rem .9rem;border-top:1px solid var(--riga-2)}
.corpo>.piede-tab{padding:.8rem 0 0;border-top:0}
.piede-tab .bottone svg{width:.9rem;height:.9rem}
.piede-tab [aria-expanded=true] svg{transform:rotate(180deg)}
tfoot td{font-weight:700;border-top:1px solid var(--riga);border-bottom:0;background:var(--pannello-2)}
details.piega{color:var(--ink-3);font-size:.88rem}
details.piega>summary{cursor:pointer;font-weight:600;color:var(--ink-2);padding:.3rem 0}
details.piega p{margin:.4rem 0 0}
.card>details.piega{padding:.5rem 1.2rem .8rem}
.cornice{display:block;width:100%;min-height:60vh;border:0;border-radius:14px;background:transparent}
.segmenti button[aria-pressed=true]{background:var(--acc);color:var(--acc-ink)}
.bottone{display:inline-flex;align-items:center;gap:.45rem;border:1px solid var(--riga);background:var(--pannello);border-radius:9px;padding:.42rem .8rem;cursor:pointer;font-weight:600;font-size:.88rem;color:var(--ink);text-decoration:none;white-space:nowrap}
.bottone:hover{border-color:color-mix(in srgb,var(--acc) 45%,var(--riga))}
.bottone svg{width:1rem;height:1rem}
.bottone.primario{background:var(--acc);border-color:var(--acc);color:var(--acc-ink)}
.bottone.primario:hover{filter:brightness(1.08)}
.bottone.pericolo{color:var(--giu)}
.bottone:disabled{opacity:.5;cursor:default}
.ruota svg{animation:ruota .8s linear infinite}@keyframes ruota{to{transform:rotate(360deg)}}
:focus-visible{outline:2px solid var(--acc);outline-offset:2px}

/* schede e griglie */
.griglia{display:grid;gap:1rem}
.kpi-riga{display:grid;grid-template-columns:repeat(auto-fit,minmax(11.5rem,1fr));gap:1rem;margin-bottom:1rem}
.card{background:var(--pannello);border:1px solid var(--riga);border-radius:14px;box-shadow:var(--ombra);min-width:0}
.card>header{display:flex;align-items:baseline;gap:.8rem;padding:1rem 1.2rem .2rem;flex-wrap:wrap}
.card>header h2{margin:0;font-size:1rem;font-weight:700}
.card>header .nota{margin-left:auto}
.card .corpo{padding:.6rem 1.2rem 1.1rem}
.nota{color:var(--ink-3);font-size:.84rem;font-weight:400}
.kpi{padding:1rem 1.1rem .7rem;display:grid;gap:.15rem;position:relative;overflow:hidden}
.kpi .etichetta{font-size:.82rem;color:var(--ink-2);font-weight:600}
.kpi b{font-size:1.85rem;font-weight:600;line-height:1.15;letter-spacing:-.01em}
.kpi .delta{font-size:.8rem;font-weight:700}
.kpi .delta.su{color:var(--su)}.kpi .delta.giu{color:var(--giu)}.kpi .delta.pari{color:var(--ink-3)}
.kpi .delta span{font-weight:400;color:var(--ink-3)}
.kpi svg.spark{width:100%;height:34px;margin-top:.35rem;display:block}
.kpi-riga.sei{grid-template-columns:repeat(6,minmax(0,1fr))}.kpi-riga.sei .kpi b{font-size:clamp(1.25rem,1.75vw,1.85rem)}
@media (max-width:1250px){.kpi-riga.sei{grid-template-columns:repeat(3,minmax(0,1fr))}}
.due{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:1rem;margin-bottom:1rem}
.due.pari{grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-width:1100px){.due,.due.pari{grid-template-columns:minmax(0,1fr)}}

/* grafici */
.grafico{position:relative}
.grafico svg{display:block;width:100%;overflow:visible}
.grafico .asse{fill:var(--ink-3);font-size:11px;font-family:var(--ui)}
.grafico .griglia-g{stroke:var(--riga-2);stroke-width:1}
.grafico .mirino{stroke:var(--ink-3);stroke-dasharray:3 3}
.suggerimento{position:absolute;pointer-events:none;background:var(--barra);color:#fff;border-radius:8px;padding:.45rem .65rem;font-size:.8rem;line-height:1.35;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.18);transform:translate(-50%,-110%);z-index:3}
.suggerimento i{display:inline-block;width:.55rem;height:.55rem;border-radius:2px;margin-right:.35rem}
.legenda{display:flex;gap:1rem;flex-wrap:wrap;font-size:.82rem;color:var(--ink-2);padding:0 1.2rem}
.legenda i{display:inline-block;width:.7rem;height:.7rem;border-radius:3px;margin-right:.35rem;vertical-align:-1px}
.traffico-parziale{display:flex;align-items:baseline;flex-wrap:wrap;gap:.25rem .9rem;padding:.5rem .7rem;margin-bottom:.6rem;border:1px solid var(--riga);border-radius:9px;background:var(--pannello-2);color:var(--ink-2);font-size:.84rem}
.traffico-parziale b{color:var(--ink);font-variant-numeric:tabular-nums}
.traffico-parziale .ieri-ora{margin-left:auto;color:var(--ink-3)}
.traffico-parziale .ieri-ora b{color:var(--ink-2)}
.traffico-parziale .ieri-ora i{font-style:normal;font-weight:700}
.traffico-parziale .ieri-ora i.su{color:var(--su)}.traffico-parziale .ieri-ora i.giu{color:var(--giu)}.traffico-parziale .ieri-ora i.pari{color:var(--ink-3)}
.traffico-parziale .ieri-ora.attesa{font-size:.78rem}

/* elenchi a barre */
.barre{display:grid;gap:.55rem}
.barra-riga{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.15rem .8rem;align-items:center;font-size:.9rem}
.barra-riga .nome{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:.45rem}
.barra-riga .valore{font-weight:700;text-align:right}
.barra-riga .valore small{font-weight:400;color:var(--ink-3);margin-left:.35rem}
.barra-riga .traccia{grid-column:1/-1;height:6px;border-radius:99px;background:var(--riga-2);overflow:hidden}
.barra-riga .traccia div{height:100%;border-radius:99px;background:var(--acc)}
.punto{width:.6rem;height:.6rem;border-radius:50%;flex:none;display:inline-block}

/* imbuto */
.imbuto{display:grid;gap:.7rem}
.passo{display:grid;grid-template-columns:5.5rem minmax(0,1fr) auto;gap:.3rem .8rem;align-items:center;font-size:.9rem}
.passo .fascia{grid-column:1/-1;height:.9rem;border-radius:99px;background:var(--acc-tenue);overflow:hidden}
.passo .fascia div{height:100%;background:var(--acc);border-radius:99px;min-width:4px;transition:width .5s}
.passo b{font:600 1.35rem/1.1 var(--num);font-variant-numeric:tabular-nums}
.passo .perc{text-align:right;color:var(--ink-2);font-size:.82rem}
.imbuto{gap:1rem}
.imbuto.lungo{gap:.55rem}.imbuto.lungo .passo{grid-template-columns:minmax(0,13rem) minmax(0,1fr) auto}.imbuto.lungo .passo b{font-size:1.1rem}.imbuto.lungo .passo .fascia{height:.55rem}

/* attività */
.attivita{list-style:none;margin:0;padding:0;display:grid}
.attivita li{display:grid;grid-template-columns:2rem minmax(0,1fr) auto;gap:.7rem;align-items:center;padding:.55rem 0;border-bottom:1px solid var(--riga-2);font-size:.9rem}
.attivita li:last-child{border-bottom:0}
.attivita .bollo{width:2rem;height:2rem;border-radius:50%;display:grid;place-items:center;font-size:.9rem;font-weight:700}
.bollo.iscrizione{background:var(--acc-tenue);color:var(--acc)}
.bollo.pagamento{background:color-mix(in srgb,var(--su) 16%,transparent);color:var(--su)}
.bollo.manuale{background:color-mix(in srgb,var(--avviso) 16%,transparent);color:var(--avviso)}
.bollo.demo{background:color-mix(in srgb,#3a5e90 14%,transparent);color:#3a5e90}
.attivita .testo{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.attivita time{color:var(--ink-3);font-size:.8rem;white-space:nowrap}

/* Innovazione (01/01/2027): decisioni, mappa degli agenti con i fili, conversazioni */
.in-tit{font-size:1.02rem;font-weight:700;margin:1.5rem 0 .7rem}#in>.in-tit:first-child{margin-top:0}
.in-av{width:2rem;height:2rem;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:.86rem;color:#fff;flex:none}
.in-chi{display:flex;align-items:center;gap:.6rem}.in-chi span span{color:var(--ink-2)}
.in-dec{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));gap:1rem}.in-dec .in-prop{max-width:34rem}
.in-prop{padding:1.15rem 1.25rem 1.2rem;display:grid;gap:.75rem;align-content:start}.in-prop>.bottone{justify-self:start}
.in-prop h3{font:600 1.2rem/1.3 var(--num);margin:0;text-wrap:balance}.in-prop p{margin:0}.in-prop .bottone,.in-tasti .bottone{padding:.55rem 1rem;font-size:.95rem}
.in-prop dl{margin:0;display:grid;grid-template-columns:5.6rem minmax(0,1fr);gap:.5rem .8rem;border-top:1px solid var(--riga-2);padding-top:.75rem}.in-prop dt{color:var(--ink-2);font-weight:600}.in-prop dd{margin:0}
.in-scelte{display:grid;gap:.45rem;border:0;margin:0;padding:0}.in-scelte label{display:flex;gap:.6rem;align-items:baseline;border:1px solid var(--riga);border-radius:10px;padding:.55rem .75rem;cursor:pointer}
.in-scelte label:has(:checked){border-color:var(--acc);background:var(--acc-tenue)}.in-scelte input{accent-color:var(--acc)}.in-scelte small{display:block;color:var(--ink-2);font-size:.86rem}
.in-tasti{display:flex;gap:.6rem;align-items:center;flex-wrap:wrap}.in-stato{font-weight:600;color:var(--acc)}.in-torna{margin-bottom:1rem}
.in-ufficio,.in-scheda{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1rem;align-items:start}
.in-quadro{padding:.8rem .5rem}.in-mappa{display:block;width:100%;max-width:36rem;margin:0 auto;height:auto;overflow:visible}
.in-mappa path{fill:none;stroke-linecap:round}.in-mappa .traccia{stroke:var(--riga);stroke-width:1}.in-mappa .presa{stroke:transparent;stroke-width:16}.in-mappa .attivo{opacity:.75}.in-mappa .verso-te{stroke-width:2.4}
.in-filo,.in-nodo[data-nodo]{cursor:pointer;outline:none}.in-filo:hover .attivo,.in-filo.sel .attivo,.in-filo:focus-visible .attivo{opacity:1;stroke-width:4.4!important}
.in-nodo .area{fill:transparent}.in-nodo .anello{fill:var(--pannello);stroke:transparent;stroke-width:2}.in-nodo.sel .anello,.in-nodo:focus-visible .anello{stroke:var(--ink)}
.in-nodo text{text-anchor:middle;font-family:var(--ui);pointer-events:none}.in-nodo .ini{fill:#fff;font-size:12.5px;font-weight:700}.in-nodo:last-child .ini{fill:var(--pannello)}.in-nodo .ruolo{fill:var(--ink-2);font-size:11px;paint-order:stroke;stroke:var(--pannello);stroke-width:4px;stroke-linejoin:round}.in-nodo .nome{fill:var(--ink);font-size:11.5px;font-weight:600;paint-order:stroke;stroke:var(--pannello);stroke-width:4px;stroke-linejoin:round}
.in-lato>header{align-items:center}.in-lato>header .bottone{margin-left:auto}.in-lato .corpo{max-height:46rem;overflow:auto}.in-compito{margin:0 0 .6rem;color:var(--ink-2)}
.in-scambi{list-style:none;margin:0;padding:0;display:grid;gap:1rem}.in-scambi li{display:flex;gap:.7rem}.in-scambi li>div{min-width:0}.in-scambi p{margin:0;overflow-wrap:anywhere}.in-rotta{color:var(--ink-2);font-size:.88rem}.in-rotta b{color:var(--ink)}.in-rotta time{margin-left:.3rem}
.in-piu{margin-top:1rem}.in-lato h3,.in-adesso h3{font-size:.95rem;margin:1.2rem 0 .4rem}.in-adesso{background:var(--acc-tenue);border-radius:10px;padding:.7rem .9rem;margin-top:.9rem}.in-adesso h3{margin:0 0 .2rem}.in-adesso p{margin:0}.in-fa{margin:0 0 .5rem;padding-left:1.1rem;display:grid;gap:.25rem}.in-lato .in-riga:first-of-type{border-top:0}
.in-diario{list-style:none;margin:0;padding:0;display:grid;gap:.8rem}.in-diario p,.in-giorno p{margin:0;overflow-wrap:anywhere}.in-diario time{color:var(--ink-2);font-size:.86rem}.in-ris{color:var(--ink-2)}.in-seg{margin-bottom:1rem}.in-giorno{margin-bottom:1rem}.in-giorno .in-compito{margin-bottom:1rem}.in-rif{border:0;background:none;padding:.2rem 0;color:var(--acc);font-weight:600;font-size:.88rem;text-align:left;cursor:pointer}
.in-mem{padding:1.1rem 1.2rem .4rem}.in-mem form{padding-bottom:1rem}.in-mem .in-obiettivo{margin:0 0 1.1rem}.in-mem label{display:block;font-weight:600}.in-mem form .in-tasti{margin-top:.45rem;flex-wrap:nowrap}.in-mem input{flex:1;min-width:0;max-width:26rem;padding:.55rem .75rem;font:inherit;border:1px solid var(--riga);border-radius:8px;background:var(--pannello);color:var(--ink)}.in-mem .nota{margin:.5rem 0 0}
.in-tema{border-top:1px solid var(--riga-2)}.in-tema>summary{display:flex;flex-wrap:wrap;gap:.1rem .8rem;align-items:baseline;justify-content:space-between;padding:.75rem 0;cursor:pointer;list-style:none}.in-tema>summary::-webkit-details-marker{display:none}.in-tema>summary:hover b{color:var(--acc)}.in-tema>summary small{color:var(--ink-2);font-size:.88rem}.in-tema>div{display:grid;gap:.9rem;padding:.2rem 0 1.1rem}.in-tema textarea{display:block;width:100%;margin-top:.35rem;padding:.55rem .75rem;font:inherit;font-weight:400;border:1px solid var(--riga);border-radius:8px;background:var(--pannello);color:var(--ink)}
.in-altre{padding:.3rem 1.2rem}.in-riga{display:flex;gap:.7rem;align-items:center;width:100%;border:0;border-top:1px solid var(--riga-2);background:none;padding:.7rem 0;text-align:left;cursor:pointer}.in-riga:first-child{border-top:0}.in-riga small{display:block;color:var(--ink-2);font-size:.86rem}.in-riga:hover span:last-child{color:var(--acc)}
.in-chat{list-style:none;margin:0 0 .8rem;padding:0;display:grid;gap:.6rem}.in-chat li{max-width:88%;justify-self:start;background:var(--pannello-2);border:1px solid var(--riga-2);border-radius:12px;padding:.55rem .8rem}.in-chat li.mia{justify-self:end;background:var(--acc-tenue);border-color:transparent}.in-chat p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}.in-chat b{font-size:.84rem;color:var(--ink-2)}
#in-form{display:grid;gap:.6rem}#in-form textarea{width:100%;font:inherit;color:inherit;background:var(--pannello);border:1px solid var(--riga);border-radius:10px;padding:.65rem .8rem;resize:vertical}.in-dietro{border-top:1px solid var(--riga-2)}.in-dietro h3{font-size:.95rem;margin:.4rem 0 .8rem}
.solo-lettori{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (max-width:1100px){.in-ufficio,.in-scheda{grid-template-columns:minmax(0,1fr)}.in-lato .corpo{max-height:none}}
@media (max-width:860px){#in-form textarea{font-size:16px}.in-prop{padding:1rem}}
@media (prefers-reduced-motion:reduce){.in-mappa .corre{display:none}}

/* Innovazione. La scheda è leggibile anche prima della prima sincronizzazione. */
.testa #stato-agg[data-inn]{color:var(--ink-2)}
.testa #stato-agg[data-inn]::before{background:var(--ink-3);box-shadow:none}
.testa #stato-agg[data-inn=errore],#in .in-errore{color:var(--giu)}
.testa #stato-agg[data-inn=errore]::before{background:var(--giu)}
#in{overflow-wrap:anywhere;--in-bordo:color-mix(in srgb,var(--ink-2) 32%,var(--pannello))}
#in input,#in textarea,#in select,.in-scelte,.in-scelte label>span,.in-prop>*,.in-tasti>*,.in-riga>span:last-child{min-width:0}
#in .nota,.in-visore .nota{color:var(--ink-2);font-size:.9rem}
#in .bottone,.in-visore .bottone{min-height:2.55rem;font-size:.95rem;white-space:normal;line-height:1.26;justify-content:center}
#in .bottone:not(.primario),.in-visore .bottone:not(.primario){border-color:var(--in-bordo,var(--riga))}
#in .bottone:not(.primario):hover,.in-visore .bottone:not(.primario):hover{background:var(--acc-tenue)}
#in .in-prop h3{line-height:1.27;font-size:1.34rem}
#in .in-tit{font-size:1.15rem;letter-spacing:-.01em}
#in .in-tit:first-child{margin-top:0}
#in .in-dec .in-prop{max-width:none;grid-template-rows:auto auto 1fr auto}
#in .in-dec .in-prop h3{text-wrap:pretty}
.in-guida{display:flex;align-items:center;justify-content:space-between;gap:.8rem;margin:0 0 .85rem;flex-wrap:wrap}
.in-guida p,.in-blocco p,.in-fonte p,.in-esito p,.in-risultato p,.in-visore p{margin:0}
.in-guida p{line-height:1.4}
.in-crediti{margin:.65rem 0 1rem;padding:.85rem 1rem;font-variant-numeric:tabular-nums}
.in-crediti p{margin:.25rem 0}
.in-crediti .in-totali{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:.75rem 1.65rem;align-items:center}
.in-crediti .in-riparto{display:flex;align-items:baseline;justify-content:space-between;gap:.15rem .75rem;flex-wrap:wrap}
.in-crediti .in-riparto strong{font:650 1.36rem/1.23 var(--num);color:var(--acc)}
.in-crediti .in-linea{height:.46rem;margin-top:.4rem;border-radius:.25rem;overflow:hidden;background:var(--riga-2)}
.in-crediti .in-linea span{display:block;height:100%;background:var(--acc)}
.in-crediti .in-linea[data-alto] span{background:var(--giu)}
.in-crediti details{border-top:1px solid var(--riga-2);margin-top:.65rem}
.in-crediti details summary{cursor:pointer;color:var(--acc);padding:.6rem 0 0;font-weight:600;font-size:.92rem}
.in-crediti details[open] summary{padding-bottom:.35rem}
.in-crediti .in-info{font-size:.92rem;line-height:1.45}
.in-crediti code{font-size:.93em}
#in button[data-bloccato]{cursor:not-allowed;opacity:.65}
#in .in-blocco .in-modello{margin-top:.6rem}
@media (max-width:520px){.in-crediti{padding:.75rem}.in-crediti .in-riparto strong{font-size:1.15rem}}
.in-pagine{display:flex;flex-wrap:wrap;column-gap:1.25rem;border-bottom:1px solid var(--in-bordo);margin:0 0 1.15rem}
.in-pagine button{border:0;border-bottom:3px solid transparent;color:var(--ink-2);font-weight:600;background:none;padding:.55rem .1rem;cursor:pointer;min-height:2.8rem;font-size:1rem}
.in-pagine button:is([aria-pressed=true],:hover){color:var(--acc);border-color:var(--acc)}
.in-pagine small{font-weight:600;font-size:.87rem;font-variant-numeric:tabular-nums;margin-left:.4rem}
.in-avviso{padding:.75rem .95rem;border-left:3px solid var(--acc);background:var(--acc-tenue);margin:0 0 .9rem}
.in-avviso:empty{display:none}.in-avviso.in-errore{background:var(--pannello);border-color:var(--giu)}
.in-blocco{padding:1rem 1.15rem;margin-bottom:1rem}
.in-blocco h2,.in-blocco h3,.in-fonte h3,.in-esito h3,.in-risultato h3,.in-visore h2{margin:0;font:600 1.18rem/1.3 var(--num)}
.in-fonte h3,.in-esito h3,.in-risultato h3{font:650 1rem/1.35 var(--ui)}
.in-descr{color:var(--ink-2);font-size:.93rem;margin:.25rem 0 1rem}
.in-spesa{display:flex;flex-wrap:wrap;gap:.2rem 1.1rem;align-items:baseline;width:100%;margin:0 0 .9rem;padding:.65rem .95rem;border:1px solid var(--in-bordo);border-radius:10px;background:var(--pannello);color:var(--ink);font:inherit;font-size:.95rem;text-align:left;cursor:pointer;font-variant-numeric:tabular-nums}
.in-valutazioni thead th:first-child{background:var(--pannello-2)}.in-spesa:hover{background:var(--acc-tenue)}.in-spesa .in-vai{margin-left:auto;color:var(--acc);font-weight:600;text-decoration:underline;text-underline-offset:.18em}
.in-azioni{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center}
.in-azioni>*{min-width:0}
.in-azioni [data-anteprima]{margin-left:auto}
.in-blocco>.in-azioni{margin-top:.7rem}
.in-blocco>.in-tit+.in-descr,.in-blocco>.in-descr{margin-bottom:.8rem}
.in-colonne{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:.9rem}
.in-colonne p{margin:.25rem 0 0}
.in-indici{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,11rem),1fr));gap:1rem;padding:1rem 1.15rem;margin:0 0 .8rem}
.in-indici dt{color:var(--ink-2);font-weight:600}.in-indici dd{margin:0}
.in-indici b{display:block;font:600 1.8rem/1.28 var(--num);font-variant-numeric:tabular-nums}
.in-limiti{padding:.2rem 0 .3rem;margin-bottom:1rem}
.in-limiti summary,.in-apri summary{cursor:pointer;font-size:.97rem;font-weight:600;color:var(--acc);padding:.5rem 0}
.in-limiti ul,.in-check{margin:.35rem 0 .25rem;padding:0 0 0 1rem;color:var(--ink-2)}
.in-segnale+.in-segnale,.in-fonte+.in-fonte,.in-esito+.in-esito,.in-risultato+.in-risultato{border-top:1px solid var(--riga);padding-top:1rem;margin-top:1rem}
.in-segnale h3{margin:.4rem 0}.in-segnale>.in-azioni{margin-top:.75rem}
.in-segnale dl{margin:.45rem 0 0}.in-segnale dl div{margin-bottom:.5rem}.in-segnale dt{font-weight:600}.in-segnale dd{margin:0}
.in-fonte a,.in-esito a,.in-prop a{text-underline-offset:.18em}
.in-fonte p,.in-risultato p,.in-esito p{margin:.3rem 0;white-space:pre-line}
.in-esito .in-azioni{margin-top:.55rem}
.in-form2{display:grid;gap:.75rem;margin-top:.7rem}
.in-form2 label{display:grid;min-width:0;font-weight:600;gap:.25rem;align-content:start}
.in-form2 :is(input,textarea,select){display:block;background:var(--pannello);color:var(--ink);border:1px solid var(--in-bordo);border-radius:8px;padding:.56rem .7rem;width:100%;font:400 1rem/1.45 var(--ui)}
.in-form2 textarea{resize:vertical}.in-form2 .in-due{display:grid;gap:.8rem;grid-template-columns:repeat(2,minmax(0,1fr))}
.in-form2 .bottone{justify-self:start}
.in-valutazioni{overflow:auto}
.in-valutazioni table{margin:0;width:100%;font-variant-numeric:tabular-nums}
.in-valutazioni :is(td,th){text-align:right;padding:.55rem .8rem}
.in-valutazioni :is(th,td):first-child{text-align:left;position:sticky;left:0;background:var(--pannello)}
.in-valutazioni button{background:none;color:var(--acc);font-weight:600;padding:.3rem 0;cursor:pointer;border:none}
.in-valutazioni button:hover{text-decoration:underline}
.in-check{display:flex;gap:.4rem 1rem;flex-wrap:wrap;list-style:none;padding:0;font-size:.92rem}
.in-check b{color:var(--su)}
.in-progetto{display:grid;align-content:start;gap:1rem;min-width:0}
.in-progetto .in-blocco{margin-bottom:0}
#in .in-scelte{margin:.15rem 0}
#in .in-scelte label{min-height:2.85rem}
#in .in-scelte legend{margin-bottom:.5rem;padding:0;font-weight:700}
.in-visore{background:var(--pannello);color:var(--ink);border:1px solid var(--riga);border-radius:14px;padding:0;width:min(96vw,1240px);max-width:96vw;height:min(95vh,910px);height:min(95dvh,910px);max-height:96dvh}
.in-visore[open]{display:flex;flex-direction:column}
.in-visore::backdrop{background:rgba(9,17,17,.64)}
.in-visore>header{display:flex;gap:.65rem;align-items:center;flex-wrap:wrap;padding:.8rem 1rem;border-bottom:1px solid var(--riga)}
.in-visore>header h2{flex:1 1 11rem;min-width:0;overflow-wrap:anywhere}
.in-visore .segmenti button{min-height:2.3rem}
.in-visore>footer{padding:.5rem 1rem .75rem;max-height:22%;overflow:auto}
.in-postazione{position:relative;isolation:isolate;flex:1;min-height:0;overflow:auto;background:var(--fondo);padding:.7rem}
.in-postazione iframe{display:block;height:100%;margin:0 auto;border-radius:8px;background:white;transform-origin:top left}
.in-postazione iframe{box-sizing:content-box;border:0;outline:1px solid var(--riga);min-height:560px}
.in-postazione iframe[data-schermo=telefono]{width:390px}
.in-postazione iframe[data-schermo=computer]{width:1280px}
.in-tela{margin:auto;overflow:hidden;border-radius:8px;outline:1px solid var(--riga)}
.in-postazione[data-schermo=telefono] .in-tela[data-schermo=computer],.in-postazione[data-schermo=computer] .in-tela[data-schermo=telefono]{position:absolute;left:0;top:0;opacity:0;pointer-events:none;z-index:-1}
.in-visore .in-errore{color:var(--giu)}
#in [data-torna]{margin:0 0 .9rem}
#in-incarichi:empty{display:none}

@media (max-width:720px){
  .in-pagine{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));column-gap:.15rem}
  .in-pagine button{font-size:.93rem}
  .in-pagine small{margin-left:.25rem}
  .in-indici{grid-template-columns:repeat(2,minmax(0,1fr));gap:.85rem}
  .in-indici b{font-size:1.5rem}.in-blocco,.in-indici{padding:.95rem}
  #in .in-prop dl{grid-template-columns:1fr;gap:.2rem}#in .in-prop dt:not(:first-child){margin-top:.6rem}
  .in-visore>header{padding:.7rem}.in-visore>header h2{flex:1 1 calc(100% - 6rem)}.in-visore [data-chiudi]{order:1}
  .in-visore .segmenti{order:2}.in-visore [data-scarica]{order:3}
  .in-visore .segmenti button,.in-visore .bottone{min-height:2.35rem;font-size:.88rem;padding:.38rem .55rem}
  .in-postazione{padding:.25rem}.in-visore>footer{padding:.5rem .75rem}
  #in :is(input[type=text],textarea,select){font-size:1rem}
}
@media(max-width:425px){.in-form2 .in-due{grid-template-columns:minmax(0,1fr)}.in-pagine small{display:none}.in-azioni [data-anteprima]{margin-left:0}}

#in fieldset[data-economia]{min-width:0;margin:0;padding:.65rem;border:1px solid var(--in-bordo);border-radius:8px}#in [data-economia] legend{font-weight:600;padding:0 .25rem}

/* recensioni private (01/01/2027) */
.rc-testa{display:flex;flex-wrap:wrap;gap:1.2rem 2.5rem;padding:1.2rem 1.4rem;margin-bottom:1rem}.rc-testa>div:first-child{flex:1 1 13rem}.rc-testa p{margin:0;color:var(--ink-2)}.rc-testa .etichetta{font-weight:600;color:var(--ink-2)}
.rc-testa .cifra{font-size:2.7rem;font-weight:600;line-height:1.15;color:var(--ink)}.rc-barre{flex:99 1 18rem;display:grid;gap:.1rem}
.rc-barre button{display:grid;grid-template-columns:4rem minmax(0,1fr) 2.4rem;gap:.8rem;align-items:center;min-height:2rem;padding:.1rem .6rem;border:0;border-radius:8px;background:none;text-align:left;cursor:pointer}.rc-barre button:hover,.rc-barre button[aria-pressed=true]{background:var(--acc-tenue)}
.rc-barre button>i{height:.6rem;border-radius:99px;background:var(--riga-2);overflow:hidden}.rc-barre i i{display:block;height:100%;border-radius:99px;background:#c48f2c}.rc-barre b{text-align:right}
.rc-elenco{overflow:hidden}.rc-elenco article{display:grid;grid-template-columns:13rem minmax(0,1fr) auto;gap:.5rem 1.4rem;padding:1rem 1.3rem;border-bottom:1px solid var(--riga-2)}.rc-elenco article:last-child{border-bottom:0}.rc-elenco .nuova{background:color-mix(in srgb,#d9a441 9%,var(--pannello))}
.rc-chi h3{margin:0;font-size:1rem}.rc-chi span{display:block;color:var(--ink-2);font-size:.88rem;overflow-wrap:anywhere}.rc-cosa p{margin:.3rem 0 0;font-size:1rem;white-space:pre-wrap;overflow-wrap:anywhere}
.rc-stelle{display:flex;gap:.1rem}.rc-stelle svg{width:1.2rem;height:1.2rem;fill:none;stroke:var(--ink-3);stroke-width:1.4;stroke-linejoin:round}.rc-stelle .piena{fill:#d9a441;stroke:#a87620}
.rc-azioni{display:flex;flex-wrap:wrap;gap:.5rem;align-items:flex-start}.rc-risposta{margin-top:.7rem;padding:.6rem .8rem;border-radius:10px;background:var(--acc-tenue)}
.rc-scrivi label{display:block;margin-top:.8rem;font-weight:600}.rc-scrivi textarea{display:block;width:100%;margin:.35rem 0;padding:.6rem .75rem;border:1px solid var(--riga);border-radius:9px;background:var(--pannello-2);color:inherit;font:inherit;font-size:16px;resize:vertical}.rc-scrivi .nota{margin:.2rem 0 .5rem}
@media (max-width:900px){.rc-elenco article{grid-template-columns:minmax(0,1fr)}}

/* tabelle */
.strumenti-tab{display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;padding:1rem 1.2rem .6rem}
.cerca{flex:1 1 15rem;display:flex;align-items:center;gap:.5rem;border:1px solid var(--riga);border-radius:9px;padding:.4rem .7rem;background:var(--pannello-2)}
.cerca input{border:0;background:none;outline:none;width:100%}
.cerca kbd{font:600 .72rem var(--ui);color:var(--ink-3);border:1px solid var(--riga);border-radius:4px;padding:0 .3rem}
.filtri{display:flex;gap:.35rem;flex-wrap:wrap}
.filtro{border:1px solid var(--riga);background:var(--pannello);border-radius:99px;padding:.28rem .75rem;cursor:pointer;font-size:.85rem;font-weight:600;color:var(--ink-2)}
.filtro[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--pannello)}
.filtro small{font-weight:400;opacity:.75;margin-left:.2rem}
select.scelta{border:1px solid var(--riga);border-radius:9px;padding:.38rem .6rem;background:var(--pannello)}
.tabella{overflow-x:auto}
/* Email e risposte: tabella dei messaggi, pannello e registro (27/12/2026) */
.mz-card{overflow:hidden}
table.mz{min-width:58rem}
table.mz thead th{padding:.6rem .9rem}
table.mz tbody th{font-size:.95rem;text-transform:none;letter-spacing:0;color:var(--ink);font-weight:600;background:none;border-bottom:1px solid var(--riga-2);padding:.75rem .9rem}
table.mz tbody td{padding:.75rem .9rem}
table.mz tbody tr:last-child th{border-bottom:0}
table.mz tr.aperta>*{background:var(--acc-tenue)}
.mz-freq,.mz-manda{display:flex;align-items:center;gap:.55rem}
.mz-freq>span{flex:1 1 auto;min-width:13rem}.mz-freq small{display:block;font-size:.85rem;color:var(--ink-2)}
.mz-link{border:0;background:none;color:var(--acc);font-weight:600;text-decoration:underline;padding:.35rem 0;cursor:pointer}
.mz-link.grigio{color:var(--ink-2);padding:.35rem .4rem}
.mz-stato{font-weight:600;white-space:nowrap}.mz-stato.si{color:var(--acc)}.mz-stato.no{color:var(--ink-3)}.mz-stato.mano{color:var(--avviso)}
.mz-manda input{width:5rem;border:1px solid var(--riga);border-radius:9px;padding:.38rem .5rem;background:var(--pannello)}
.mz-manda span{color:var(--ink-2)}
.bottone.mz-verde{border-color:var(--acc);color:var(--acc)}
.mz-piede{margin:.6rem .3rem 0}
.mz-avviso{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;margin-top:.8rem;border-radius:10px;padding:.75rem 1rem;background:color-mix(in srgb,var(--avviso) 14%,var(--pannello))}
.mz-avviso span{flex:1 1 16rem}
.mz-pannello{margin-top:1rem;padding:1.2rem 1.3rem 1.4rem;display:grid;gap:1rem;grid-template-columns:minmax(0,1fr);scroll-margin:1rem}
.card>.mz-testa{padding:0;align-items:center;gap:.9rem;flex-wrap:wrap}
.mz-testa>div{flex:1 1 15rem;min-width:0}
.card>.mz-testa h2{font:600 1.3rem/1.25 var(--num)}
.mz-testa p{margin:.15rem 0 0;color:var(--ink-2);font-size:.92rem}
.mz-leva{display:flex;align-items:center;gap:.55rem;border:0;background:none;font-weight:600;cursor:pointer;padding:.5rem 0}
.mz-leva>i{width:2.6rem;height:1.5rem;border-radius:99px;background:var(--ink-3);padding:.19rem;display:flex}
.mz-leva>i>i{width:1.12rem;height:1.12rem;border-radius:50%;background:#fff}
.mz-leva[aria-checked=true]>i{background:var(--acc);justify-content:flex-end}
.mz-x{margin-left:auto;border:0;background:none;color:var(--ink-2);cursor:pointer;padding:.5rem;line-height:0}
.mz-schede{display:flex;gap:1.3rem;border-bottom:1px solid var(--riga)}
.mz-schede button{border:0;border-bottom:3px solid transparent;background:none;padding:.5rem .1rem .55rem;font-weight:600;color:var(--ink-2);cursor:pointer}
.mz-schede button[aria-pressed=true]{color:var(--ink);border-bottom-color:var(--acc)}
.mz-colonne{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(20rem,100%),1fr));gap:1.4rem;align-items:start}
.mz-modulo,.mz-stretto{display:grid;gap:.85rem;min-width:0;grid-template-columns:minmax(0,1fr)}
.mz-stretto{max-width:40rem}
.mz-modulo .nota,.mz-stretto .nota{margin:0;color:var(--ink-2)}
.mz-due{display:flex;gap:.7rem;flex-wrap:wrap}.mz-due .mz-campo{flex:1 1 11rem}.mz-due .mz-lingua{flex:0 1 8.5rem}
.mz-campo{display:grid;gap:.25rem;font-size:.85rem;font-weight:600;color:var(--ink-2);min-width:0}
.mz-campo select,.mz-campo input,.mz-campo textarea,.mz-fascia input,.mz-fascia select{font:400 .97rem/1.5 var(--ui);color:var(--ink);background:var(--pannello);border:1px solid var(--riga);border-radius:9px;padding:.5rem .6rem;width:100%;min-width:0}
.mz-campo textarea{resize:vertical}
.mz-anteprima{display:grid;gap:.35rem;min-width:0;grid-template-columns:minmax(0,1fr)}
.mz-anteprima>span{font-size:.85rem;font-weight:600;color:var(--ink-2)}
.mz-anteprima p{margin:0;font-size:.9rem;overflow-wrap:anywhere}
.mz-anteprima iframe{width:100%;height:37rem;border:1px solid var(--riga);border-radius:12px;background:#faf9f6}
.mz-stretto.largo{max-width:50rem;gap:1.2rem}
.mz-gruppo{display:grid;gap:.6rem;min-width:0;grid-template-columns:minmax(0,1fr)}.mz-gruppo h3{margin:0;font-size:1rem;font-weight:600}
.mz-fascia{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1.1rem}
.mz-pezzo{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .5rem}
.mz-fascia input{width:4.3rem;font-weight:600}.mz-fascia select{width:auto}
.mz-conta{margin-left:auto;color:var(--ink-2)}.mz-fascia .mz-x{margin-left:0}
.mz-striscia{margin-top:.3rem}.mz-striscia svg{display:block;width:100%;height:1.4rem}
.mz-striscia .si{fill:var(--acc)}.mz-striscia .no{fill:var(--riga)}
.mz-tacche{position:relative;display:flex;justify-content:space-between;font-size:.82rem;color:var(--ink-2);margin-top:.25rem}
.mz-tacche [style]{position:absolute;transform:translateX(-50%)}
.mz-settimana{display:flex;flex-wrap:wrap;gap:.4rem}
.mz-settimana button{min-width:3.2rem;min-height:2.5rem;border:1px solid var(--riga);border-radius:9px;background:var(--pannello);color:var(--ink-2);cursor:pointer}
.mz-settimana.feste{display:flex!important;flex-wrap:wrap}
.mz-settimana.feste button{flex:0 0 auto;width:auto;padding:.35rem .8rem;font-size:.95rem;white-space:nowrap}
.mz-settimana button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--acc-ink);font-weight:600}
.mz-riquadro{margin:0;background:var(--acc-tenue);border-radius:10px;padding:.8rem 1rem}
.mz-riquadro.errore{background:color-mix(in srgb,var(--avviso) 18%,var(--pannello));font-weight:600}
.mz-invio{display:flex;flex-wrap:wrap;align-items:center;gap:.7rem}.mz-invio>span{flex:1 1 15rem}
.mz-invio small{display:block;margin-top:.25rem;font-size:.86rem;color:var(--ink-2)}.mz-invio small[role=alert]{color:var(--giu);font-weight:600}
.mz-invio.chiedi{background:color-mix(in srgb,var(--avviso) 18%,var(--pannello))}
.mz-invio .bottone.primario{padding:.6rem 1.1rem;font-size:.95rem}
.mz-quante{display:flex;flex-wrap:wrap;align-items:flex-end;gap:.8rem}
.mz-quante .mz-campo input{width:8rem;font:600 1.5rem/1.2 var(--num)}.mz-quante .filtri{padding-bottom:.45rem}
.mz-spunta{display:flex;gap:.55rem;align-items:center}.mz-spunta input{width:1.1rem;height:1.1rem;accent-color:var(--acc);flex:none}
.mz-elenco{display:grid;gap:.6rem;grid-template-columns:minmax(0,1fr)}
.mz-lista{border:1px solid var(--riga);border-radius:10px;max-height:19rem;overflow:auto;padding:.35rem .8rem}
.mz-lista label{display:flex;gap:.6rem;align-items:center;padding:.4rem 0;border-bottom:1px solid var(--riga-2);cursor:pointer}
.mz-lista label:last-of-type{border-bottom:0}.mz-lista label.fuori{opacity:.6;cursor:default}
.mz-lista input{accent-color:var(--acc);width:1.05rem;height:1.05rem;flex:none}
.mz-lista span{min-width:0}.mz-lista b{font-weight:600}.mz-lista small{display:block;color:var(--ink-2);overflow-wrap:anywhere}
.mz-filtri{display:flex;flex-wrap:wrap;gap:.7rem;padding:1.1rem 1.2rem .4rem}.mz-filtri .mz-campo{flex:0 1 13.5rem}
.mz-cifre{display:flex;flex-wrap:wrap;gap:.6rem 2.4rem;padding:.7rem 1.2rem 1rem}
.mz-cifre b{display:block;font:600 1.5rem/1.2 var(--num)}.mz-cifre span{font-size:.86rem;color:var(--ink-2)}
.mz-registro .mz-piede{padding:0 1.2rem 1rem}
@media (max-width:860px){.mz-pannello{padding:1rem .9rem 1.1rem}.mz-campo select,.mz-campo input,.mz-campo textarea,.mz-fascia input,.mz-fascia select,.mz-manda input{font-size:16px}.mz-fascia input{width:3.9rem;padding:.5rem .45rem}.mz-fascia[role=group]{position:relative;padding-bottom:.55rem;border-bottom:1px solid var(--riga-2)}.mz-fascia .mz-x{position:absolute;top:0;right:0}.mz-settimana{gap:.25rem}.mz-settimana button{flex:1 1 0;min-width:0;padding:0}}
.promo-campi{display:grid;gap:.75rem;border:0;padding:0;margin:0;min-width:0}
.promo-scelte{align-items:end;gap:.75rem}
.promo-scelte .campo{flex:1 1 12rem;min-width:0}
.promo-scelte .campo:has(input[type=number]){flex:0 1 8rem}
.promo-lista{display:grid;max-height:15rem;overflow:auto;border:1px solid var(--riga);border-radius:9px;padding:.55rem .75rem}
.promo-lista label{display:flex;gap:.45rem;align-items:baseline;padding:.3rem 0;overflow-wrap:anywhere}
#promo-frame{width:100%;height:490px;border:1px solid var(--riga);border-radius:9px}
.tabella-email-invii td:nth-child(3),.tabella-email-invii td:nth-child(4){overflow-wrap:anywhere;min-width:9rem}
table{border-collapse:collapse;width:100%;font-size:.9rem}
th{font-size:.76rem;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-3);font-weight:700;text-align:left;padding:.55rem 1.2rem;border-bottom:1px solid var(--riga);white-space:nowrap;background:var(--pannello-2)}
th[data-ordina]{cursor:pointer;user-select:none}
th[data-ordina]:hover{color:var(--ink)}
th .freccia{opacity:.5;margin-left:.2rem}
td{padding:.65rem 1.2rem;border-bottom:1px solid var(--riga-2);vertical-align:middle}
tbody tr:last-child td{border-bottom:0}
tbody tr.cliccabile{cursor:pointer}
tbody tr.cliccabile:hover td{background:var(--pannello-2)}
td.destra,th.destra{text-align:right}
.persona{display:flex;align-items:center;gap:.7rem;min-width:13rem}
.avatar{width:2.1rem;height:2.1rem;border-radius:50%;display:grid;place-items:center;font-weight:700;color:#fff;flex:none;font-size:.88rem}
.persona .chi{min-width:0}
.liv{display:flex;align-items:center;gap:.45rem;white-space:nowrap}
.liv svg{width:1.9rem;height:1.9rem;flex:none}
.liv b{display:block;font-weight:600;line-height:1.2}
.liv small{display:block;color:var(--ink-3);font-size:.78rem;line-height:1.2}
.liv-grande{display:flex;align-items:center;gap:.8rem;margin-bottom:.6rem}
.liv-grande svg{width:3.6rem;height:3.6rem;flex:none}
.liv-grande b{display:block;font-size:1.05rem}
.barra-liv{height:6px;border-radius:99px;background:var(--riga-2);overflow:hidden;margin-top:.3rem;width:10rem}
.barra-liv i{display:block;height:100%;background:var(--ink-2)}
.persona b{display:block;font-weight:600;line-height:1.25}
.persona .mail{display:block;color:var(--ink-3);font-size:.82rem;line-height:1.25;word-break:break-all}
.chip{display:inline-flex;align-items:center;gap:.3rem;font-size:.78rem;font-weight:600;padding:.12rem .55rem;border-radius:99px;background:var(--riga-2);color:var(--ink-2);white-space:nowrap;margin:.1rem .25rem .1rem 0}
.chip.pagante{background:color-mix(in srgb,var(--su) 15%,transparent);color:var(--su)}
.chip.manuale{background:color-mix(in srgb,var(--avviso) 16%,transparent);color:var(--avviso)}
.chip.attesa{background:color-mix(in srgb,var(--giu) 12%,transparent);color:var(--giu)}
.chip.sospeso{background:var(--giu);color:#fff}
.chip.fonte-instagram{background:linear-gradient(90deg,#f58529,#dd2a7b,#8134af);color:#fff}
.chip.corso{background:color-mix(in srgb,#7a5fb0 16%,transparent);color:#7a5fb0}
.chip.demo{background:color-mix(in srgb,#3a5e90 14%,transparent);color:#3a5e90}
.chip.demo svg{width:.85rem;height:.85rem}
.leghe-periodo{display:flex;gap:.65rem;align-items:center;flex-wrap:wrap;margin-bottom:1rem}
.leghe-periodo label,.leghe-gruppo label{display:flex;gap:.55rem;align-items:center;font-size:.88rem;font-weight:600}
.leghe-gruppo{display:flex;align-items:center;gap:.5rem 1.2rem;flex-wrap:wrap;padding:.65rem 1.2rem .85rem}
.leghe-gruppo select{min-width:0;max-width:100%}
.leghe-kpi .kpi{padding-bottom:1rem}
.leghe-classifica td:nth-child(2){overflow-wrap:anywhere}
.corso-dichiarato{border:1px solid color-mix(in srgb,#7a5fb0 35%,transparent);background:color-mix(in srgb,#7a5fb0 7%,transparent);border-radius:12px;padding:.75rem .9rem}
.corso-dichiarato p{margin:.2rem 0 0}
.puntini{display:flex;gap:.25rem;flex-wrap:wrap}
.puntini .punto{width:.75rem;height:.75rem;box-shadow:0 0 0 2px var(--pannello)}
.vuoto{padding:2rem 1.2rem;text-align:center;color:var(--ink-3)}
.vuoto b{display:block;color:var(--ink-2);font-size:1rem;margin-bottom:.2rem}

/* cassetto dello studente */
.velo{position:fixed;inset:0;background:rgba(12,18,17,.38);z-index:20;opacity:0;transition:opacity .2s}
.velo.aperto{opacity:1}
.cassetto{position:fixed;top:0;right:0;bottom:0;width:min(30rem,100%);background:var(--pannello);z-index:21;box-shadow:-10px 0 40px rgba(0,0,0,.18);transform:translateX(100%);visibility:hidden;transition:transform .25s cubic-bezier(.2,.8,.2,1),visibility 0s .25s;display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom,0px)}
.cassetto.aperto{transform:none;visibility:visible;transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.cassetto header{padding:1.2rem 1.3rem;border-bottom:1px solid var(--riga);display:flex;gap:.9rem;align-items:center}
.cassetto header .avatar{width:3rem;height:3rem;font-size:1.15rem}
.cassetto header h2{margin:0;font:600 1.2rem/1.2 var(--num)}
.cassetto header p{margin:.1rem 0 0;color:var(--ink-3);font-size:.85rem;word-break:break-all}
.cassetto .chiudi{margin-left:auto;align-self:flex-start;border:0;background:none;font-size:1.5rem;line-height:1;cursor:pointer;color:var(--ink-3);padding:.2rem .4rem;border-radius:6px}
.cassetto .dentro{overflow-y:auto;padding:1rem 1.3rem 2rem;display:grid;gap:1.3rem;align-content:start}
.cassetto h3{margin:0 0 .5rem;font-size:.76rem;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-3)}
.dati{display:grid;grid-template-columns:auto 1fr;gap:.35rem 1rem;font-size:.9rem;margin:0}
.dati dt{color:var(--ink-3)}.dati dd{margin:0;font-weight:600}
.elenco-m{display:grid;gap:.4rem}
.elenco-m .riga-m{display:flex;align-items:center;gap:.6rem;padding:.5rem .7rem;border:1px solid var(--riga);border-radius:9px;font-size:.9rem}
.elenco-m .riga-m .chip{margin-left:auto}
.elenco-m button{border:0;background:none;color:var(--giu);cursor:pointer;font-weight:600;font-size:.82rem;padding:.2rem .3rem}
.scelte{display:flex;flex-wrap:wrap;gap:.4rem}
.scelta-m{display:inline-flex;align-items:center;gap:.4rem;border:1px solid var(--riga);border-radius:99px;padding:.3rem .75rem .3rem .5rem;cursor:pointer;font-size:.86rem;font-weight:600;user-select:none}
.scelta-m input{position:absolute;opacity:0;pointer-events:none}
.scelta-m:has(input:checked){border-color:var(--c);background:color-mix(in srgb,var(--c) 12%,transparent)}
.scelta-m:has(input:focus-visible){outline:2px solid var(--acc)}
.scelta-m .punto{background:var(--c)}
.azioni{display:flex;gap:.5rem;flex-wrap:wrap}

/* moduli */
.modulo{display:grid;gap:.8rem}
.campo{display:grid;gap:.3rem}
.campo label{font-size:.84rem;font-weight:600;color:var(--ink-2)}
.campo input{border:1px solid var(--riga);border-radius:9px;padding:.55rem .75rem;background:var(--pannello-2);width:100%}
.risultato{border:1px dashed var(--acc);border-radius:10px;padding:.8rem 1rem;background:var(--acc-tenue);font-size:.92rem}
.risultato code{font:700 1.15rem ui-monospace,Menlo,monospace;letter-spacing:.04em}

/* avvisi e conferme */
.toast{position:fixed;left:50%;bottom:calc(1.2rem + env(safe-area-inset-bottom,0px));transform:translate(-50%,150%);visibility:hidden;background:var(--barra);color:#fff;padding:.7rem 1.1rem;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.25);z-index:40;transition:transform .25s;font-weight:600;max-width:calc(100% - 32px)}
.toast.visibile{transform:translate(-50%,0);visibility:visible}
@media (max-width:860px){.toast{bottom:calc(5rem + env(safe-area-inset-bottom,0px))}}
.dialogo{position:fixed;inset:0;display:grid;place-items:center;z-index:30;background:rgba(12,18,17,.45);padding:16px}
.dialogo .scatola{background:var(--pannello);border-radius:14px;padding:1.3rem 1.4rem;max-width:26rem;width:100%;box-shadow:0 20px 50px rgba(0,0,0,.3)}
.dialogo h3{margin:0 0 .4rem;font-size:1.05rem}
.dialogo p{margin:0 0 1.1rem;color:var(--ink-2)}
.dialogo .azioni{justify-content:flex-end}

/* accesso */
#login{min-height:100%;display:grid;place-items:center;padding:16px;background:radial-gradient(circle at 30% 20%,color-mix(in srgb,var(--acc) 14%,transparent),transparent 60%),var(--fondo)}
#login form{background:var(--pannello);border:1px solid var(--riga);border-radius:16px;padding:2rem;width:min(22rem,100%);display:grid;gap:1rem;box-shadow:var(--ombra)}
#login .marchio{color:var(--ink);padding:0}
#login .marchio small{color:var(--ink-3)}
#login-errore{color:var(--giu);font-size:.88rem;min-height:1.2em;margin:0}

/* scheletro di caricamento */
.scheletro{background:linear-gradient(90deg,var(--riga-2),var(--pannello-2),var(--riga-2));background-size:200% 100%;animation:luccica 1.2s infinite;border-radius:8px;height:1rem}
@keyframes luccica{to{background-position:-200% 0}}

/* telefono */
@media (max-width:860px){
  .app{grid-template-columns:minmax(0,1fr)}
  .lato{position:fixed;top:auto;bottom:0;left:0;right:0;height:auto;flex-direction:row;padding:.35rem max(8px,env(safe-area-inset-left,0px)) calc(.35rem + env(safe-area-inset-bottom,0px));z-index:15;gap:0}
  .lato .marchio,.lato .fondo-lato,.lato .interr-dash{display:none}
  .lato nav a.aula-tel{display:flex;color:#fff;background:rgba(111,184,173,.16)}
  .lato nav .sotto,.lato nav .apri{display:none}
  .schede{display:flex}
  .lato nav{align-content:stretch;grid-auto-flow:column;grid-auto-columns:minmax(4.25rem,1fr);width:100%;overflow-x:auto}
  .lato a{flex-direction:column;gap:.15rem;font-size:.7rem;padding:.4rem .2rem;text-align:center;position:relative}
  .lato .da-leggere{position:absolute;top:.1rem;left:calc(50% + .3rem);margin:0;font-size:.68rem;min-width:1.1rem;line-height:1.1rem;padding:0 .3rem}
  main{padding-bottom:6rem;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
  .testa h1{font-size:1.3rem}
  .kpi-riga,.kpi-riga.sei{grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem}
  .kpi{padding:.8rem .85rem .6rem}
  .kpi b{font-size:1.35rem}
  .kpi .delta span{display:none}
  .kpi svg.spark{height:26px}
  th,td{padding-left:.8rem;padding-right:.8rem}
  .solo-largo{display:none}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
</style></head><body>
<div id="login" hidden><form id="modulo-login">
  <div class="marchio"><i>∫</i><span>Ripetizioni di Analisi<small>Dashboard riservata</small></span></div>
  <div class="campo"><label for="pw">Password</label><input id="pw" type="password" autocomplete="current-password" required></div>
  <button class="bottone primario" type="submit" style="justify-content:center">Entra</button>
  <p id="login-errore" role="alert"></p>
</form></div>
<div class="app" id="app" hidden>
  <aside class="lato">
    <div class="marchio"><i>∫</i><span>Ripetizioni di Analisi<small>Dashboard</small></span></div>
    <div class="interr-dash" role="group" aria-label="Aula o Sito"><a href="/admin/aula">${icona('lezioni')}Aula</a><a class="sel" href="/admin/sito" aria-current="page">Sito</a></div>
    <nav><a class="aula-tel" href="/admin/aula">${icona('lezioni')}<span>Aula</span></a>${nav}</nav>
    <div class="fondo-lato">
      <button type="button" onclick="window.open('/','_blank')">${icona('sito')}<span>Apri il sito</span></button>
      <button type="button" id="esci">${icona('esci')}<span>Esci</span></button>
    </div>
  </aside>
  <main>
    <div class="testa">
      <h1 id="titolo-vista">Panoramica</h1>
      <span class="stato-agg" id="stato-agg">Caricamento…</span>
      <div class="destra">
        <div class="segmenti" role="group" aria-label="Periodo">
          ${PERIODI_DASHBOARD.map((g) => `<button type="button" data-giorni="${g}" aria-pressed="${g === 30}">${g === SEMPRE ? 'Sempre' : `${g}<span class="solo-largo"> giorni</span>`}</button>`).join('')}
        </div>
        <button type="button" class="bottone" id="aggiorna" title="Aggiorna i dati">${icona('aggiorna')}<span class="solo-largo">Aggiorna</span></button>
      </div>
    </div>
    <div class="schede" id="schede" role="group" aria-label="Pagine della sezione" hidden></div>
    <div id="vista"></div>
  </main>
</div>
<div class="velo" id="velo" hidden></div>
<aside class="cassetto" id="cassetto" aria-hidden="true" role="dialog" aria-label="Scheda dello studente"></aside>
<div class="toast" id="toast" role="status"></div>
<script>var __name = function (f) { return f; };
(${cliente.toString()})(${JSON.stringify(info)}, ${JSON.stringify(aPagamento)}, ${JSON.stringify(TIPI_EMAIL)}, ${JSON.stringify(FONTI_CHATGPT)}, ${JSON.stringify(TESTI_PROVENIENZA)}, ${JSON.stringify(PERIODI_DASHBOARD)}, ${JSON.stringify(AREE)}, ${strumentiRegole.toString()});</script>
</body></html>`;
}

// ---------------------------------------------------------------------------
// Codice eseguito nel browser. Non usa variabili esterne: riceve i dati come argomenti.
// Il bundler di Wrangler può inserire chiamate a __name nel sorgente: la pagina ne definisce una versione vuota.
function cliente(MATERIE, A_PAGAMENTO, TIPI_EMAIL, FONTI_CHATGPT, TESTI_PROVENIENZA, PERIODI, AREE, strumentiRegole) {
  const M = Object.fromEntries(MATERIE.map((m) => [m.slug, m]));
  // «Tutti i PDF dei post di Instagram» (08/12/2026): non è una materia, ma compare in Vendite e negli accessi dello studente
  M['post-instagram'] ||= { slug: 'post-instagram', titolo: 'Tutti i PDF dei post di Instagram', breve: 'PDF dei post', colore: '#3b5f8f', argomenti: {} };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const nf = new Intl.NumberFormat('it-IT');
  const eur = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
  const VISTE = Object.fromEntries(AREE.flatMap(([, , pagine]) => pagine));
  const areaDi = (v) => AREE.find(([, , pagine]) => pagine.some(([id]) => id === v));
  const CON_PERIODO = ['panoramica', 'vendite', 'traffico', 'acquisto', 'studio', 'guida', 'tutorial', 'pdf'];
  const COL = { acc: 'var(--acc)', avviso: 'var(--avviso)', su: 'var(--su)', ink3: 'var(--ink-3)' };
  const COLORI_FONTI = { Instagram: 'var(--c6)', Google: '#4285f4', 'Diretto o app': '#8b9593', WhatsApp: '#25a35a', Facebook: '#1877f2', TikTok: '#111', Bing: '#00809d',
    [FONTI_CHATGPT.organico]: '#10a37f', [FONTI_CHATGPT.ads]: '#3b5f8f', [FONTI_CHATGPT.incerto]: '#a8762b' };
  const testiFonti = TESTI_PROVENIENZA[document.documentElement.lang === 'en' ? 'en' : 'it'];
  const nomeFonte = (fonte) => {
    const tipo = Object.keys(FONTI_CHATGPT).find((k) => FONTI_CHATGPT[k] === fonte);
    return tipo ? testiFonti[tipo] : fonte;
  };

  let D = null, periodo = 30, giorni = 30, vista = 'panoramica', aggiornato = null, inCorso = false;
  let menuChiuso = false; // la voce aperta si può richiudere toccandola di nuovo
  let rifai = false, postaNuove = 0, recensioniNuove = 0;
  // Elenchi lunghi (01/01/2027, Carmine: «al massimo con 10 dati e poi, se voglio, le apro tutte con un apposito clic»):
  // si disegnano le prime 10 righe; il tasto apre o richiude l'elenco, che resta com'è ai ricaricamenti dei dati.
  const LIMITE = 10, aperti = new Set();
  const prime = (chiave, righe) => (aperti.has(chiave) ? righe : righe.slice(0, LIMITE));
  const tastoTutte = (chiave, n, tutte = 'Mostra tutte') => (n > LIMITE ? '<div class="piede-tab"><button type="button" class="bottone" data-tutte="' + chiave + '" aria-expanded="' + aperti.has(chiave) + '"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>' + (aperti.has(chiave) ? 'Mostra solo le prime ' + LIMITE : tutte + ' (' + nf.format(n) + ')') + '</button></div>' : '');
  const piega = (titolo, ...testi) => '<details class="piega"><summary>' + titolo + '</summary>' + testi.map((t) => '<p>' + t + '</p>').join('') + '</details>';
  const stato = { cerca: '', filtro: 'tutti', fonte: '', ordina: 'creato', verso: -1, aperto: null };
  const statoLeghe = { dati: null, settimana: '', gruppo: '', mostraBot: false, caricamento: false, errore: false };
  const filtriEmail = { giorni: '30', giorno: '', tipo: '', modo: '', pagina: 1 };
  let pannelloPromo = null;
  try { const x = localStorage.getItem('dash-giorni'); const g = Number(x); if (x !== null && PERIODI.includes(g)) { periodo = g; if (g) giorni = g; } } catch {}
  // «Sempre» (0): tutto lo storico, dal primo dato registrato fino a oggi
  const sempre = () => periodo === 0;
  const testoPeriodo = () => (sempre() ? 'da sempre' : giorni + ' giorni');
  function giorniDaSempre() {
    const date = [D.visite[0]?.giorno, D.inizioVisitatori, D.ingressi[0]?.giorno, (D.iscrittiGiorni || [])[0]?.giorno,
      ...D.acquisti.map((a) => String(a.creato || '').slice(0, 10)), ...esterne().map((a) => String(a.creato || '').slice(0, 10))]
      .filter((g) => /^\d{4}-\d{2}-\d{2}$/.test(g || '')).sort();
    if (!date.length) return 30;
    return Math.max(1, Math.round((Date.parse(oggiISO()) - Date.parse(date[0])) / 864e5) + 1);
  }
  function aggiornaGiorni() { giorni = sempre() ? giorniDaSempre() : periodo; }

  // ---------- utilità di data ----------
  const oggiISO = () => new Date().toISOString().slice(0, 10);
  const giornoISO = (d) => d.toISOString().slice(0, 10);
  function elencoGiorni(n, fine = 0) { const out = []; const t = Date.now(); for (let i = n - 1 + fine; i >= fine; i--) out.push(giornoISO(new Date(t - i * 864e5))); return out; }
  const breveData = (g) => { const [, m, d] = g.split('-'); return d + '/' + m; };
  function dataOra(s) { if (!s) return '—'; const d = new Date(s); return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: '2-digit' }) + ', ' + d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }); }
  function fa(s) {
    if (!s) return '—';
    const sec = (Date.now() - new Date(typeof s === 'number' ? s : s).getTime()) / 1000;
    if (sec < 60) return 'adesso'; if (sec < 3600) return Math.floor(sec / 60) + ' min fa';
    if (sec < 86400) return Math.floor(sec / 3600) + ' h fa'; if (sec < 172800) return 'ieri';
    if (sec < 30 * 86400) return Math.floor(sec / 86400) + ' giorni fa';
    return new Date(s).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: '2-digit' });
  }
  const iniziali = (u) => ((u.nome || u.email || '?').trim().split(/[\s@._-]+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('') || '?').toUpperCase();
  function coloreDa(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return 'hsl(' + h + ' 38% 46%)'; }
  const nomeMateria = (m) => (M[m] ? M[m].titolo : m);
  const LEZ = 'lezione:';
  // Ordini dell'altro sito, quello dei corsi (.it): D.esterne (worker/entrate-esterne.mjs). Entrano nell'incasso e
  // nell'elenco dei pagamenti con la materia «esterno:<corso>», ma non nei conti degli studenti e delle campagne.
  const EST = 'esterno:', SITO_CORSI = 'Sito dei corsi (.it)', COLORE_CORSI = '#8a6d3b';
  const breveMateria = (m) => (String(m).startsWith(EST) ? m.slice(EST.length) : String(m).startsWith(LEZ) ? 'Lezione individuale · ' + breveMateria(m.slice(LEZ.length)) : M[m] ? M[m].breve || M[m].titolo : m);
  const coloreVendita = (m) => (String(m).startsWith(EST) ? COLORE_CORSI : (M[String(m).startsWith(LEZ) ? m.slice(LEZ.length) : m] || {}).colore);
  const esterne = () => (D.esterne || []).map((x) => ({ esterno: true, email: '', materia: EST + (x.prodotto || 'Ordine'), importo: x.importo, creato: x.creato, ordine: x.ordine, metodo: x.metodo, link: x.link }));
  const tutteLeVendite = () => D.acquisti.concat(esterne()).sort((a, b) => String(b.creato).localeCompare(String(a.creato)));
  function nomeSezione(s) {
    if (s === 'home') return 'Home'; if (s === 'en') return 'Home inglese';
    const [m, a] = s.split('/');
    if (M[m] && a === 'sblocca') return 'Pagina Sblocca · ' + breveMateria(m);
    if (m === 'videocorsi' && a) return breveMateria('video-' + a) + ' (pagina)';
    if (M[m]) return a ? (M[m].argomenti[a] || a) + ' · ' + breveMateria(m) : nomeMateria(m) + ' (indice)';
    const voci = { 'chi-sono': 'Chi sono', prezzi: 'Prezzi', accedi: 'Accedi', account: 'Account', contatti: 'Contatti', cerca: 'Cerca', privacy: 'Privacy', termini: 'Termini' };
    return voci[s] || s;
  }

  // ---------- rete ----------
  async function api(p, corpo) {
    const r = await fetch('/admin/api/' + p, { method: corpo ? 'POST' : 'GET', headers: { 'content-type': 'application/json' }, body: corpo ? JSON.stringify(corpo) : undefined });
    if (r.status === 401) { mostraLogin(); throw new Error('401'); }
    return r.json();
  }
  async function carica(silenzioso) {
    if (vista === 'leghe' && D && !$('#app').hidden) return caricaLeghe();
    if (inCorso) return; inCorso = true;
    const b = $('#aggiorna'); b.classList.add('ruota');
    try {
      D = await api('dati'); aggiornato = new Date(); prepara(); aggiornaGiorni();
      $('#login').hidden = true; $('#app').hidden = false;
      disegna(); if (stato.aperto) apriStudente(stato.aperto, true);
      contaPosta(); contaRecensioni(); contaInn();
    } catch (e) { if (!silenzioso && e.message !== '401') avviso('Impossibile aggiornare i dati'); }
    finally { inCorso = false; b.classList.remove('ruota'); segnaAggiornato(); }
    if (vista === 'leghe' && !$('#app').hidden) await caricaLeghe();
  }
  async function caricaLeghe(settimana = statoLeghe.settimana) {
    if (statoLeghe.caricamento) return;
    statoLeghe.caricamento = true;
    const selettore = $('#settimana-lega');
    if (selettore) selettore.disabled = true;
    segnaAggiornato();
    try {
      const dati = await api('leghe' + (settimana ? '?settimana=' + encodeURIComponent(settimana) : ''));
      if (dati.errore) throw new Error(dati.errore);
      statoLeghe.dati = dati;
      statoLeghe.settimana = dati.settimana === dati.corrente ? '' : dati.settimana;
      statoLeghe.errore = false;
    } catch (e) { if (e.message !== '401') statoLeghe.errore = true; }
    finally {
      statoLeghe.caricamento = false;
      if (vista === 'leghe' && !$('#app').hidden) { leghe(); segnaAggiornato(); }
    }
  }
  function segnaAggiornato() {
    if ($('#stato-agg').dataset) { if(vista==='innovazione') $('#stato-agg').dataset.inn=INN.errore?'errore':'lettura'; else delete $('#stato-agg').dataset.inn; }
    if (vista === 'innovazione') {
      const ultimo = INN.lettura ? INN.lettura.toLocaleTimeString(iT('it-IT','en-GB'), {hour:'2-digit', minute:'2-digit'}) : '';
      $('#stato-agg').textContent = INN.errore ? iT('Lettura fallita','Update failed') + (ultimo ? iT(' · ultimi dati delle ',' · last read at ') + ultimo : '') : ultimo ? iT('Dati letti alle ','Read at ') + ultimo : iT('Caricamento…','Loading…');
      return;
    }
    const legheAttive = vista === 'leghe';
    const dataLeghe = statoLeghe.dati ? new Date(statoLeghe.dati.aggiornato) : null;
    const data = legheAttive ? dataLeghe : aggiornato;
    let testo = data ? 'Aggiornato alle ' + data.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) : 'Caricamento…';
    if (legheAttive && statoLeghe.caricamento) testo = 'Aggiornamento…';
    else if (legheAttive && statoLeghe.errore) testo = 'Aggiornamento non riuscito';
    $('#stato-agg').textContent = testo;
  }
  function mostraLogin() { $('#app').hidden = true; $('#login').hidden = false; setTimeout(() => $('#pw').focus(), 50); }

  // ---------- dati derivati ----------
  let S = {};
  function prepara() {
    const ab = {}; D.abilitazioni.forEach((a) => { (ab[a.email] ||= []).push(a); });
    const acq = {}; D.acquisti.forEach((a) => { (acq[a.email] ||= []).push(a); });
    const disp = {}; (D.dispositivi || []).forEach((d) => { (disp[d.email] ||= []).push(d); });
    // demo di 24 ore (worker/demo.mjs): contano solo per le materie che lo studente non ha già
    const dm = {}; (D.demo || []).forEach((d) => { (dm[d.email] ||= []).push(d); });
    const registrati = new Set(D.utenti.map((u) => u.email));
    const studenti = D.utenti.map((u) => {
      const abil = ab[u.email] || [], acquisti = acq[u.email] || [];
      const spesa = acquisti.reduce((s, a) => s + (Number(a.importo) || 0), 0);
      const manuale = u.premium_manuale || abil.some((a) => a.origine === 'manuale');
      const tipo = acquisti.length ? 'pagante' : manuale ? 'manuale' : 'gratis';
      const ultima = Math.max(Number(u.attivita) || 0, u.ultimo_accesso ? Date.parse(u.ultimo_accesso) || 0 : 0) || null;
      const demo = (dm[u.email] || []).filter((d) => !abil.some((a) => a.materia === d.materia));
      return { ...u, ultima, abil, acquisti, spesa, tipo, demo, dispositivi: disp[u.email] || [], registrato: true };
    });
    const attesa = [...new Set(D.abilitazioni.filter((a) => !registrati.has(a.email)).map((a) => a.email))]
      .map((e) => ({ email: e, nome: '', fonte: '', creato: (ab[e][0] || {}).creato, ultimo_accesso: null, ultima: null, abil: ab[e], acquisti: acq[e] || [], spesa: 0, tipo: 'attesa', dispositivi: [], registrato: false }));
    const primoAcquisto = {}; D.acquisti.forEach((a) => { const g = a.creato.slice(0, 10); if (!primoAcquisto[a.email] || g < primoAcquisto[a.email]) primoAcquisto[a.email] = g; });
    const perGiorno = (righe) => Object.fromEntries(righe.map((r) => [r.giorno, r]));
    S = { studenti: studenti.concat(attesa), primoAcquisto, visite: perGiorno(D.visite), visitatori: perGiorno(D.visitatori || []), verificati: perGiorno(D.verificati || []), fermi: perGiorno(D.invitiIscrizione?.giorni || []) };
  }
  // serie giornaliere su un intervallo; fine = quanti giorni prima di oggi termina (per il periodo precedente)
  function serie(nome, n, fine = 0) {
    return seriePerGiorni(nome, elencoGiorni(n, fine));
  }
  function seriePerGiorni(nome, g) {
    // Studio guidato: nome = uno o più eventi separati da «|» (es. 'sg-inizia|sg-inizia-ospite')
    // Guida per l'esame: eventi «pe-…»
    // Download dei PDF: nome = uno o più eventi separati da «|» (es. 'pdf-post|pdf-formulario')
    if (nome.startsWith('pdf-')) { const ev = nome.split('|'); const c = {}; (D.download || []).forEach((r) => { if (ev.includes(r.evento)) c[r.giorno] = (c[r.giorno] || 0) + r.n; }); return g.map((d) => c[d] || 0); }
    if (nome.startsWith('pe-')) { const c = {}; (D.guidaEsame || []).forEach((r) => { if (r.evento === nome) c[r.giorno] = (c[r.giorno] || 0) + r.n; }); return g.map((d) => c[d] || 0); }
    // Tutorial del sito: uno o più eventi «tu-…» separati da «|»
    if (nome.startsWith('tu-')) { const ev = nome.split('|'); const c = {}; (D.tutorial || []).forEach((r) => { if (ev.includes(r.evento)) c[r.giorno] = (c[r.giorno] || 0) + r.n; }); return g.map((d) => c[d] || 0); }
    if (nome.startsWith('sg-') || nome === 'ap-clic') { const ev = nome.split('|'); const c = {}; (D.studioGuidato || []).forEach((r) => { if (ev.includes(r.evento)) c[r.giorno] = (c[r.giorno] || 0) + r.n; }); return g.map((d) => c[d] || 0); }
    const conta = (lista, campo) => { const c = {}; lista.forEach((x) => { if (x) { const k = x.slice(0, 10); c[k] = (c[k] || 0) + 1; } }); return g.map((d) => c[d] || 0); };
    switch (nome) {
      case 'visite': return g.map((d) => (S.visite[d] || {}).n || 0);
      case 'visitatori': return g.map((d) => (S.visitatori[d] || {}).n || 0);
      case 'verificati': return g.map((d) => (S.verificati[d] || {}).n || 0);
      case 'iscritti': { if (!D.iscrittiGiorni) return conta(D.utenti.map((u) => u.creato)); const c = {}; D.iscrittiGiorni.forEach((r) => { c[r.giorno] = r.n; }); return g.map((d) => c[d] || 0); }
      case 'paganti': return conta(Object.values(S.primoAcquisto));
      case 'vendite': return conta(tutteLeVendite().map((a) => a.creato));
      case 'incasso': { const c = {}; tutteLeVendite().forEach((a) => { const k = a.creato.slice(0, 10); c[k] = (c[k] || 0) + (Number(a.importo) || 0); }); return g.map((d) => Math.round((c[d] || 0) * 100) / 100); }
      case 'ingressi': { const c = {}; D.ingressi.forEach((r) => { c[r.giorno] = (c[r.giorno] || 0) + r.n; }); return g.map((d) => c[d] || 0); }
    }
    return g.map(() => 0);
  }
  const somma = (a) => a.reduce((s, x) => s + x, 0);

  // Confronto con lo stesso orario di ieri: visitatori unici e pagine viste fino a quest'ora (fasce di 10 minuti, UTC).
  function ieriAQuestOra(oggi) {
    const o = D.orarioIeri;
    const ieri = giornoISO(new Date(Date.parse(oggi + 'T00:00:00Z') - 864e5));
    if (!o || o.giorno !== ieri) return '';
    if (!o.completo) {
      const dal = giornoISO(new Date(Date.parse((o.primo || oggi) + 'T00:00:00Z') + 2 * 864e5));
      return '<span class="ieri-ora attesa">Confronto con ieri a quest’ora disponibile dal ' + breveData(dal) + '</span>';
    }
    const adesso = new Date(), fascia = Math.floor((adesso.getUTCHours() * 60 + adesso.getUTCMinutes()) / 10);
    const fino = (righe) => righe.reduce((s, r) => s + (r.fascia <= fascia ? r.n : 0), 0);
    const vis = fino(o.visitatori), pag = fino(o.pagine);
    const oggiVis = seriePerGiorni('visitatori', [oggi])[0];
    let delta = '';
    if (vis > 0) { const p = ((oggiVis - vis) / vis) * 100; const cl = Math.abs(p) < 0.5 ? 'pari' : p > 0 ? 'su' : 'giu'; delta = ' <i class="' + cl + '">' + (p > 0 ? '▲ ' : p < 0 ? '▼ ' : '') + Math.abs(Math.round(p)) + '%</i>'; }
    return '<span class="ieri-ora" title="Ieri dalla mezzanotte UTC fino allo stesso orario di adesso">Ieri a quest’ora <b>' + nf.format(vis) + '</b> visitatori unici · <b>' + nf.format(pag) + '</b> pagine viste' + delta + '</span>';
  }
  function andamentoTraffico(conIngressi = false) {
    // Il Worker aggrega le visite per data UTC. L'ultima data è ancora in corso.
    const date = elencoGiorni(giorni + 1);
    const oggi = date.pop();
    const metriche = [
      { chiave: 'visitatori', nome: 'Visitatori unici', etichetta: 'visitatori unici', colore: 'var(--c1)', dal: D.inizioVisitatori },
      { chiave: 'visite', nome: 'Pagine viste', etichetta: 'pagine viste', colore: 'var(--c2)', area: false, tratteggio: !conIngressi, dal: D.visite[0]?.giorno },
    ];
    // Persone verificate (browser vero, pagina in primo piano per 2 secondi): compaiono da quando esiste il primo dato.
    if (D.inizioVerificati) metriche.push({ chiave: 'verificati', nome: 'Persone verificate', etichetta: 'persone verificate', colore: 'var(--c4)', area: false, dal: D.inizioVerificati });
    if (conIngressi) metriche.push({ chiave: 'ingressi', nome: 'Ingressi dall’esterno', etichetta: 'ingressi dall’esterno', colore: 'var(--c6)', area: false, tratteggio: true, dal: D.ingressi[0]?.giorno });
    const dal = metriche.map((m) => m.dal).filter(Boolean).sort()[0];
    const conclusi = date.filter((g) => dal && g >= dal);
    const serieG = metriche.map((m) => ({
      ...m,
      valori: seriePerGiorni(m.chiave, conclusi).map((v, i) => m.dal && conclusi[i] >= m.dal ? v : null),
    }));
    const parziale = '<div class="traffico-parziale"><span title="Giornata calcolata in UTC">In corso · ' + breveData(oggi) + '</span>' +
      metriche.map((m) => '<span><b>' + nf.format(seriePerGiorni(m.chiave, [oggi])[0]) + '</b> ' + m.etichetta + '</span>').join('') +
      ieriAQuestOra(oggi) + '</div>';
    return { conclusi, serieG, parziale };
  }
  function graficoTraffico(el, andamento, opz) {
    if (!andamento.conclusi.length) {
      el.innerHTML = '<div class="vuoto">Nessuna giornata conclusa nel periodo</div>';
      return;
    }
    grafico(el, andamento.conclusi, andamento.serieG, opz);
  }

  // ---------- componenti grafici ----------
  function scalaBella(max) { if (max <= 4) return 4; const p = Math.pow(10, Math.floor(Math.log10(max))); const n = max / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }
  function sparkline(valori, colore) {
    const W = 200, H = 34, max = Math.max(1, ...valori), n = valori.length;
    const pt = valori.map((v, i) => [(i / Math.max(1, n - 1)) * W, H - 3 - (v / max) * (H - 6)]);
    const linea = pt.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
    const id = 'g' + Math.random().toString(36).slice(2, 8);
    return '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:' + colore + ';stop-opacity:.22"/><stop offset="1" style="stop-color:' + colore + ';stop-opacity:0"/></linearGradient></defs>' +
      '<path d="' + linea + 'L' + W + ' ' + H + 'L0 ' + H + 'Z" fill="url(#' + id + ')"/><path d="' + linea + '" fill="none" style="stroke:' + colore + '" stroke-width="1.8" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>' +
      '<circle cx="' + pt[n - 1][0] + '" cy="' + pt[n - 1][1] + '" r="2.6" style="fill:' + colore + '"/></svg>';
  }
  // grafico a linee/aree con mirino e suggerimento; serie: [{nome, valori, colore, formato, barre}]
  function grafico(el, etichette, serieG, opz = {}) {
    const disegnaG = () => {
      const W = Math.max(280, el.clientWidth), H = opz.altezza || 230, sx = 40, dx = 12, su = 12, giu = 26;
      const tutti = serieG.flatMap((s) => s.valori); const max = scalaBella(Math.max(1, ...tutti)); const n = etichette.length;
      const X = (i) => sx + (n === 1 ? (W - sx - dx) / 2 : (i / (n - 1)) * (W - sx - dx)); const Y = (v) => su + (1 - v / max) * (H - su - giu);
      let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" height="' + H + '" role="img" aria-label="' + esc(opz.titolo || 'grafico') + '">';
      s += '<defs>' + serieG.map((x, k) => '<linearGradient id="a' + k + opz.id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:' + x.colore + ';stop-opacity:.25"/><stop offset="1" style="stop-color:' + x.colore + ';stop-opacity:0"/></linearGradient>').join('') + '</defs>';
      const nt = Number.isInteger(max / 4) ? 4 : 5;
      for (let t = 0; t <= nt; t++) { const v = (max / nt) * t, y = Y(v); s += '<line class="griglia-g" x1="' + sx + '" x2="' + (W - dx) + '" y1="' + y + '" y2="' + y + '"/><text class="asse" x="' + (sx - 8) + '" y="' + (y + 4) + '" text-anchor="end">' + (opz.euro ? (v >= 1000 ? Math.round(v / 1000) + 'k' : Math.round(v)) + '€' : nf.format(Math.round(v * 10) / 10)) + '</text>'; }
      const passo = Math.max(1, Math.ceil(n / Math.floor((W - sx) / 62)));
      etichette.forEach((g, i) => { if ((n - 1 - i) % passo === 0) s += '<text class="asse" x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + breveData(g) + '</text>'; });
      serieG.forEach((x, k) => {
        if (x.barre) {
          const nb = serieG.filter((y) => y.barre).length, kb = serieG.filter((y) => y.barre).indexOf(x);
          const bw = Math.max(2, Math.min(16, (((W - sx - dx) / n) * 0.62) / nb));
          x.valori.forEach((v, i) => { if (v > 0) s += '<rect x="' + (X(i) - (nb * bw) / 2 + kb * bw) + '" y="' + Y(v) + '" width="' + Math.max(1.5, bw - 1) + '" height="' + (Y(0) - Y(v)) + '" rx="2" style="fill:' + x.colore + '" opacity=".9"/>'; });
          return;
        }
        // Una serie può iniziare dopo la prima data del grafico.
        const pt = x.valori.flatMap((v, i) => v == null ? [] : [[X(i), Y(v)]]);
        if (!pt.length) return;
        const ultimo = pt.at(-1);
        const d = pt.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
        if (x.area !== false) s += '<path d="' + d + 'L' + ultimo[0] + ' ' + Y(0) + 'L' + pt[0][0] + ' ' + Y(0) + 'Z" fill="url(#a' + k + opz.id + ')"/>';
        s += '<path d="' + d + '" fill="none" style="stroke:' + x.colore + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' + (x.tratteggio ? ' stroke-dasharray="4 4"' : '') + '/>';
        s += '<circle cx="' + ultimo[0] + '" cy="' + ultimo[1] + '" r="3.5" style="fill:' + x.colore + ';stroke:var(--pannello)" stroke-width="2"/>';
      });
      s += '<line class="mirino" id="m' + opz.id + '" y1="' + su + '" y2="' + Y(0) + '" visibility="hidden"/>';
      s += '<rect x="' + sx + '" y="0" width="' + (W - sx - dx) + '" height="' + H + '" fill="transparent" id="r' + opz.id + '"/></svg><div class="suggerimento" hidden></div>';
      el.innerHTML = s;
      const r = el.querySelector('#r' + opz.id), m = el.querySelector('#m' + opz.id), tip = el.querySelector('.suggerimento');
      const muovi = (ev) => {
        const box = el.querySelector('svg').getBoundingClientRect(); const cx = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - box.left) * (W / box.width);
        const i = Math.max(0, Math.min(n - 1, Math.round(((cx - sx) / (W - sx - dx)) * (n - 1))));
        m.setAttribute('x1', X(i)); m.setAttribute('x2', X(i)); m.setAttribute('visibility', 'visible');
        tip.hidden = false; tip.style.left = (X(i) / W) * box.width + 'px'; tip.style.top = (Y(Math.max(...serieG.map((x) => x.valori[i]))) / H) * box.height + 'px';
        tip.innerHTML = '<b>' + new Date(etichette[i] + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' }) + '</b><br>' +
          serieG.map((x) => '<i style="background:' + x.colore + '"></i>' + esc(x.nome) + ': <b>' + (x.valori[i] == null ? '—' : x.formato ? x.formato(x.valori[i]) : nf.format(x.valori[i])) + '</b>').join('<br>');
      };
      const esci = () => { m.setAttribute('visibility', 'hidden'); tip.hidden = true; };
      r.addEventListener('mousemove', muovi); r.addEventListener('touchmove', muovi, { passive: true }); r.addEventListener('touchstart', muovi, { passive: true });
      r.addEventListener('mouseleave', esci); r.addEventListener('touchend', () => setTimeout(esci, 1500));
    };
    disegnaG(); grafici.push(disegnaG);
  }
  let grafici = [];
  let rit; window.addEventListener('resize', () => { clearTimeout(rit); rit = setTimeout(() => grafici.forEach((f) => f()), 120); });

  function legenda(serieG) { return '<div class="legenda">' + serieG.map((s) => '<span><i style="background:' + s.colore + '"></i>' + esc(s.nome) + '</span>').join('') + '</div>'; }
  function barre(righe, opz = {}) {
    if (!righe.length) return '<div class="vuoto">' + (opz.vuoto || 'Nessun dato nel periodo') + '</div>';
    const max = Math.max(1, ...righe.map((r) => r.valore)), tot = opz.totale || somma(righe.map((r) => r.valore)) || 1;
    return '<div class="barre">' + righe.map((r) => '<div class="barra-riga"><span class="nome">' + (r.colore ? '<i class="punto" style="background:' + r.colore + '"></i>' : '') + esc(r.nome) + '</span><span class="valore">' + (opz.formato ? opz.formato(r.valore) : nf.format(r.valore)) + (opz.quota !== false ? '<small>' + Math.round((r.valore / tot) * 100) + '%</small>' : '') + (r.extra || '') + '</span><div class="traccia"><div style="width:' + ((r.valore / max) * 100).toFixed(1) + '%;background:' + (r.colore || 'var(--acc)') + '"></div></div></div>').join('') + '</div>';
  }
  function kpi(etichetta, valore, attuale, precedente, valori, colore, formato) {
    let delta = '';
    if (sempre()) delta = '<span class="delta pari">da sempre</span>';
    else if (precedente > 0) { const p = ((attuale - precedente) / precedente) * 100; const cl = Math.abs(p) < 0.5 ? 'pari' : p > 0 ? 'su' : 'giu'; delta = '<span class="delta ' + cl + '">' + (p > 0 ? '▲ ' : p < 0 ? '▼ ' : '') + Math.abs(Math.round(p)) + '% <span>sui ' + giorni + ' giorni prima</span></span>'; }
    else if (attuale > 0) delta = '<span class="delta su">nuovo <span>sui ' + giorni + ' giorni prima</span></span>';
    else delta = '<span class="delta pari">—</span>';
    return '<div class="card kpi"><span class="etichetta">' + etichetta + '</span><b>' + valore + '</b>' + delta + (valori.length > 1 ? sparkline(valori, colore) : '') + '</div>';
  }

  // ---------- viste ----------
  function disegna() {
    grafici = [];
    const [area, nomeArea, pagine] = areaDi(vista);
    $('#titolo-vista').innerHTML = esc(nomeArea) + (pagine.length > 1 ? '<span class="solo-largo"> · ' + esc(VISTE[vista]) + '</span>' : '');
    $$('.lato nav a').forEach((a) => a.classList.toggle('attiva', a.dataset.area === area));
    segnaMenu(area);
    const schede = $('#schede'), resto = schede.scrollLeft;
    schede.hidden = pagine.length < 2;
    schede.innerHTML = pagine.length < 2 ? '' : pagine.map(([id, t]) => '<a href="#' + id + '"' + (id === vista ? ' class="sel" aria-current="page"' : '') + '>' + t + (id === 'risposte' || id === 'recensioni' ? '<b data-segno="' + id + '" hidden></b>' : '') + '</a>').join('');
    schede.scrollLeft = resto;
    const scelta = $('.sel', schede);
    if (scelta && schede.scrollWidth > schede.clientWidth) { const a = scelta.getBoundingClientRect(), b = schede.getBoundingClientRect(); if (a.left < b.left || a.right > b.right) schede.scrollLeft += a.left - b.left - 16; }
    segnaNuovi();
    // al telefono la barra in basso scorre: la voce aperta resta in vista
    const barra = $('.lato nav'), attiva = $('.lato nav a.attiva');
    for (const b of [barra, barra && barra.parentElement]) if (b && attiva && b.scrollWidth > b.clientWidth + 4) b.scrollLeft += attiva.getBoundingClientRect().left - b.getBoundingClientRect().left - (b.clientWidth - attiva.offsetWidth) / 2;
    $$('.testa .segmenti button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.giorni) === periodo)));
    $('.segmenti').hidden = !CON_PERIODO.includes(vista);
    ({ panoramica, innovazione, studenti, leghe, vendite, traffico, acquisto, studio, guida, tutorial, pdf, risposte, recensioni, segnalazioni, email, registro, post, strumenti,
      compiti: () => pagina('/admin/esami', 'Compiti caricati', true), gruppi: () => pagina('/admin/gruppi', 'Iscritti ai gruppi'), lezioni: () => pagina('/admin/lezioni', 'Lezioni prenotate'),
      codici: () => pagina('/admin/codici', 'Codici sconto'), benvenuto: () => pagina('/admin/benvenuto', 'Sconto di benvenuto') })[vista]();
    rifai = false;
    segnaAggiornato();
  }

  function segnaMenu(area = areaDi(vista)[0]) {
    $$('.lato nav [data-area][aria-expanded]').forEach((a) => {
      const aperta = a.dataset.area === area && !menuChiuso;
      a.setAttribute('aria-expanded', String(aperta));
      $('#sotto-' + a.dataset.area).hidden = !aperta;
    });
    $$('.lato .sotto a').forEach((a) => { const qui = a.dataset.pagina === vista; a.classList.toggle('qui', qui); if (qui) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }

  function riepilogoFermi() {
    const dal = D.invitiIscrizione?.dal;
    if (!dal) return '';
    const en = document.documentElement.lang === 'en';
    const titolo = en ? 'Sign-up invitation after 5 minutes' : 'Invito a iscriversi dopo 5 minuti';
    const etichette = en ? ['Verified visitors', 'Saw the invitation', 'Signed up', 'Signed in', 'No sign-in', 'Of those, continued as guests']
      : ['Visitatori verificati', 'Arrivati al fermo', 'Nuovi iscritti', 'Accessi con account esistente', 'Senza accesso', 'Di cui proseguiti da ospiti'];
    const cifre = (g) => {
      const { fermi = 0, iscrizioni = 0, accessi = 0, proseguiti = 0 } = S.fermi[g] || {};
      return [S.verificati[g]?.n || 0, fermi, iscrizioni, accessi, fermi - iscrizioni - accessi, proseguiti].map((n) => nf.format(n));
    };
    const dataAvvio = new Intl.DateTimeFormat(en ? 'en-GB' : 'it-IT', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(new Date(dal));
    const nota = en ? 'No sign-in includes visitors who leave. Continued as guests counts only subsequent interaction with study content. A completed sign-up or sign-in is attributed to the invitation day for up to 24 hours.'
      : 'Senza accesso comprende anche chi lascia il sito. Tra questi, contiamo come proseguiti da ospiti solo quelli che hanno interagito di nuovo con una pagina di studio. Un’iscrizione o un accesso completato entro 24 ore viene attribuito al giorno dell’invito.';
    const inizio = (en ? 'Tracking started on ' : 'Rilevazione dal ') + dataAvvio + ' UTC.';
    const intestazione = '<section class="card" style="margin-bottom:1rem"><header><h2>' + titolo + '</h2><span class="nota">' +
      (en ? 'Daily · UTC' : 'Per giorno · UTC') + '</span></header>';
    const date = elencoGiorni(giorni).filter((g) => g >= dal.slice(0, 10)).reverse();
    return intestazione + '<div class="tabella"><table aria-label="' + titolo + '"><thead><tr><th scope="col">' + (en ? 'Day' : 'Giorno') +
      '</th>' + etichette.map((e) => '<th class="destra" scope="col">' + e + '</th>').join('') + '</tr></thead><tbody>' +
      prime('fermi', date).map((g) => '<tr><th scope="row">' + breveData(g) + '</th>' + cifre(g).map((n) => '<td class="destra">' + n + '</td>').join('') + '</tr>').join('') +
      '</tbody></table></div>' + tastoTutte('fermi', date.length, 'Mostra tutti i giorni') + piega(en ? 'How it is counted' : 'Come si conta', nota, inizio) + '</section>';
  }

  function panoramica() {
    const g = elencoGiorni(giorni);
    const v = serie('visitatori', giorni), vp = serie('visitatori', giorni, giorni);
    const pv = serie('visite', giorni), pvp = serie('visite', giorni, giorni);
    const is = serie('iscritti', giorni), isp = serie('iscritti', giorni, giorni);
    const pa = serie('paganti', giorni), pap = serie('paganti', giorni, giorni);
    const inc = serie('incasso', giorni), incp = serie('incasso', giorni, giorni);
    const dl = serie('pdf-post|pdf-formulario', giorni), dlp = serie('pdf-post|pdf-formulario', giorni, giorni);
    const andamento = andamentoTraffico(true);
    const [storicoVisitatori, storicoPagine] = andamento.serieG;
    const notaTraffico = andamento.conclusi.length ? 'Giorni conclusi dal ' + breveData(andamento.conclusi[0]) : 'Giorni conclusi';
    $('#vista').innerHTML =
      '<div class="kpi-riga sei">' +
      kpi('Visitatori unici', nf.format(somma(v)), somma(v), somma(vp), storicoVisitatori.valori.filter((n) => n != null), storicoVisitatori.colore) +
      kpi('Pagine viste', nf.format(somma(pv)), somma(pv), somma(pvp), storicoPagine.valori.filter((n) => n != null), storicoPagine.colore) +
      kpi('Nuovi iscritti', nf.format(somma(is)), somma(is), somma(isp), is, 'var(--c3)') +
      kpi('Nuovi clienti', nf.format(somma(pa)), somma(pa), somma(pap), pa, 'var(--c4)') +
      kpi('Incasso lordo', eur.format(somma(inc)), somma(inc), somma(incp), inc, 'var(--c5)') +
      kpi('PDF scaricati', nf.format(somma(dl)), somma(dl), somma(dlp), dl, 'var(--c2)') +
      '</div>' +
      '<div class="due"><section class="card"><header><h2>Visite</h2><span class="nota">' + notaTraffico + '</span></header>' +
      legenda(andamento.serieG) + '<div class="corpo">' + andamento.parziale + '<div class="grafico" id="g-andamento"></div></div></section>' +
      '<section class="card"><header><h2>Dalla visita al pagamento</h2><span class="nota">' + testoPeriodo() + '</span></header><div class="corpo">' + imbuto(somma(v), somma(is), somma(pa)) + '</div></section></div>' +
      '<div class="due"><section class="card"><header><h2>Iscrizioni e nuovi clienti</h2><span class="nota">al giorno</span></header>' +
      legenda([{ nome: 'Nuovi iscritti', colore: 'var(--c3)' }, { nome: 'Nuovi clienti', colore: 'var(--c4)' }]) + '<div class="corpo"><div class="grafico" id="g-iscritti"></div></div></section>' +
      '<section class="card"><header><h2>Ultime attività</h2><a class="nota" href="#studenti">tutti gli studenti →</a></header><div class="corpo">' + attivita(6) + '</div></section></div>';
    graficoTraffico($('#g-andamento'), andamento, { id: 'and', titolo: 'Visitatori unici e pagine viste nei giorni conclusi', altezza: 210 });
    grafico($('#g-iscritti'), g, [{ nome: 'Nuovi iscritti', valori: is, colore: 'var(--c3)', barre: true }, { nome: 'Nuovi clienti', valori: pa, colore: 'var(--c4)', barre: true }], { id: 'isc', titolo: 'Iscrizioni', altezza: 190 });
  }
  // Download dei PDF (conteggi anonimi dal 07/12/2026, richiesta di Carmine; eventi «pdf-post» e «pdf-formulario» della
  // tabella eventi): un download per ogni file scaricato per intero con un account; gli account GM non vengono contati.
  function pdf() {
    const da = elencoGiorni(giorni)[0], oggi = oggiISO();
    const r = {};
    const voce = (ev, s) => (r[ev + '/' + s] ??= { ev, s, oggi: 0, periodo: 0, sempre: 0 });
    (D.download || []).forEach((x) => { const v = voce(x.evento, x.materia); if (x.giorno === oggi) v.oggi += x.n; if (x.giorno >= da) v.periodo += x.n; });
    (D.downloadTotali || []).forEach((x) => { voce(x.evento, x.materia).sempre = x.n; });
    const righe = Object.values(r).sort((a, b) => b.periodo - a.periodo || b.sempre - a.sempre);
    const tot = righe.reduce((t, x) => { t.oggi += x.oggi; t.periodo += x.periodo; t.sempre += x.sempre; return t; }, { oggi: 0, periodo: 0, sempre: 0 });
    // il titolo del post si ricava dallo slug del file: «matematica-del-liceo-in-una-pagina» → «Matematica del liceo in una pagina»
    const daSlug = (s) => { const t = String(s).replace(/-/g, ' '); return t.charAt(0).toUpperCase() + t.slice(1); };
    const nome = (x) => (x.ev === 'pdf-formulario' ? 'Formulario · ' + (M[x.s] ? breveMateria(x.s) : daSlug(x.s)) : daSlug(x.s));
    const cella = (n) => '<td class="destra num">' + nf.format(n) + '</td>';
    const riga = (etichetta, x) => '<tr><td>' + etichetta + '</td>' + cella(x.oggi) + cella(x.periodo) + cella(x.sempre) + '</tr>';
    $('#vista').innerHTML = '<section class="card"><header><h2>Download dei PDF</h2><span class="nota">post di Instagram e formulari · conteggi dal 7 dicembre</span></header>' +
      (righe.length ? '<div class="tabella"><table><thead><tr><th>PDF</th>' +
        '<th class="destra">Oggi</th><th class="destra">' + (sempre() ? 'Periodo' : giorni + ' giorni') + '</th><th class="destra" title="Dal 7 dicembre 2026, giorno in cui è partito il conteggio">Da sempre</th></tr></thead><tbody>' +
        prime('pdf', righe).map((x) => riga(esc(nome(x)), x)).join('') +
        '</tbody>' + (righe.length > 1 ? '<tfoot>' + riga('Totale', tot) + '</tfoot>' : '') + '</table></div>' + tastoTutte('pdf', righe.length, 'Mostra tutti i PDF') : '<div class="vuoto">Nessun download ancora. Il conteggio parte dal 7 dicembre.</div>') +
      piega('Come si conta', 'Si conta ogni PDF scaricato per intero da un account. Gli account GM non vengono contati.') + '</section>';
  }
  // Studio guidato (conteggi anonimi dal 15/11/2026): clic sui link del test (una volta al giorno per browser e materia),
  // test iniziati e finiti, divisi fra iscritti e ospiti; per gli ospiti, quanti si iscrivono (o accedono) per vedere il risultato.
  function studio() {
    const conta = (ev) => somma(serie(ev, giorni)), prima = (ev) => somma(serie(ev, giorni, giorni)), spark = (ev) => serie(ev, giorni);
    const k = (titolo, ev, colore, sotto) => {
      const html = kpi(titolo, nf.format(conta(ev)), conta(ev), prima(ev), spark(ev), colore);
      return sotto ? html.replace('</b>', '</b><span class="delta pari">' + sotto + '</span>') : html;
    };
    const iniz = conta('sg-inizia|sg-inizia-ospite'), fin = conta('sg-fine|sg-fine-ospite');
    const iniO = conta('sg-inizia-ospite'), finO = conta('sg-fine-ospite'), riv = conta('sg-rivendica');
    const perc = (a, b) => (b ? Math.round((a / b) * 100) + '%' : '—');
    const da = elencoGiorni(giorni)[0];
    const r = {};
    const voce = (m) => (r[m] ??= { m, clic: 0, inizia: 0, fine: 0, iniziaO: 0, fineO: 0, rivendica: 0 });
    (D.studioGuidato || []).forEach((x) => {
      if (x.giorno < da || !x.evento.startsWith('sg-')) return;
      const v = voce(x.materia);
      if (x.evento === 'sg-clic') v.clic += x.n;
      else if (x.evento === 'sg-inizia') v.inizia += x.n;
      else if (x.evento === 'sg-fine') v.fine += x.n;
      else if (x.evento === 'sg-inizia-ospite') v.iniziaO += x.n;
      else if (x.evento === 'sg-fine-ospite') v.fineO += x.n;
      else if (x.evento === 'sg-rivendica') v.rivendica += x.n;
    });
    const righe = Object.values(r).sort((a, b) => b.clic - a.clic || (b.inizia + b.iniziaO) - (a.inizia + a.iniziaO));
    const tot = righe.reduce((t, x) => { for (const c in t) t[c] += x[c]; return t; }, { clic: 0, inizia: 0, fine: 0, iniziaO: 0, fineO: 0, rivendica: 0 });
    const cella = (n, t) => '<td class="destra num"' + (t ? ' title="' + t + '"' : '') + '>' + nf.format(Math.max(0, n)) + '</td>';
    const riga = (nome, x) => '<tr><td>' + nome + '</td>' + cella(x.clic) + cella(x.inizia + x.iniziaO) + cella(x.inizia + x.iniziaO - x.fine - x.fineO) + cella(x.fine) + cella(x.fineO) + cella(x.rivendica) + cella(x.fineO - x.rivendica) + '</tr>';
    $('#vista').innerHTML = '<div class="kpi-riga">' +
      k('Clic su Anteprima gratuita', 'ap-clic', 'var(--c2)') +
      k('Clic su Studio guidato', 'sg-clic', 'var(--acc)') +
      k('Test iniziati', 'sg-inizia|sg-inizia-ospite', 'var(--c3)', nf.format(iniO) + ' da ospiti') +
      '<div class="card kpi"><span class="etichetta">Test lasciati a metà</span><b>' + nf.format(Math.max(0, iniz - fin)) + '</b><span class="delta pari">' + perc(Math.max(0, iniz - fin), iniz) + ' dei test iniziati</span></div>' +
      '<div class="card kpi"><span class="etichetta">Ospiti arrivati al risultato</span><b>' + nf.format(finO) + '</b><span class="delta pari">risultato bloccato, serve l’account</span></div>' +
      '<div class="card kpi"><span class="etichetta">Si sono iscritti per vederlo</span><b>' + nf.format(riv) + '</b><span class="delta pari">' + (finO ? perc(riv, finO) + ' degli ospiti · ' + nf.format(Math.max(0, finO - riv)) + ' non iscritti' : 'nessun ospite nel periodo') + '</span></div>' +
      '</div>' +
      '<section class="card" style="margin-bottom:1rem"><header><h2>Studio guidato per materia</h2><span class="nota">' + testoPeriodo() + ' · conteggi dal 15 novembre</span></header>' +
      (righe.length ? '<div class="tabella"><table><thead><tr><th>Materia</th>' +
        '<th class="destra" title="Persone che hanno cliccato su «Inizia il test» (una volta al giorno per browser e materia)">Clic</th>' +
        '<th class="destra" title="Test cominciati, iscritti e ospiti">Iniziati</th>' +
        '<th class="destra" title="Test cominciati e non arrivati al risultato">A metà</th>' +
        '<th class="destra" title="Iscritti che hanno visto il risultato">Finiti iscritti</th>' +
        '<th class="destra" title="Ospiti arrivati al risultato bloccato">Finiti ospiti</th>' +
        '<th class="destra" title="Ospiti che hanno creato l’account o fatto l’accesso per vedere il risultato">Si sono iscritti</th>' +
        '<th class="destra" title="Ospiti arrivati al risultato che non hanno creato l’account">Non iscritti</th></tr></thead><tbody>' +
        prime('studio', righe).map((x) => riga('<i class="punto" style="background:' + ((M[x.m] || {}).colore || 'var(--ink-3)') + '"></i> ' + esc(nomeMateria(x.m)), x)).join('') +
        '</tbody>' + (righe.length > 1 ? '<tfoot>' + riga('Totale', tot) + '</tfoot>' : '') + '</table></div>' + tastoTutte('studio', righe.length, 'Mostra tutte le materie') : '<div class="vuoto">Nessun dato nel periodo. Il conteggio parte dal 15 novembre.</div>') + '</section>';
  }
  // Guida per l'esame (conteggi anonimi dal 30/11/2026, eventi «pe-…» della tabella eventi): guide aperte, schermate
  // raggiunte, risultati dell'analisi, «Sì, lo voglio», passaggi al pagamento, inviti mostrati, accettati e rifiutati.
  // Ogni voce si conta una volta per pagina aperta; gli account GM non vengono contati.
  function guida() {
    const g = elencoGiorni(giorni);
    const conta = (ev) => somma(serie(ev, giorni)), prima = (ev) => somma(serie(ev, giorni, giorni));
    const k = (titolo, ev, colore, sotto) => kpi(titolo, nf.format(conta(ev)), conta(ev), prima(ev), serie(ev, giorni), colore).replace('</b>', '</b><span class="delta pari">' + sotto + '</span>');
    const perc = (a, b) => (b ? Math.round((a / b) * 100) + '%' : '—');
    const aperte = conta('pe-aperto'), risultati = conta('pe-guida'), si = conta('pe-accesso'), paga = conta('pe-acquisto');
    const invSi = conta('pe-invito-si'), invNo = conta('pe-invito-no');
    const SCHERMATE = [['corso', 'Corso di laurea'], ['data', 'Data della prova'], ['prova', 'Prova e obiettivo'], ['programma', 'Argomenti del programma'], ['scuola', 'Scuola e voto'], ['basi', 'Prerequisiti'], ['studio', 'Lezioni e difficoltà'], ['capitoli', 'Livello per argomento'], ['tempo', 'Giorni e ore di studio']];
    const passi = [['Guide aperte', aperte]]
      .concat(SCHERMATE.map((x) => [x[1], conta('pe-f-' + x[0])]).filter((x) => x[1] > 0))
      .concat([['Risultato dell’analisi', risultati], ['«Sì, lo voglio»', si], ['Passati al pagamento', paga]]);
    const max = Math.max(1, aperte);
    const scala = '<div class="imbuto lungo">' + passi.map((x) => '<div class="passo"><span>' + x[0] + '</span><b>' + nf.format(x[1]) + '</b><span class="perc">' + (aperte ? perc(x[1], aperte) : '') + '</span><div class="fascia"><div style="width:' + Math.max(0.8, Math.min(100, (x[1] / max) * 100)) + '%"></div></div></div>').join('') + '</div>';
    const da = g[0];
    const r = {};
    const COLONNE = { 'pe-aperto': 'aperte', 'pe-guida': 'risultati', 'pe-accesso': 'si', 'pe-acquisto': 'paga', 'pe-invito': 'inviti', 'pe-invito-si': 'invSi' };
    (D.guidaEsame || []).forEach((x) => {
      const c = COLONNE[x.evento];
      if (x.giorno < da || !c) return;
      (r[x.materia] ??= { m: x.materia, aperte: 0, risultati: 0, si: 0, paga: 0, inviti: 0, invSi: 0 })[c] += x.n;
    });
    const righe = Object.values(r).sort((a, b) => b.aperte - a.aperte || b.inviti - a.inviti);
    const tot = righe.reduce((t, x) => { for (const c in t) t[c] += x[c]; return t; }, { aperte: 0, risultati: 0, si: 0, paga: 0, inviti: 0, invSi: 0 });
    const cella = (n) => '<td class="destra num">' + nf.format(n) + '</td>';
    const riga = (nome, x) => '<tr><td>' + nome + '</td>' + cella(x.inviti) + cella(x.invSi) + cella(x.aperte) + cella(x.risultati) + cella(x.si) + cella(x.paga) + '</tr>';
    const serieG = [{ nome: 'Guide aperte', valori: serie('pe-aperto', giorni), colore: 'var(--c3)', barre: true }, { nome: 'Risultati dell’analisi', valori: serie('pe-guida', giorni), colore: 'var(--c4)', barre: true }];
    $('#vista').innerHTML =
      '<div class="kpi-riga">' +
      k('Guide aperte', 'pe-aperto', 'var(--c3)', nf.format(conta('pe-da-orientamento')) + ' dalla pagina Orientamento') +
      k('Arrivati al risultato', 'pe-guida', 'var(--c4)', perc(risultati, aperte) + ' delle guide aperte') +
      k('«Sì, lo voglio»', 'pe-accesso', 'var(--acc)', perc(si, risultati) + ' dei risultati') +
      k('Passati al pagamento', 'pe-acquisto', 'var(--c5)', perc(paga, si) + ' dei «sì»') +
      k('Inviti mostrati', 'pe-invito', 'var(--c2)', nf.format(invSi) + ' accettati · ' + nf.format(invNo) + ' «Non ora»') +
      '</div>' +
      '<div class="due"><section class="card"><header><h2>Dalla prima domanda al pagamento</h2><span class="nota">schermate raggiunte · % delle guide aperte</span></header><div class="corpo">' + scala + '</div></section>' +
      '<section class="card"><header><h2>Guide aperte e risultati</h2><span class="nota">al giorno</span></header>' + legenda(serieG) + '<div class="corpo"><div class="grafico" id="g-guida"></div></div></section></div>' +
      '<section class="card" style="margin-bottom:1rem"><header><h2>Guida per materia</h2><span class="nota">' + testoPeriodo() + ' · conteggi dal 30 novembre</span></header>' +
      (righe.length ? '<div class="tabella"><table><thead><tr><th>Materia</th>' +
        '<th class="destra" title="Inviti comparsi nelle pagine degli esercizi svolti agli iscritti senza acquisti">Inviti</th>' +
        '<th class="destra" title="Inviti accettati con «Prepara la guida»">Accettati</th>' +
        '<th class="destra" title="Guide aperte: dall’invito, dalla riga nella pagina o dalla pagina Orientamento">Aperte</th>' +
        '<th class="destra" title="Studenti arrivati alla schermata con il risultato dell’analisi">Risultati</th>' +
        '<th class="destra" title="Hanno premuto «Sì, lo voglio» e visto il prezzo">Sì, lo voglio</th>' +
        '<th class="destra" title="Hanno premuto il tasto che porta alla pagina di acquisto">Al pagamento</th></tr></thead><tbody>' +
        prime('guida', righe).map((x) => riga('<i class="punto" style="background:' + ((M[x.m] || {}).colore || 'var(--ink-3)') + '"></i> ' + esc(nomeMateria(x.m)), x)).join('') +
        '</tbody>' + (righe.length > 1 ? '<tfoot>' + riga('Totale', tot) + '</tfoot>' : '') + '</table></div>' + tastoTutte('guida', righe.length, 'Mostra tutte le materie') : '<div class="vuoto">Nessun dato nel periodo. Il conteggio parte dal 30 novembre.</div>') +
      piega('Come si conta', 'Conteggi anonimi: ogni voce si conta una volta per pagina aperta, gli account GM non vengono contati. «Passati al pagamento» indica chi ha premuto il tasto che porta alla pagina di acquisto; gli acquisti conclusi si leggono in Vendite.') + '</section>';
    grafico($('#g-guida'), g, serieG, { id: 'gui', titolo: 'Guide aperte e risultati dell’analisi', altezza: 210 });
  }
  // Tutorial del sito (conteggi anonimi dal 01/01/2027, eventi «tu-…», elenco in src/data/tutorial-conteggi.mjs):
  // quante finestre si sono aperte, quanti avviano, a quale tappa lo chiudono, quanti arrivano alla fine.
  function tutorial() {
    const g = elencoGiorni(giorni);
    const conta = (ev) => somma(serie(ev, giorni)), prima = (ev) => somma(serie(ev, giorni, giorni));
    const k = (titolo, ev, colore, sotto) => kpi(titolo, nf.format(conta(ev)), conta(ev), prima(ev), serie(ev, giorni), colore).replace('</b>', '</b><span class="delta pari">' + sotto + '</span>');
    const perc = (a, b) => (b ? Math.round((a / b) * 100) + '%' : '—');
    const AVVIATI = 'tu-avviato|tu-avviato-indice';
    const TAPPE = [['materie', 'Le materie (dalla home)'], ['capitolo', 'Il capitolo'], ['svolti', 'Esercizi svolti'], ['domande', 'Domande a tempo'], ['guidato', 'Studio guidato'], ['esame', 'Prove d’esame'], ['spazio', 'Spazio personale']];
    const CHIUSI = TAPPE.map((t) => 'tu-x-' + t[0]).join('|');
    const mostrati = conta('tu-mostrato'), avviati = conta(AVVIATI), fine = conta('tu-finale'), chiusi = conta(CHIUSI);
    // La tappa «Le materie» c'è solo per chi parte dalla home: la sua percentuale si calcola su quelli.
    const daHome = (D.tutorial || []).reduce((t, x) => t + (x.materia === 'home' && x.giorno >= g[0] && AVVIATI.split('|').includes(x.evento) ? x.n : 0), 0);
    const passi = TAPPE.map((t) => [t[1], conta('tu-t-' + t[0]), conta('tu-x-' + t[0]), t[0] === 'materie' ? daHome : avviati]).concat([['Schermata finale', fine, 0, avviati]]);
    const scala = '<div class="imbuto lungo">' + passi.map((x) => '<div class="passo"><span>' + x[0] + (x[2] ? '<small style="display:block;color:var(--ink-3)">' + nf.format(x[2]) + (x[2] === 1 ? ' chiuso qui' : ' chiusi qui') + '</small>' : '') + '</span><b>' + nf.format(x[1]) + '</b><span class="perc">' + (x[3] ? perc(x[1], x[3]) : '') + '</span><div class="fascia"><div style="width:' + Math.max(0.8, Math.min(100, (x[1] / Math.max(1, x[3])) * 100)) + '%"></div></div></div>').join('') + '</div>';
    const r = {};
    const COLONNE = { 'tu-mostrato': 'mostrati', 'tu-avviato': 'avviati', 'tu-avviato-indice': 'avviati', 'tu-finale': 'fine', 'tu-primo': 'primo', 'tu-copre': 'copre', 'tu-altra': 'altra' };
    (D.tutorial || []).forEach((x) => {
      const c = COLONNE[x.evento];
      if (x.giorno < g[0] || !c) return;
      (r[x.materia] ??= { m: x.materia, mostrati: 0, avviati: 0, fine: 0, primo: 0, copre: 0, altra: 0 })[c] += x.n;
    });
    const righe = Object.values(r).sort((a, b) => b.mostrati - a.mostrati || b.avviati - a.avviati);
    const tot = righe.reduce((t, x) => { for (const c in t) t[c] += x[c]; return t; }, { mostrati: 0, avviati: 0, fine: 0, primo: 0, copre: 0, altra: 0 });
    const cella = (n) => '<td class="destra num">' + nf.format(n) + '</td>';
    const riga = (nome, x) => '<tr><td>' + nome + '</td>' + cella(x.mostrati) + cella(x.avviati) + cella(x.fine) + cella(x.primo) + cella(x.copre) + cella(x.altra) + '</tr>';
    const serieT = [{ nome: 'Avviati', valori: serie(AVVIATI, giorni), colore: 'var(--c3)', barre: true }, { nome: 'Arrivati alla fine', valori: serie('tu-finale', giorni), colore: 'var(--c4)', barre: true }];
    $('#vista').innerHTML =
      '<div class="kpi-riga">' +
      k('Finestre mostrate', 'tu-mostrato', 'var(--c2)', 'aperte da sole, una volta per browser') +
      k('Tutorial avviati', AVVIATI, 'var(--c3)', perc(conta('tu-avviato'), mostrati) + ' delle finestre · ' + nf.format(conta('tu-avviato-indice')) + ' dall’indice') +
      k('Arrivati alla fine', 'tu-finale', 'var(--c4)', perc(fine, avviati) + ' degli avviati') +
      k('Chiusi a metà', CHIUSI, 'var(--c5)', perc(chiusi, avviati) + ' degli avviati, con la X') +
      k('Non avviati', 'tu-non-ora', 'var(--acc)', perc(conta('tu-non-ora'), mostrati) + ' delle finestre, X o «Non ora»') +
      '</div>' +
      '<div class="due"><section class="card"><header><h2>Dove arrivano</h2><span class="nota">tappe viste · % degli avviati</span></header><div class="corpo">' + scala + '</div></section>' +
      '<section class="card"><header><h2>Avviati e arrivati alla fine</h2><span class="nota">al giorno</span></header>' + legenda(serieT) + '<div class="corpo"><div class="grafico" id="g-tutorial"></div></div></section></div>' +
      '<section class="card" style="margin-bottom:1rem"><header><h2>Da dove parte</h2><span class="nota">' + testoPeriodo() + ' · conteggi dal 1° gennaio 2027</span></header>' +
      (righe.length ? '<div class="tabella"><table><thead><tr><th>Pagina</th>' +
        '<th class="destra" title="Finestre che si sono aperte da sole">Finestre</th>' +
        '<th class="destra" title="Hanno premuto «Avvia il tutorial»">Avviati</th>' +
        '<th class="destra" title="Arrivati alla schermata finale">Alla fine</th>' +
        '<th class="destra" title="Nella schermata finale hanno premuto «Inizia dal primo capitolo»">Primo capitolo</th>' +
        '<th class="destra" title="Nella schermata finale hanno premuto «Il sito copre il tuo esame?»">Copre l’esame</th>' +
        '<th class="destra" title="Nella schermata finale hanno premuto «Scegli un’altra materia»">Altra materia</th></tr></thead><tbody>' +
        prime('tutorial', righe).map((x) => riga(x.m === 'home' ? 'Home' : '<i class="punto" style="background:' + ((M[x.m] || {}).colore || 'var(--ink-3)') + '"></i> ' + esc(nomeMateria(x.m)), x)).join('') +
        '</tbody>' + (righe.length > 1 ? '<tfoot>' + riga('Totale', tot) + '</tfoot>' : '') + '</table></div>' + tastoTutte('tutorial', righe.length, 'Mostra tutte le pagine') : '<div class="vuoto">Nessun dato nel periodo. Il conteggio parte dal 1° gennaio 2027.</div>') +
      piega('Come si conta', 'Conteggi anonimi, anche dalle pagine in inglese e in spagnolo; gli account GM non vengono contati. Chi lascia la pagina senza premere la X non risulta fra i chiusi: si vede dalla tappa in cui il numero scende. Una tappa che la materia non ha viene saltata.') + '</section>';
    grafico($('#g-tutorial'), g, serieT, { id: 'tut', titolo: 'Tutorial avviati e arrivati alla fine', altezza: 210 });
  }
  function imbuto(vis, isc, pag) {
    const max = Math.max(1, vis, isc, pag);
    const passo = (n, t, base, di) => '<div class="passo"><span>' + t + '</span><b>' + nf.format(n) + '</b><span class="perc">' + (base ? ((n / base) * 100).toFixed(1).replace('.', ',') + '% ' + di : di ? '— ' + di : '') + '</span><div class="fascia"><div style="width:' + Math.max(0.8, (n / max) * 100) + '%"></div></div></div>';
    return '<div class="imbuto">' + passo(vis, 'Visitatori', 0, '') + passo(isc, 'Iscritti', vis, 'dei visitatori') + passo(pag, 'Paganti', isc, 'degli iscritti') + '</div>';
  }
  function fontiPeriodo() {
    const inizio = elencoGiorni(giorni)[0]; const F = {};
    D.ingressi.forEach((r) => { if (r.giorno >= inizio) F[r.fonte] = (F[r.fonte] || 0) + r.n; });
    return Object.entries(F).sort((a, b) => b[1] - a[1]);
  }
  function attivita(lim) {
    const ev = [];
    S.studenti.filter((u) => u.registrato).forEach((u) => ev.push({ t: u.creato, tipo: 'iscrizione', s: '+', txt: '<b>' + esc(u.nome || u.email) + '</b> si è iscritto' + (u.fonte ? ' <span class="nota">da ' + esc(nomeFonte(u.fonte)) + '</span>' : '') + (u.corso ? ' <span class="chip corso">' + esc(u.corso) + '</span>' : ''), email: u.email }));
    D.acquisti.forEach((a) => ev.push({ t: a.creato, tipo: 'pagamento', s: '€', txt: '<b>' + esc(a.email) + '</b> ha comprato ' + esc(breveMateria(a.materia)) + ' · ' + eur.format(a.importo), email: a.email }));
    esterne().forEach((a) => ev.push({ t: a.creato, tipo: 'pagamento', s: '€', txt: '<b>' + SITO_CORSI + '</b>: ' + esc(breveMateria(a.materia)) + ' · ' + eur.format(a.importo) + ' <span class="nota">ordine ' + esc(a.ordine) + (a.metodo ? ' · ' + esc(a.metodo) : '') + '</span>', email: '' }));
    D.abilitazioni.filter((a) => a.origine === 'manuale').forEach((a) => ev.push({ t: a.creato, tipo: 'manuale', s: '✓', txt: 'Attivata ' + esc(breveMateria(a.materia)) + ' a <b>' + esc(a.email) + '</b>', email: a.email }));
    (D.demo || []).forEach((d) => ev.push({ t: d.creato, tipo: 'demo', s: '◷', txt: 'Demo di 24 ore di ' + esc(breveMateria(d.materia)) + ' a <b>' + esc(d.email) + '</b>', email: d.email }));
    ev.sort((a, b) => String(b.t).localeCompare(String(a.t)));
    if (!ev.length) return '<div class="vuoto"><b>Ancora nessuna attività</b>Iscrizioni e pagamenti compariranno qui.</div>';
    return '<ul class="attivita">' + ev.slice(0, lim).map((e) => '<li' + (e.email ? ' data-email="' + esc(e.email) + '" style="cursor:pointer"' : '') + '><span class="bollo ' + e.tipo + '">' + e.s + '</span><span class="testo">' + e.txt + '</span><time>' + fa(e.t) + '</time></li>').join('') + '</ul>';
  }

  function studenti() {
    const conta = (t) => S.studenti.filter((s) => passaFiltro(s, t)).length;
    const fonti = [...new Set(S.studenti.map((s) => s.fonte).filter(Boolean))].sort();
    const filtri = [['tutti', 'Tutti'], ['pagante', 'Paganti'], ['manuale', 'Attivati a mano'], ['gratis', 'Solo gratis'], ['attesa', 'Da registrare'], ['corso', 'Dai miei corsi'], ['sospesi', 'Sospesi']];
    $('#vista').innerHTML = '<section class="card"><div class="strumenti-tab">' +
      '<label class="cerca"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="cerca" placeholder="Cerca per nome o email" value="' + esc(stato.cerca) + '" aria-label="Cerca studenti"><kbd>/</kbd></label>' +
      '<select class="scelta" id="sel-fonte" aria-label="Provenienza"><option value="">Tutte le provenienze</option>' + fonti.map((f) => '<option value="' + esc(f) + '"' + (f === stato.fonte ? ' selected' : '') + '>' + esc(nomeFonte(f)) + '</option>').join('') + '</select>' +
      '<button class="bottone" id="csv" type="button">Esporta CSV</button></div>' +
      '<div class="strumenti-tab" style="padding-top:0"><div class="filtri">' + filtri.map(([k, t]) => '<button type="button" class="filtro" data-filtro="' + k + '" aria-pressed="' + (stato.filtro === k) + '">' + t + '<small>' + conta(k) + '</small></button>').join('') + '</div></div>' +
      '<div class="tabella"><table><thead><tr>' +
      [['nome', 'Studente'], ['livello', 'Livello'], ['fonte', 'Arrivato da', 'solo-largo'], ['creato', 'Iscritto', 'solo-largo'], ['ultimo', 'Ultima attività', 'solo-largo'], ['', 'Materie'], ['spesa', 'Speso', 'destra solo-largo']].map(([k, t, c]) => '<th' + (k ? ' data-ordina="' + k + '"' : '') + (c ? ' class="' + c + '"' : '') + '>' + t + (k === stato.ordina ? '<span class="freccia">' + (stato.verso > 0 ? '↑' : '↓') + '</span>' : '') + '</th>').join('') +
      '</tr></thead><tbody id="corpo-studenti"></tbody></table></div><div id="piede-studenti"></div></section>';
    righeStudenti();
    $('#cerca').addEventListener('input', (e) => { stato.cerca = e.target.value; righeStudenti(); });
    $('#sel-fonte').addEventListener('change', (e) => { stato.fonte = e.target.value; righeStudenti(); });
    $$('[data-filtro]').forEach((b) => b.addEventListener('click', () => { stato.filtro = b.dataset.filtro; studenti(); }));
    $$('th[data-ordina]').forEach((th) => th.addEventListener('click', () => { const k = th.dataset.ordina; stato.verso = stato.ordina === k ? -stato.verso : (k === 'nome' || k === 'fonte' ? 1 : -1); stato.ordina = k; studenti(); }));
    $('#csv').addEventListener('click', esportaCSV);
  }
  function passaFiltro(s, t) { return t === 'tutti' || (t === 'corso' ? !!s.corso : t === 'sospesi' ? !!s.sospeso : s.tipo === t); }
  function filtrati() {
    const q = stato.cerca.trim().toLowerCase();
    const val = { nome: (s) => (s.nome || s.email).toLowerCase(), fonte: (s) => (s.fonte || '~').toLowerCase(), creato: (s) => s.creato || '', ultimo: (s) => s.ultima || 0, spesa: (s) => s.spesa, livello: (s) => (s.registrato ? s.exp || 0 : -1) };
    return S.studenti.filter((s) => passaFiltro(s, stato.filtro) && (!stato.fonte || s.fonte === stato.fonte) && (!q || (s.email + ' ' + (s.nome || '')).toLowerCase().includes(q)))
      .sort((a, b) => { const x = val[stato.ordina](a), y = val[stato.ordina](b); return (x > y ? 1 : x < y ? -1 : 0) * stato.verso; });
  }
  // Demo di 24 ore: prove in corso di uno studente e tempo che resta.
  const OROLOGIO = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
  function demoAttive(s) { const ora = Date.now(); return (s.demo || []).filter((d) => d.scade > ora); }
  function restano(scade) {
    const min = Math.max(1, Math.ceil((scade - Date.now()) / 60000)), h = Math.floor(min / 60), m = min % 60;
    return (min === 1 ? 'resta ' : 'restano ') + (h ? h + ' h' + (m ? ' ' + m + ' min' : '') : m + ' min');
  }
  function chipStato(s) {
    const chip = { pagante: '<span class="chip pagante">Pagante</span>', manuale: '<span class="chip manuale">Attivato a mano</span>', gratis: '<span class="chip">Solo gratis</span>', attesa: '<span class="chip attesa">Da registrare</span>' }[s.tipo];
    const accesso = s.premium_manuale ? (s.tipo === 'pagante' ? chip + ' ' : '') + '<span class="chip manuale">Premium</span>' : chip;
    return (s.sospeso ? '<span class="chip sospeso" title="Account sospeso: lo studente non può entrare">Sospeso</span> ' : '') +
      accesso + (demoAttive(s).length ? ' <span class="chip demo" title="Ha una materia in demo di 24 ore">In demo</span>' : '') +
      (s.gm_manuale ? ' <span class="chip" title="Può consultare le altre leghe">GM</span>' : '');
  }
  function righeStudenti() {
    const r = filtrati(), corpo = $('#corpo-studenti');
    $('#piede-studenti').innerHTML = tastoTutte('studenti', r.length, 'Mostra tutti gli studenti');
    if (!r.length) { corpo.innerHTML = '<tr><td colspan="7"><div class="vuoto"><b>Nessuno studente trovato</b>Cambia la ricerca o il filtro.</div></td></tr>'; return; }
    corpo.innerHTML = prime('studenti', r).map((s) => '<tr class="cliccabile" data-email="' + esc(s.email) + '" tabindex="0">' +
      '<td><div class="persona"><span class="avatar" style="background:' + coloreDa(s.email) + '">' + esc(iniziali(s)) + '</span><span class="chi"><b>' + esc(s.nome || s.email.split('@')[0]) + '</b><span class="mail">' + esc(s.email) + '</span></span></div></td>' +
      '<td>' + cellaLivello(s) + '</td>' +
      '<td class="solo-largo">' + (s.fonte ? '<span class="chip' + (s.fonte === 'Instagram' ? ' fonte-instagram' : '') + '">' + esc(nomeFonte(s.fonte)) + '</span>' : '<span class="nota">—</span>') + '</td>' +
      '<td class="solo-largo" title="' + esc(dataOra(s.creato)) + '">' + (s.registrato ? fa(s.creato) : '<span class="nota">—</span>') + '</td>' +
      '<td class="solo-largo" title="' + esc(dataOra(s.ultima)) + '">' + fa(s.ultima) + '</td>' +
      '<td><div style="display:flex;align-items:center;gap:.5rem;flex-wrap:wrap"><span class="puntini">' + s.abil.map((a) => '<i class="punto" title="' + esc(nomeMateria(a.materia)) + '" style="background:' + (M[a.materia] || {}).colore + '"></i>').join('') + '</span>' + chipStato(s) + (s.corso ? '<span class="chip corso" title="Corso seguito: ' + esc(s.corso) + '">' + esc(s.corso.length > 34 ? s.corso.slice(0, 33) + '…' : s.corso) + '</span>' : '') + '</div></td>' +
      '<td class="destra cifra solo-largo">' + (s.spesa ? eur.format(s.spesa) : '<span class="nota">—</span>') + '</td></tr>').join('');
  }
  // Livello dello studente: stemma del rango, numero del livello, titolo ed EXP (dati calcolati dal Worker con le regole di src/data/livelli.ts).
  function stemma(s) { return (D.stemmi || [])[(s.rango || 1) - 1] || ''; }
  function cellaLivello(s) {
    if (!s.registrato) return '<span class="nota">—</span>';
    return '<div class="liv" title="' + esc((D.ranghi || [])[(s.rango || 1) - 1] || '') + ' · ' + (s.exp || 0) + ' EXP">' + stemma(s) + '<span><b>Liv. ' + (s.livello || 1) + '</b><small>' + esc(s.fascia || '') + ' · ' + nf.format(s.exp || 0) + ' EXP</small></span></div>';
  }
  function oreMinuti(m) { m = m || 0; return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; }
  function esportaCSV() {
    const righe = [['email', 'nome', 'provenienza', 'corso_seguito', 'iscritto', 'ultima_attivita', 'ultimo_accesso', 'materie', 'stato', 'speso_eur', 'livello', 'titolo', 'exp', 'minuti_studio', 'risposte', 'corrette']].concat(filtrati().map((s) => [s.email, s.nome || '', s.fonte || '', s.corso || '', s.creato || '', s.ultima ? new Date(s.ultima).toISOString() : '', s.ultimo_accesso || '', s.abil.map((a) => a.materia).join(' '), s.tipo, s.spesa.toFixed(2), s.registrato ? s.livello || 1 : '', s.fascia || '', s.exp || 0, s.minuti || 0, s.risposte || 0, s.corrette || 0]));
    const csv = righe.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })); a.download = 'studenti-' + oggiISO() + '.csv'; a.click();
    avviso('CSV scaricato: ' + (righe.length - 1) + ' righe');
  }

  // ---------- scheda dello studente ----------
  function apriStudente(email, ricarica) {
    const s = S.studenti.find((x) => x.email === email); if (!s) { chiudiStudente(); return; }
    stato.aperto = email;
    const c = $('#cassetto'), sbloccate = new Set(s.abil.map((a) => a.materia));
    const daAttivare = A_PAGAMENTO.filter((m) => !sbloccate.has(m));
    const inDemo = s.premium_manuale ? [] : demoAttive(s), demoFinite = (s.demo || []).filter((d) => d.scade <= Date.now());
    const righeDemo = inDemo.map((d) => '<div class="riga-m"><i class="punto" style="background:' + (M[d.materia] || {}).colore + '"></i>' + esc(nomeMateria(d.materia)) + '<span class="chip demo">' + OROLOGIO + 'demo · ' + restano(d.scade) + '</span><button type="button" data-termina="' + esc(d.materia) + '">Termina</button></div>').join('');
    c.innerHTML = '<header><span class="avatar" style="background:' + coloreDa(s.email) + '">' + esc(iniziali(s)) + '</span><div><h2>' + esc(s.nome || s.email.split('@')[0]) + '</h2><p>' + esc(s.email) + '</p><div style="margin-top:.35rem">' + chipStato(s) + '</div></div><button class="chiudi" type="button" aria-label="Chiudi">×</button></header>' +
      '<div class="dentro">' +
      (s.corso ? '<section class="corso-dichiarato"><h3>È già un tuo studente</h3><p><b>' + esc(s.corso) + '</b></p><p class="nota">Lo ha indicato all\u2019iscrizione. Se è corretto, attiva qui sotto le materie da sbloccare gratis.</p></section>' : '') +
      '<section><h3>Dati</h3><dl class="dati"><dt>Iscritto</dt><dd>' + (s.registrato ? dataOra(s.creato) : 'non ancora registrato') + '</dd><dt>Ultima attività</dt><dd>' + dataOra(s.ultima) + '</dd><dt>Ultimo accesso con password</dt><dd>' + dataOra(s.ultimo_accesso) + '</dd><dt>Arrivato da</dt><dd>' + esc(nomeFonte(s.fonte || '—')) + '</dd>' + (s.primaFonte && s.primaFonte !== s.fonte ? '<dt>' + esc(testiFonti.prima) + '</dt><dd>' + esc(nomeFonte(s.primaFonte)) + '</dd>' : '') + '<dt>Corso seguito</dt><dd>' + esc(s.corso || '—') + '</dd><dt>Speso</dt><dd>' + eur.format(s.spesa) + '</dd></dl></section>' +
      (s.registrato ? '<section><h3>Livello e studio</h3><div class="liv-grande">' + stemma(s) + '<div><b>Livello ' + (s.livello || 1) + ' · ' + esc(s.fascia || '') + '</b><span class="nota">Rango ' + esc((D.ranghi || [])[(s.rango || 1) - 1] || '') + ' · ' + nf.format(s.exp || 0) + ' EXP' + (s.mancano ? ' · ne mancano ' + nf.format(s.mancano) + ' al livello ' + ((s.livello || 1) + 1) : '') + '</span><div class="barra-liv"><i style="width:' + (s.perc || 0) + '%"></i></div></div></div>' +
        '<dl class="dati"><dt>Tempo di studio</dt><dd>' + oreMinuti(s.minuti) + '</dd><dt>Domande a tempo</dt><dd>' + (s.risposte ? nf.format(s.risposte) + ' risposte, ' + nf.format(s.corrette || 0) + ' corrette (' + Math.round(100 * (s.corrette || 0) / s.risposte) + '%)' : 'nessuna') + '</dd><dt>Ultimo studio</dt><dd>' + (s.ultimo_studio ? esc(s.ultimo_studio.split('-').reverse().join('/')) : '—') + '</dd></dl></section>' : '') +
      (s.registrato ? '<section><h3>Accesso Premium</h3><p class="nota">' + (s.premium_manuale ? 'Attivo dal ' + esc(dataOra(s.premium_manuale)) + ' · Senza scadenza' : 'Sblocca il materiale scritto di tutte le materie pubblicate.') + '</p>' +
        '<div class="azioni"><button type="button" class="bottone ' + (s.premium_manuale ? 'pericolo' : 'primario') + '" id="c-premium">' + (s.premium_manuale ? 'Revoca Premium' : 'Attiva Premium') + '</button></div></section>' : '') +
      (s.registrato ? '<section><h3>Accesso GM</h3><p class="nota">Consente di consultare le altre leghe dall’account.</p>' +
        (s.gm_manuale ? '<p class="nota">Attivo dal ' + esc(dataOra(s.gm_manuale)) + '</p>' : '') +
        '<div class="azioni"><button type="button" class="bottone ' + (s.gm_manuale ? 'pericolo' : 'primario') + '" id="c-gm">' + (s.gm_manuale ? 'Revoca GM' : 'Attiva GM') + '</button></div></section>' : '') +
      '<section><h3>' + (s.premium_manuale ? 'Accessi individuali' : 'Materie sbloccate') + '</h3>' + (s.abil.length || righeDemo ? '<div class="elenco-m">' + s.abil.map((a) => '<div class="riga-m"><i class="punto" style="background:' + (M[a.materia] || {}).colore + '"></i>' + esc(nomeMateria(a.materia)) + '<span class="chip ' + (a.origine === 'manuale' ? 'manuale' : 'pagante') + '">' + (a.origine === 'manuale' ? 'a mano' : 'acquisto') + '</span><button type="button" data-revoca="' + esc(a.materia) + '">Revoca</button></div>').join('') + righeDemo + '</div>' : '<p class="nota" style="margin:0">' + (s.premium_manuale ? 'Nessun accesso individuale.' : 'Nessuna materia sbloccata.') + '</p>') + '</section>' +
      (daAttivare.length ? '<section><h3>Attiva altre materie</h3><div class="scelte">' + daAttivare.map((m) => '<label class="scelta-m" style="--c:' + M[m].colore + '"><input type="checkbox" value="' + m + '"><i class="punto"></i>' + esc(breveMateria(m)) + '</label>').join('') + '</div><div class="azioni" style="margin-top:.7rem"><button type="button" class="bottone primario" id="c-attiva">Attiva le materie scelte</button>' +
        (s.registrato && !s.premium_manuale ? '<button type="button" class="bottone" id="c-demo">' + OROLOGIO + 'Demo di 24 ore</button>' : '') + '</div>' +
        (s.registrato && !s.premium_manuale ? '<p class="nota" style="margin:.5rem 0 0">La demo apre le materie scelte per 24 ore, poi si richiudono da sole.</p>' : '') +
        (demoFinite.length ? '<p class="nota" style="margin:.35rem 0 0">Demo già fatte: ' + demoFinite.map((d) => esc(breveMateria(d.materia)) + ' (finita il ' + dataOra(d.scade) + ')').join(', ') + '</p>' : '') + '</section>' : '') +
      '<section><h3>Dispositivi (al massimo 3)</h3>' + (s.dispositivi.length ? '<div class="elenco-m">' + s.dispositivi.map((d) => '<div class="riga-m">' + esc(d.nome) + '<span class="nota" style="margin-left:auto">usato ' + fa(d.ultimo_uso) + '</span></div>').join('') + '</div><div class="azioni" style="margin-top:.6rem"><button type="button" class="bottone pericolo" id="c-scollega">Scollega tutti</button></div>' : '<p class="nota" style="margin:0">Nessun dispositivo collegato.</p>') + '</section>' +
      (s.acquisti.length ? '<section><h3>Pagamenti</h3><div class="elenco-m">' + s.acquisti.map((a) => '<div class="riga-m">' + esc(breveMateria(a.materia)) + '<span class="nota">' + dataOra(a.creato) + '</span><b style="margin-left:auto">' + eur.format(a.importo) + '</b></div>').join('') + '</div></section>' : '') +
      (s.registrato ? '<section><h3>Accesso</h3><div class="azioni"><button type="button" class="bottone" id="c-reset">Genera password provvisoria</button></div><div id="c-esito"></div></section>' : '') +
      (s.registrato ? '<section><h3>Promemoria per studiare</h3><div class="azioni"><button type="button" class="bottone" id="c-promemoria">Invia il promemoria</button></div><div id="c-esito-p"></div></section>' : '') +
      // sospensione dell'account (worker/sospensione.mjs): in fondo alla scheda, separata dalle altre azioni
      (s.registrato ? '<section><h3>Sospensione dell’account</h3>' + (s.sospeso
        ? '<p class="nota">Sospeso dal ' + esc(dataOra(s.sospeso)) + (s.sospeso_motivo ? ' · Motivo: ' + esc(s.sospeso_motivo) : '') + '. Lo studente non può entrare; acquisti e progressi sono salvati.</p>' +
          '<div class="azioni"><button type="button" class="bottone primario" id="c-sospendi">Riattiva account</button></div>'
        : '<p class="nota">Lo studente viene scollegato da tutti i dispositivi e non riesce più a entrare, finché non lo riattivi. Acquisti e progressi restano salvati.</p>' +
          '<div class="campo" style="margin:.6rem 0"><label for="c-motivo">Motivo (facoltativo, lo vedi solo tu)</label><input id="c-motivo" type="text" maxlength="200" autocomplete="off"></div>' +
          '<div class="azioni"><button type="button" class="bottone pericolo" id="c-sospendi">Sospendi account</button></div>') + '</section>' : '') +
      '</div>';
    if (!ricarica) { const v = $('#velo'); v.hidden = false; requestAnimationFrame(() => { v.classList.add('aperto'); c.classList.add('aperto'); }); c.setAttribute('aria-hidden', 'false'); setTimeout(() => $('.chiudi', c).focus(), 60); }
    $('.chiudi', c).addEventListener('click', chiudiStudente);
    const premium = $('#c-premium', c);
    if (premium) premium.addEventListener('click', async () => {
      const attivo = !s.premium_manuale;
      const azione = attivo ? 'Attiva Premium' : 'Revoca Premium';
      const effetto = attivo ? 'Avrà accesso al materiale scritto di tutte le materie pubblicate, senza scadenza.' : 'Conserverà gli accessi acquistati o concessi singolarmente.';
      premium.disabled = true;
      try {
        if (!(await conferma(attivo ? 'Attivare Premium?' : 'Revocare Premium?', s.email + ' · ' + effetto, azione))) return;
        const r = await api('premium', { email: s.email, attivo });
        if (!r.ok) { avviso(r.errore || 'Impossibile aggiornare Premium'); return; }
        avviso(attivo ? 'Premium attivato' : 'Premium revocato');
        await carica();
      } catch (e) {
        if (e.message !== '401') avviso('Impossibile aggiornare Premium');
      } finally {
        premium.disabled = false;
      }
    });
    const gm = $('#c-gm', c);
    if (gm) gm.addEventListener('click', async () => {
      if (gm.disabled || !s.registrato) return;
      const attivo = !s.gm_manuale;
      const azione = attivo ? 'Attiva GM' : 'Revoca GM';
      const effetto = attivo ? 'Potrà consultare le altre leghe dal proprio account.' : 'Non potrà più consultare le altre leghe dal proprio account.';
      gm.disabled = true;
      try {
        if (!(await conferma(attivo ? 'Attivare GM?' : 'Revocare GM?', s.email + ' · ' + effetto, azione))) return;
        gm.textContent = attivo ? 'Attivazione…' : 'Revoca…';
        gm.setAttribute('aria-busy', 'true');
        const r = await api('gm', { email: s.email, attivo });
        if (!r.ok || Boolean(r.gm_manuale) !== attivo) { avviso(r.errore || 'Impossibile aggiornare l’accesso GM'); return; }
        await carica();
        const aggiornato = S.studenti.find((x) => x.email === s.email);
        if (!aggiornato || Boolean(aggiornato.gm_manuale) !== attivo) {
          avviso('Ricarica i dati per verificare lo stato dell’accesso GM.');
          return;
        }
        avviso(attivo ? 'GM attivato' : 'GM revocato');
      } catch (e) {
        if (e.message !== '401') avviso('Impossibile aggiornare l’accesso GM');
      } finally {
        gm.disabled = false;
        gm.textContent = azione;
        gm.removeAttribute('aria-busy');
      }
    });
    $$('[data-revoca]', c).forEach((b) => b.addEventListener('click', async () => {
      const m = b.dataset.revoca;
      const effetto = s.premium_manuale ? 'Verrà rimosso l’accesso individuale. Il Premium resterà attivo.' : s.email + ' non potrà più aprire le pagine a pagamento di questa materia.';
      if (!(await conferma('Revocare ' + nomeMateria(m) + '?', effetto, 'Revoca'))) return;
      await api('revoca', { email: s.email, materia: m }); avviso(nomeMateria(m) + ' revocata'); carica(true);
    }));
    const att = $('#c-attiva', c); if (att) att.addEventListener('click', async () => {
      const materie = $$('.scelta-m input:checked', c).map((i) => i.value); if (!materie.length) { avviso('Scegli almeno una materia'); return; }
      const r = await api('abilita', { email: s.email, materie }); if (r.errore) { avviso(r.errore); return; }
      avviso('Attivate: ' + materie.map(breveMateria).join(', ')); carica(true);
    });
    // demo di 24 ore: la materia si apre subito e si richiude da sola (worker/demo.mjs)
    const dmo = $('#c-demo', c); if (dmo) dmo.addEventListener('click', async () => {
      const materie = $$('.scelta-m input:checked', c).map((i) => i.value); if (!materie.length) { avviso('Scegli almeno una materia'); return; }
      dmo.disabled = true; const r = await api('demo', { email: s.email, materie }).finally(() => { dmo.disabled = false; });
      if (r.errore) { avviso(r.errore); return; }
      avviso('Demo di 24 ore avviata: ' + r.avviate.map(breveMateria).join(', ') + (r.avviate.length < materie.length ? ' · le altre scelte non hanno la demo o sono già sue' : '')); carica(true);
    });
    $$('[data-termina]', c).forEach((b) => b.addEventListener('click', async () => {
      const m = b.dataset.termina;
      if (!(await conferma('Terminare la demo di ' + nomeMateria(m) + '?', s.email + ' · La materia torna subito in anteprima.', 'Termina'))) return;
      await api('demo-termina', { email: s.email, materia: m }); avviso('Demo di ' + breveMateria(m) + ' terminata'); carica(true);
    }));
    const sc = $('#c-scollega', c); if (sc) sc.addEventListener('click', async () => {
      if (!(await conferma('Scollegare tutti i dispositivi?', 'Lo studente dovrà accedere di nuovo con email e password.', 'Scollega'))) return;
      await api('scollega', { email: s.email }); avviso('Dispositivi scollegati'); carica(true);
    });
    const pm = $('#c-promemoria', c); if (pm) pm.addEventListener('click', async () => {
      pm.disabled = true; const r = await api('promemoria-prova', { email: s.email }); pm.disabled = false;
      $('#c-esito-p', c).innerHTML = '<div class="risultato" style="margin-top:.7rem">' + (r.errore ? esc(r.errore) : 'Inviato con oggetto «' + esc(r.oggetto) + '».') + '</div>';
    });
    const sosp = $('#c-sospendi', c); if (sosp) sosp.addEventListener('click', async () => {
      const attivo = !s.sospeso;
      const motivo = attivo ? ($('#c-motivo', c) || {}).value || '' : '';
      sosp.disabled = true;
      try {
        if (!(await conferma(attivo ? 'Sospendere l’account?' : 'Riattivare l’account?',
          s.email + ' · ' + (attivo ? 'Verrà scollegato da tutti i dispositivi e non potrà più entrare finché non lo riattivi.' : 'Potrà entrare di nuovo con la sua email e la sua password.'),
          attivo ? 'Sospendi' : 'Riattiva'))) return;
        const r = await api('sospendi', { email: s.email, attivo, motivo });
        if (!r.ok || Boolean(r.sospeso) !== attivo) { avviso(r.errore || 'Impossibile aggiornare la sospensione'); return; }
        avviso(attivo ? 'Account sospeso' : 'Account riattivato');
        await carica();
      } catch (e) {
        if (e.message !== '401') avviso('Impossibile aggiornare la sospensione');
      } finally {
        sosp.disabled = false;
      }
    });
    const rs = $('#c-reset', c); if (rs) rs.addEventListener('click', async () => {
      if (!(await conferma('Generare una password provvisoria?', 'La password attuale smette di funzionare e i dispositivi vengono scollegati.', 'Genera'))) return;
      const r = await api('reset', { email: s.email }); $('#c-esito', c).innerHTML = risultatoPassword(s.email, r);
      collegaCopia(c);
    });
  }
  function chiudiStudente() {
    stato.aperto = null; const c = $('#cassetto'), v = $('#velo');
    c.classList.remove('aperto'); v.classList.remove('aperto'); c.setAttribute('aria-hidden', 'true'); setTimeout(() => { v.hidden = true; }, 220);
  }
  function risultatoPassword(email, r) {
    if (r.errore) return '<div class="risultato" style="margin-top:.7rem">' + esc(r.errore) + '</div>';
    return '<div class="risultato" style="margin-top:.7rem">Password provvisoria per <b>' + esc(email) + '</b><div style="display:flex;align-items:center;gap:.6rem;margin:.4rem 0"><code>' + esc(r.password) + '</code><button type="button" class="bottone" data-copia="' + esc(r.password) + '">Copia</button></div><span class="nota">Comunicala allo studente: potrà cambiarla dal suo account.</span></div>';
  }
  function collegaCopia(r) { $$('[data-copia]', r).forEach((b) => b.addEventListener('click', () => { navigator.clipboard.writeText(b.dataset.copia).then(() => avviso('Copiata'), () => avviso('Selezionala e copiala a mano')); })); }

  function leghe() {
    const d = statoLeghe.dati;
    if (!d) {
      $('#vista').innerHTML = '<section class="card"><div class="vuoto" role="status">' +
        (statoLeghe.errore ? 'Impossibile caricare le leghe. Usa Aggiorna per riprovare.' : 'Caricamento delle classifiche…') + '</div></section>';
      return;
    }
    const corrente = d.settimana === d.corrente;
    const membri = d.gruppi.flatMap((g) => g.membri).filter((m) => !m.bot);
    const totaleExp = somma(membri.map((m) => m.exp));
    const riepilogo = d.leghe.map((nome, i) => {
      const gruppi = d.gruppi.filter((g) => g.lega === i);
      return { nome, valore: somma(gruppi.map((g) => g.studenti)), extra: '<small>' + gruppi.length + (gruppi.length === 1 ? ' gruppo' : ' gruppi') + '</small>' };
    }).filter((r) => r.valore);
    const gruppo = d.gruppi.find((g) => g.id === statoLeghe.gruppo) || d.gruppi[0];
    const mostraBot = statoLeghe.mostraBot;
    const periodo = d.settimane.map(({ inizio, fine }) => '<option value="' + (inizio === d.corrente ? '' : esc(inizio)) + '"' +
      (inizio === d.settimana ? ' selected' : '') + '>' + breveData(inizio) + ' – ' + breveData(fine) + '/' + fine.slice(0, 4) + '</option>').join('');
    const zone = { sale: '<span class="chip pagante">Promozione</span>', scende: '<span class="chip attesa">Retrocessione</span>' };
    const card = (nome, valore) => '<div class="card kpi"><span class="etichetta">' + nome + '</span><b>' + nf.format(valore) + '</b></div>';
    $('#vista').innerHTML = '<div class="leghe-periodo"><label>Settimana <select class="scelta" id="settimana-lega"' +
      (statoLeghe.caricamento ? ' disabled' : '') + '>' + periodo + '</select></label>' +
      '<span class="chip' + (corrente ? ' pagante' : '') + '">' + (corrente ? 'In corso' : 'Conclusa') + '</span></div>' +
      '<div class="kpi-riga leghe-kpi">' + card('Studenti', membri.length) + card('Gruppi attivi', d.gruppi.length) + card('EXP degli studenti', totaleExp) +
      card('In zona promozione', membri.filter((m) => m.zona === 'sale').length) + card('In zona retrocessione', membri.filter((m) => m.zona === 'scende').length) + '</div>' +
      (gruppo ? '<div class="due"><section class="card"><header><h2>Classifica per gruppo</h2><span class="nota">' + nf.format(gruppo.membri.length) + (gruppo.membri.length === 1 ? ' partecipante' : ' partecipanti') +
        (mostraBot ? ' · ' + nf.format(gruppo.membri.length - gruppo.studenti) + ' bot' : '') + '</span></header>' +
        '<div class="leghe-gruppo"><label>Gruppo <select class="scelta" id="gruppo-lega">' + d.gruppi.map((g) => '<option value="' + esc(g.id) + '"' + (g.id === gruppo.id ? ' selected' : '') + '>' +
          esc(d.leghe[g.lega]) + ' · Gruppo ' + nf.format(g.numero) + '</option>').join('') + '</select></label>' +
        '<label><input type="checkbox" id="mostra-bot-lega" aria-controls="classifica-gruppo"' + (mostraBot ? ' checked' : '') + '> Mostra i bot</label></div>' +
        '<div class="tabella"><table class="leghe-classifica" id="classifica-gruppo" aria-label="Classifica del gruppo"><thead><tr><th scope="col">Pos.</th><th scope="col">Partecipante</th><th scope="col" class="destra">EXP</th><th scope="col">Zona</th></tr></thead><tbody>' +
        prime('lega', gruppo.membri).map((m, i) => '<tr><td class="cifra">' + nf.format(i + 1) + '</td><td>' + esc(m.nome) + (mostraBot && m.bot ? ' <span class="chip">Bot</span>' : '') + '</td><td class="destra cifra">' + nf.format(m.exp) + '</td><td>' + (zone[m.zona] || '—') + '</td></tr>').join('') +
        '</tbody></table></div>' + tastoTutte('lega', gruppo.membri.length, 'Mostra tutta la classifica') + '</section><section class="card"><header><h2>Studenti per lega</h2></header><div class="corpo">' + barre(riepilogo, { quota: false }) + '</div></section></div>' :
        '<section class="card"><div class="vuoto"><b>Nessun partecipante questa settimana</b>Gli studenti entrano in un gruppo quando guadagnano i primi EXP della settimana.</div></section>');
    $('#settimana-lega').addEventListener('change', (e) => caricaLeghe(e.target.value));
    $('#gruppo-lega')?.addEventListener('change', (e) => {
      statoLeghe.gruppo = e.target.value;
      leghe();
      $('#gruppo-lega').focus();
    });
    $('#mostra-bot-lega')?.addEventListener('change', (e) => {
      statoLeghe.mostraBot = e.target.checked;
      leghe();
      $('#mostra-bot-lega').focus();
    });
  }

  function vendite() {
    const g = elencoGiorni(giorni), inc = serie('incasso', giorni), incp = serie('incasso', giorni, giorni), ve = serie('vendite', giorni), vep = serie('vendite', giorni, giorni);
    const tutte = tutteLeVendite(), est = esterne();
    const inizio = g[0]; const nel = tutte.filter((a) => a.creato.slice(0, 10) >= inizio);
    const perM = {}; nel.forEach((a) => { const x = perM[a.materia] ||= { n: 0, e: 0 }; x.n++; x.e += Number(a.importo) || 0; });
    const delSito = nel.filter((a) => !a.esterno); // lo scontrino medio riguarda solo le vendite di questo sito
    const perMateria = A_PAGAMENTO.map((m) => ({ nome: breveMateria(m), valore: Math.round(((perM[m] || {}).e || 0) * 100) / 100, colore: M[m].colore, extra: '' }))
        .concat([{ nome: 'Lezioni individuali', valore: Math.round(somma(nel.filter((a) => String(a.materia).startsWith(LEZ)).map((a) => Number(a.importo) || 0)) * 100) / 100, colore: 'var(--c4)', extra: '' },
          { nome: SITO_CORSI, valore: Math.round(somma(nel.filter((a) => a.esterno).map((a) => Number(a.importo) || 0)) * 100) / 100, colore: COLORE_CORSI, extra: '' }]).filter((r) => r.valore > 0).sort((a, b) => b.valore - a.valore);
    const medio = delSito.length ? somma(delSito.map((a) => Number(a.importo) || 0)) / delSito.length : 0;
    $('#vista').innerHTML = '<div class="kpi-riga">' +
      kpi('Incasso lordo', eur.format(somma(inc)), somma(inc), somma(incp), inc, 'var(--c5)') +
      kpi('Vendite', nf.format(somma(ve)), somma(ve), somma(vep), ve, 'var(--c4)') +
      '<div class="card kpi"><span class="etichetta">Scontrino medio</span><b>' + (delSito.length ? eur.format(medio) : '—') + '</b><span class="delta pari">' + testoPeriodo() + '</span></div>' +
      '<div class="card kpi"><span class="etichetta">Incasso da sempre</span><b>' + eur.format(somma(D.totali.map((t) => t.incasso || 0)) + somma(est.map((a) => Number(a.importo) || 0))) + '</b><span class="delta pari">' + nf.format(somma(D.totali.map((t) => t.vendite)) + est.length) + ' vendite in tutto</span></div></div>' +
      '<div class="due"><section class="card"><header><h2>Incasso giornaliero</h2><span class="nota">importi lordi prima dei rimborsi e delle commissioni</span></header><div class="corpo"><div class="grafico" id="g-incasso"></div></div></section>' +
      '<section class="card"><header><h2>Per materia</h2><span class="nota">' + testoPeriodo() + '</span></header><div class="corpo">' +
      barre(prime('materie', perMateria), { totale: somma(perMateria.map((r) => r.valore)) || 1, formato: (x) => eur.format(x), vuoto: 'Nessuna vendita nel periodo' }) + tastoTutte('materie', perMateria.length, 'Mostra tutte le materie') +
      '<details class="piega" style="margin-top:.8rem"><summary>Prezzi attuali</summary><div class="scelte" style="margin-top:.5rem">' + A_PAGAMENTO.map((m) => '<span class="chip"><i class="punto" style="background:' + M[m].colore + '"></i>' + esc(breveMateria(m)) + ' · ' + (M[m].prezzo ? eur.format(M[m].prezzo) : '—') + '</span>').join('') + '</div></details></div></section></div>' +
      '<section class="card"><header><h2>Pagamenti</h2><a class="bottone" href="/admin/vendite-stripe">Fatture e rimborsi Stripe</a><a class="bottone" href="/admin/entrate">Entrate del sito dei corsi (.it)</a><span class="nota">' + nf.format(tutte.length) + ' in tutto</span></header><div class="tabella"><table><thead><tr><th>Data</th><th>Studente</th><th>Materia</th><th class="destra">Importo</th><th class="solo-largo">Transazione</th></tr></thead><tbody>' +
      (tutte.length ? prime('pagamenti', tutte).map((a) => (a.esterno ? '<tr><td>' + dataOra(a.creato) + '</td><td><span class="chip">' + SITO_CORSI + '</span></td><td>' : '<tr class="cliccabile" data-email="' + esc(a.email) + '"><td>' + dataOra(a.creato) + '</td><td>' + esc(a.email) + '</td><td>') + '<i class="punto" style="background:' + coloreVendita(a.materia) + ';margin-right:.4rem"></i>' + esc(breveMateria(a.materia)) + '</td><td class="destra cifra"><b>' + eur.format(a.importo) + '</b></td><td class="nota solo-largo">' + (a.esterno ? 'Ordine ' + esc(a.ordine) + (a.metodo ? ' · ' + esc(a.metodo) : '') : (String(a.transazione).startsWith('pi_') ? 'Stripe · ' : String(a.transazione).startsWith('txn_') ? 'Paddle · ' : '') + esc(a.transazione)) + '</td></tr>').join('') :
        '<tr><td colspan="5"><div class="vuoto"><b>Nessun pagamento ancora</b>Le vendite compaiono dopo la conferma del pagamento.</div></td></tr>') + '</tbody></table></div>' + tastoTutte('pagamenti', tutte.length, 'Mostra tutti i pagamenti') + '</section>';
    grafico($('#g-incasso'), g, [{ nome: 'Incasso', valori: inc, colore: 'var(--c5)', formato: (x) => eur.format(x) }], { id: 'inc', euro: true, titolo: 'Incasso giornaliero', altezza: perMateria.length > 5 ? 420 : undefined });
  }

  function tabellaProvenienze(voci, riepilogo, totale = null) {
    const colonne = [testiFonti.fonte, testiFonti.ingressi, ...(totale === null ? [] : [testiFonti.quota]),
      testiFonti.iscritti, testiFonti.paganti, testiFonti.incasso];
    return '<div class="tabella"><table><thead><tr>' + colonne.map((nome, i) =>
      '<th' + (i ? ' class="destra"' : '') + '>' + esc(nome) + '</th>').join('') + '</tr></thead><tbody>' +
      voci.map(([fonte, ingressi]) => {
        const r = riepilogo[fonte] || {};
        return '<tr><td><span style="display:flex;align-items:center;gap:.45rem"><i class="punto" style="background:' +
          (COLORI_FONTI[fonte] || '#7a8a87') + '"></i>' + esc(nomeFonte(fonte)) + '</span></td>' +
          '<td class="destra"><b>' + nf.format(ingressi) + '</b></td>' +
          (totale === null ? '' : '<td class="destra">' + Math.round(ingressi / (totale || 1) * 100) + '%</td>') +
          '<td class="destra">' + nf.format(r.iscritti || 0) + '</td>' +
          '<td class="destra">' + nf.format(r.paganti || 0) + '</td>' +
          '<td class="destra">' + eur.format(r.incasso || 0) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function traffico() {
    const g = elencoGiorni(giorni), v = serie('visitatori', giorni), pv = serie('visite', giorni);
    const inizio = g[0]; const vis = D.visitatori.filter((r) => r.giorno >= inizio); const tot = somma(vis.map((r) => r.n)), mob = somma(vis.map((r) => r.mobile || 0));
    const ingressi = Object.fromEntries(fontiPeriodo());
    const isc = Object.fromEntries(((D.provenienze || {})[periodo] || []).map((r) => [r.fonte, r]));
    const f = [...new Set([...Object.keys(ingressi), ...Object.keys(isc)])]
      .map((fonte) => [fonte, ingressi[fonte] || 0]).sort((a, b) => b[1] - a[1]);
    const totF = somma(f.map((x) => x[1]));
    const sez = ((D.sezioni && D.sezioni[periodo]) || []).slice().sort((a, b) => b.n - a.n);
    $('#vista').innerHTML =
      '<div class="traffico-parziale" style="margin-bottom:1rem"><span><b>' + (somma(v) ? (somma(pv) / somma(v)).toFixed(1).replace('.', ',') : '—') + '</b> pagine per visitatore</span>' +
      '<span><b>' + (tot ? Math.round((mob / tot) * 100) + '%' : '—') + '</b> da telefono</span><span><b>' + nf.format(tot - mob) + '</b> visitatori da computer</span></div>' +
      '<div class="due"><section class="card"><header><h2>Provenienza</h2><span class="nota">' + testoPeriodo() + '</span></header>' +
      tabellaProvenienze(prime('fonti', f), isc, totF) + tastoTutte('fonti', f.length, 'Mostra tutte le provenienze') +
      piega('Come si conta', esc(testiFonti.conteggio), esc(testiFonti.diretto)) +
      piega(esc(testiFonti.titolo), esc(testiFonti.periodo), esc(testiFonti.criterio), esc(testiFonti.storico)) + '</section>' +
      '<section class="card"><header><h2>Pagine più viste</h2><span class="nota">' + testoPeriodo() + '</span></header><div class="corpo">' +
      barre(prime('sezioni', sez).map((r) => { const m = r.sezione.split('/')[0]; return { nome: nomeSezione(r.sezione), valore: r.n, colore: (M[m] || {}).colore || '#7a8a87' }; }), { quota: false, vuoto: 'Nessuna visita nel periodo' }) +
      tastoTutte('sezioni', sez.length, 'Mostra tutte le pagine') + '</div></section></div>' +
      riepilogoFermi();
  }

  // Le inserzioni di Meta arrivano con l'ID numerico della campagna in utm_campaign: qui il nome del post sponsorizzato.
  // Per una campagna nuova: Gestione inserzioni → cercare l'ID → aggiungere una riga.
  const CAMPAGNE_META = {
    '120252248678190156': 'Compito di Analisi 1 svolto',
    '120252106719050156': 'Analisi 1, il manuale',
    '120252153743800156': 'Analisi 1, il manuale (seconda campagna)',
    '120252343864460156': 'Formulario di Fisica 1',
    '120252343874810156': 'Formulario di Fisica 1 (seconda campagna)',
  };
  // Nome dato da Meta alla campagna (arriva con la spesa, quando la chiave di Meta è collegata).
  const nomeDaMeta = (c) => {
    const sp = D.speseMeta || {};
    for (const g of [0, 90, 30, 7]) { const x = (sp[g] || []).find((r) => r.campagna === c); if (x && x.nome) return x.nome.replace(/^Post di Instagram:\s*/, ''); }
    return '';
  };
  const titoloCampagna = (c) => CAMPAGNE_META[c] || nomeDaMeta(c);

  // Speso (da Meta) e ricavo (acquisti di chi si è iscritto arrivando da quell'inserzione) per campagna.
  function tabellaInserzioni() {
    const sp = D.speseMeta || {};
    const r = {};
    const voce = (c) => (r[c] ??= { campagna: c, visite: 0, speso: null, ricavo: 0, paganti: 0, iscritti: 0 });
    const meta = (c) => /^\d{15,}$/.test(c);
    for (const x of sp[periodo] || []) if (x.speso > 0) voce(x.campagna).speso = x.speso;
    for (const x of (D.campagne && D.campagne[periodo]) || []) if (meta(x.campagna)) voce(x.campagna).visite = x.n;
    for (const x of (D.ricaviCampagne && D.ricaviCampagne[periodo]) || []) if (meta(x.campagna)) { const v = voce(x.campagna); v.ricavo = x.incasso; v.paganti = x.paganti; v.iscritti = x.iscritti; }
    const righe = Object.values(r).sort((a, b) => (b.speso || 0) - (a.speso || 0) || b.visite - a.visite);
    const conSpesa = sp.collegato && !sp.errore;
    const speso = (v) => (conSpesa ? eur.format(v.speso || 0) : '—');
    const tot = righe.reduce((t, v) => ({ speso: t.speso + (v.speso || 0), ricavo: t.ricavo + v.ricavo, paganti: t.paganti + v.paganti, iscritti: t.iscritti + v.iscritti, visite: t.visite + v.visite }), { speso: 0, ricavo: 0, paganti: 0, iscritti: 0, visite: 0 });
    const riga = (nome, v) => '<tr><td>' + nome + '</td><td class="destra">' + nf.format(v.visite) + '</td><td class="destra">' + nf.format(v.iscritti) + '</td><td class="destra">' + nf.format(v.paganti) + '</td><td class="destra">' + speso(v) + '</td><td class="destra">' + eur.format(v.ricavo) + '</td></tr>';
    const avviso = !sp.collegato ? 'Speso: manca la chiave di Meta (segreto META_ADS_TOKEN su Cloudflare). '
      : sp.errore ? 'Speso: Meta non ha risposto, si riprova fra due minuti. ' : '';
    return '<section class="card"><header><h2>Inserzioni Meta: speso e ricavo</h2><span class="nota">' + testoPeriodo() + '</span></header><div class="tabella"><table><thead><tr><th>Inserzione</th><th class="destra" title="Ingressi sul sito dal link dell’inserzione">Visite</th><th class="destra" title="Account creati da chi è arrivato dall’inserzione">Iscritti</th><th class="destra" title="Iscritti dall’inserzione che hanno comprato">Paganti</th><th class="destra" title="Importo speso su Meta nel periodo">Speso</th><th class="destra" title="Acquisti di chi si è iscritto arrivando dall’inserzione">Ricavo</th></tr></thead><tbody>' +
      (righe.length ? prime('inserzioni', righe).map((v) => riga(esc(titoloCampagna(v.campagna) || 'ID ' + v.campagna), v)).join('')
        : '<tr><td colspan="6"><div class="vuoto">Nessuna inserzione nel periodo</div></td></tr>') +
      '</tbody>' + (righe.length > 1 ? '<tfoot>' + riga('Totale', tot) + '</tfoot>' : '') + '</table></div>' + tastoTutte('inserzioni', righe.length, 'Mostra tutte le inserzioni') +
      (avviso ? '<p class="nota" style="padding:0 1.2rem;margin:.6rem 0 0">' + avviso + '</p>' : '') +
      piega('Come si conta', 'Il ricavo conta gli acquisti di chi ha creato l’account dopo essere arrivato dall’inserzione, a partire dal 17 novembre 2026. Chi aveva già un account non è contato.') + '</section>';
  }

  // Percorso d'acquisto per materia (conteggi anonimi dal 02/11/2026) e campagne dei link (utm_campaign).
  function acquisto() {
    const righe = ((D.percorsoAcquisto && D.percorsoAcquisto[periodo]) || []).slice().sort((a, b) => (b.pagine + b.sblocca) - (a.pagine + a.sblocca));
    // le inserzioni di Meta (ID numerico) hanno già le loro visite nella tabella «Inserzioni Meta»
    const camp = ((D.campagne && D.campagne[periodo]) || []).filter((r) => !/^\d{15,}$/.test(r.campagna)).sort((a, b) => b.n - a.n);
    const quota = (x, base) => (base ? ' <span class="nota">' + Math.round((x / base) * 100) + '%</span>' : '');
    $('#vista').innerHTML = tabellaInserzioni() + '<section class="card" style="margin-top:1rem"><header><h2>Percorso d’acquisto</h2><span class="nota">' + testoPeriodo() + ' · dal 2 novembre</span></header><div class="tabella"><table><thead><tr><th>Materia</th><th class="destra" title="Pagine della materia viste (teoria, schede, esercizi)">Pagine</th><th class="destra" title="Persone che hanno cliccato su «Inizia con l’anteprima» (una volta al giorno per browser e materia)">Clic anteprima</th><th class="destra" title="Volte in cui il riquadro di fine anteprima è arrivato sullo schermo">Fine anteprima</th><th class="destra" title="Pagina Sblocca della materia vista">Sblocca</th><th class="destra" title="Tasti «Crea l’account e paga», «Sblocca ora», «Acquista il videocorso» premuti">Tasto</th><th class="destra">Pagati</th></tr></thead><tbody>' +
      (righe.length ? prime('percorso', righe).map((r) => '<tr><td><span style="display:flex;align-items:center;gap:.45rem"><i class="punto" style="background:' + ((M[r.materia] || {}).colore || '#7a8a87') + '"></i>' + esc(breveMateria(r.materia)) + '</span></td><td class="destra">' + nf.format(r.pagine) + '</td><td class="destra">' + nf.format(r.anteprima || 0) + '</td><td class="destra">' + nf.format(r.fine) + '</td><td class="destra">' + nf.format(r.sblocca) + '</td><td class="destra">' + nf.format(r.tasto) + quota(r.tasto, r.sblocca) + '</td><td class="destra"><b>' + nf.format(r.pagati) + '</b>' + quota(r.pagati, r.tasto) + '</td></tr>').join('') :
        '<tr><td colspan="7"><div class="vuoto">Ancora nessun dato: i conteggi partono dal 2 novembre</div></td></tr>') +
      '</tbody></table></div>' + tastoTutte('percorso', righe.length, 'Mostra tutte le materie') + piega('Come si conta', 'Si contano solo i numeri, senza sapere chi. La percentuale accanto a «Tasto» è sul numero di pagine Sblocca viste; quella accanto a «Pagati» sul numero di tasti premuti. Per i videocorsi «Pagine» è la pagina del videocorso.') + '</section>' +
      '<section class="card" style="margin-top:1rem"><header><h2>Link dei post</h2><span class="nota">' + testoPeriodo() + '</span></header><div class="corpo">' +
      barre(prime('link', camp).map((r) => ({ nome: r.campagna, valore: r.n, colore: 'var(--c6)' })), { quota: false, vuoto: 'Nessun ingresso da link con il nome del post nel periodo' }) + tastoTutte('link', camp.length, 'Mostra tutti i link') +
      piega('Come si usa', 'Per sapere quale post porta visite, nel link del carosello aggiungi in fondo <b>?utm_source=ig&amp;utm_campaign=nome-del-post</b> (solo lettere minuscole, numeri e trattini).') + '</div></section>';
  }

  function pannelloPromozioni() {
    const pannello = document.createElement('section');
    pannello.className = 'card';
    pannello.innerHTML =
      '<header><h2>Promozioni via email</h2><button class="bottone" type="button" id="promo-apri" aria-expanded="false" aria-controls="promo-form">Crea promozione</button></header>' +
      '<form class="corpo modulo" id="promo-form" hidden>' +
      '<fieldset class="promo-campi"><div class="azioni promo-scelte">' +
      '<label class="campo">Materia da promuovere<select class="scelta" id="promo-materia" required><option value="">Scegli la materia</option></select></label>' +
      '<label class="campo">Materia già attiva<select class="scelta" id="promo-origine"><option value="">Ultima materia attivata</option></select></label>' +
      '<label class="campo">Sconto (%)<input id="promo-sconto" type="number" min="1" max="99" step="1" required placeholder="20"></label></div>' +
      '<label class="campo">Destinatari<input id="promo-cerca" type="search" placeholder="Cerca per nome o email"></label>' +
      '<p class="nota" style="margin:0">Compaiono gli studenti che hanno confermato di voler ricevere offerte, hanno una materia attiva e possono ancora acquistare quella proposta.</p>' +
      '<div class="promo-lista" id="promo-lista">Scegli la materia da promuovere.</div>' +
      '<div class="scelte" id="promo-scelti"></div>' +
      '<div class="azioni"><button class="bottone" type="submit" id="promo-anteprima">Prepara anteprima</button></div></fieldset>' +
      '<p class="nota" id="promo-esito" role="status" style="margin:0"></p>' +
      '<div id="promo-riepilogo" hidden><div class="azioni promo-scelte">' +
      '<label class="campo">Anteprima per<select class="scelta" id="promo-modello"></select></label>' +
      '<button class="bottone primario" type="button" id="promo-invia">Invia promozione</button></div>' +
      '<p id="promo-oggetto"></p><iframe id="promo-frame" title="Anteprima della promozione" sandbox></iframe></div></form>';
    const campo = (id) => $('#promo-' + id, pannello);
    const form = campo('form'), campi = $('fieldset', form), apri = campo('apri');
    const materia = campo('materia'), origine = campo('origine'), sconto = campo('sconto'), cerca = campo('cerca');
    const lista = campo('lista'), scelte = campo('scelti'), esito = campo('esito'), prepara = campo('anteprima');
    const riepilogo = campo('riepilogo'), modello = campo('modello'), invia = campo('invia');
    const selezionati = new Map();
    let catalogo = false, candidati = [], richiesta = 0, revisione = 0, bozza = null, occupato = false, massimo = 0;
    prepara.disabled = true;

    function invalida() {
      revisione++;
      bozza = null;
      riepilogo.hidden = true;
      esito.textContent = '';
      prepara.disabled = !materia.value || !selezionati.size || occupato;
    }
    function disegnaLista() {
      const filtro = cerca.value.trim().toLocaleLowerCase('it');
      const visibili = candidati.filter((r) => [r.email, r.nome].some((s) => s?.toLocaleLowerCase('it').includes(filtro)));
      lista.innerHTML = visibili.length ? visibili.map((r) =>
        '<label><input type="checkbox" value="' + esc(r.email) + '"' + (selezionati.has(r.email) ? ' checked' : '') + '> ' +
        '<span><b>' + esc(r.nome || r.email) + '</b> <span class="nota">' +
        esc((r.nome ? r.email + ' · ' : '') + r.origine) + '</span></span></label>').join('') :
        (materia.value ? 'Nessun destinatario disponibile.' : 'Scegli la materia da promuovere.');
      scelte.innerHTML = [...selezionati.values()].map((r) =>
        '<button class="filtro" type="button" data-promo-rimuovi="' + esc(r.email) + '" aria-label="Rimuovi ' +
        esc(r.email) + '">' + esc(r.nome || r.email) + ' ×</button>').join('');
      prepara.textContent = selezionati.size ? 'Prepara anteprima (' + selezionati.size + ')' : 'Prepara anteprima';
    }
    async function aggiornaCandidati() {
      const numero = ++richiesta;
      if (origine.value === materia.value) origine.value = '';
      selezionati.clear();
      candidati = [];
      invalida();
      disegnaLista();
      if (!materia.value) return;
      lista.textContent = 'Caricamento destinatari…';
      try {
        const r = await api('email-promo/candidati?' + new URLSearchParams({ materia: materia.value, origine: origine.value }));
        if (numero !== richiesta) return;
        if (!Array.isArray(r.destinatari)) throw new Error(r.errore || 'Dati non disponibili.');
        candidati = r.destinatari;
        disegnaLista();
      } catch (e) { if (numero === richiesta) lista.textContent = e.message === '401' ? 'Accedi alla dashboard.' : e.message; }
    }

    apri.addEventListener('click', async () => {
      form.hidden = !form.hidden;
      apri.setAttribute('aria-expanded', String(!form.hidden));
      if (form.hidden || catalogo) return;
      apri.disabled = true;
      campi.disabled = true;
      esito.textContent = 'Caricamento…';
      try {
        const r = await api('email-promo/catalogo');
        if (!r.disponibile) throw new Error(r.errore || 'Invio delle promozioni o pagamento Stripe non disponibile.');
        const opzioni = r.materie.map((m) => '<option value="' + esc(m.slug) + '">' + esc(m.titolo) + '</option>').join('');
        materia.insertAdjacentHTML('beforeend', opzioni);
        origine.insertAdjacentHTML('beforeend', opzioni);
        massimo = r.massimoDestinatari;
        catalogo = true;
        campi.disabled = false;
        esito.textContent = '';
      } catch (e) { esito.textContent = e.message; }
      finally { apri.disabled = false; }
    });
    materia.addEventListener('change', aggiornaCandidati);
    origine.addEventListener('change', aggiornaCandidati);
    cerca.addEventListener('input', disegnaLista);
    sconto.addEventListener('input', invalida);
    lista.addEventListener('change', (e) => {
      const input = e.target;
      if (!input.matches('input[type=checkbox]')) return;
      if (input.checked && selezionati.size >= massimo) {
        input.checked = false;
        esito.textContent = 'Puoi selezionare fino a ' + massimo + ' destinatari per invio.';
        return;
      }
      if (input.checked) selezionati.set(input.value, candidati.find((r) => r.email === input.value));
      else selezionati.delete(input.value);
      invalida();
      disegnaLista();
      [...lista.querySelectorAll('input')].find((el) => el.value === input.value)?.focus();
    });
    scelte.addEventListener('click', (e) => {
      const b = e.target.closest('[data-promo-rimuovi]');
      if (!b) return;
      selezionati.delete(b.dataset.promoRimuovi);
      invalida();
      disegnaLista();
    });
    function mostraModello() {
      const m = bozza.modelli[Number(modello.value)];
      campo('oggetto').textContent = m.subject;
      campo('frame').srcdoc = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src https://ripetizionidianalisi.com">' + m.html;
    }
    modello.addEventListener('change', mostraModello);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!selezionati.size || occupato) return;
      invalida();
      const versione = revisione;
      occupato = true;
      prepara.disabled = true;
      esito.textContent = 'Preparazione…';
      try {
        const r = await api('email-promo/anteprima', {
          materia: materia.value, origine: origine.value, percentuale: Number(sconto.value), emails: [...selezionati.keys()],
        });
        if (versione !== revisione) return;
        if (!r.token || !r.modelli?.length) throw new Error(r.errore || 'Anteprima non disponibile.');
        bozza = { ...r, materia: materia.selectedOptions[0].text, percentuale: sconto.value };
        modello.innerHTML = r.modelli.map((m, i) =>
          '<option value="' + i + '">' + esc(m.email + ' · ' + m.origine) + '</option>').join('');
        esito.textContent = '';
        riepilogo.hidden = false;
        mostraModello();
        modello.focus();
      } catch (e) { if (versione === revisione) esito.textContent = e.message; }
      finally { occupato = false; prepara.disabled = !materia.value || !selezionati.size; }
    });
    invia.addEventListener('click', async () => {
      const daInviare = bozza;
      if (!daInviare || occupato) return;
      const n = daInviare.modelli.length;
      occupato = true;
      campi.disabled = invia.disabled = true;
      try {
        const ok = await conferma('Inviare la promozione?', daInviare.materia + ' con il ' + daInviare.percentuale + '% di sconto. ' +
          (n === 1 ? 'Destinatario ' + daInviare.modelli[0].email : n + ' destinatari selezionati.') + ' L’offerta dura 7 giorni.', 'Invia');
        if (!ok || !pannello.isConnected) return;
        esito.textContent = 'Invio in corso…';
        const r = await api('email-promo/invia', { token: daInviare.token });
        if (!Number.isInteger(r.inviate)) throw new Error(r.errore || 'Invio non confermato.');
        selezionati.clear();
        invalida();
        disegnaLista();
        esito.textContent = r.inviate === 1 ? '1 promozione inviata.' : r.inviate + ' promozioni inviate.';
        pannello.dispatchEvent(new Event('promozione-inviata', { bubbles: true }));
      } catch (e) { esito.textContent = e.message; }
      finally {
        occupato = false;
        campi.disabled = invia.disabled = false;
        prepara.disabled = !materia.value || !selezionati.size;
      }
    });
    return pannello;
  }

  // Pagine del Worker mostrate dentro la dashboard (/admin/risposte, /admin/instagram): da dentro nascondono titolo e
  // ritorno; l'altezza della cornice segue il contenuto.
  function cornice(indirizzo, titolo, { sistema, fissa } = {}) {
    const f = document.createElement('iframe');
    f.className = 'cornice'; f.title = titolo; f.src = indirizzo;
    f.addEventListener('load', () => {
      try {
        const doc = f.contentDocument, misura = () => { f.style.height = Math.ceil(doc.body.getBoundingClientRect().height) + 'px'; };
        // sessione scaduta: la pagina porta all'accesso, che va aperto a tutta finestra
        if (f.contentWindow.location.pathname !== indirizzo) { location.reload(); return; }
        if (sistema) sistema(doc);
        if (fissa) { f.style.height = 'max(60vh, calc(100vh - 11rem))'; return; }
        misura(); new f.contentWindow.ResizeObserver(misura).observe(doc.body);
      } catch { f.style.height = '80vh'; }
    });
    return f;
  }
  const incornicia = (indirizzo, titolo, opz) => { if (rifai || $('#vista').firstElementChild?.dataset?.di !== indirizzo) { const f = cornice(indirizzo, titolo, opz); f.dataset.di = indirizzo; $('#vista').replaceChildren(f); } };
  const post = () => incornicia('/admin/instagram', 'Post in attesa');
  const risposte = () => incornicia('/admin/risposte', 'Mail degli studenti');
  // Pagine nate come indipendenti (compiti, gruppi, lezioni, codici, benvenuto), ora linguette: via titolo e «← Dashboard»,
  // elenchi lunghi alle prime 10 righe, link che portano altrove aperti a tutta finestra (Google non si apre in una cornice).
  const pagina = (indirizzo, titolo, fissa = false) => incornicia(indirizzo, titolo, { fissa, sistema: (doc) => {
    const ritorno = doc.querySelector('a[href="/admin/sito"]');
    if (ritorno) (ritorno.closest('p') || ritorno).hidden = true;
    const h1 = doc.querySelector('h1'); if (h1) h1.hidden = true;
    doc.querySelectorAll('a[href]:not([target])').forEach((a) => { if (new URL(a.href).pathname !== indirizzo) a.target = '_top'; });
    const stile = doc.createElement('style');
    stile.textContent = '[hidden],.oltre-dieci{display:none!important}body{padding-top:16px!important}.mostra-tutte{margin:12px 0 20px;font:600 15px/1.4 system-ui,sans-serif;background:#fff;color:#2f6f68;border:1px solid #2f6f68;border-radius:999px;padding:8px 18px;cursor:pointer}';
    doc.head.append(stile);
    const elenchi = [...doc.querySelectorAll('tbody')].map((c) => [c, [...c.rows], c.closest('.tab') || c.closest('table')])
      .concat([...doc.querySelectorAll('.elenco')].filter((e) => e.querySelector(':scope > details')).map((e) => [e, [...e.children], e]));
    elenchi.forEach(([, righe, sotto], i) => {
      if (righe.length <= LIMITE) return;
      const chiave = indirizzo + '#' + i, b = doc.createElement('button');
      b.type = 'button'; b.className = 'mostra-tutte';
      const mostra = () => {
        const tutte = aperti.has(chiave);
        righe.forEach((r, n) => r.classList.toggle('oltre-dieci', !tutte && n >= LIMITE));
        b.textContent = tutte ? 'Mostra solo le prime ' + LIMITE : 'Mostra tutte (' + nf.format(righe.length) + ')';
        b.setAttribute('aria-expanded', String(tutte));
      };
      b.addEventListener('click', () => { if (!aperti.delete(chiave)) aperti.add(chiave); mostra(); });
      // un filtro della pagina cerca fra tutte le righe, non solo fra le prime dieci
      doc.querySelectorAll('[data-filtro]').forEach((x) => x.addEventListener('click', () => { aperti.add(chiave); mostra(); }));
      sotto.after(b); mostra();
    });
  } });

  // Email e risposte (27/12/2026, versione C «Tabella» scelta da Carmine): una riga per messaggio con la frequenza da
  // cambiare sul posto; sotto si apre il pannello con Messaggio, Frequenza e Manda ora. Dati da worker/email-ora.mjs.
  const MZ = { d: null, tipo: null, tab: 'messaggio', lingua: 'it', fase: '0', n: '0', legaOra: false, bozze: {}, regole: {},
    quante: {}, gruppo: {}, salta: true, scelta: 'assenza', festa: null, scelti: new Map(), q: '', passo: 0, lotto: null, invia: false, esito: '' };
  async function messaggiApi(azione, corpo) {
    const r = await fetch('/admin/risposte?messaggi=' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo || {}) });
    if (r.status === 401) { mostraLogin(); throw new Error('Accedi alla dashboard.'); }
    const d = await r.json().catch(() => null);
    if (!d) throw new Error('Il sito non ha risposto. Riprova.');
    return d;
  }
  // I dati della dashboard si ricaricano ogni tre minuti: la pagina aperta (e quello che si sta scrivendo) resta com'è.
  function paginaEmail(id, riempi) {
    const corpo = $('#email-corpo');
    if (corpo && corpo.dataset.scheda === id && !rifai) return;
    $('#vista').innerHTML = '<div id="email-corpo" data-scheda="' + id + '"></div>';
    riempi();
  }
  const email = () => paginaEmail('email', messaggi);
  const registro = () => paginaEmail('registro', registroEmail);
  // Mail degli studenti da leggere (31/12/2026, Carmine: «deve avvisarmi con (2) quando ho mail da leggere, così capisco se
  // cliccarci sopra»): numero nel menu, nella linguetta «Risposte» e nel titolo della scheda del browser. Con mail da leggere
  // la voce del menu apre direttamente le risposte. Un controllo al minuto; la pagina delle risposte avvisa subito («posta»).
  // Numero accanto a «Messaggi» = mail più recensioni da leggere; la voce apre la linguetta dove c'è qualcosa di nuovo.
  function segnaNuovi() {
    const scrivi = (el, n) => { if (el) { el.hidden = !n; el.textContent = nf.format(n); el.setAttribute('aria-label', nf.format(n) + ' da leggere'); } };
    scrivi($('#messaggi-nuovi'), postaNuove + recensioniNuove);
    $$('[data-segno="risposte"]').forEach((el) => scrivi(el, postaNuove)); $$('[data-segno="recensioni"]').forEach((el) => scrivi(el, recensioniNuove));
    $('.lato nav [data-area="messaggi"]').setAttribute('href', !postaNuove && recensioniNuove ? '#recensioni' : '#risposte');
  }
  function segnaPosta(n) {
    postaNuove = Number(n) || 0;
    segnaNuovi();
    const quante = nf.format(postaNuove);
    document.title = (postaNuove ? '(' + quante + ') ' : '') + 'Dashboard · Ripetizioni di Analisi';
  }
  async function contaPosta() {
    try {
      const r = await fetch('/admin/risposte?risposta=conta', { method: 'POST' });
      const d = r.ok ? await r.json() : null;
      if (d && Number.isInteger(d.nuove)) segnaPosta(d.nuove);
    } catch { /* si riprova fra un minuto */ }
  }

  // ---------- Innovazione (01/01/2027, worker/innovazione.mjs): decisioni, mappa degli agenti con i fili, conversazioni ----------
  const INN = { sezione: 'idee', letture: 0, bozze: new Map(), d: null, lettura: null, errore: false, aperta: null, filo: null, lavoro: false, tutti: false, idee: 'prese', arch: 'idee', tema: null, chiusi: false };
  async function innApi(azione, corpo) {
    const r = await fetch('/admin/innovazione?azione=' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo || {}) });
    if (r.status === 401) { mostraLogin(); throw new Error(iT('Accedi alla dashboard.','Sign in to the dashboard.')); }
    const d = await r.json().catch(() => null);
    if (!d) throw new Error(iT('Il sito non ha risposto. Riprova.','The site did not respond. Please retry.'));
    if (d.errore || r.ok===false || d.ok===false) throw new Error(d.errore || d.messaggio || iT('Richiesta non riuscita.','Request failed.'));
    return d;
  }
  function segnaInn(n) { const el = $('#innovazione-nuove'); el.hidden = !n; el.textContent = nf.format(n || 0); el.setAttribute('aria-label', nf.format(n || 0) + iT(' da decidere',' decisions pending')); }
  async function contaInn() { try { segnaInn((await innApi('conta')).decidere); } catch { /* si riprova fra un minuto */ } }
  const INN_COL = { OpenAI: 'c1', Marco: 'c1', Sofia: 'c6', Elena: 'c4', Giulia: 'c5', Luca: 'c2', Livia: 'c3', Paolo: 'c5', Dario: 'c2', Bruno: 'c6', Nina: 'c4', Ada: 'c1', Vito: 'c3' };
  const innCol = (n) => 'var(--' + (INN_COL[n] || 'c' + (1 + [...n].reduce((h, c) => h + c.charCodeAt(0), 0) % 6)) + ')';
  const innAv = (n) => '<span class="in-av" style="background:' + innCol(n) + '" aria-hidden="true">' + esc(n[0]) + '</span>';
  const innRuolo = (n) => (INN.d.squadra.find((a) => a.nome === n) || {}).ruolo || '';
  const innChi = (n) => '<div class="in-chi">' + innAv(n) + '<span><b>' + esc(n) + '</b> <span>(' + esc(innRuolo(n)) + ')</span></span></div>';
  const INN_STATI = typeof document !== 'undefined' && document.documentElement?.lang==='en' ? {coda:'Queued',decidere:'Awaiting a decision',approvata:'Approved, awaiting assignment','in-corso':'In progress',online:'Online, checking results',tenuta:'Kept',tolta:'Removed',no:'Rejected',scartata:'Dismissed by team',fatta:'Completed by team'} : { coda: 'In coda', decidere: 'Da decidere', approvata: 'Approvata, in attesa di presa in carico', 'in-corso': 'In lavorazione', online: 'Online, in verifica', tenuta: 'Tenuta', tolta: 'Tolta: non serviva', no: 'Hai detto no', scartata: 'Scartata dalla squadra', fatta: 'Fatta senza chiederti' };
  // Solo testi dell'interfaccia. Le note e le prove conservano la lingua di chi le ha scritte.
  const innEn = typeof document !== 'undefined' && document.documentElement?.lang === 'en';
  const iT = (it, en) => innEn ? en : it;
  const innData = n => !n || !Number.isFinite(new Date(n).getTime()) ? iT('Nessun dato', 'No data') : new Date(n).toLocaleString(iT('it-IT','en-GB'), { timeZone:'Europe/Rome', day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' });
  const innEtichetta = s => innEn ? ({ Completato:'Complete', Parziale:'Partial', Errore:'Error', 'Da collegare':'Not connected', 'In corso':'In progress', 'In attesa':'Pending', 'Da verificare':'Review needed', Bloccato:'Blocked' }[s] || s) : s;
  const innBtn = (attr,label,primary=false) => '<button type="button" class="bottone' + (primary ? ' primario' : '') + '" ' + attr + '>' + esc(label) + '</button>';
  const innInvio = label => '<button type="submit" class="bottone primario">' + esc(label) + '</button>';
  const innCampo = (name,label,n,opts='') => '<label>' + esc(label) + '<input required name="' + name + '" maxlength="' + n + '" ' + opts + '></label>';
  const innOnline = val => {
    try {
      if (!/^https:\/\//i.test(val)) return null;
      const u = new URL(val);
      return u.protocol === 'https:' && !u.username && !u.password ? u : null;
    } catch { return null; }
  };
  const innLink = val => {
    const u = innOnline(val);
    return u ? '<a target="_blank" rel="noopener noreferrer" href="' + esc(u.href) + '">' + esc(u.host) + '</a>' : '';
  };
  const innStato = s => '<b' + (['Errore','Parziale','Da collegare','Bloccato'].includes(s) ? ' class="in-errore"' : '') + '>' + esc(innEtichetta(s || 'In attesa')) + '</b>';
  const innVerifiche = righe => !righe?.length ? '' : '<ul class="in-check">' + righe.map(v=>'<li>' + (v.ok ? '<b>' + iT('Superato','Passed') : '<b class="in-errore">' + iT('Da rivedere','Review')) + '</b> · ' + esc(v.nome) + '</li>').join('') + '</ul>';
  function innBloccoAI(a) {
    if (!a?.configurato) return iT('OpenAI da collegare. Apri i dettagli dei consumi per la configurazione.', 'OpenAI needs a connection. Open usage details for setup.');
    if (a.blocco) return a.blocco;
    if (Number.isFinite(a.limite) && a.usd>=a.limite) return iT('Limite mensile OpenAI raggiunto.', 'OpenAI monthly limit reached.');
    return '';
  }
  function innCrediti(a) {
    if (!a) return '';
    const nD=iT('n.d.','n/a'), lingua=iT('it-IT','en-GB');
    const valido=n=>Number.isFinite(n) && n>=0;
    const numero=(n,cifre=5)=>{
      if (!valido(n)) return nD;
      const formato=v=>v.toLocaleString(lingua,{maximumFractionDigits:cifre});
      return n>0 && n<10**(-cifre) ? '&lt;'+formato(10**(-cifre)) : formato(n);
    };
    const data=s=>{
      const d=new Date(String(s)+'T12:00:00Z');
      return Number.isFinite(d.getTime()) ? d.toLocaleDateString(lingua,{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}) : nD;
    };
    const misura=(nome,valore,unita,pct)=>{
      const quota=valido(pct)?numero(pct)+'%':nD;
      const totale=(valido(valore)?numero(valore,6)+' '+unita:nD)+iT(' su 500 ',' of 500 ')+unita;
      const barra=valido(pct)?'<div class="in-linea" role="meter" aria-label="'+nome+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.min(100,pct)+'" aria-valuetext="'+quota+'"'+(pct>=100?' data-alto':'')+'><span style="width:'+Math.min(100,pct)+'%"></span></div>':'';
      return '<div><div class="in-riparto"><b>'+nome+'</b><strong>'+quota+'</strong></div><div class="nota">'+totale+'</div>'+barra+'</div>';
    };
    const cambio=valido(a.cambio)&&a.cambio>0;
    const stato=innBloccoAI(a), euro=a.usd===0?0:cambio?a.eur:null;
    return '<section class="card in-crediti" aria-label="'+iT('Consumi di OpenAI','OpenAI usage')+'">' +
      '<div class="in-riparto"><b>OpenAI · '+iT('Consumo di Innovazione','Innovation usage')+'</b><span class="nota">'+
      (a.configurato?esc(a.modello):iT('Da collegare','Not connected'))+' · '+data(a.dal)+' – '+data(a.al)+'</span></div>' +
      '<p class="nota">'+iT('Stima del mese civile UTC per questo modulo. Il saldo ufficiale può essere diverso.','Estimate for this module in the UTC calendar month. Official credit balances may differ.')+'</p>' +
      '<div class="in-totali">'+misura(iT('Budget in euro','Euro budget'),euro,'€',a.usd===0?0:valido(euro)?a.percentualeEur:null)+
      misura(iT('Riferimento in dollari','US dollar reference'),a.usd,'$',a.usd===0?0:a.percentualeUsd)+'</div>'+
      (a.incerti>0?'<p class="in-errore">'+iT('Chiamate con consumo da verificare · ','Calls with unconfirmed usage · ')+numero(a.incerti,0)+'</p>':'')+
      (a.configurato&&stato?'<p class="in-errore">'+esc(stato)+'</p>':'')+
      '<details data-conserva="crediti"><summary>'+iT('Dettagli dei consumi','Usage details')+' · '+numero(a.chiamate,0)+(a.chiamate===1?iT(' chiamata',' call'):iT(' chiamate',' calls'))+
      iT(' · limite operativo mensile ',' · monthly spending limit ')+numero(a.limite)+' $</summary><div class="in-info">'+
      '<p>'+iT('Token in ingresso','Input tokens')+' <b>'+numero(a.entrata,0)+'</b>'+iT(' di cui ',' including ')+numero(a.cache,0)+iT(' da cache. Token in uscita ',' cached. Output tokens ')+'<b>'+numero(a.uscita,0)+'</b>.</p>'+
      '<p>'+(cambio?iT('Cambio BCE del ','ECB exchange rate on ')+data(a.dataCambio)+' · 1 € = '+numero(a.cambio,6)+' $':iT('Cambio BCE non disponibile.','ECB exchange rate unavailable.'))+'</p>'+
      '<p>'+iT('Sono inclusi solo gli incarichi OpenAI di Innovazione. Claude, ChatGPT e gli altri progetti restano esclusi. Le soglie da 500 sono riferimenti di confronto.','Only OpenAI tasks in Innovation are counted. Claude, ChatGPT and other projects are excluded. Both 500 figures are references.')+' '+
      '<a href="https://platform.openai.com/settings/organization/billing/overview" target="_blank" rel="noopener noreferrer">'+iT('Verifica i crediti ufficiali','Check official credits')+'</a></p>'+
      (a.configurato?'':'<p>'+iT('Per attivare ','To activate ')+esc(a.modello)+iT(', aggiungi il segreto ',', add the secret ')+'<code>OPENAI_API_KEY</code> '+
      iT('nelle impostazioni del Worker sito-analisi, alla voce Variabili e segreti di Cloudflare. Non inserire mai la chiave qui o in chat.','in the Cloudflare dashboard under the sito-analisi Worker settings, Variables and Secrets. Never enter the key here or in chat.')+'</p>')+
      '</div></details></section>';
  }
  function innComandi(c) {
    const stato = c.sync || {}, ciclo = c.ciclo || {};
    return innCrediti(c.openai) + '<div class="in-guida"><div><p><b>' + iT('Ultimo giro ricevuto','Last round received') + '</b> · ' + esc(innData(c.ultimoGiro)) + '</p><p class="nota">' +
      iT('Analisi','Analysis') + ' · ' + innStato(ciclo.esito) + (ciclo.quando ? ' · ' + esc(innData(ciclo.quando)) : '') + ' &nbsp; / &nbsp; Drive · ' + innStato(stato.esito) + '</p></div>' +
      '<div class="in-azioni">' + innBtn('data-operazione="ciclo"',iT('Analizza ora','Analyse now'),true) + innBtn('data-operazione="sincronizza"',iT('Sincronizza Drive','Sync Drive')) + '</div></div>' +
      innSpesaBreve(INN.d.consumi) + '<div id="in-notifica" class="in-avviso" role="status" aria-live="polite"></div>';
  }
  // Consumi: crediti API (contati dal sito) e giri (token del piano Claude, misurati da ogni giro). Euro solo con il cambio della BCE.
  const innSoldi = (usd,k) => new Intl.NumberFormat(iT('it-IT','en-GB'),{style:'currency',currency:k.cambio?'EUR':'USD'}).format(k.cambio ? usd / k.cambio.usd : usd);
  const innToken = n => n >= 1e6 ? (n / 1e6).toLocaleString(iT('it-IT','en-GB'),{maximumFractionDigits:1}) + iT(' mln',' M') : nf.format(n);
  function innSpesaBreve(k) {
    if (!k) return '';
    const api = k.api ? innSoldi(k.api.oggi.usd,k) + iT(' di crediti API',' of API credits') : iT('crediti API non leggibili','API credits unavailable');
    const giri = k.giri.oggi.n ? innToken(k.giri.oggi.token) + iT(' token nei giri',' tokens in rounds') : iT('giri non ancora misurati','rounds not measured yet');
    return '<button type="button" class="in-spesa" data-sezione="consumi"><b>' + iT('Consumo di oggi · Claude','Used today · Claude') + '</b><span>' + esc(api) + '</span><span>' + esc(giri) + '</span><span class="in-vai">' + iT('Vedi i consumi','See usage') + '</span></button>';
  }
  function innConsumi(k) {
    if (!k) return '<p class="in-descr">' + iT('Consumi non disponibili.','Usage unavailable.') + '</p>';
    const voce = (titolo,valore,nota) => '<div><dt>' + titolo + '</dt><dd><b>' + esc(valore) + '</b><span class="nota">' + esc(nota) + '</span></dd></div>';
    const P = [['oggi',iT('Oggi','Today')],['settimana',iT('Ultimi 7 giorni','Last 7 days')],['mese',iT('Questo mese','This month')]];
    const tabella = (testa,righe) => '<div class="card in-valutazioni"><table><thead><tr>' + testa.map(x=>'<th scope="col">' + x + '</th>').join('') + '</tr></thead><tbody>' + righe.map(r=>'<tr>' + r.map(x=>'<td>' + esc(x) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    const giorno = g => new Date(g + 'T12:00:00Z').toLocaleDateString(iT('it-IT','en-GB'),{day:'numeric',month:'short'});
    const ext = (href,t) => '<a target="_blank" rel="noopener noreferrer" href="' + href + '">' + t + '</a>';
    return '<h2 class="in-tit">' + iT('Crediti API di Claude','Claude API credits') + '</h2><p class="in-descr">' + iT('Risposte sotto le proposte, confronti fra agenti e prototipi. Usano i crediti API del tuo piano. Tetto ','Replies, agent discussions and prototypes. They use the API credits in your plan. Cap ') +
      esc(k.limiti.giorno + iT(' $ al giorno e ',' $ a day and ') + k.limiti.mese + iT(' $ al mese.',' $ a month.')) + '</p>' +
      (k.api ? '<dl class="card in-indici">' + P.map(([id,t])=>voce(t,innSoldi(k.api[id].usd,k),innToken(k.api[id].token) + ' token · ' + nf.format(k.api[id].n) + iT(' chiamate',' calls'))).join('') + '</dl>' +
        (k.api.giorni.length ? tabella([iT('Giorno','Day'),iT('Chiamate','Calls'),'Token',iT('Spesa','Spent')],k.api.giorni.slice(0,10).map(g=>[giorno(g.giorno),nf.format(g.n),innToken(g.token),innSoldi(g.usd,k)])) : '') :
        '<p class="in-descr">' + iT('Il contatore non risponde.','The counter is not responding.') + '</p>') +
      '<h2 class="in-tit">' + iT('Giri della squadra Claude','Claude team rounds') + '</h2><p class="in-descr">' + iT('Consumano la percentuale del tuo piano Claude. L’importo è quanto costerebbero gli stessi token ai prezzi API: non è una spesa in più.','They use your Claude plan allowance. The amount is what the same tokens would cost at API prices, not an extra charge.') + '</p>' +
      (k.giri.elenco.length ? '<dl class="card in-indici">' + P.map(([id,t])=>voce(t,innToken(k.giri[id].token) + ' token',innSoldi(k.giri[id].usd,k) + iT(' ai prezzi API · ',' at API prices · ') + nf.format(k.giri[id].n) + (k.giri[id].n === 1 ? iT(' giro',' round') : iT(' giri',' rounds')))).join('') + '</dl>' +
        tabella([iT('Giro','Round'),'Token',iT('Valore','Value')],k.giri.elenco.slice(0,10).map(g=>[innData(g.quando),innToken(g.token),innSoldi(g.usd,k)])) :
        '<section class="card in-blocco"><p>' + iT('Nessun giro ha ancora misurato i suoi token.','No round has measured its tokens yet.') + '</p></section>') +
      (k.senzaMisura ? '<p class="in-descr">' + iT('Giri degli ultimi 7 giorni senza misura: ','Unmeasured rounds in the last 7 days: ') + nf.format(k.senzaMisura) + '.</p>' : '') +
      '<details class="in-limiti" data-conserva="consumi"><summary>' + iT('Come si conta','How it is counted') + '</summary><ul><li>' + iT('I token comprendono quelli riletti dalla memoria del modello, che costano meno. Nei crediti API sono già ridotti in base al prezzo.','Tokens include those re-read from cache, which cost less. API figures are already weighted by price.') + '</li><li>' +
      iT('Ogni giro si misura poco prima di consegnare: i suoi ultimi passaggi restano fuori.','Each round is measured just before delivery, so its final steps are left out.') + '</li><li>' + iT('La giornata cambia all’una di notte (alle due con l’ora legale), come per i tetti di spesa.','Days follow UTC, like the spending caps.') + '</li><li>' +
      (k.cambio ? iT('Cambio della Banca centrale europea del ','European Central Bank rate of ') + esc(giorno(k.cambio.giorno)) + iT(': 1 € = ',': 1 € = ') + esc(k.cambio.usd.toLocaleString(iT('it-IT','en-GB'),{maximumFractionDigits:4})) + ' $.' : iT('Cambio non ancora letto: gli importi sono in dollari.','Exchange rate not read yet: amounts are in dollars.')) + '</li></ul></details>' +
      '<p class="in-descr">' + iT('Percentuale del piano: ','Plan allowance: ') + ext('https://claude.ai/settings/usage',iT('utilizzo su Claude','Claude usage')) + '. ' + iT('Crediti API rimasti: ','API credits left: ') + ext('https://platform.claude.com/','Claude Console') + '.</p>';
  }
  function innAnalisi(c) {
    const segnali = c.segnali || [], limiti = c.limiti || [];
    const dettaglio = (nome,info) => '<div><b>' + nome + '</b> · ' + innStato(info?.esito) + '<p class="nota">' + esc(innData(info?.quando)) + '</p><p>' + esc(info?.dettaglio) + '</p></div>';
    return '<section class="card in-blocco"><div class="in-colonne">' + dettaglio(iT('Analisi interna','Site analysis'),c.ciclo) + dettaglio('Google Drive',c.sync) + '</div></section>' +
      '<h2 class="in-tit">' + iT('Indicatori del sito','Site metrics') + '</h2>' + (c.datiAl ? '<p class="in-descr">' + iT('Dati al ','Data as of ') + esc(innData(c.datiAl)) + '</p>' : '') +
      (c.indicatori?.length ? '<dl class="card in-indici">' + c.indicatori.map(v=>'<div><dt>' + esc(v.titolo) + '</dt><dd><b>' + esc(String(v.valore ?? '—')) + '</b><span class="nota">' + esc(v.nota) + '</span></dd></div>').join('') + '</dl>' : '<p class="in-descr">' + iT('Nessun indicatore disponibile.','No metrics available.') + '</p>') +
      (limiti.length ? '<details class="in-limiti" data-conserva="limiti" open><summary>' + iT('Come leggere i numeri','How to read these numbers') + '</summary><ul>' + limiti.map(v=>'<li>' + esc(v) + '</li>').join('') + '</ul></details>' : '') +
      '<h2 class="in-tit">' + iT('Spunti dai dati','Ideas from the data') + '</h2><section class="card in-blocco">' +
      (segnali.length ? segnali.map(s=>'<article class="in-segnale">' + innChi(s.agente) + '<h3>' + esc(s.titolo) + '</h3><p>' + esc(s.testo) + '</p>' + innProve(s) + '<div class="in-azioni">' +
        innBtn('data-operazione="studia" data-id="' + esc(s.id) + '"',iT('Metti in coda','Add to queue')) + '</div></article>').join('') :
        '<p>' + iT('Nessun nuovo spunto. Avvia un’analisi per controllare i dati disponibili.','No new ideas. Run an analysis to check the available data.') + '</p>') + '</section>' +
      '<p class="in-descr">' + iT('L’analisi manuale aggiorna i dati e controlla le fonti senza consumare credito IA.','Manual analysis refreshes data and checks sources without using AI credits.') + ' ' + esc(c.budget) + '</p>';
  }
  const innProve = p => {
    const righe = [[iT('Prova','Evidence'),p.prova],[iT('Conti','Costs and benefits'),p.conti],[iT('Obiezione','Objection'),p.obiezione],[iT('Verifica','How to test'),p.verifica]].filter(([,v])=>v);
    return righe.length ? '<dl>' + righe.map(([k,v])=>'<dt>' + k + '</dt><dd>' + innTesto(v) + '</dd>').join('') + '</dl>' : '';
  };
  function innFonti(c) {
    const tipi = [['Concorrenti','Competitors'],['Didattica','Teaching'],['Bandi','Grants'],['Legale','Legal'],['Pubblicità','Advertising']];
    const tipiEn = Object.fromEntries(tipi);
    return '<section class="card in-blocco"><h2>' + iT('Aggiungi una fonte pubblica','Add a public source') + '</h2><p class="in-descr">' +
      iT('Usa un indirizzo HTTPS pubblico, senza credenziali o dati privati. Avvia la lettura dopo averlo salvato.','Use a public HTTPS link without credentials or private data. Check it after saving.') + '</p>' +
      '<form class="in-form2" data-modulo="fonte"><div class="in-due"><label>' + iT('Ambito','Category') + '<select required name="tipo">' + tipi.map(([it,en])=>'<option value="' + it + '">' + iT(it,en) + '</option>').join('') +
      '</select></label>' + innCampo('titolo',iT('Titolo della fonte','Source title'),100,'type="text"') + '</div>' + innCampo('url',iT('Pagina pubblica','Public page'),900,'type="url" placeholder="https://…"') + innInvio(iT('Salva fonte','Save source')) + '</form></section>' +
      '<h2 class="in-tit">' + iT('Fonti salvate','Saved sources') + '</h2><section class="card in-blocco">' +
      (c.fonti?.length ? c.fonti.map(f=>'<article class="in-fonte"><p class="nota">' + esc(iT(f.tipo,tipiEn[f.tipo] || f.tipo)) + ' · ' + esc(innData(f.quando)) + '</p><h3>' + esc(f.titolo) + '</h3>' + innLink(f.url) + '<p>' + esc(f.esito) + '</p>' +
        '<div class="in-azioni">' + innBtn('data-operazione="ricerca" data-id="' + esc(f.id) + '"',iT('Verifica fonte','Check source')) + innBtn('data-operazione="rimuovi-fonte" data-id="' + esc(f.id) + '"',iT('Rimuovi','Remove')) + '</div></article>').join('') :
        '<p>' + iT('Nessuna fonte registrata.','No saved sources.') + '</p>') + '</section>';
  }
  function innValutazioni(c) {
    if (!c.valutazioni?.length) return '';
    const nomi = [iT('Agente','Agent'),iT('Proposte','Ideas'),iT('Approvate','Approved'),iT('Verificate','Checked'),iT('Incarichi','Tasks')];
    return '<h2 class="in-tit" id="in-attivita">' + iT('Attività per agente','Activity by agent') + '</h2><p class="in-descr">' + iT('Scegli un nome per leggere il diario. I conteggi misurano il lavoro registrato.','Select a name to read the log. Counts refer to recorded work.') + '</p>' +
      '<div class="card in-valutazioni" tabindex="0" role="region" aria-labelledby="in-attivita"><table><thead><tr>' + nomi.map(n=>'<th scope="col">' + n + '</th>').join('') + '</tr></thead><tbody>' +
      c.valutazioni.map(v=>'<tr><th scope="row"><button type="button" data-nodo="' + esc(v.nome) + '">' + esc(v.nome) + '</button></th>' +
        [v.idee,v.approvate,v.verificate,v.incarichi].map(n=>'<td>' + nf.format(n || 0) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  }
  function innIncarichi(c, idea) {
    const lista = (c.incarichi || []).filter(t=>!idea || t.proposta === idea);
    if (!lista.length) return '';
    const righe = lista.map(t=>'<article class="in-esito"><p class="nota">' + esc(t.agente) + ' · ' + innStato(t.stato) + ' · ' + esc(innData(t.quando)) + '</p><h3>' + esc(t.titolo) + '</h3><p>' + innTesto(t.esito || '') + '</p>' +
      innVerifiche(t.verifiche) + '<div class="in-azioni">' +
      (!idea && INN.d.proposte.some(p=>p.id === t.proposta) ? innBtn('data-apri="' + esc(t.proposta) + '"',iT('Apri idea','Open idea')) : '') +
      (t.anteprima ? innBtn('data-anteprima="' + esc(t.id) + '"',iT('Apri anteprima','Open preview'),true) : '') + '</div></article>');
    const n = idea ? 3 : 4;
    return '<section class="card in-blocco"><h2 class="in-tit">' + iT('Incarichi e verifiche','Tasks and checks') + '</h2>' + righe.slice(0,n).join('') +
      (righe.length>n ? '<details class="in-apri" data-conserva="incarichi"><summary>' + iT('Altri incarichi','More tasks') + ' · ' + (righe.length-n) + '</summary>' + righe.slice(n).join('') + '</details>' : '') + '</section>';
  }
  function innAssegna(p) {
    const nomi = [...INN.d.squadra].sort((a,b)=>a.nome.localeCompare(b.nome,'it'));
    const ai=INN.d.centro.openai, blocco=innBloccoAI(ai);
    const rapida = (nome,titolo,primario=false) => innBtn('data-rapido="' + nome + '"' + (nome==='OpenAI'?' aria-describedby="in-ai-nota"'+(blocco?' data-bloccato disabled':''):''),titolo,primario);
    return '<section class="card in-blocco"><h2>' + iT('Prova prima di decidere','Try it before deciding') + '</h2><p class="in-descr">' +
      iT('Enrico prepara il prototipo e Nina esegue i controlli disponibili. Queste prove non pubblicano nulla.','Enrico builds a prototype and Nina runs available checks. These tests do not publish anything.') + '</p>' +
      '<div class="in-azioni">' + rapida('Enrico',iT('Crea anteprima','Create preview'),true) + rapida('Nina',iT('Collauda','Run checks')) + (ai?rapida('OpenAI',iT('Chiedi a OpenAI','Ask OpenAI')):'') + '</div>' +
      (ai?'<p class="nota in-modello" id="in-ai-nota">'+(blocco?esc(blocco):esc(ai.modello)+iT(' · Secondo parere su richiesta con consumo di crediti API.',' · On-demand second opinion using API credits.'))+'</p>':'') +
      '<details class="in-apri" data-conserva="assegna"><summary>' + iT('Assegna un incarico','Assign a task') + '</summary>' +
      '<form class="in-form2" data-modulo="incarico"><label>' + iT('Agente','Agent') + '<select name="agente" required>' +
      nomi.map(a=>'<option value="' + esc(a.nome) + '"' + (a.nome==='OpenAI'&&blocco?' disabled':a.nome===p.agente?' selected':'') + '>' + esc(a.nome) + ' · ' + esc(a.ruolo) + '</option>').join('') +
      '</select></label><label>' + iT('Cosa deve fare','What should they do?') + '<textarea name="richiesta" maxlength="750" required rows="3" placeholder="' + iT('Indica la prova o il risultato che ti serve','Describe the test or result you need') + '"></textarea></label>' +
      '<fieldset data-economia' + (p.agente==='Dario' ? '' : ' hidden disabled') + '><legend>' + iT('Punto di pareggio in euro · facoltativo','Break-even in euros · optional') + '</legend><div class="in-due">' +
      [['prezzoNetto','Prezzo netto unitario','Net unit price'],['costoVariabileUnitario','Costo variabile unitario','Variable unit cost'],['costiFissi','Costi fissi','Fixed costs'],['unitaAggiuntive','Unità aggiuntive','Extra units']].map(([k,it,en])=>'<label>' + iT(it,en) + '<input name="' + k + '" type="number" step="' + (k==='unitaAggiuntive'?'1':'0.01') + '" min="0"></label>').join('') + '</div></fieldset>' +
      innInvio(iT('Assegna incarico','Assign task')) + '</form></details></section>';
  }
  function innMisura(p,c) {
    const misure = (c.risultati || []).filter(m=>m.proposta===p.id);
    const puo = ['approvata','in-corso','online'].includes(p.stato);
    if (!puo && !misure.length) return '';
    const pubblicata = p.stato==='online';
    const sito=c.online?.find(x=>x.proposta===p.id);
    const registrata=misure.some(m=>m.quando>=(p.mosso || sito?.quando || 0));
    return '<section class="card in-blocco"><h2 class="in-tit">' + iT('Risultati','Results') + '</h2>' +
      (sito ? '<p class="in-descr">' + iT('Registrata il ','Recorded on ') + esc(innData(sito.quando)) + ' · ' + innLink(sito.url) + '</p>' : '') +
      (pubblicata && !registrata ? '<p class="in-descr">' + iT('Per concludere, registra una misura successiva alla pubblicazione. Se sono disponibili 14 giorni completi prima e dopo, il pannello confronta anche le visualizzazioni della sezione.','Record a post-publication measurement. Section views are compared automatically when 14 complete days are available on both sides.') + '</p>' : '') +
      misure.map(m=>'<article class="in-risultato"><p class="nota">' + esc(innData(m.quando)) + '</p><h3>' + esc(m.indicatore) + '</h3><p>' + iT('Prima','Before') + ' <b>' + esc(String(m.prima)) + '</b> · ' + iT('Dopo','After') + ' <b>' + esc(String(m.dopo)) + '</b></p><p>' + esc(m.nota) + '</p></article>').join('') +
      (puo ? (pubblicata ? '' : '<details class="in-apri" data-conserva="online"><summary>' + iT('Registra modifica già online','Record an already published change') + '</summary><p class="nota">' + iT('Questo passaggio registra solo il link pubblico. Non pubblica la modifica.','This step only records the public link. It does not publish the change.') + '</p>' +
      '<form class="in-form2" data-modulo="stato"><input type="hidden" name="stato" value="online">' + innCampo('url',iT('Indirizzo pubblico','Public URL'),900,'type="url" placeholder="https://…"') + innInvio(iT('Registra link','Record link')) + '</form></details>') +
      '<details class="in-apri" data-conserva="misura"><summary>' + iT('Registra una misura','Record a measurement') + '</summary><form class="in-form2" data-modulo="risultato">' +
      innCampo('indicatore',iT('Indicatore e unità di misura','Metric and unit'),100,'type="text"') +
      '<div class="in-due">' + innCampo('prima',iT('Prima','Before'),80,'type="text"') + innCampo('dopo',iT('Dopo','After'),80,'type="text"') + '</div>' +
      '<label>' + iT('Periodo e fonte dei dati','Time period and data source') + '<textarea name="nota" required rows="2" maxlength="450"></textarea></label>' + innInvio(iT('Salva misura','Save measurement')) + '</form></details>' +
      (pubblicata && registrata ? '<p class="in-descr">' + iT('Registra l’esito della verifica. Il sito resta invariato.','Record the outcome. The website stays unchanged.') + '</p><div class="in-azioni">' +
      innBtn('data-stato="tenuta"',iT('Tenuta','Kept')) + innBtn('data-stato="tolta"',iT('Tolta','Removed')) + '</div>' : '') : '') + '</section>';
  }
  function innEconomia(){
    const gruppo=$('#in [data-economia]');
    if (gruppo) gruppo.disabled=gruppo.hidden=$('#in select[name=agente]')?.value!=='Dario';
  }
  function innovazione() {
    if ($('#in')) {
      if (!INN.lavoro && !$('#in-visore') && !$$('#in textarea,#in input,#in select').some(x=>x.type!=='radio' && x.value!==x.defaultValue && x.tagName!=='SELECT')) caricaInn();
      return;
    }
    INN.aperta = INN.filo = null;
    INN.bozze.clear();
    $('#vista').innerHTML = '<div id="in"><p class="vuoto">' + iT('Caricamento…','Loading…') + '</p></div>';
    $('#in').addEventListener('click', innClic);
    $('#in').addEventListener('submit', innInvia);
    $('#in').addEventListener('change', innEconomia);
    $('#in').addEventListener('keydown', e => {
      if ((e.key==='Enter'||e.key===' ') && e.target.matches('g[data-nodo],g[data-filo]')) { e.preventDefault(); innClic(e); }
    });
    caricaInn();
  }
  async function caricaInn() {
    const turno=++INN.letture, casa=$('#in');
    try {
      const d = await innApi('elenco');
      if (!casa || casa!==$('#in') || turno!==INN.letture || $('#in-visore')) return false;
      INN.d = d;
      segnaInn(d.decidere);
      disegnaInn();
      INN.lettura = new Date();
      INN.errore = false;
      return true;
    } catch (e) {
      if (turno!==INN.letture || casa!==$('#in')) return false;
      INN.errore = true;
      if (casa && !casa.dataset?.pagina) casa.innerHTML = '<p class="vuoto" role="alert">' + esc(e.message) + '</p>';
      return false;
    } finally { if ($('#in')) segnaAggiornato(); }
  }
  // Posti degli agenti nella mappa: chi propone a sinistra (anche gli agenti aggiunti), chi controlla al centro, Ada e Carmine a destra.
  let INN_POSTI = {}, innAlta = 0;
  function innPosti() {
    const prop = INN.d.squadra.filter((a) => !a.controlla), passo = 76;
    INN_POSTI = Object.fromEntries(prop.map((a, i) => [a.nome, [72, 34 + i * passo]]));
    innAlta = 34 + (prop.length - 1) * passo + 52;
    if (INN.d.squadra.some(a=>a.controlla && a.nome==='OpenAI')) { INN_POSTI.OpenAI=[204,550]; innAlta=Math.max(innAlta,602); }
    Object.assign(INN_POSTI, { Bruno: [204, 110], Dario: [204, 262], Nina: [204, 414], Ada: [322, 186], Vito: [322, 440], Carmine: [322, 62] });
  }
  function innFili() {
    const f = {}, ultimo = Date.now();
    for (const s of INN.d.scambi) { const k = [s.da, s.a].sort().join('|'); (f[k] ||= { k, n: 0, da: s.da, a: s.a, fresco: false }).n += 1; f[k].da = s.da; f[k].a = s.a; if (s.quando <= ultimo && ultimo - s.quando < 36e5 * 48) f[k].fresco = true; }
    return Object.values(f);
  }
  function innCurva(da, a) {
    const [x1, y1] = INN_POSTI[da], [x2, y2] = INN_POSTI[a];
    // nella stessa colonna il filo passa di lato, altrimenti attraverserebbe gli altri agenti
    if (x1 === x2) { const v = x1 < 100 ? -1 : 1, g = Math.min(48, 34 + Math.abs(y2 - y1) / 18); return 'M' + x1 + ' ' + y1 + 'C' + (x1 + v * g * 1.3) + ' ' + y1 + ' ' + (x2 + v * g * 1.3) + ' ' + y2 + ' ' + x2 + ' ' + y2; }
    const m = (x1 + x2) / 2; return 'M' + x1 + ' ' + y1 + 'C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2;
  }
  function innMappa() {
    innPosti();
    const attivi = innFili(), base = [], prop = INN.d.squadra.filter((a) => !a.controlla).map((a) => a.nome);
    prop.forEach((n) => base.push([n, 'Bruno'], [n, 'Dario'])); base.push(['Bruno', 'Ada'], ['Dario', 'Ada'], ['Nina', 'Ada'], ['Vito', 'Ada']);
    if (INN_POSTI.OpenAI && !prop.includes('OpenAI')) base.push(['OpenAI','Ada']);
    const decidere = INN.d.proposte.filter((p) => p.stato === 'decidere').length, scelto = (k) => (INN.filo === k ? ' sel' : '');
    const nodo = (n, ruolo) => { const [x, y] = INN_POSTI[n], io = n === 'Carmine';
      return '<g class="in-nodo' + (INN.filo === n ? ' sel' : '') + '"' + (io ? '' : ' data-nodo="' + n + '" role="button" tabindex="0"') + ' aria-label="' + esc(n + ', ' + ruolo) + '"><circle class="area" cx="' + x + '" cy="' + (y + 6) + '" r="30"/><circle class="anello" cx="' + x + '" cy="' + y + '" r="18"/><circle cx="' + x + '" cy="' + y + '" r="15" style="fill:' + (io ? 'var(--ink)' : innCol(n)) + '"/><text x="' + x + '" y="' + (y + 4.5) + '" class="ini">' + (io ? iT('Tu','You') : n[0]) + '</text><text x="' + x + '" y="' + (y + 29) + '" class="nome">' + (io ? 'Carmine' : n) + '</text>' + (io ? '' : '<text x="' + x + '" y="' + (y + 42) + '" class="ruolo">(' + esc(ruolo) + ')</text>') + '</g>'; };
    return '<svg class="in-mappa" viewBox="0 0 380 ' + innAlta + '" role="group" aria-label="Mappa degli scambi fra gli agenti">' +
      base.map(([a, b]) => '<path class="traccia" d="' + innCurva(a, b) + '"/>').join('') +
      '<path class="' + (decidere ? 'attivo verso-te' : 'traccia') + '" style="stroke:var(--acc)" d="' + innCurva('Ada', 'Carmine') + '"/>' +
      attivi.map((f, i) => { const d = innCurva(f.da, f.a); return '<g class="in-filo' + scelto(f.k) + '" data-filo="' + f.k + '" role="button" tabindex="0" aria-label="Scambi fra ' + f.da + ' e ' + f.a + ': ' + f.n + '"><path class="presa" d="' + d + '"/><path class="attivo" style="stroke:' + innCol(f.da) + ';stroke-width:' + Math.min(3.6, 1.3 + f.n * 0.4) + '" d="' + d + '"/>' +
        (f.fresco ? '<circle class="corre" r="3.4" style="fill:' + innCol(f.da) + '"><animateMotion dur="' + (3.2 + (i % 4) * 0.7) + 's" begin="-' + (i * 0.83).toFixed(2) + 's" repeatCount="indefinite" path="' + d + '"/></circle>' : '') + '</g>'; }).join('') +
      INN.d.squadra.map((a) => nodo(a.nome, a.ruolo)).join('') + nodo('Carmine', 'le tue decisioni') + '</svg>';
  }
  const innGiorno = (t) => new Date(t).toLocaleDateString(iT('it-IT','en-GB'), { year:'numeric', weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/Rome' });
  function innLato() { // accanto alla mappa: tutti gli scambi, quelli di un filo oppure il lavoro di un agente
    const k = INN.filo, d = INN.d, due = k && k.includes('|') ? k.split('|') : null, titoli = Object.fromEntries(d.proposte.map((p) => [p.id, p.titolo]));
    const s = d.scambi.filter((x) => !k || (due ? due.includes(x.da) && due.includes(x.a) : x.da === k || x.a === k)).slice(-40).reverse(), visti = INN.tutti || k ? s : s.slice(0, 6);
    let t = '<header><h2>' + (due ? esc(due.join(iT(' e ',' and '))) : k ? esc(k) + ' <span class="nota">' + esc(innRuolo(k)) + '</span>' : iT('Che cosa si sono detti','Team discussion')) + '</h2>' + (k ? '<button type="button" class="bottone" data-tutti>' + iT('Mostra tutti','Show all') + '</button>' : '') + '</header><div class="corpo">';
    if (k && !due) {
      const a = d.squadra.find((x) => x.nome === k) || {}, sue = d.proposte.filter((p) => p.agente === k), diario = d.lavoro.filter((l) => l.agente === k), ora = diario[0]?.adesso ? diario[0] : null;
      const mano = sue.filter((p) => ['approvata', 'in-corso', 'online'].includes(p.stato));
      t += '<p class="in-compito">' + esc(a.compito) + '</p><ul class="in-fa">' + (a.fa || []).map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul><p class="nota">' + iT('Frequenza prevista · ','Planned frequency · ') + esc(a.quando || iT('ogni giro','each round')) + (k==='OpenAI'?' · '+esc(d.centro?.openai?.modello||'OpenAI'):d.modello?' · Claude '+esc(d.modello):'') + '</p>' +
        '<div class="in-adesso"><h3>' + iT('Ultima attività registrata','Last recorded activity') + '</h3><p>' + (ora ? esc(ora.adesso) + ' <span class="nota"> · ' + innData(ora.quando) + '</span>' : diario.length ? iT('Ultimo resoconto · ','Last entry · ') + innData(diario[0].quando) : iT('Nessuna attività registrata.','No recorded activity.')) + '</p>' + (mano.length ? '<p>' + iT('Idee aperte · ','Open ideas · ') + mano.map((p) => esc(p.titolo)).join(', ') + '</p>' : '') + '</div>' +
        '<h3>' + iT('Le sue idee','Ideas') + '</h3>' + (sue.length ? sue.map(innRiga).join('') : '<p class="nota">' + iT('Nessuna idea finora.','No ideas yet.') + '</p>') +
        '<h3>' + iT('Che cosa ha fatto','Work log') + '</h3>' + (diario.some((l) => l.fatto) ? '<ol class="in-diario">' + diario.filter((l) => l.fatto).slice(0, 30).map(innDiario).join('') + '</ol>' : '<p class="nota">' + iT('Il suo lavoro compare qui dal primo giro.','No work recorded yet.') + '</p>') + '<h3>' + iT('Con chi ha parlato','Conversations') + '</h3>';
    }
    return t + (s.length ? '<ol class="in-scambi">' + visti.map((x) => '<li>' + innAv(x.da) + '<div><p class="in-rotta"><b>' + esc(x.da) + '</b> a ' + esc(x.a) + ' <time>' + innGiorno(x.quando) + '</time></p><p>' + esc(x.testo) + '</p>' + (titoli[x.proposta] ? '<button type="button" class="in-rif" data-apri="' + esc(x.proposta) + '">' + esc(titoli[x.proposta]) + '</button>' : '') + '</div></li>').join('') + '</ol>' + (visti.length < s.length ? '<button type="button" class="bottone in-piu" data-piu>' + iT('Mostra gli altri ','Show more · ') + (s.length - visti.length) + '</button>' : '')
      : '<p class="vuoto">' + (k ? iT('Nessuno scambio finora.','No exchanges yet.') : iT('Gli scambi compaiono dal primo giro.','No exchanges recorded yet.')) + '</p>') + '</div>';
  }
  const innDiario = (l) => '<li><time>' + innGiorno(l.quando) + '</time><p>' + esc(l.fatto) + '</p>' + (l.risultato ? '<p class="in-ris">' + iT('Risultato · ','Outcome · ') + esc(l.risultato) + '</p>' : '') + '</li>';
  // Memoria comune: i temi scritti da Carmine, con gli appunti degli agenti, e quello che la squadra ha imparato
  function innMemoria() {
    const d = INN.d, aperti = d.temi.filter((t) => !t.chiuso), chiusi = d.temi.filter((t) => t.chiuso), sapere = d.memoria.filter((m) => !m.tema).slice(-40).reverse();
    const nota = (m) => '<li>' + (m.chi === 'Carmine' ? '<span class="in-av" style="background:var(--ink);color:var(--pannello)" aria-hidden="true">' + iT('Tu','You') + '</span>' : innAv(m.chi)) + '<div><p class="in-rotta"><b>' + (m.chi === 'Carmine' ? iT('Tu','You') : esc(m.chi) + '</b> (' + esc(innRuolo(m.chi)) + ')<b>') + '</b> <time>' + innGiorno(m.quando) + '</time></p><p>' + esc(m.testo) + '</p></div></li>';
    const tema = (t) => { const note = d.memoria.filter((m) => m.tema === t.id), prop = d.proposte.filter((p) => p.tema === t.id), loro = note.filter((m) => m.chi !== 'Carmine').length;
      const stato = t.chiuso ? iT('Chiuso','Closed') : prop.some((p) => p.stato === 'decidere') ? iT('C’è una proposta da decidere','A decision is pending') : prop.length ? INN_STATI[prop[0].stato] : loro ? iT('In studio','Under review') : iT('In attesa di una proposta','Awaiting proposal');
      return '<details class="in-tema" data-tema="' + t.id + '"' + (INN.tema === t.id ? ' open' : '') + '><summary><b>' + esc(t.parola) + '</b><small>' + esc(stato) + (loro ? ' · ' + nf.format(loro) + (loro === 1 ? iT(' appunto',' note') : iT(' appunti',' notes')) : '') + '</small></summary><div>' +
        (prop.length ? '<div>' + prop.map(innRiga).join('') + '</div>' : '') + (note.length ? '<ol class="in-scambi">' + note.map(nota).join('') + '</ol>' : '') +
        (t.chiuso ? '<div class="in-tasti"><button type="button" class="bottone" data-riapri-tema>' + iT('Riapri il tema','Reopen topic') + '</button></div>'
          : '<label>' + iT('Aggiungi una precisazione','Add a note') + '<textarea rows="2" maxlength="900"></textarea></label><div class="in-tasti"><button type="button" class="bottone primario" data-nota-tema>' + iT('Salva','Save') + '</button><button type="button" class="bottone" data-chiudi-tema>' + iT('Chiudi il tema','Close topic') + '</button>' + (d.centro ? innBtn('data-operazione="proponi" data-id="' + esc(t.id) + '"',iT('Prepara proposta','Draft proposal')) : '') + '</div>') + '</div></details>'; };
    const pr = d.profilo || {};
    return '<section class="card in-mem">' + (pr.obiettivo ? '<div class="in-adesso in-obiettivo"><h3>' + iT('Obiettivo di tutti','Team goal') + '</h3><p>' + esc(pr.obiettivo) + '</p></div>' : '') + '<form id="in-nuovo-tema"><label for="in-parola">' + iT('Un tema da approfondire','A topic to investigate') + '</label><div class="in-tasti"><input type="text" id="in-parola" maxlength="120" placeholder="' + iT('Per esempio, la ricerca da telefono','For example, searching on mobile') + '"><button type="submit" class="bottone primario">' + iT('Aggiungi','Add') + '</button></div><p class="nota">' + iT('Salva un tema e aprilo per chiedere una proposta.','Save a topic and open it to request a proposal.') + '</p></form>' +
      aperti.map(tema).join('') + (chiusi.length ? '<details class="in-tema"' + (INN.chiusi ? ' open' : '') + ' data-tema-chiusi><summary><b>' + iT('Temi chiusi','Closed topics') + '</b><small>' + nf.format(chiusi.length) + '</small></summary><div>' + chiusi.map(tema).join('') + '</div></details>' : '') +
      '<details class="in-tema" data-tema="profilo"' + (INN.tema === 'profilo' ? ' open' : '') + '><summary><b>' + iT('Che cosa sa di te la squadra','Your team profile') + '</b><small>' + iT('Puoi correggerlo','Editable') + '</small></summary><div><label>' + iT('Obiettivo','Goal') + '<textarea rows="4" maxlength="1500" id="in-obiettivo">' + esc(pr.obiettivo || '') + '</textarea></label><label>' + iT('Gusti, scelte e cose scartate','Preferences, decisions and rejected ideas') + '<textarea rows="16" maxlength="16000" id="in-gusti">' + esc(pr.gusti || '') + '</textarea></label><div class="in-tasti"><button type="button" class="bottone primario" data-salva-profilo>' + iT('Salva','Save') + '</button></div></div></details>' +
      (sapere.length ? '<details class="in-tema" data-tema="sapere"' + (INN.tema === 'sapere' ? ' open' : '') + '><summary><b>' + iT('Che cosa ha imparato la squadra','What the team learned') + '</b><small>' + nf.format(sapere.length) + (sapere.length === 1 ? iT(' appunto',' note') : iT(' appunti',' notes')) + '</small></summary><div><ol class="in-scambi">' + sapere.map(nota).join('') + '</ol></div></details>' : '') + '</section>';
  }
  async function innTema(corpo, fatto, b, azione) {
    innOccupato(true);
    try {
      await innApi(azione || 'tema', corpo);
      if (corpo.parola) $('#in-parola').value='';
      if (corpo.testo) $('textarea',b.closest('[data-tema]')).value='';
      if (azione==='profilo') for (const k of ['#in-gusti','#in-obiettivo']) $(k).defaultValue=$(k).value;
      const letto=await caricaInn();
      innNotifica(letto?fatto:fatto + iT(' · Ricarica la pagina',' · Reload the page'),!letto);
    } catch (er) { innNotifica(er.message,true); } finally { innOccupato(false); }
  }
  // Archivio: idee prese in considerazione e non, e lavoro svolto giro per giro
  const INN_NO = ['no', 'scartata', 'tolta'];
  function innArchivio() {
    const d = INN.d, no = d.proposte.filter((p) => INN_NO.includes(p.stato)), si = d.proposte.filter((p) => !INN_NO.includes(p.stato)), idee = INN.idee === 'prese' ? si : no, fatti = d.lavoro.filter((l) => l.fatto);
    const tasto = (k, v, t) => '<button type="button" data-' + k + '="' + v + '" aria-pressed="' + (INN[k] === v) + '">' + t + '</button>';
    let t = '<div class="linguette" role="group" aria-label="Archivio">' + tasto('arch', 'idee', iT('Idee · ','Ideas · ') + nf.format(d.proposte.length)) + tasto('arch', 'lavoro', iT('Lavoro svolto · ','Work log · ') + nf.format(fatti.length)) + '</div>';
    if (INN.arch === 'idee') {
      t += '<div class="segmenti in-seg" role="group" aria-label="Quali idee">' + tasto('idee', 'prese', iT('Prese in considerazione · ','Considered · ') + nf.format(si.length)) + tasto('idee', 'no', iT('Non prese · ','Dismissed · ') + nf.format(no.length)) + '</div>' +
        '<section class="card in-altre">' + (idee.length ? idee.map(innRiga).join('') : '<p class="vuoto">' + iT('Nessuna idea qui.','No ideas here.') + '</p>') + '</section>';
      return t;
    }
    const giorni = [...new Set([...fatti, ...d.giri].sort((a,b) => b.quando - a.quando).map((l) => innGiorno(l.quando)))];
    return t + (giorni.length ? giorni.map((g) => { const s = d.giri.filter((x) => innGiorno(x.quando) === g).map((x) => x.sintesi).join(' ');
      return '<section class="card in-giorno"><header><h2>' + esc(g) + '</h2></header><div class="corpo">' + (s ? '<p class="in-compito">' + esc(s) + '</p>' : '') + '<ol class="in-scambi">' + fatti.filter((l) => innGiorno(l.quando) === g).map((l) => '<li>' + innAv(l.agente) + '<div><p class="in-rotta"><b>' + esc(l.agente) + '</b> (' + esc(innRuolo(l.agente)) + ')</p><p>' + esc(l.fatto) + '</p>' + (l.risultato ? '<p class="in-ris">' + iT('Risultato · ','Outcome · ') + esc(l.risultato) + '</p>' : '') + '</div></li>').join('') + '</ol></div></section>'; }).join('')
      : '<section class="card"><p class="vuoto">' + iT('Il lavoro degli agenti si raccoglie qui dal primo giro.','No work recorded yet.') + '</p></section>');
  }
  const innRiga = (p) => '<button type="button" class="in-riga" data-apri="' + esc(p.id) + '">' + innAv(p.agente) + '<span>' + esc(p.titolo) + '<small>' + esc(INN_STATI[p.stato] || p.stato) + (p.scelta ? ': ' + esc(p.scelta) : '') + (p.motivo ? '. ' + esc(p.motivo) : '') + '</small></span></button>';
  function innHome(d) {
    const c=d.centro, dec=d.proposte.filter(p=>p.stato==='decidere');
    const elenco=(stat,label) => {
      const idee=d.proposte.filter(p=>stat.includes(p.stato));
      if (!idee.length) return '';
      return '<h2 class="in-tit">' + label + ' · ' + idee.length + '</h2><section class="card in-altre">' + idee.slice(0,10).map(innRiga).join('') +
        (idee.length>10 ? '<details class="in-apri" data-conserva="' + stat[0] + '"><summary>' + iT('Mostra altre idee','Show more ideas') + ' · ' + (idee.length-10) + '</summary>' + idee.slice(10).map(innRiga).join('') + '</details>' : '') + '</section>';
    };
    const consigli=(c?.priorita || []).slice(0,3);
    const priorita=consigli.length?'<section class="card in-blocco"><h2 class="in-tit">' + iT('Le priorità di Ada','Ada’s priorities') + '</h2>' + consigli.map(v=>'<button type="button" class="in-riga" data-apri="' + esc(v.id) + '">' + innAv(v.agente) + '<span>' + esc(v.titolo) + '<small>' + esc(v.motivo) + '</small></span></button>').join('') + '</section>':'';
    return '<h2 class="in-tit">' + iT('Da decidere','Awaiting your decision') + '</h2>' +
      (dec.length ? '<div class="in-dec">' + dec.map(p=>'<section class="card in-prop">' + innChi(p.agente) + '<h3>' + esc(p.titolo) + '</h3><p>' + esc(p.testo) + '</p>' + innBtn('data-apri="' + esc(p.id) + '"',iT('Apri e decidi','Review idea'),true) + '</section>').join('') + '</div>' :
        '<section class="card in-blocco"><p>' + iT('Nessuna decisione in attesa.','No pending decisions.') + '</p>' +
        (c?.segnali?.length ? '<div class="in-azioni">' + innBtn('data-salta="analisi"',iT('Esamina gli spunti','Review suggestions') + ' · ' + c.segnali.length) + '</div>' : '') + '</section>') +
      '<div style="margin-top:1rem">' + priorita + '</div>' + elenco(['approvata','in-corso','online'],iT('Da seguire','In progress')) + elenco(['coda'],iT('In coda','Queued')) +
      (c ? '<div style="margin-top:1rem">' + innIncarichi(c) + '</div>' : '');
  }
  function innSquadra(d) {
    return '<h2 class="in-tit">' + iT('L’ufficio','Team map') + '</h2><p class="in-descr">' +
      iT('Seleziona un agente o un collegamento. I punti in movimento indicano scambi registrati nelle ultime 48 ore.', 'Select an agent or a link. Moving dots mark exchanges recorded in the last 48 hours.') + '</p>' +
      '<div class="in-ufficio"><section class="card in-quadro">' + innMappa() + '</section><section class="card in-lato" id="in-lato" tabindex="-1">' + innLato() + '</section></div>' + (d.centro ? innValutazioni(d.centro) : '');
  }
  function innPannello(d) {
    const c=d.centro;
    const memoria=()=>'<h2 class="in-tit">' + iT('Memoria della squadra','Team memory') + '</h2><div id="in-memoria">' + innMemoria() + '</div>';
    const archivio=()=>'<h2 class="in-tit">' + iT('Archivio','Archive') + '</h2><div id="in-arch">' + innArchivio() + '</div>';
    if (!c) return innHome(d) + innSquadra(d) + memoria() + archivio();
    const pagine=[
      ['idee',iT('Idee','Ideas'),()=>innHome(d),d.decidere],
      ['analisi',iT('Analisi','Analysis'),()=>innAnalisi(c),c.segnali?.length],
      ['fonti',iT('Fonti','Sources'),()=>innFonti(c)],
      ['squadra',iT('Squadra','Team'),()=>innSquadra(d)],
      ['memoria',iT('Memoria','Memory'),memoria],
      ['consumi',iT('Consumi','Usage'),()=>innConsumi(d.consumi)],
      ['archivio',iT('Archivio','Archive'),archivio],
    ];
    const corrente = pagine.find(([id])=>id===INN.sezione) || pagine[0];
    return innComandi(c) + '<div class="in-pagine" role="group" aria-label="' + iT('Sezioni Innovazione','Innovation sections') + '">' +
      pagine.map(([id,nome,,n])=>'<button type="button" aria-pressed="' + (corrente[0]===id) + '" data-sezione="' + id + '">' + nome + (n ? '<small>' + nf.format(n) + '</small>' : '') + '</button>').join('') +
      '</div><div id="in-pannello">' + corrente[2]() + '</div>';
  }
  function innNotifica(testo,errore=false) {
    const n=$('#in-notifica');
    if (!n) { if (testo) avviso(testo); return; }
    n.textContent=testo;
    n.classList.toggle('in-errore',errore);
    if (testo && n.getBoundingClientRect?.().bottom < 0) avviso(testo);
  }
  function innOccupato(stato) {
    INN.lavoro=stato;
    $('#in')?.setAttribute?.('aria-busy',String(stato));
    $$('#in button,#in input,#in textarea,#in select').forEach(el=>{el.disabled=stato || el.hasAttribute('data-bloccato');});
  }
  // Le bozze restano in memoria solo finché la sezione è aperta. Mai nel browser persistente.
  function innSalvaBozze() {
    const app = $('#in');
    if (!app || app.dataset?.pagina===undefined) return;
    const key=app.dataset.pagina;
    const valori={};
    for (const x of $$('#in textarea,#in input:not([type=hidden]),#in select')) {
      if (x.type==='radio' && !x.checked) continue;
      const valore=x.type==='radio' ? x.value : x.tagName==='SELECT' ? (x.selectedOptions[0]?.defaultSelected ? undefined : x.value) : x.value!==x.defaultValue ? x.value : undefined;
      if (valore===undefined) continue;
      const id=x.id || (x.closest('[data-tema]')?.dataset.tema || x.closest('[data-modulo]')?.dataset.modulo || '') + '/' + x.name;
      valori[id]=valore;
    }
    const aperti=Object.fromEntries($$('#in details[data-conserva]').map(x=>[x.dataset.conserva,x.open]));
    INN.bozze.set(key,{valori,aperti});
  }
  function disegnaInn() {
    const d=INN.d, casa=$('#in');
    if (!casa) return;
    innSalvaBozze();
    const p=d.proposte.find(x=>x.id===INN.aperta);
    if (!p) INN.aperta=null;
    casa.innerHTML=p ? innScheda(p) : innPannello(d);
    if (!casa.dataset) return;
    const key=casa.dataset.pagina=p ? 'p/'+p.id : 's/'+INN.sezione;
    const bozza=INN.bozze.get(key);
    if (!bozza) return;
    for (const x of $$('#in textarea,#in input:not([type=hidden]),#in select')) {
      const id=x.id || (x.closest('[data-tema]')?.dataset.tema || x.closest('[data-modulo]')?.dataset.modulo || '') + '/' + x.name;
      if (!Object.hasOwn(bozza.valori,id)) continue;
      if (x.type==='radio') x.checked=x.value===bozza.valori[id];
      else x.value=bozza.valori[id];
    }
    innEconomia();
    for (const x of $$('#in details[data-conserva]')) if(Object.hasOwn(bozza.aperti,x.dataset.conserva)) x.open=bozza.aperti[x.dataset.conserva];
  }
  async function innOperazione(azione,corpo,form) {
    if (INN.lavoro) return;
    const openai=azione==='incarico' && corpo.agente==='OpenAI';
    if(openai) {
      const motivo=innBloccoAI(INN.d?.centro?.openai);
      if (motivo) { innNotifica(motivo,true);return; }
    }
    if (corpo.url && !innOnline(corpo.url)) { innNotifica(iT('Inserisci un link pubblico HTTPS.','Enter a public HTTPS link.'),true); return; }
    if (azione==='rimuovi-fonte' && !await conferma(iT('Rimuovere la fonte?','Remove this source?'),iT('La fonte verrà rimossa dall’elenco.','The source will be removed from this list.'),iT('Rimuovi','Remove'))) return;
    if (azione==='stato' && ['tenuta','tolta'].includes(corpo.stato) && !await conferma(iT('Chiudere la verifica?','Close the review?'),iT('Salvi solo l’esito. Il sito resta invariato.','Only the result will be recorded. The site stays unchanged.'),innEtichetta(INN_STATI[corpo.stato]))) return;
    innOccupato(true);
    innNotifica(iT('Operazione in corso…','Working…'));
    try {
      const r=await innApi(azione,corpo);
      if (!r.ok) throw Error(r.messaggio || iT('Operazione non confermata.','Operation not confirmed.'));
      form?.reset();
      if (azione==='studia'||azione==='proponi') INN.sezione='idee';
      if (azione==='ciclo') INN.sezione='analisi';
      const aggiornato=await caricaInn();
      const messaggio=azione==='incarico' && r.stato ? iT('Incarico · ','Task · ') + innEtichetta(r.stato) : r.messaggio || iT('Operazione completata.','Done.');
      if (aggiornato) {
        innNotifica(messaggio);
        if (azione==='incarico') $('#in-incarichi .in-esito')?.scrollIntoView?.({block:'nearest'});
      } else innNotifica(messaggio + iT(' La nuova lettura è fallita. Aggiorna i dati.',' The refresh failed. Reload the data.'),true);
    } catch (e) {
      // Una risposta incompleta può aver comunque consumato token. Non reinviare.
      if(openai) await caricaInn();
      innNotifica(e.message,true);
    } finally { innOccupato(false); }
  }
  function innInvia(e) {
    const form=e.target.closest('form[data-modulo]');
    if (!form) return;
    e.preventDefault();
    const azione=form.dataset.modulo, corpo=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,String(v).trim()]));
    if (azione!=='fonte') corpo.id=INN.aperta;
    if (azione==='incarico') {
      const campi=['prezzoNetto','costoVariabileUnitario','costiFissi','unitaAggiuntive'];
      const compilati=campi.filter(k=>corpo[k]!==undefined && corpo[k]!=='');
      if(corpo.agente==='Dario' && compilati.length) {
        if(campi.slice(0,3).some(k=>!compilati.includes(k))) {innNotifica(iT('Indica prezzo, costo unitario e costi fissi.','Provide price, unit cost and fixed costs.'),true);return;}
        corpo.economia={valuta:'EUR',...Object.fromEntries(compilati.map(k=>[k,Number(corpo[k])]))};
      }
      for(const k of campi) delete corpo[k];
    }
    innOperazione(azione,corpo,form);
  }
  // L'artefatto locale gira in un documento isolato senza rete, accesso al genitore o moduli.
  async function innMostra(id) {
    if (INN.lavoro || $('#in-visore') || !INN.d?.centro?.incarichi?.some(t=>t.id===id && t.anteprima)) return;
    innOccupato(true);
    try {
      const a=await innApi('artefatto',{id});
      if (!$('#in')) return;
      if (!a.html || typeof a.html!=='string') throw Error(iT('Anteprima non disponibile.','Preview unavailable.'));
      const dialog=document.createElement('dialog');
      dialog.id='in-visore';dialog.className='in-visore';dialog.setAttribute('aria-labelledby','in-visore-titolo');
      const screen=matchMedia('(max-width: 720px)').matches ? 'telefono' : 'computer';
      dialog.innerHTML='<header><h2 id="in-visore-titolo">' + iT('Prototipo isolato','Isolated prototype') + '</h2>' +
        '<div class="segmenti" role="group" aria-label="' + iT('Dimensione','Size') + '">' +
        '<button type="button" data-formato="telefono">' + iT('Telefono','Phone') + '</button><button type="button" data-formato="computer">' + iT('Computer','Desktop') + '</button></div>' +
        (a.sorgente ? innBtn('data-scarica',iT('Scarica codice','Download code')) : '') + innBtn('data-chiudi autofocus',iT('Chiudi','Close')) +
        '</header><div class="in-postazione">' + ['telefono','computer'].map((k,i)=>'<div class="in-tela" data-schermo="' + k + '"><iframe data-schermo="' + k + '" sandbox="allow-scripts" referrerpolicy="no-referrer" title="' + (i?iT('Anteprima al computer','Desktop preview'):iT('Anteprima al telefono','Phone preview')) + '"></iframe></div>').join('') + '</div>' +
        '<footer><div id="in-layout" role="status" class="in-azioni"><b>' + iT('Controlli di Nina','Nina’s checks') + '</b><span data-layout="390">390 px …</span><span data-layout="1280">1280 px …</span></div><p class="nota">' + iT('Prova locale. Nessuna modifica al sito.','Local preview. No change to the website.') + '</p>' + innVerifiche(a.verifiche) + '</footer>';
      document.body.appendChild(dialog);
      const formato=k=>{
        $('.in-postazione',dialog).dataset.schermo=k;
        for (const f of $$('iframe',dialog)) {
          const attivo=f.dataset.schermo===k;
          f.setAttribute('aria-hidden',String(!attivo));f.tabIndex=attivo?0:-1;f.inert=!attivo;
        }
        $$('[data-formato]',dialog).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.formato===k)));
      };
      formato(screen);
      const finestre=$$('iframe',dialog), risultati=new Map();
      const messaggio=event=>{
        const i=finestre.findIndex(f=>f.contentWindow && f.contentWindow===event.source);
        if (i<0 || event.data?.tipo!=='inn-verifica' || !id || !dialog.open) return;
        const {larghezza,overflow,azioni,corpo}=event.data;
        if(larghezza!==[390,1280][i] || typeof overflow!=='boolean' ||
           ![azioni,corpo].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=10000000)) return;
        const firma=JSON.stringify([overflow,azioni,corpo]);
        if(risultati.get(larghezza)===firma) return;
        risultati.set(larghezza,firma);
        const nodo=$('[data-layout="'+larghezza+'"]',dialog);
        nodo.classList.toggle('in-errore',overflow || corpo<=40 || !azioni);
        nodo.textContent=larghezza+' px · '+(corpo<=40 || !azioni ? iT('Contenuto incompleto','Incomplete content') : overflow ? iT('Contenuto fuori schermo','Content overflows') : iT('Larghezza corretta','Fits viewport'))+' · '+azioni+iT(' controlli',' controls');
        innApi('layout',{id,larghezza,overflow,azioni,corpo}).catch(()=>{
          if(risultati.get(larghezza)===firma) {
            risultati.delete(larghezza);
            nodo.textContent+=iT(' · Salvataggio fallito',' · Save failed');
          }
        });
      };
      const posto=$('.in-postazione',dialog);
      // Mantiene le misure del contenuto anche su schermi più stretti.
      const ridimensiona=()=>{
        if (!dialog.open || !posto.clientWidth) return;
        const larghezza=posto.clientWidth-24;
        finestre.forEach((f,i)=>{
          const scala=Math.min(1,Math.max(i===0 ? .68 : .53,larghezza/[390,1280][i]));
          f.style.transform='scale('+scala+')';
          const h=Math.max(560,Math.round((posto.clientHeight-24)/scala));
          f.style.height=h+'px';
          f.parentElement.style.width=Math.ceil([390,1280][i]*scala)+'px';
          f.parentElement.style.height=Math.ceil(h*scala)+'px';
        });
      };
      const osservatore=typeof ResizeObserver==='function'?new ResizeObserver(ridimensiona):null;
      osservatore?.observe(posto);
      window.addEventListener('message',messaggio);
      dialog.addEventListener('close',()=>{ osservatore?.disconnect(); window.removeEventListener('message',messaggio); dialog.remove(); },{once:true});
      dialog.addEventListener('click',e=>{
        if(e.target.closest('[data-chiudi]')) dialog.close();
        const b=e.target.closest('[data-formato]');if (b) formato(b.dataset.formato);
        if (e.target.closest('[data-scarica]') && a.sorgente) {
          const link=document.createElement('a');
          link.href=URL.createObjectURL(new Blob([a.sorgente],{type:'text/plain;charset=utf-8'}));
          link.download=(a.nomeFile || 'prototipo.txt').replace(/[^a-zA-Z0-9._-]/g,'-');
          link.click();
          setTimeout(()=>URL.revokeObjectURL(link.href),30000);
        }
      });
      const policy="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'";
      dialog.showModal();ridimensiona();
      for (const f of finestre) f.srcdoc='<!doctype html><meta http-equiv="Content-Security-Policy" content="' + policy + '">' + a.html.replace(/^\s*<!doctype html>/i,'');
    } catch (e) { $('#in-visore')?.close(); $('#in-visore')?.remove(); innNotifica(e.message,true); }
    finally { innOccupato(false); }
  }
  function innScheda(p) {
    const msg=INN.d.messaggi.filter(m=>m.proposta===p.id), scambi=INN.d.scambi.filter(s=>s.proposta===p.id);
    const c=INN.d.centro, decidi=p.stato==='decidere', coda=p.stato==='coda';
    const selezionata = $('#in input[name=in-scelta]:checked');
    const sceltaPrecedente = selezionata?.closest?.('[data-idea]')?.dataset.idea === p.id ? selezionata.value : null;
    const campi=[['prova',iT('Prova','Evidence')],['conti',iT('Conti','Costs and benefits')],['obiezione',iT('Obiezione','Objection')],['verifica',iT('Verifica','How to test')]];
    const manca=campi.some(([k])=>k!=='obiezione' && (!p[k]?.trim() || /^(?:da (?:fare|vedere|definire|verificare)|n\/?d|nessun dato|manca|[-.?…]+)$/i.test(p[k].trim())));
    const completa=c&&coda ? '<details class="in-apri" data-conserva="completa"><summary>' + iT('Completa le prove','Complete the evidence') + '</summary>' +
      '<form class="in-form2" data-modulo="completa">' + campi.map(([k,n])=>'<label>' + n + '<textarea name="' + k + '" ' + (k==='obiezione'?'':'required ') + 'maxlength="500" rows="2">' + esc(p[k]) + '</textarea></label>').join('') +
      innInvio(iT('Salva le prove','Save evidence')) + '</form></details>' + (manca ? '<p class="nota">' + iT('Completa prova, conti e criterio di verifica prima di decidere.','Add evidence, costs and a test criterion before deciding.') + '</p>' : innBtn('data-stato="decidere"',iT('Porta tra le decisioni','Move to decisions'))) : '';
    const alternative = decidi && p.scelte.length ? '<fieldset class="in-scelte" data-idea="' + esc(p.id) + '"><legend>' + iT('Quale opzione preferisci?','Which option do you prefer?') + '</legend>' + p.scelte.map(s=>'<label><input type="radio" name="in-scelta" value="' + esc(s.nome) + '"' +
      (sceltaPrecedente===s.nome ? ' checked' : '') + '><span>' + esc(s.nome) + (s.nota || s.consigliata ? '<small>' + esc([s.nota,s.consigliata ? iT('consigliata da Ada','recommended by Ada') : ''].filter(Boolean).join(' · ')) + '</small>' : '') + '</span></label>').join('') + '</fieldset>' : '';
    return innBtn('data-torna',iT('Indietro','Back')) + innCrediti(c?.openai) +
      '<div id="in-notifica" class="in-avviso" role="status" aria-live="polite"></div><div class="in-scheda"><div class="in-progetto"><section class="card in-prop">' + innChi(p.agente) +
      '<h3 tabindex="-1" id="in-id-titolo">' + esc(p.titolo) + '</h3><p>' + innTesto(p.testo || '') + '</p>' +
      (p.nuovo ? '<div class="in-adesso"><h3>' + esc(p.nuovo.nome) + ' (' + esc(p.nuovo.ruolo) + ')</h3><p>' + esc(p.nuovo.compito) + '</p><ul class="in-fa">' + p.nuovo.fa.map(f=>'<li>' + esc(f) + '</li>').join('') + '</ul></div>' : '') +
      innProve(p) + alternative + (decidi ? '<div class="in-tasti">' + innBtn('data-esito="si"',iT('Sì, procedi','Approve'),true) + innBtn('data-esito="no"',iT('No','Reject')) + '</div>' +
        (!p.nuovo ? '<p class="nota">' + iT('L’approvazione registra la decisione. La pubblicazione è separata.','Approval records your decision. Publishing is a separate step.') + '</p>' : '') :
        '<p class="in-stato">' + esc(INN_STATI[p.stato] || p.stato) + (p.scelta ? ' · ' + esc(p.scelta) : '') + (p.motivo ? '. ' + esc(p.motivo) : '') + '</p>' + completa +
        (['approvata','no'].includes(p.stato) ? innBtn('data-esito="riapri"',iT('Cambia decisione','Reopen decision')) : '')) +
      '</section>' + (c ? innMisura(p,c) : '') + '</div><div class="in-progetto">' +
      (c ? (['scartata','no'].includes(p.stato) ? '' : innAssegna(p)) + '<div id="in-incarichi">' + innIncarichi(c,p.id) + '</div>' : '') +
      '<section class="card in-parla"><header><h2>' + iT('Parlane con ','Talk to ') + esc(p.agente) + '</h2></header><div class="corpo"><ol class="in-chat" id="in-chat">' + msg.map(innBolla).join('') + '</ol>' +
      '<form id="in-form"><label class="solo-lettori" for="in-testo">' + iT('Il tuo messaggio','Your message') + '</label><textarea id="in-testo" rows="3" maxlength="3000" placeholder="' + iT('Scrivi la tua domanda o chiedi una modifica','Ask a question or suggest a change') + '"></textarea><div class="in-tasti">' + innInvio(iT('Invia','Send')) + '<span class="nota" role="status" id="in-nota"></span></div></form></div>' +
      (scambi.length ? '<div class="corpo in-dietro"><h3>' + iT('Che cosa si è detta la squadra','Team discussion') + '</h3><ol class="in-scambi">' + scambi.map(x=>'<li>' + innAv(x.da) + '<div><p class="in-rotta"><b>' + esc(x.da) + '</b>' + iT(' a ',' to ') + esc(x.a) + '</p><p>' + esc(x.testo) + '</p></div></li>').join('') + '</ol></div>' : '') + '</section></div></div>';
  }
  function innTesto(t) {
    return String(t ?? '').split(/(https:\/\/[^\s<>"']+[^\s<>"'.,;:)»])/gi).map((parte,i)=> i%2 && innOnline(parte) ? innLink(parte) : esc(parte)).join('');
  }
  const innBolla = (m) => '<li class="' + (m.chi === 'Carmine' ? 'mia' : '') + '">' + (m.chi === 'Carmine' ? '' : '<b>' + esc(m.chi) + '</b>') + '<p>' + innTesto(m.testo) + '</p></li>';
  async function innClic(e) {
    const t = (s) => e.target.closest(s); let b;
    if (INN.lavoro) { e.preventDefault(); return; }
    if ((b=t('[data-sezione]') || t('[data-salta]'))) {
      INN.sezione=b.dataset.sezione || b.dataset.salta;
      disegnaInn();
      $('#in [data-sezione="'+ INN.sezione +'"]')?.focus?.({preventScroll:true});
      return;
    }
    if ((b=t('[data-operazione]'))) {
      const azione=b.dataset.operazione, id=b.dataset.id;
      return innOperazione(azione,id ? {id:azione==='proponi'?Number(id):id} : {});
    }
    if ((b=t('[data-stato]'))) return innOperazione('stato',{id:INN.aperta,stato:b.dataset.stato});
    if ((b=t('[data-anteprima]'))) return innMostra(b.dataset.anteprima);
    if ((b=t('[data-rapido]'))) {
      const agente=b.dataset.rapido;
      const idea=INN.d.proposte.find(p=>p.id===INN.aperta);
      if (!idea) return;
      if(agente==='OpenAI') return innOperazione('incarico',{id:idea.id,agente,richiesta:'Verifica le prove e i numeri. Segnala il limite più importante e proponi una prova concreta prima della decisione.'});
      const richiesta = (agente==='Enrico' ? 'Crea un prototipo interattivo per telefono e computer. Mostra il prima e il dopo per ' : 'Collauda il prototipo e documenta le verifiche di ') + idea.titolo;
      return innOperazione('incarico',{id:INN.aperta,agente,richiesta});
    }
    if ((b = t('[data-apri]'))) { INN.aperta = b.dataset.apri; disegnaInn(); $('#in-id-titolo')?.focus?.({preventScroll:true}); scrollTo(0, 0); return; }
    if ((b = t('#in-nuovo-tema [type=submit]'))) { e.preventDefault(); const parola = $('#in-parola').value.trim(); if (!parola) { $('#in-parola').focus(); return; } innTema({ parola }, iT('Tema aggiunto alla memoria','Topic added to memory'), b); return; }
    if ((b = t('.in-tema>summary'))) { const casa = b.parentNode; if (casa.hasAttribute('data-tema-chiusi')) INN.chiusi = !casa.open; else INN.tema = casa.open ? null : Number(casa.dataset.tema) || casa.dataset.tema; return; }
    if ((b = t('[data-nota-tema],[data-chiudi-tema],[data-riapri-tema]'))) {
      const casa = b.closest('[data-tema]'), id = Number(casa.dataset.tema), testo = ($('textarea', casa) || {}).value;
      if (b.hasAttribute('data-nota-tema')) { if (testo.trim()) innTema({ id, testo }, iT('Precisazione salvata','Note saved'), b); else $('textarea', casa).focus(); }
      else innTema({ id, chiudi: b.hasAttribute('data-chiudi-tema') }, b.hasAttribute('data-chiudi-tema') ? iT('Tema chiuso','Topic closed') : iT('Tema riaperto','Topic reopened'), b);
      return;
    }
    if ((b = t('[data-salva-profilo]'))) { innTema({ obiettivo: $('#in-obiettivo').value, gusti: $('#in-gusti').value }, iT('Profilo della squadra salvato','Team profile saved'), b, 'profilo'); return; }
    if (t('[data-torna]')) { INN.aperta = null; disegnaInn(); $('#in [aria-pressed=true]')?.focus?.({preventScroll:true}); return; }
    if (t('[data-piu]')) { INN.tutti = true; $('#in-lato').innerHTML = innLato(); return; }
    if ((b = t('[data-arch],[data-idee]'))) { if (b.dataset.arch) INN.arch = b.dataset.arch; else INN.idee = b.dataset.idee; $('#in-arch').innerHTML = innArchivio(); return; }
    if (t('[data-tutti]')) { INN.filo = null; disegnaInn(); return; }
    if ((b = t('[data-nodo]') || t('[data-filo]'))) {
      const k = b.dataset.nodo || b.dataset.filo; INN.filo = INN.filo === k ? null : k;
      $$('#in .in-filo,#in .in-nodo').forEach((x) => x.classList.toggle('sel', !!INN.filo && (x.dataset.filo === INN.filo || x.dataset.nodo === INN.filo)));
      $('#in-lato').innerHTML = innLato(); if (innerWidth <= 1100 || b.matches('button')) $('#in-lato').scrollIntoView({ block: 'nearest' }); return;
    }
    if ((b = t('[data-esito]'))) {
      const nuovo = (INN.d.proposte.find((p) => p.id === INN.aperta) || {}).nuovo, scelta = ($('#in input[name=in-scelta]:checked') || {}).value, bozza = ($('#in-testo') || {}).value;
      const proposta = INN.d.proposte.find((p) => p.id === INN.aperta);
      if (b.dataset.esito === 'si' && proposta?.scelte.length && !scelta) { avviso(iT('Scegli una delle alternative.','Choose an option.')); return; }
      if (bozza && bozza.trim() && !(await conferma(iT('Hai un messaggio non inviato','Unsent message'), iT('Se decidi adesso il testo che hai scritto va perso.','You have not sent your draft yet. Continue?'), iT('Decidi lo stesso','Continue')))) return;
      if (b.dataset.esito==='si' && !await conferma(iT('Confermi la scelta?','Confirm your choice?'),proposta.titolo + (scelta ? ' · ' + scelta : '') + (nuovo ? iT('. Aggiungerai questo agente alla squadra.','. This agent will join the team.') : iT('. La modifica non verrà pubblicata.','. This change will not be published.')), iT('Conferma','Confirm'))) return;
      innOccupato(true);
      try { const r = await innApi('decidi', { id: INN.aperta, esito: b.dataset.esito, scelta }); segnaInn(r.decidere); if (b.dataset.esito !== 'riapri') INN.aperta = null; avviso(b.dataset.esito === 'si' ? (nuovo ? nuovo.nome + iT(' è in squadra',' joined the team') : iT('Approvata, in attesa di presa in carico','Approved, awaiting assignment')) : b.dataset.esito === 'no' ? iT('Va bene, non si fa','Proposal rejected') : iT('Di nuovo da decidere','Decision reopened')); await caricaInn(); }
      catch (er) { avviso(er.message); } finally { innOccupato(false); }
      return;
    }
    if ((b = t('#in-form [type=submit]'))) {
      e.preventDefault(); const area = $('#in-testo'), testo = area.value.trim(), nota = $('#in-nota'), id = INN.aperta; if (!testo) { nota.textContent = iT('Scrivi prima il messaggio.','Write your message first.'); return; }
      const agente = INN.d.proposte.find((p) => p.id === id).agente; innOccupato(true); nota.textContent = iT('Invio in corso…','Sending…');
      try {
        const r = await innApi('scrivi', { id, testo });
        INN.d.messaggi.push({ proposta: id, chi: 'Carmine', testo, quando: Date.now() }); if (r.risposta) INN.d.messaggi.push({ proposta: id, chi: r.agente || agente, testo: r.risposta, quando: Date.now() });
        area.value='';
        if (INN.aperta === id) {
          if (!INN.d.centro || !await caricaInn()) disegnaInn();
          if (r.incarico) { innNotifica(iT('Incarico registrato.','Task recorded.')); $('#in-incarichi .in-esito')?.scrollIntoView?.({block:'nearest'}); }
          if (!r.risposta && $('#in-nota')) $('#in-nota').textContent = iT('Messaggio salvato. Risposta non disponibile.','Message saved. No reply is available.');
        }
        innOccupato(false);
      } catch (er) { innOccupato(false); b.disabled = false; nota.textContent = er.message; }
    }
  }

  // Recensioni private degli studenti (01/01/2027, worker/recensioni.mjs): voto medio, filtri, elenco, risposta via email.
  const RC = { filtro: 'tutte', voto: 0, d: null, giro: 0 };
  async function recensioniApi(azione, corpo) {
    const r = await fetch('/admin/recensioni?azione=' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo || {}) });
    if (r.status === 401) { mostraLogin(); throw new Error('Accedi alla dashboard.'); }
    const d = await r.json().catch(() => null);
    if (!d) throw new Error('Il sito non ha risposto. Riprova.');
    return d;
  }
  function segnaRecensioni(n) {
    recensioniNuove = Number(n) || 0; segnaNuovi();
  }
  async function contaRecensioni() {
    try { const d = await recensioniApi('conta'); if (Number.isInteger(d.nuove)) segnaRecensioni(d.nuove); } catch { /* si riprova fra un minuto */ }
  }
  function recensioni() {
    // La pagina si ridisegna da sola ogni tre minuti: una risposta che si sta scrivendo resta com'è.
    if ($('#rc')) { if (!$('#rc textarea')) caricaRecensioni(); return; }
    $('#vista').innerHTML = '<div id="rc"><div id="rc-testa"></div><div class="linguette" id="rc-filtri" role="group" aria-label="Quali recensioni"></div><section class="card rc-elenco" id="rc-elenco"><p class="vuoto">Caricamento…</p></section></div>';
    const casa = $('#rc');
    casa.addEventListener('click', async (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.rcVoto) { const v = Number(b.dataset.rcVoto); RC.voto = RC.voto === v ? 0 : v; RC.filtro = 'tutte'; return caricaRecensioni(); }
      if (b.dataset.rcFiltro) { RC.filtro = b.dataset.rcFiltro; RC.voto = 0; return caricaRecensioni(); }
      if (b.id === 'rc-altre') { b.disabled = true; return caricaRecensioni(RC.d.righe.length); }
      const art = b.closest('[data-rc]'), x = art && RC.d.righe.find((y) => y.id === Number(art.dataset.rc)); if (!x) return;
      const fai = b.dataset.fai;
      if (fai === 'scrivi') {
        const posto = $('.rc-scrivi', art);
        posto.innerHTML = '<label>La tua risposta a ' + esc(x.nome || x.email) + '<textarea rows="4" maxlength="6000"></textarea></label><p class="nota" role="alert"></p><div class="rc-azioni"><button type="button" class="bottone primario" data-fai="invia">Invia per email</button><button type="button" class="bottone" data-fai="annulla">Annulla</button></div>';
        $('textarea', posto).focus();
      } else if (fai === 'annulla') $('.rc-scrivi', art).innerHTML = '';
      else if (fai === 'letta') {
        b.disabled = true;
        try { const d = await recensioniApi('letta', { id: x.id, letta: !x.letta }); x.letta = x.letta ? null : Date.now(); RC.d.nuove = d.nuove; disegnaRecensioni(); } catch (er) { b.disabled = false; avviso(er.message); }
      } else if (fai === 'elimina') {
        if (!(await conferma('Eliminare la recensione?', 'Recensione di ' + (x.nome || x.email) + '. Non si può annullare.', 'Elimina'))) return;
        try { await recensioniApi('elimina', { id: x.id }); caricaRecensioni(); } catch (er) { avviso(er.message); }
      } else if (fai === 'invia') {
        const posto = $('.rc-scrivi', art), testo = $('textarea', posto).value.trim(), nota = $('[role=alert]', posto);
        if (!testo) { nota.textContent = 'La risposta è vuota.'; return; }
        if (!(await conferma('Inviare la risposta?', 'Parte un’email a ' + x.email + '.', 'Invia'))) return;
        b.disabled = true; nota.textContent = 'Invio in corso…';
        try {
          const d = await recensioniApi('rispondi', { id: x.id, testo });
          if (d.errore) throw new Error(d.errore);
          Object.assign(x, { risposta: testo, risposta_il: Date.now(), letta: x.letta || Date.now() }); RC.d.nuove = d.nuove; disegnaRecensioni(); avviso('Risposta inviata');
        } catch (er) { b.disabled = false; nota.textContent = er.message; }
      }
    });
    caricaRecensioni();
  }
  async function caricaRecensioni(da = 0) {
    const mio = ++RC.giro;
    try {
      const d = await recensioniApi('elenco', { filtro: RC.filtro, voto: RC.voto, da });
      if (mio !== RC.giro || !$('#rc')) return;
      if (d.errore) throw new Error(d.errore);
      RC.d = da ? { ...d, righe: RC.d.righe.concat(d.righe.filter((x) => !RC.d.righe.some((y) => y.id === x.id))) } : d;
      disegnaRecensioni();
    } catch (e) { if (mio === RC.giro && $('#rc-elenco')) $('#rc-elenco').innerHTML = '<p class="vuoto">' + esc(e.message) + '</p>'; }
  }
  function disegnaRecensioni() {
    const d = RC.d, n = (k) => d.per[k] || 0, conta = (k, uno, tanti) => nf.format(k) + ' ' + (k === 1 ? uno : tanti);
    segnaRecensioni(d.nuove);
    const stella = (piena) => '<svg viewBox="0 0 24 24" aria-hidden="true"' + (piena ? ' class="piena"' : '') + '><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';
    $('#rc-testa').innerHTML = '<section class="card rc-testa"><div><span class="etichetta">Voto medio</span><p><b class="cifra">' + (d.voti ? d.media.toFixed(1).replace('.', ',') : '—') + '</b> su 5</p>' +
      '<p class="nota">' + conta(d.voti, 'voto', 'voti') + ', ' + conta(d.testi, 'commento', 'commenti') + '</p><p class="nota">Richiesta mostrata ' + conta(d.mostrate, 'volta', 'volte') + ', chiusa senza rispondere ' + conta(d.chiuse, 'volta', 'volte') + '</p></div>' +
      '<div class="rc-barre">' + [5, 4, 3, 2, 1].map((k) => '<button type="button" data-rc-voto="' + k + '" aria-pressed="' + (RC.voto === k) + '"><span>' + (k === 1 ? '1 stella' : k + ' stelle') + '</span><i><i style="width:' + (d.voti ? n(k) / d.voti * 100 : 0) + '%"></i></i><b>' + nf.format(n(k)) + '</b></button>').join('') + '</div></section>';
    $('#rc-filtri').innerHTML = [['tutte', 'Tutte'], ['nuove', 'Da leggere · ' + nf.format(d.nuove)], ['testo', 'Con commento'], ['basse', 'Da 1 a 3 stelle']].map(([id, t]) => '<button type="button" data-rc-filtro="' + id + '" aria-pressed="' + (RC.filtro === id) + '">' + t + '</button>').join('');
    const quando = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome' });
    const materie = (x) => { const m = x.materie.map(breveMateria); return m.length ? m.slice(0, 2).join(', ') + (m.length > 2 ? ' e altre ' + (m.length - 2) : '') : 'Nessuna materia'; };
    $('#rc-elenco').innerHTML = d.righe.length ? d.righe.map((x) => '<article data-rc="' + x.id + '"' + (x.letta ? '' : ' class="nuova"') + '><div class="rc-chi"><h3>' + esc(x.nome || x.email) + '</h3>' + (x.nome ? '<span>' + esc(x.email) + '</span>' : '') + '<span>' + esc(materie(x)) + '</span><span>' + quando.format(x.quando) + '</span></div>' +
      '<div class="rc-cosa">' + (x.voto ? '<div class="rc-stelle" role="img" aria-label="' + (x.voto === 1 ? '1 stella' : x.voto + ' stelle') + ' su 5">' + [1, 2, 3, 4, 5].map((k) => stella(k <= x.voto)).join('') + '</div>' : '<span class="nota">Nessun voto</span>') + (x.testo ? '<p>' + esc(x.testo) + '</p>' : '') +
      (x.risposta_il ? '<div class="rc-risposta"><span class="nota">La tua risposta · ' + quando.format(x.risposta_il) + '</span><p>' + esc(x.risposta) + '</p></div>' : '') + '<div class="rc-scrivi"></div></div>' +
      '<div class="rc-azioni">' + (x.risposta_il ? '' : '<button type="button" class="bottone" data-fai="scrivi">Rispondi</button>') + '<button type="button" class="bottone' + (x.letta ? '' : ' primario') + '" data-fai="letta">' + (x.letta ? 'Da rileggere' : 'Letta') + '</button><button type="button" class="bottone" data-fai="elimina">Elimina</button></div></article>').join('') +
      (d.altre ? '<p class="corpo"><button type="button" class="bottone" id="rc-altre">Mostra altre</button></p>' : '')
      : '<p class="vuoto">' + (RC.filtro === 'tutte' && !RC.voto ? 'Ancora nessuna recensione.' : 'Nessuna recensione con questo filtro.') + '</p>';
  }

  function messaggi() {
    const casa = $('#email-corpo');
    casa.innerHTML = '<div id="mz-tabella"><section class="card"><p class="vuoto">Caricamento…</p></section></div><div id="mz-pannello"></div>';
    const tab = $('#mz-tabella'), pan = $('#mz-pannello');
    const vivo = () => tab.isConnected;
    const X = {}; // x del pannello: icona
    const croce = '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg>';
    const persone = (n) => (n === 1 ? '1 persona' : nf.format(n) + ' persone');
    const opzioni = (voci, valore) => voci.map(([v, t]) => '<option value="' + esc(v) + '"' + (String(v) === String(valore) ? ' selected' : '') + '>' + esc(t) + '</option>').join('');
    // Regole di frequenza (worker/email-regole.mjs): MZ.regole tiene quelle cambiate e non ancora salvate.
    const R = strumentiRegole(), copia = (x) => JSON.parse(JSON.stringify(x));
    const valori = (tipo) => MZ.regole[tipo] || MZ.d.messaggi[tipo].valori;
    const bozza = () => (MZ.regole[MZ.tipo] ||= copia(MZ.d.messaggi[MZ.tipo].valori));
    const maiuscola = (x) => x[0].toUpperCase() + x.slice(1);
    // Auguri: la festa scelta (di partenza la più vicina a oggi) e a quanti si possono ancora mandare.
    const festaScelta = () => MZ.festa || MZ.d.messaggi.auguri.vicina;
    const voceFesta = ([id, nome, quando]) => [id, nome + ' · ' + quando];
    const quante = (tipo) => MZ.quante[tipo] ?? (tipo === 'auguri' ? String(MZ.d.messaggi.auguri.possibili[festaScelta()]) : '50');

    // ---- testi
    const chiave = () => (MZ.tipo === 'saluto' ? 'saluto' : MZ.tipo === 'lega' ? (MZ.legaOra ? 'lega-ora/' : 'lega/') + MZ.lingua
      : MZ.tipo === 'auguri' ? 'auguri/' + (MZ.d.originali['auguri/' + MZ.lingua + '/' + festaScelta()] ? MZ.lingua : 'it') + '/' + festaScelta()
      : MZ.tipo === 'offerta' ? 'offerta/' + MZ.lingua : 'studio/' + MZ.lingua + '/' + (MZ.fase === 'ultima' ? 'ultima' : MZ.fase + '/' + MZ.n));
    const salvato = (k) => MZ.d.testi[k] || MZ.d.originali[k];
    const testo = (k = chiave()) => MZ.bozze[k] || salvato(k);
    const esempi = () => ({ nome: 'Andrea', argomento: 'Limiti', materia: 'Analisi 1', anno: String(new Date().getFullYear()) });
    const riempito = (x) => x.replace(/\{(\w+)\}/g, (m, k) => esempi()[k] ?? m);
    const vociFase = () => Object.keys(MZ.d.originali).filter((k) => k.startsWith('studio/' + MZ.lingua + '/' + MZ.fase + '/'));
    const segnaposto = () => {
      const m = MZ.d.messaggi[MZ.tipo];
      const lista = MZ.tipo === 'lega' && MZ.legaOra ? ['nome', 'lega', 'adesso'] : m.segnaposto;
      const s = lista.map((x) => '{' + x + '}');
      const elenco = s.length > 1 ? s.slice(0, -1).join(', ') + ' e ' + s.at(-1) : s[0];
      return (s.length > 1 ? elenco + ' si riempiono da soli per ogni studente.' : elenco + ' diventa il nome dello studente.') +
        (MZ.tipo === 'studio' ? ' A chi non ha ancora aperto un argomento non arriva la frase con {argomento}.' : '') +
        (MZ.tipo === 'offerta' ? ' La foto e il conto alla rovescia restano.' : '') +
        (MZ.tipo === 'saluto' || MZ.tipo === 'offerta' || MZ.tipo === 'auguri' ? ' La firma «Carmine» si aggiunge da sola.' : '');
    };

    // ---- tabella
    function disegnaTabella() {
      tab.innerHTML = '<section class="card mz-card"><div class="tabella"><table class="mz"><thead><tr><th scope="col">Email</th><th scope="col">Frequenza</th><th scope="col">Stato</th><th scope="col">Messaggio</th><th scope="col">Manda ora a</th></tr></thead><tbody>' +
        Object.entries(MZ.d.messaggi).map(([t, m]) => {
          const v = m.valori, manuale = t === 'offerta';
          const stato = manuale ? ['mano', 'A mano'] : m.attivo ? ['si', 'Attiva'] : ['no', 'In pausa'];
          return '<tr' + (MZ.tipo === t ? ' class="aperta"' : '') + '><th scope="row">' + esc(m.nome) + '</th>' +
            '<td><div class="mz-freq"><span>' + esc(R.riassunto(t, v)) + (v.giorni ? '<small>' + esc(maiuscola(R.orario(v))) + '</small>' : '') + '</span>' +
            '<button type="button" class="bottone" data-mz-apri="' + t + '" data-tab="frequenza" aria-label="Cambia la frequenza · ' + esc(m.nome) + '">Cambia</button></div></td>' +
            '<td><b class="mz-stato ' + stato[0] + '">' + stato[1] + '</b></td>' +
            '<td><button type="button" class="bottone" data-mz-apri="' + t + '" data-tab="messaggio">Modifica</button></td>' +
            '<td><div class="mz-manda"><input type="number" min="1" step="1" inputmode="numeric" value="' + esc(quante(t)) + '" data-mz-quante="' + t + '" aria-label="Quante persone · ' + esc(m.nome) + '"><span>persone</span>' +
            '<button type="button" class="bottone mz-verde" data-mz-apri="' + t + '" data-tab="ora">Manda</button></div></td></tr>';
        }).join('') + '</tbody></table></div></section>' +
        '<p class="nota mz-piede">Password, acquisti e lezioni hanno email proprie, che partono solo quando servono. Qui non compaiono.</p>' +
        (MZ.d.lotto && !MZ.invia && MZ.lotto?.id !== MZ.d.lotto.id ? '<div class="mz-avviso"><span>Un invio di «' + esc(MZ.d.messaggi[MZ.d.lotto.tipo].nome) + '» è rimasto a metà: ' + nf.format(MZ.d.lotto.inviate) + ' email partite su ' + nf.format(MZ.d.lotto.totale) + '.</span>' +
          '<button type="button" class="bottone primario" data-mz="continua">Continua</button><button type="button" class="bottone" data-mz="ferma">Ferma qui</button></div>' : '');
    }

    // ---- pannello
    function disegnaPannello() {
      if (!MZ.tipo) { pan.innerHTML = ''; return; }
      const m = MZ.d.messaggi[MZ.tipo];
      pan.innerHTML = '<section class="card mz-pannello"><header class="mz-testa"><div><h2>' + esc(m.nome) + '</h2><p>' + esc(m.chi) + '</p></div>' +
        (m.interruttore ? '<button type="button" class="mz-leva" role="switch" aria-checked="' + m.attivo + '" data-mz="leva"><i><i></i></i><span>' + (m.attivo ? 'Attiva' : 'In pausa') + '</span></button>' : '') +
        '<button type="button" class="mz-x" aria-label="Chiudi" data-mz="chiudi">' + croce + '</button></header>' +
        '<div class="mz-schede" role="group" aria-label="' + esc(m.nome) + '">' + [['messaggio', 'Messaggio'], ['frequenza', 'Frequenza'], ['ora', 'Manda ora']].map(([id, t]) =>
          '<button type="button" data-mz-tab="' + id + '" aria-pressed="' + (MZ.tab === id) + '">' + t + '</button>').join('') + '</div><div id="mz-corpo"></div></section>';
      ({ messaggio: schedaMessaggio, frequenza: schedaFrequenza, ora: schedaOra })[MZ.tab]();
    }

    function schedaMessaggio() {
      const t = MZ.tipo, m = MZ.d.messaggi[t];
      if (t === 'studio' && MZ.fase !== 'ultima' && !MZ.d.originali[chiave()]) MZ.n = '0';
      const k = chiave(), v = testo(k), mio = MZ.d.testi[k];
      const lingua = '<label class="mz-campo mz-lingua">Lingua<select data-mz-scelta="lingua">' + opzioni([['it', 'Italiano'], ['en', 'Inglese'], ['es', 'Spagnolo']], MZ.lingua) + '</select></label>';
      let scelte = '';
      if (t === 'studio') {
        const fasi = MZ.d.fasi.map((f, i) => [String(i), 'Dal ' + f.dal + 'º ' + (i < MZ.d.fasi.length - 1 ? 'al ' + f.al + 'º' : 'in poi') + ' · ' + Object.keys(MZ.d.originali).filter((x) => x.startsWith('studio/it/' + i + '/')).length + ' messaggi']);
        scelte = '<div class="mz-due"><label class="mz-campo">Giorni di assenza<select data-mz-scelta="fase">' + opzioni([...fasi, ['ultima', 'L’ultima email prima di fermarsi']], MZ.fase) + '</select></label>' + lingua + '</div>' +
          (MZ.fase === 'ultima' ? '' : '<label class="mz-campo">Quale messaggio<select data-mz-scelta="n">' + opzioni(vociFase().map((x, i, tutti) => [String(i), (i + 1) + ' di ' + tutti.length + ' · ' + riempito(testo(x).oggetto) + (MZ.d.testi[x] ? ' · modificato' : '')]), MZ.n) + '</select></label>');
      } else if (t === 'lega') {
        scelte = '<div class="mz-due"><label class="mz-campo">Quale messaggio<select data-mz-scelta="lega">' + opzioni([['no', 'Quando viene superato'], ['si', 'Quando premo «Manda ora»']], MZ.legaOra ? 'si' : 'no') + '</select></label>' + lingua + '</div>';
      } else if (t === 'auguri') {
        const nomi = { it: 'Italiano', en: 'Inglese', es: 'Spagnolo' }, mia = k.split('/')[1];
        scelte = '<div class="mz-due"><label class="mz-campo">Festa<select data-mz-scelta="festa">' + opzioni(R.feste.map(voceFesta), festaScelta()) + '</select></label>' +
          '<label class="mz-campo mz-lingua">Lingua<select data-mz-scelta="lingua">' + opzioni(Object.entries(nomi).filter(([l]) => MZ.d.originali['auguri/' + l + '/' + festaScelta()]), mia) + '</select></label></div>';
      } else if (m.lingue) scelte = '<div class="mz-due">' + lingua + '</div>';
      $('#mz-corpo').innerHTML = '<div class="mz-colonne"><div class="mz-modulo">' + scelte +
        '<label class="mz-campo">Oggetto<input id="mz-oggetto" type="text" maxlength="200" value="' + esc(v.oggetto) + '"></label>' +
        '<label class="mz-campo">Messaggio<textarea id="mz-testo" rows="' + (t === 'offerta' ? 20 : t === 'saluto' ? 14 : 10) + '">' + esc(v.testo) + '</textarea></label>' +
        '<p class="nota">' + esc(segnaposto()) + '</p>' +
        '<div class="azioni"><button type="button" class="bottone primario" data-mz="salva-testo">Salva</button><button type="button" class="bottone" data-mz="prova">Manda una prova a me</button>' +
        '<button type="button" class="mz-link grigio" data-mz="originale">Testo originale</button></div>' +
        '<p class="nota" id="mz-esito" role="status">' + (MZ.bozze[k] ? 'Modifiche non ancora salvate.' : mio ? 'Testo tuo, salvato il ' + esc(dataOra(mio.quando)) + '.' : 'È il testo originale.') + '</p></div>' +
        '<div class="mz-anteprima"><span>Come la riceve Andrea</span><p id="mz-oggetto-visto"></p><iframe id="mz-frame" title="Anteprima dell’email" sandbox></iframe></div></div>';
      anteprima(0);
    }
    let attesa = 0, giro = 0;
    function anteprima(ritardo = 350) {
      clearTimeout(attesa);
      attesa = setTimeout(async () => {
        const mia = ++giro, k = chiave(), v = testo(k);
        try {
          const r = await messaggiApi('anteprima', { chiave: k, oggetto: v.oggetto, testo: v.testo, sconto: valori('offerta').sconto });
          const f = $('#mz-frame');
          if (mia !== giro || !f) return;
          if (r.errore) { $('#mz-esito').textContent = r.errore; return; }
          $('#mz-oggetto-visto').textContent = 'Oggetto: ' + r.subject;
          f.srcdoc = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src https://ripetizionidianalisi.com">' + r.html;
        } catch (e) { const s = $('#mz-esito'); if (s) s.textContent = e.message; }
      }, ritardo);
    }

    // ---- frequenza: fasce di giorni di assenza, giorni della settimana e ore (versione «2» scelta da Carmine il 27/12/2026)
    function esitoFrequenza() {
      const t = MZ.tipo, v = valori(t);
      if (t === 'offerta') return 'Parte solo quando premi «Manda ora», una volta per studente. Lo sconto del ' + v.sconto + '% vale 24 ore dal momento dell’invio.';
      if (t === 'auguri') return 'Nel giorno di ogni festa accesa gli auguri partono alle ' + v.ora + ' per tutti gli iscritti, una volta sola per persona. Quel giorno i promemoria di studio restano fermi e riprendono il giorno dopo. Le feste solo italiane non arrivano a chi usa il sito in un’altra lingua.';
      const spenti = v.giorni.length < 7, quando = 'Può partire ' + R.orario(v) + '.';
      if (t === 'studio') {
        const g = R.giorniDelleFasce(v.fasce);
        if (!g.length) return 'Con questi numeri non parte nessuna email.';
        // In ogni periodo di assenza i testi sono un certo numero: se le email sono di più, qualcuno si ripete.
        const ripete = MZ.d.fasi.find((f, i) => g.filter((x) => x >= f.dal && (x <= f.al || i === MZ.d.fasi.length - 1) && x !== g.at(-1)).length >
          Object.keys(MZ.d.originali).filter((k) => k.startsWith('studio/it/' + i + '/')).length);
        return 'Uno studente che non rientra riceve ' + (spenti ? 'al massimo ' : '') + (g.length === 1 ? '1 email, il ' + g[0] + 'º giorno' : g.length + ' email, l’ultima il ' + g.at(-1) + 'º giorno') + '. Appena rientra il conto riparte. ' + quando +
          (spenti ? ' L’email di un giorno spento parte il primo giorno acceso.' : '') + (ripete ? ' Dal ' + ripete.dal + 'º giorno le email sono più dei testi scritti, quindi qualcuno si ripete.' : '');
      }
      const aspetta = spenti || v.dalle > 0 || v.alle < 24 ? ' Fuori da questi orari l’email aspetta la prima ora accesa' + (t === 'lega' ? ', e se nel frattempo finisce la settimana della lega non parte.' : '.') : '';
      if (t === 'saluto') return 'Ogni studente lo riceve una volta sola, ' + R.attesa(v) + '. In una giornata ne partono al massimo ' + nf.format(v.oraria * (v.alle - v.dalle)) + '. ' + quando + aspetta;
      return 'Uno studente riceve al massimo ' + v.n + ' email ' + R.ogni(v.m) + (v.posizioni > 1 ? ', e solo se è sceso di almeno ' + v.posizioni + ' posizioni.' : ', anche se viene superato più volte.') + ' ' + quando + aspetta;
    }
    // Un riquadro per ogni giorno di assenza, pieno se parte un'email.
    function striscia(fasce) {
      const g = new Set(R.giorniDelleFasce(fasce)), fino = Math.max(90, ...g), passo = fino <= 90 ? 30 : fino <= 180 ? 60 : 90;
      const tacche = [1];
      for (let x = passo; x < fino - passo / 3; x += passo) tacche.push(x);
      tacche.push(fino);
      return '<svg viewBox="0 0 ' + fino + ' 10" preserveAspectRatio="none" aria-hidden="true">' + Array.from({ length: fino }, (_, i) => '<rect class="' + (g.has(i + 1) ? 'si' : 'no') + '" x="' + (i + .1) + '" y="0" width=".8" height="10"/>').join('') + '</svg>' +
        '<div class="mz-tacche" aria-hidden="true">' + tacche.map((x, i) => '<span' + (i && x !== fino ? ' style="left:' + ((x - .5) / fino * 100).toFixed(2) + '%"' : '') + '>' + x + 'º' + (i ? '' : ' giorno') + '</span>').join('') + '</div>';
    }
    const numero = (campo, valore, da, a, nome) => '<input type="number" inputmode="numeric" min="' + da + '" max="' + a + '" step="1" value="' + esc(valore ?? '') + '" data-mz-num="' + campo + '" aria-label="' + esc(nome) + '">';
    const quanteEmail = (f) => R.giorniDelleFasce([f]).length + ' email';
    function schedaFrequenza(fuoco) {
      const t = MZ.tipo, v = valori(t), righe = [];
      const pezzo = (x) => '<div class="mz-fascia"><span class="mz-pezzo">' + x + '</span></div>';
      if (t === 'studio') {
        righe.push('<h3>Quante email, secondo i giorni di assenza</h3>' + v.fasce.map((f, i) => '<div class="mz-fascia" role="group" aria-label="Fascia ' + (i + 1) + '">' +
          '<span class="mz-pezzo">Dal giorno ' + numero('fasce.' + i + '.dal', f.dal, 1, 365, 'Primo giorno') + ' al ' + numero('fasce.' + i + '.al', f.al, 1, 365, 'Ultimo giorno') + '</span>' +
          '<span class="mz-pezzo">' + numero('fasce.' + i + '.n', f.n, 1, 30, 'Quante email') + ' email ogni ' + numero('fasce.' + i + '.m', f.m, 1, 30, 'Ogni quanti giorni') + ' giorni</span>' +
          '<span class="mz-conta" data-mz-conta="' + i + '"></span>' +
          '<button type="button" class="mz-x" data-mz="togli-fascia" data-i="' + i + '" aria-label="Togli la fascia ' + (i + 1) + '">' + croce + '</button></div>').join('') +
          '<div><button type="button" class="bottone mz-verde" data-mz="aggiungi-fascia">+ Aggiungi una fascia</button></div><div class="mz-striscia" id="mz-striscia"></div>');
      } else if (t === 'saluto') {
        righe.push('<h3>Quando parte</h3>' + pezzo('Dopo ' + numero('attesa', v.attesa, 1, 72, 'Quanto tempo dopo l’iscrizione') +
          ' <select data-mz-num="unita" aria-label="Ore o giorni">' + opzioni([['ore', 'ore'], ['giorni', 'giorni']], v.unita) + '</select> dall’iscrizione, una volta sola') +
          pezzo('Al massimo ' + numero('oraria', v.oraria, 1, 100, 'Quante all’ora') + ' email all’ora'));
      } else if (t === 'lega') {
        righe.push('<h3>Quante email</h3>' + pezzo('Al massimo ' + numero('n', v.n, 1, 10, 'Quante email') + ' email ogni ' + numero('m', v.m, 1, 30, 'Ogni quanti giorni') + ' giorni') +
          pezzo('Solo se scende di almeno ' + numero('posizioni', v.posizioni, 1, 29, 'Quante posizioni') + ' posizioni'));
      } else if (t === 'auguri') {
        righe.push('<h3>Feste con gli auguri</h3><div class="mz-settimana feste">' + R.feste.map(([id, nome, quando]) =>
          '<button type="button" data-mz="festa" data-i="' + id + '" aria-pressed="' + v.feste.includes(id) + '" title="' + esc(quando) + '">' + esc(nome) + '</button>').join('') + '</div>' +
          pezzo('Partono alle ' + numero('ora', v.ora, 7, 20, 'Ora di partenza')));
      } else righe.push('<h3>Sconto</h3>' + pezzo(numero('sconto', v.sconto, 5, 50, 'Sconto in percentuale') + ' %, da 5 a 50'));
      if (v.giorni) {
        const ore = (da, a) => Array.from({ length: a - da + 1 }, (_, i) => [da + i, String(da + i)]);
        righe.push('<h3>Giorni e ore in cui può partire</h3><div class="mz-settimana">' + ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map((x, i) =>
          '<button type="button" data-mz="giorno" data-i="' + (i + 1) + '" aria-pressed="' + v.giorni.includes(i + 1) + '">' + x + '</button>').join('') + '</div>' +
          pezzo('Dalle <select data-mz-num="dalle" aria-label="Dalle ore">' + opzioni(ore(0, 23), v.dalle) + '</select> alle <select data-mz-num="alle" aria-label="Alle ore">' + opzioni(ore(1, 24), v.alle) + '</select>'));
      }
      $('#mz-corpo').innerHTML = '<div class="mz-stretto largo">' + righe.map((x) => '<div class="mz-gruppo">' + x + '</div>').join('') + '<p class="mz-riquadro" id="mz-conto" role="status"></p>' +
        '<div class="azioni"><button type="button" class="bottone primario" data-mz="salva-regole">Salva</button><button type="button" class="mz-link grigio" data-mz="partenza">Torna alla frequenza di partenza</button><span class="nota" id="mz-esito" role="status"></span></div></div>';
      aggiornaFrequenza();
      if (fuoco) $(fuoco)?.focus();
    }
    // Dopo ogni modifica: esito, striscia, conti delle fasce e tasto Salva. I campi non si ridisegnano mentre si scrive.
    function aggiornaFrequenza() {
      const t = MZ.tipo, v = valori(t), p = R.problema(t, v), c = $('#mz-conto');
      c.textContent = p || esitoFrequenza();
      c.classList.toggle('errore', Boolean(p));
      $('[data-mz="salva-regole"]').disabled = Boolean(p);
      if (t === 'studio') {
        if (!p) $('#mz-striscia').innerHTML = striscia(v.fasce);
        $$('[data-mz-conta]').forEach((e) => { e.textContent = p ? '' : quanteEmail(v.fasce[e.dataset.mzConta]); });
      }
      $('#mz-esito').textContent = MZ.regole[t] ? 'Modifiche non ancora salvate.' : '';
    }

    // ---- manda ora
    const gruppo = () => {
      const g = MZ.d.messaggi[MZ.tipo].gruppi;
      const mio = g.find((x) => x.id === MZ.gruppo[MZ.tipo]) || g[MZ.tipo === 'saluto' ? 1 : 0];
      if (MZ.tipo !== 'auguri' || mio.id === 'elenco') return mio;
      const n = MZ.d.messaggi.auguri.possibili[festaScelta()];
      return { ...mio, tutti: n, liberi: n };
    };
    const inElenco = () => gruppo().id === 'elenco';
    const possibili = () => { const g = gruppo(); return MZ.salta ? g.liberi : g.tutti; };
    const daMandare = () => (inElenco() ? MZ.scelti.size : Math.max(0, Math.min(Math.trunc(Number(quante(MZ.tipo))) || 0, possibili())));
    function nomeMessaggio() {
      if (MZ.tipo === 'studio' && MZ.scelta === 'assenza') return null;
      if (MZ.tipo === 'auguri') return riempito(salvato('auguri/it/' + festaScelta()).oggetto);
      const k = MZ.tipo === 'studio' ? 'studio/it/' + MZ.scelta : MZ.tipo === 'lega' ? 'lega-ora/it' : MZ.tipo === 'offerta' ? 'offerta/it' : 'saluto';
      return salvato(k).oggetto.replace('{sconto}', MZ.d.messaggi.offerta.valori.sconto + '%').replace(/\{nome\}/g, 'Andrea').replace('{lega}', 'Pitagora').replace('{adesso}', '3ª').replace('{argomento}', 'Limiti').replace('{materia}', 'Analisi 1');
    }
    function schedaOra() {
      const g = gruppo(), m = MZ.d.messaggi[MZ.tipo];
      const studio = MZ.tipo === 'auguri' ? '<label class="mz-campo">Quale festa<select data-mz-scelta="festa">' + opzioni(R.feste.map(voceFesta), festaScelta()) + '</select></label>'
        : MZ.tipo !== 'studio' ? '' : '<label class="mz-campo">Quale messaggio<select data-mz-scelta="scelta">' +
        opzioni([['assenza', 'Per ognuno quello adatto ai suoi giorni di assenza'], ...MZ.d.fasi.flatMap((f, i) => Object.keys(MZ.d.originali).filter((x) => x.startsWith('studio/it/' + i + '/')).map((x, j) => [i + '/' + j, 'Dal ' + f.dal + 'º giorno · ' + riempito(salvato(x).oggetto)]))], MZ.scelta) + '</select></label>';
      $('#mz-corpo').innerHTML = '<div class="mz-stretto">' + studio +
        '<label class="mz-campo">A chi<select data-mz-scelta="gruppo">' + opzioni(m.gruppi.map((x) => [x.id, x.nome]), g.id) + '</select></label>' +
        (inElenco() ? '<div class="mz-elenco"><label class="mz-campo">Cerca lo studente<input type="search" id="mz-cerca" placeholder="Nome o email" value="' + esc(MZ.q) + '"></label><div class="filtri" id="mz-scelti"></div><div class="mz-lista" id="mz-lista"><p class="nota">Caricamento…</p></div></div>'
          : '<div class="mz-quante"><label class="mz-campo">Quante persone<input type="number" min="1" step="1" inputmode="numeric" id="mz-quante" value="' + esc(quante(MZ.tipo)) + '"></label><div class="filtri">' +
            [10, 50, 100].map((n) => '<button type="button" class="filtro" data-mz-n="' + n + '">' + n + '</button>').join('') + '<button type="button" class="filtro" data-mz-n="tutti">Tutti</button></div></div>' +
            '<p class="nota" id="mz-possibili"></p>') +
        (MZ.tipo === 'auguri' ? '' : '<label class="mz-spunta"><input type="checkbox" id="mz-salta"' + (MZ.salta ? ' checked' : '') + '>Salta chi ha già ricevuto un’email nelle ultime 24 ore</label>') +
        '<div class="mz-riquadro mz-invio" id="mz-invio"></div>' +
        '<p class="nota">Restano sempre fuori gli account sospesi e chi ha disattivato queste email.' + (MZ.tipo === 'offerta' ? ' L’offerta arriva solo a chi ha dato il consenso.' : MZ.tipo === 'saluto' ? ' Il saluto arriva una volta sola: chi lo ha già ricevuto non compare né nei gruppi né nell’elenco.' : MZ.tipo === 'auguri' ? ' Gli stessi auguri arrivano una volta sola per persona, anche se l’invio automatico è acceso.' : MZ.tipo === 'lega' ? ' Il messaggio dice la posizione di adesso; il testo si cambia in «Messaggio», alla voce «Quando premo Manda ora».' : '') + '</p></div>';
      if (inElenco()) { disegnaScelti(); cercaStudenti(0); }
      aggiornaOra();
    }
    function aggiornaOra() {
      const casella = $('#mz-invio');
      if (!casella) return;
      const g = gruppo(), p = $('#mz-possibili'), l = MZ.d.limiti;
      if (p) p.textContent = (g.tutti ? 'In questo gruppo ' + (g.tutti === 1 ? 'c’è 1 persona' : 'ci sono ' + nf.format(g.tutti) + ' persone') + (g.tutti - g.liberi ? (g.liberi ? ', di cui ' + nf.format(g.tutti - g.liberi) : ', già raggiunte tutte') + (g.liberi ? ' con' : ' da') + ' un’email nelle ultime 24 ore' : '') + '. Si parte da chi è arrivato più di recente.' : 'In questo gruppo non c’è nessuno.') +
        (g.gia ? ' Fuori ' + (g.gia === 1 ? 'dal conto c’è 1 iscritto che lo ha' : 'dal conto ci sono ' + nf.format(g.gia) + ' iscritti che lo hanno') + ' già ricevuto.' : '');
      const n = daMandare(), nome = nomeMessaggio();
      casella.classList.toggle('chiedi', MZ.passo === 1);
      if (MZ.lotto && MZ.lotto.tipo === MZ.tipo) {
        const s = MZ.lotto;
        const fatto = s ? s.inviate : 0, tot = s ? s.totale : n;
        const altri = s ? [s.saltate && nf.format(s.saltate) + ' saltate perché non possono più riceverla', s.errori && nf.format(s.errori) + ' con indirizzo rifiutato', s.incerte && nf.format(s.incerte) + ' non confermate', s.annullate && nf.format(s.annullate) + ' fermate'].filter(Boolean) : [];
        casella.innerHTML = '<span role="status">' + (MZ.invia ? 'Invio in corso: ' + nf.format(fatto) + ' di ' + nf.format(tot) + '…'
          : (MZ.esito ? esc(MZ.esito) + ' ' : '') + (fatto === 1 ? 'Partita 1 email' : 'Partite ' + nf.format(fatto) + ' email') + (altri.length ? '; ' + altri.join(', ') : '') + '.' + (s && s.chiuso ? ' Le trovi nel registro degli invii.' : '')) + '</span>' +
          (MZ.invia ? '<button type="button" class="bottone" data-mz="ferma">Ferma</button>' : s && !s.chiuso ? '<button type="button" class="bottone primario" data-mz="continua">Continua</button><button type="button" class="bottone" data-mz="ferma">Ferma qui</button>'
            : '<button type="button" class="bottone" data-mz="altro-invio">Nuovo invio</button>');
        return;
      }
      const cosa = MZ.passo === 1 ? 'Confermi l’invio a ' + persone(n) + '? Un’email partita non si può richiamare.'
        : !n ? (inElenco() ? 'Scegli gli studenti dall’elenco.' : g.tutti && !possibili() ? 'Chi c’è in questo gruppo ha già ricevuto un’email nelle ultime 24 ore.' : 'Scrivi a quante persone mandarlo.')
        : nome ? 'Il messaggio «' + nome + '» parte subito per ' + persone(n) + '.' : 'Parte subito per ' + persone(n) + ', ' + (n === 1 ? 'con un testo adatto ai suoi giorni di assenza.' : 'ognuna con un testo adatto ai suoi giorni di assenza.');
      const troppe = MZ.tipo !== 'auguri' && n > l.restano;
      const nota = troppe ? 'Oggi si possono mandare ancora ' + nf.format(l.restano) + ' email, su ' + nf.format(l.tetto) + ' al giorno.'
        : MZ.tipo !== 'auguri' && l.consiglio !== null && n > l.consiglio ? 'Fino al 30 dicembre gli invii crescono un po’ alla volta, per non finire nello spam: ' + (l.consiglio ? 'oggi conviene restare entro ' + persone(l.consiglio) + '.' : 'per oggi ne sono già partite ' + nf.format(l.inviate) + ', conviene aspettare domani.') : '';
      casella.innerHTML = '<span>' + esc(cosa) + (nota ? '<small>' + esc(nota) + '</small>' : '') + (MZ.esito ? '<small role="alert">' + esc(MZ.esito) + '</small>' : '') + '</span>' +
        (MZ.passo === 1 ? '<button type="button" class="bottone" data-mz="annulla">Annulla</button>' : '') +
        '<button type="button" class="bottone primario" data-mz="manda"' + (!n || troppe || MZ.invia || !MZ.d.disponibile ? ' disabled' : '') + '>' + (MZ.passo === 1 ? 'Sì, manda adesso' : n ? 'Manda ora a ' + persone(n) : 'Manda ora') + '</button>';
    }
    function disegnaScelti() {
      const c = $('#mz-scelti');
      if (c) c.innerHTML = [...MZ.scelti].map(([e, nome]) => '<button type="button" class="filtro" data-mz-togli="' + esc(e) + '" aria-label="Togli ' + esc(nome || e) + '">' + esc(nome || e) + ' ×</button>').join('');
    }
    let attesaCerca = 0, giroCerca = 0;
    function cercaStudenti(ritardo = 300) {
      clearTimeout(attesaCerca);
      attesaCerca = setTimeout(async () => {
        const mia = ++giroCerca;
        try {
          const r = await messaggiApi('cerca', { tipo: MZ.tipo, q: MZ.q });
          const lista = $('#mz-lista');
          if (mia !== giroCerca || !lista) return;
          lista.innerHTML = r.errore ? '<p class="nota">' + esc(r.errore) + '</p>' : r.righe.length ? r.righe.map((x) => {
            const fuori = x.no || (MZ.salta && MZ.tipo !== 'auguri' && x.daPoco ? 'Email nelle ultime 24 ore' : '');
            return '<label' + (fuori ? ' class="fuori"' : '') + '><input type="checkbox" value="' + esc(x.email) + '" data-nome="' + esc(x.nome) + '"' + (MZ.scelti.has(x.email) ? ' checked' : '') + (fuori ? ' disabled' : '') + '><span><b>' + esc(x.nome || x.email) + '</b>' +
              '<small>' + esc([x.nome ? x.email : '', x.pagato ? 'ha già pagato ' + eur.format(x.pagato) : '', fuori].filter(Boolean).join(' · ')) + '</small></span></label>';
          }).join('') + (r.totale > r.righe.length ? '<p class="nota">Altri ' + nf.format(r.totale - r.righe.length) + ': scrivi il nome o l’email per trovarli.</p>' : '')
            : '<p class="nota">Nessuno studente a cui si può mandare questo messaggio.</p>';
        } catch (e) { const lista = $('#mz-lista'); if (lista) lista.textContent = e.message; }
      }, ritardo);
    }
    // Se nel frattempo si cambia pagina della dashboard e si torna, l'avanzamento si scrive nella pagina nuova.
    MZ.vedi = () => { if (vivo()) aggiornaOra(); };
    MZ.ricarica = () => ricarica();
    async function mandaBlocchi() {
      MZ.invia = true; MZ.esito = '';
      MZ.vedi();
      let vuoti = 0;
      try {
        while (MZ.invia && MZ.lotto && !MZ.lotto.chiuso) {
          const r = await messaggiApi('invia', { id: MZ.lotto.id });
          if (r.lotto) MZ.lotto = r.lotto;
          if (r.errore) { MZ.esito = r.errore; break; }
          if (r.occupato) { if (++vuoti > 30) { MZ.esito = 'L’invio è ancora in lavorazione.'; break; } await new Promise((ok) => setTimeout(ok, 2000)); }
          else vuoti = 0;
          MZ.vedi();
        }
      } catch (e) { MZ.esito = e.message; }
      MZ.invia = false;
      await MZ.ricarica().catch(() => {});
      MZ.vedi();
    }

    async function ricarica() {
      const d = await messaggiApi('quadro');
      if (!d.messaggi) throw new Error(d.errore || 'Dati non disponibili.');
      MZ.d = d;
      if (!vivo()) return;
      if (d.risposte) segnaPosta(d.risposte.nuove);
      disegnaTabella();
    }
    function apri(tipo, scheda) {
      if (MZ.tipo !== tipo) { MZ.scelti = new Map(); MZ.q = ''; if (!MZ.invia) MZ.lotto = null; MZ.lingua = 'it'; MZ.legaOra = false; }
      Object.assign(MZ, { tipo, tab: scheda, passo: 0, esito: '' });
      disegnaTabella(); disegnaPannello();
    }
    const nota = (t) => { const e = $('#mz-esito'); if (e) e.textContent = t; };

    casa.addEventListener('change', async (e) => {
      const el = e.target;
      if (el.dataset.mzNum) {
        // La fascia dopo, se era attaccata a questa, si sposta con lei.
        const [, i, campo] = el.dataset.mzNum.split('.'), f = campo === 'al' && bozza().fasce, dopo = f && f[Number(i) + 1];
        if (dopo && el.dataset.prima && dopo.dal === Number(el.dataset.prima) + 1 && f[i].al < dopo.al) {
          dopo.dal = f[i].al + 1;
          $('[data-mz-num="fasce.' + (Number(i) + 1) + '.dal"]').value = dopo.dal;
          aggiornaFrequenza();
        }
        delete el.dataset.prima;
      } else if (el.dataset.mzScelta) {
        const s = el.dataset.mzScelta;
        if (s === 'gruppo') { MZ.gruppo[MZ.tipo] = el.value; MZ.passo = 0; schedaOra(); return; }
        if (s === 'scelta') { MZ.scelta = el.value; MZ.passo = 0; aggiornaOra(); return; }
        if (s === 'lega') MZ.legaOra = el.value === 'si'; else MZ[s] = el.value;
        if (s === 'fase') MZ.n = '0';
        if (s === 'festa') { delete MZ.quante.auguri; MZ.passo = 0; disegnaTabella(); if (MZ.tab === 'ora') { schedaOra(); return; } }
        schedaMessaggio();
      } else if (el.id === 'mz-salta') { MZ.salta = el.checked; MZ.passo = 0; if (inElenco()) cercaStudenti(0); aggiornaOra(); }
      else if (el.closest('#mz-lista')) {
        if (el.checked) MZ.scelti.set(el.value, el.dataset.nome); else MZ.scelti.delete(el.value);
        MZ.passo = 0; disegnaScelti(); aggiornaOra();
      }
    });
    casa.addEventListener('input', (e) => {
      const el = e.target;
      if (el.dataset.mzNum) {
        const strada = el.dataset.mzNum.split('.'), campo = strada.pop(), dove = strada.reduce((x, k) => x[k], bozza());
        if (campo === 'al' && !el.dataset.prima) el.dataset.prima = dove.al;
        dove[campo] = campo === 'unita' ? el.value : el.value === '' ? null : Number(el.value);
        aggiornaFrequenza();
      } else if (el.dataset.mzQuante) {
        MZ.quante[el.dataset.mzQuante] = el.value;
        if (MZ.tipo === el.dataset.mzQuante && MZ.tab === 'ora') { const q = $('#mz-quante'); if (q) q.value = el.value; MZ.passo = 0; aggiornaOra(); }
      } else if (el.id === 'mz-quante') {
        MZ.quante[MZ.tipo] = el.value; MZ.passo = 0; aggiornaOra();
        const r = $('[data-mz-quante="' + MZ.tipo + '"]'); if (r) r.value = el.value;
      } else if (el.id === 'mz-oggetto' || el.id === 'mz-testo') {
        MZ.bozze[chiave()] = { oggetto: $('#mz-oggetto').value, testo: $('#mz-testo').value };
        nota('Modifiche non ancora salvate.'); anteprima();
      } else if (el.id === 'mz-cerca') { MZ.q = el.value; cercaStudenti(); }
    });
    casa.addEventListener('click', async (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.mzApri) {
        apri(b.dataset.mzApri, b.dataset.tab);
        const p = $('.mz-pannello'); if (p) p.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        return;
      }
      if (b.dataset.mzTab) { MZ.tab = b.dataset.mzTab; MZ.passo = 0; disegnaPannello(); return; }
      if (b.dataset.mzN) { MZ.quante[MZ.tipo] = b.dataset.mzN === 'tutti' ? String(possibili()) : b.dataset.mzN; MZ.passo = 0; schedaOra(); disegnaTabella(); return; }
      if (b.dataset.mzTogli) { MZ.scelti.delete(b.dataset.mzTogli); MZ.passo = 0; disegnaScelti(); cercaStudenti(0); aggiornaOra(); return; }
      const azione = b.dataset.mz, k = MZ.tipo ? chiave() : '';
      if (azione === 'chiudi') { MZ.tipo = null; disegnaTabella(); disegnaPannello(); return; }
      if (azione === 'annulla') { MZ.passo = 0; aggiornaOra(); return; }
      if (azione === 'altro-invio') { MZ.lotto = null; MZ.passo = 0; MZ.esito = ''; MZ.scelti = new Map(); schedaOra(); return; }
      if (azione === 'manda' && MZ.passo === 0) { MZ.passo = 1; MZ.esito = ''; aggiornaOra(); $('[data-mz="manda"]')?.focus(); return; }
      b.disabled = true;
      try {
        if (azione === 'manda') {
          const r = await messaggiApi('prepara', { tipo: MZ.tipo, gruppo: gruppo().id, quante: daMandare(), emails: [...MZ.scelti.keys()], salta: MZ.salta, scelta: MZ.tipo === 'auguri' ? festaScelta() : MZ.scelta });
          MZ.passo = 0;
          if (r.errore) { MZ.esito = r.errore; aggiornaOra(); return; }
          MZ.lotto = r.lotto;
          delete MZ.quante.auguri;
          await mandaBlocchi();
        } else if (azione === 'continua') {
          const l = MZ.lotto && !MZ.lotto.chiuso ? MZ.lotto : MZ.d.lotto;
          apri(l.tipo, 'ora'); MZ.lotto = l;
          disegnaTabella(); await mandaBlocchi();
        } else if (azione === 'ferma') {
          const l = MZ.lotto && !MZ.lotto.chiuso ? MZ.lotto : MZ.d.lotto;
          MZ.invia = false;
          const r = await messaggiApi('ferma', { id: l.id });
          if (r.lotto && MZ.lotto) MZ.lotto = r.lotto;
          MZ.esito = '';
          await ricarica(); aggiornaOra(); avviso('Invio fermato');
        } else if (azione === 'leva') {
          const m = MZ.d.messaggi[MZ.tipo], r = await messaggiApi('interruttore', { tipo: MZ.tipo, attivo: !m.attivo });
          if (r.errore) throw new Error(r.errore);
          m.attivo = r.attivo;
          disegnaTabella(); disegnaPannello(); avviso(m.attivo ? 'Attivata' : 'Messa in pausa: da sola non parte più');
        } else if (azione === 'aggiungi-fascia') {
          const f = bozza().fasce, dal = (f.at(-1)?.al || 0) + 1;
          if (dal > 365) { avviso('Le fasce arrivano già a 365 giorni.'); return; }
          f.push({ dal, al: Math.min(365, dal + 29), n: 1, m: 7 });
          schedaFrequenza('[data-mz-num="fasce.' + (f.length - 1) + '.al"]');
        } else if (azione === 'togli-fascia') {
          bozza().fasce.splice(Number(b.dataset.i), 1); schedaFrequenza('[data-mz="aggiungi-fascia"]');
        } else if (azione === 'giorno') {
          const v = bozza(), g = Number(b.dataset.i);
          v.giorni = v.giorni.includes(g) ? v.giorni.filter((x) => x !== g) : [...v.giorni, g].sort();
          b.setAttribute('aria-pressed', v.giorni.includes(g)); aggiornaFrequenza();
        } else if (azione === 'festa') {
          const v = bozza(), f = b.dataset.i;
          v.feste = v.feste.includes(f) ? v.feste.filter((x) => x !== f) : [...v.feste, f];
          b.setAttribute('aria-pressed', v.feste.includes(f)); aggiornaFrequenza();
        } else if (azione === 'partenza') {
          MZ.regole[MZ.tipo] = copia(MZ.d.messaggi[MZ.tipo].partenza); schedaFrequenza('[data-mz="salva-regole"]');
        } else if (azione === 'salva-regole') {
          const r = await messaggiApi('regole', { tipo: MZ.tipo, regole: valori(MZ.tipo) });
          if (r.errore) throw new Error(r.errore);
          MZ.d.messaggi[MZ.tipo].valori = r.regole; delete MZ.regole[MZ.tipo];
          disegnaTabella(); schedaFrequenza(); nota('Salvata: vale da adesso.');
        } else if (azione === 'salva-testo') {
          const v = testo(k), r = await messaggiApi('testo', { chiave: k, oggetto: v.oggetto, testo: v.testo });
          if (r.errore) { nota(r.errore); return; }
          if (r.mio) MZ.d.testi[k] = r.mio; else delete MZ.d.testi[k];
          delete MZ.bozze[k];
          schedaMessaggio(); nota(r.mio ? 'Salvato: vale dalla prossima email.' : 'È il testo originale.');
        } else if (azione === 'originale') {
          if (MZ.d.testi[k] && !(await conferma('Tornare al testo originale?', 'Il testo che hai salvato per questo messaggio si cancella.', 'Torna all’originale'))) return;
          if (MZ.d.testi[k]) { const r = await messaggiApi('testo', { chiave: k, originale: true }); if (r.errore) throw new Error(r.errore); delete MZ.d.testi[k]; }
          delete MZ.bozze[k];
          schedaMessaggio();
        } else if (azione === 'prova') {
          const v = testo(k);
          nota('Invio della prova…');
          const r = await messaggiApi('prova', { chiave: k, oggetto: v.oggetto, testo: v.testo, sconto: valori('offerta').sconto });
          nota(r.ok ? 'Prova partita: arriva al tuo indirizzo, con i dati di Andrea.' : r.errore);
        }
      } catch (x) { nota(x.message); if (azione !== 'salva-testo') avviso(x.message); }
      finally { b.disabled = false; }
    });

    if (MZ.d) { disegnaTabella(); disegnaPannello(); }
    ricarica().then(() => { if (vivo() && !pan.firstChild) disegnaPannello(); else if (vivo() && MZ.tab === 'ora') aggiornaOra(); })
      .catch((e) => { if (vivo() && !MZ.d) tab.innerHTML = '<section class="card"><p class="vuoto">' + esc(e.message) + '</p></section>'; });
  }

  function registroEmail() {
    const tipi = { studio: 'Riprendi lo studio', saluto: 'Saluto ai nuovi iscritti', lega: 'Sorpasso in lega', 'offerta-24h': 'Offerta 24 ore', auguri: 'Auguri per le feste' };
    const giornoBreve = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'short', timeZone: 'Europe/Rome' });
    const ora = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome' });
    const voci = (lista, v) => lista.map(([id, t]) => '<option value="' + esc(id) + '"' + (id === v ? ' selected' : '') + '>' + esc(t) + '</option>').join('');
    $('#email-corpo').innerHTML = '<section class="card mz-registro"><div class="mz-filtri">' +
      '<label class="mz-campo">Periodo<select data-f="giorni">' + voci(PERIODI.map((n) => [String(n), n === 0 ? 'Da sempre' : 'Ultimi ' + n + ' giorni']), filtriEmail.giorni) + '</select></label>' +
      '<label class="mz-campo">Giorno<select data-f="giorno"><option value="">Tutti</option></select></label>' +
      '<label class="mz-campo">Email<select data-f="tipo">' + voci([['', 'Tutte'], ...Object.entries(tipi), ...Object.entries(TIPI_EMAIL).filter(([id]) => !tipi[id])], filtriEmail.tipo) + '</select></label>' +
      '<label class="mz-campo">Come è partita<select data-f="modo">' + voci([['', 'Da sola o con «Manda ora»'], ['sola', 'Da sola'], ['ora', 'Con «Manda ora»']], filtriEmail.modo) + '</select></label></div>' +
      '<div class="mz-cifre" id="mz-cifre" role="status">Caricamento…</div>' +
      '<div class="tabella tabella-email-invii"><table><thead><tr><th scope="col">Data e ora</th><th scope="col">Email</th><th scope="col">Partita</th><th scope="col">A chi</th><th scope="col">Oggetto</th></tr></thead><tbody id="mz-invii"></tbody></table></div>' +
      '<div class="strumenti-tab" id="mz-pagine" hidden><button type="button" class="bottone" data-p="-1">Precedente</button><span class="nota" id="mz-pagina" role="status"></span><button type="button" class="bottone" data-p="1">Successiva</button></div>' +
      '<p class="nota mz-piede" id="mz-copertura"></p></section>';
    const casa = $('.mz-registro');
    let giro = 0;
    async function caricaRegistro() {
      const mio = ++giro;
      try {
        const d = await messaggiApi('storico', filtriEmail);
        if (mio !== giro || !casa.isConnected) return;
        if (!Array.isArray(d.invii)) throw new Error(d.errore || 'Dati non disponibili.');
        const per = {};
        d.conteggi.forEach((r) => { per[r.giorno] = (per[r.giorno] || 0) + r.n; });
        $('[data-f="giorno"]', casa).innerHTML = '<option value="">Tutti</option>' + voci(d.giorni.map((g) => [g.giorno, giornoBreve.format(new Date(g.giorno + 'T12:00:00Z')) + ' · ' + nf.format(per[g.giorno] || 0)]), filtriEmail.giorno);
        const cifra = (n, t) => '<div><b>' + nf.format(n) + '</b><span>' + t + '</span></div>';
        $('#mz-cifre').innerHTML = cifra(d.totale, d.totale === 1 ? 'inviata' : 'inviate') + cifra(d.coda, 'in coda') + cifra(d.errori, 'con errore') + cifra(d.acquisti, 'acquisti nei 7 giorni dopo un’email');
        const modi = { ora: 'Manda ora', mano: 'A mano', sola: 'Da sola' };
        $('#mz-invii').innerHTML = d.invii.length ? d.invii.map((r) => '<tr><td>' + esc(r.solo_data ? giornoBreve.format(r.inviato) : ora.format(r.inviato)) + '</td><td>' + esc(tipi[r.tipo] || TIPI_EMAIL[r.tipo] || r.tipo) +
          '</td><td>' + modi[r.modo] + '</td><td>' + esc(r.email) + '</td><td>' + esc(r.oggetto || '—') + '</td></tr>').join('') : '<tr><td colspan="5"><div class="vuoto">Nessun invio con questi filtri.</div></td></tr>';
        filtriEmail.pagina = d.pagina;
        $('#mz-pagine').hidden = d.pagine <= 1;
        $('[data-p="-1"]', casa).disabled = d.pagina <= 1; $('[data-p="1"]', casa).disabled = d.pagina >= d.pagine;
        $('#mz-pagina').textContent = 'Pagina ' + d.pagina + ' di ' + d.pagine;
        $('#mz-copertura').textContent = 'Il registro è completo dal ' + giornoBreve.format(d.copertura) + '; per i giorni prima ci sono gli invii recuperati.';
      } catch (e) { if (mio === giro && casa.isConnected) { $('#mz-cifre').textContent = e.message; $('#mz-invii').innerHTML = ''; } }
    }
    casa.addEventListener('change', (e) => {
      const f = e.target.dataset.f;
      if (!f) return;
      Object.assign(filtriEmail, { pagina: 1, [f]: e.target.value }, f === 'giorni' ? { giorno: '' } : {});
      caricaRegistro();
    });
    casa.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b) { filtriEmail.pagina += Number(b.dataset.p); caricaRegistro(); } });
    caricaRegistro();
  }

  function segnalazioni() {
    if (!$('#s-elenco')) $('#vista').innerHTML = '<section class="card"><header><h2>Segnalazioni di errori</h2><span class="nota" id="s-conta"></span></header><div class="corpo" id="s-elenco"><p class="nota" style="margin:0">Caricamento…</p></div></section>';
    // Segnalazioni dal tasto «Segnala un errore» delle pagine di studio: prima quelle da leggere.
    const elenca = async () => {
      const d = await api('segnalazioni').catch(() => null); if (!d || !$('#s-elenco')) return;
      const da = d.righe.filter((x) => !x.letta).length;
      $('#s-conta').textContent = d.righe.length ? da + ' da leggere · ' + d.righe.length + ' in tutto' : '';
      $('#s-elenco').innerHTML = d.righe.length ? '<div class="elenco-m">' + prime('segnalazioni', d.righe).map((x) =>
        '<div class="riga-m segnalazione' + (x.letta ? ' letta' : '') + '" style="display:block;opacity:' + (x.letta ? '.55' : '1') + '">' +
        '<div style="display:flex;gap:.6rem;align-items:baseline;flex-wrap:wrap"><a href="' + esc(x.pagina) + '" target="_blank" rel="noopener"><b>' + esc(x.titolo || x.pagina) + '</b></a>' +
        (x.punto ? '<span class="nota">' + esc(x.punto) + '</span>' : '') + '<span class="nota" style="margin-left:auto">' + dataOra(new Date(x.quando).toISOString()) + '</span></div>' +
        '<p style="margin:.35rem 0;white-space:pre-wrap">' + esc(x.testo) + '</p>' +
        '<div style="display:flex;gap:.6rem;align-items:center;flex-wrap:wrap"><span class="nota">' + (x.email ? esc(x.email) : 'senza email') + '</span>' +
        '<button type="button" class="bottone" style="margin-left:auto" data-letta="' + x.id + '" data-v="' + (x.letta ? 0 : 1) + '">' + (x.letta ? 'Rimetti da leggere' : 'Fatto') + '</button></div></div>').join('') + '</div>' + tastoTutte('segnalazioni', d.righe.length)
        : '<p class="nota" style="margin:0">Nessuna segnalazione. Il tasto «Segnala un errore» è in fondo a teoria, schede ed esercizi.</p>';
      $$('#s-elenco [data-letta]').forEach((b) => b.addEventListener('click', async () => {
        b.disabled = true; await api('segnalazione-letta', { id: Number(b.dataset.letta), letta: b.dataset.v === '1' }); elenca();
      }));
    };
    elenca();
  }

  function strumenti() {
    if ($('#f-attiva') && !rifai) return; // un modulo che si sta compilando resta com'è
    $('#vista').innerHTML = '<div class="due pari">' +
      '<section class="card"><header><h2>Attiva materie a mano</h2></header><div class="corpo"><form class="modulo" id="f-attiva">' +
      '<p class="nota" style="margin:0">Per chi ha pagato in altro modo. Se lo studente non ha ancora un account, trova le materie appena si registra con questa email.</p>' +
      '<div class="campo"><label for="a-email">Email dello studente</label><input id="a-email" type="email" required placeholder="nome@esempio.it" list="email-note"></div>' +
      '<datalist id="email-note">' + S.studenti.map((s) => '<option value="' + esc(s.email) + '">').join('') + '</datalist>' +
      '<div class="campo"><label>Materie</label><div class="scelte">' + A_PAGAMENTO.map((m) => '<label class="scelta-m" style="--c:' + M[m].colore + '"><input type="checkbox" value="' + m + '"><i class="punto"></i>' + esc(breveMateria(m)) + '</label>').join('') + '</div></div>' +
      '<div class="azioni"><button class="bottone primario" type="submit">Attiva</button></div><div id="esito-attiva"></div></form></div></section>' +
      '<section class="card"><header><h2>Password provvisoria</h2></header><div class="corpo"><form class="modulo" id="f-reset">' +
      '<p class="nota" style="margin:0">Per chi ha dimenticato la password. La vecchia smette di funzionare e i suoi dispositivi vengono scollegati.</p>' +
      '<div class="campo"><label for="r-email">Email dell’account</label><input id="r-email" type="email" required placeholder="nome@esempio.it" list="email-note"></div>' +
      '<div class="azioni"><button class="bottone" type="submit">Genera password provvisoria</button></div><div id="esito-reset"></div></form></div></section>' +
      '<section class="card"><header><h2>Collegamenti rapidi</h2></header><div class="corpo"><div class="azioni">' +
      '<a class="bottone" href="/admin/vendite-stripe">Stripe · vendite digitali</a><a class="bottone" href="https://vendors.paddle.com/transactions-v2" target="_blank" rel="noopener">Paddle · storico transazioni</a>' +
      '<a class="bottone" href="https://vendors.paddle.com/payouts" target="_blank" rel="noopener">Paddle · pagamenti a te</a>' +
      '<a class="bottone" href="https://dash.cloudflare.com/" target="_blank" rel="noopener">Cloudflare</a>' +
      '</div></div></section></div>';
    $('#f-attiva').addEventListener('submit', async (e) => {
      e.preventDefault(); const email = $('#a-email').value.trim(); const materie = $$('#f-attiva .scelta-m input:checked').map((i) => i.value);
      if (!materie.length) { avviso('Scegli almeno una materia'); return; }
      const r = await api('abilita', { email, materie });
      $('#esito-attiva').innerHTML = '<div class="risultato">' + (r.errore ? esc(r.errore) : 'Fatto: ' + materie.map(breveMateria).join(', ') + ' per <b>' + esc(email) + '</b>. ' + (r.account ? 'Le vede già nel suo account.' : 'Le troverà appena si registra con questa email.')) + '</div>';
      if (!r.errore) { e.target.reset(); carica(true); }
    });
    $('#f-reset').addEventListener('submit', async (e) => {
      e.preventDefault(); const email = $('#r-email').value.trim();
      if (!(await conferma('Generare una password provvisoria?', 'La password attuale di ' + email + ' smette di funzionare.', 'Genera'))) return;
      const r = await api('reset', { email }); $('#esito-reset').innerHTML = risultatoPassword(email, r); collegaCopia($('#esito-reset'));
    });
  }

  // ---------- avvisi e conferme nella pagina ----------
  let tt; function avviso(t) { const el = $('#toast'); el.textContent = t; el.classList.add('visibile'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('visibile'), 2600); }
  function conferma(titolo, testo, azione) {
    return new Promise((ok) => {
      const d = document.createElement('div'); d.className = 'dialogo';
      d.innerHTML = '<div class="scatola" role="alertdialog" aria-modal="true"><h3>' + esc(titolo) + '</h3><p>' + esc(testo) + '</p><div class="azioni"><button type="button" class="bottone" data-r="0">Annulla</button><button type="button" class="bottone primario" data-r="1">' + esc(azione) + '</button></div></div>';
      document.body.appendChild(d); $('[data-r="1"]', d).focus();
      const fine = (v) => { d.remove(); ok(v); };
      d.addEventListener('click', (e) => { if (e.target === d) fine(false); const b = e.target.closest('[data-r]'); if (b) fine(b.dataset.r === '1'); });
      d.addEventListener('keydown', (e) => { if (e.key === 'Escape') fine(false); });
    });
  }

  // ---------- navigazione e avvio ----------
  function daHash() {
    const h = location.hash.slice(1);
    const prima = vista;
    vista = VISTE[h] ? h : 'panoramica';
    if (!D) return;
    disegna();
    if ($('#app').hidden) return;
    if (vista === 'leghe') caricaLeghe();
    else if (prima === 'leghe' && Date.now() - aggiornato >= 180000) carica(true);
  }
  window.addEventListener('hashchange', () => { menuChiuso = false; daHash(); });
  $('.lato nav').addEventListener('click', (e) => {
    const a = e.target.closest('[data-area][aria-expanded]');
    if (!a || a.dataset.area !== areaDi(vista)[0] || $('.lato').getBoundingClientRect().top > 0) return; // al telefono la voce porta alla prima pagina
    e.preventDefault(); menuChiuso = !menuChiuso; segnaMenu();
  });
  $$('.segmenti button').forEach((b) => b.addEventListener('click', () => { periodo = Number(b.dataset.giorni); if (D) aggiornaGiorni(); try { localStorage.setItem('dash-giorni', periodo); } catch {} disegna(); }));
  $('#aggiorna').addEventListener('click', () => { rifai = true; carica(); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tutte]'); if (!b) return;
    const chiave = b.dataset.tutte, chiuso = aperti.delete(chiave), y = window.scrollY;
    if (!chiuso) aperti.add(chiave);
    disegna();
    window.scrollTo(0, y);
    const torna = () => { const n = $('[data-tutte="' + chiave + '"]'); if (n) { n.focus({ preventScroll: true }); if (chiuso) n.scrollIntoView({ block: 'center' }); } };
    if (vista === 'segnalazioni') setTimeout(torna, 400); else torna();
  });
  $('#velo').addEventListener('click', chiudiStudente);
  document.addEventListener('click', (e) => { const r = e.target.closest('tr.cliccabile[data-email], .attivita li[data-email]'); if (r) apriStudente(r.dataset.email); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && stato.aperto) chiudiStudente();
    if (e.key === 'Enter' && e.target.matches('tr.cliccabile')) apriStudente(e.target.dataset.email);
    if (e.key === '/' && !e.target.matches('input,textarea,select')) { e.preventDefault(); if (vista !== 'studenti') location.hash = 'studenti'; setTimeout(() => { const c = $('#cerca'); if (c) c.focus(); }, 30); }
  });
  $('#modulo-login').addEventListener('submit', async (e) => {
    e.preventDefault(); const r = await fetch('/admin/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pw: $('#pw').value }) });
    // Da /admin, dopo la password, si apre l'Aula; la parte del sito resta in /admin/sito.
    if (r.ok && location.pathname === '/admin') { location.replace(location.hash.length > 1 ? '/admin/sito' + location.hash : '/admin/aula'); return; }
    if (r.ok) { $('#login-errore').textContent = ''; await carica(); if ($('#app').hidden) $('#login-errore').textContent = 'Password corretta, ma in questo momento i dati non si caricano. Riprova tra qualche minuto.'; } else $('#login-errore').textContent = 'Password sbagliata.';
  });
  $('#esci').addEventListener('click', () => { document.cookie = 'admin=; Max-Age=0; Path=/admin'; fetch('/admin/api/esci', { method: 'POST' }).finally(() => location.replace('/admin')); });
  // Dati ricaricati ogni 3 minuti con la pagina in vista (l'archivio li ricalcola al più ogni 3 minuti:
  // più spesso si superava il limite di righe lette del piano gratuito di Cloudflare).
  setInterval(() => { if (document.visibilityState === 'visible' && !stato.aperto) carica(true); }, 180000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && D && !stato.aperto) carica(true); });
  setInterval(segnaAggiornato, 30000);
  window.addEventListener('posta', (e) => segnaPosta(e.detail));
  setInterval(() => { if (document.visibilityState === 'visible' && !$('#app').hidden) { contaPosta(); contaRecensioni(); contaInn(); } }, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && aggiornato && Date.now() - aggiornato > 60000) carica(true); });
  daHash();
  carica(true);
}
