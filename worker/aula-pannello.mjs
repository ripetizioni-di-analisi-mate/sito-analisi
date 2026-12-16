// Pannello dell'Aula per Carmine (/admin/aula), versione «misto A + B» scelta il 16/12/2026 sulla tavola «Aula — anteprime»:
// barra laterale fissa (come la B), mondo degli Individuali con tabella, filtri e scheda dello studente a destra (come la A),
// mondo dei Gruppi con elenco e dettaglio (come la B), a tutto schermo. Dati da /admin/aula/api/quadro, azioni da /admin/aula/api/<azione>.
// Il codice del browser è la funzione `cliente`, inserita come sorgente: il bundler può inserire chiamate a __name,
// che la pagina definisce vuote.

const CSS = `
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{font-family:Inter,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:#f6f7f9;color:#0f172a;-webkit-font-smoothing:antialiased;font-size:14px}
a{color:#1d4ed8;text-decoration:none}button{font:inherit}
.app{display:flex;min-height:100vh}
.lato{flex:0 0 236px;background:#fff;border-right:1px solid #eef0f3;padding:16px 12px;display:flex;flex-direction:column;gap:2px;position:sticky;top:0;height:100vh;overflow-y:auto}
.interr{display:flex;background:#eef2f7;border-radius:10px;padding:3px;margin-bottom:14px}
.interr a{flex:1;height:32px;border-radius:8px;font-size:13px;font-weight:600;color:#475569;display:flex;align-items:center;justify-content:center}
.interr a.sel{background:#fff;color:#1d4ed8;box-shadow:0 1px 2px rgba(15,23,42,.08)}
.voce{all:unset;box-sizing:border-box;height:38px;border-radius:9px;padding:0 12px;display:flex;align-items:center;gap:10px;font-size:14px;font-weight:500;color:#334155;cursor:pointer;width:100%}
.voce:hover{background:#f6f7f9}.voce.sel{background:#eff4ff;color:#1d4ed8;font-weight:600}
.voce .n{margin-left:auto;font-size:12px;color:#64748b}.voce.sel .n{color:#1d4ed8}
.voce .n.avv{background:#fff4cc;color:#92400e;border-radius:99px;padding:1px 7px}
.voce .n.ross{background:#fdecec;color:#b91c1c;border-radius:99px;padding:1px 7px}
.gruppo-voci{font-size:11px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:.05em;padding:14px 12px 4px}
.corpo{flex:1;min-width:0;display:flex;flex-direction:column}
.testa{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:18px 28px 0}
.testa h1{margin:0;font-size:24px}
.cerca{position:relative;flex:1;min-width:240px}
.cerca input{width:100%;height:40px;border-radius:10px;border:0;background:#fff;box-shadow:inset 0 0 0 1px #e2e8f0;padding:0 14px 0 38px;font:inherit;font-size:14px;color:#0f172a}
.cerca svg{position:absolute;left:13px;top:12px;color:#64748b}
.risultati{position:absolute;left:0;right:0;top:44px;background:#fff;border-radius:12px;box-shadow:0 10px 30px rgba(15,23,42,.14);z-index:30;max-height:60vh;overflow:auto;padding:6px}
.risultati button{all:unset;box-sizing:border-box;display:flex;gap:10px;align-items:center;width:100%;padding:9px 10px;border-radius:8px;cursor:pointer;font-size:14px}
.risultati button:hover,.risultati button.su{background:#f1f5f9}.risultati small{color:#64748b;font-size:12px}
.contenuto{display:flex;gap:20px;align-items:flex-start;padding:18px 28px 40px}
#vista{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px}
.tasto{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:38px;padding:0 14px;border-radius:10px;background:#1d4ed8;color:#fff;font-weight:600;font-size:13px;border:0;cursor:pointer;white-space:nowrap}
.tasto[disabled]{opacity:.55;cursor:default}
.tasto.chiaro{background:#fff;color:#0f172a;box-shadow:inset 0 0 0 1px #d1d5db}.tasto.elimina{background:#fff;color:#b91c1c;box-shadow:inset 0 0 0 1px #fca5a5}
.tasto.elimina-pieno{background:#dc2626;color:#fff}.tasto.p{height:32px;padding:0 11px;font-size:12px;border-radius:9px}
.ico{width:32px;height:32px;border-radius:9px;box-shadow:inset 0 0 0 1px #e2e8f0;display:inline-flex;align-items:center;justify-content:center;color:#334155;background:#fff;border:0;cursor:pointer;flex:none}
.kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.kpi>button{all:unset;box-sizing:border-box;border-radius:14px;padding:12px 16px;display:flex;flex-direction:column;gap:2px;cursor:pointer}
.kpi span{font-size:12px;font-weight:600}.kpi b{font-size:22px}
.filtri select{width:auto}
.kpi>.k-r{background:#fdecec}.k-r span{color:#7f1d1d}.k-r b{color:#b91c1c}
.kpi>.k-g{background:#fff4cc}.k-g span{color:#78350f}.k-g b{color:#92400e}
.kpi>.k-v{background:#e7f5ec}.k-v span{color:#14532d}.k-v b{color:#166534}
.kpi>.k-b{background:#eff4ff}.k-b span{color:#1e3a8a}.k-b b{color:#1d4ed8}
.kpi>.k-n{background:#fff;box-shadow:0 1px 3px rgba(15,23,42,.06)}.k-n span{color:#64748b}
.filtri{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.filtro{all:unset;box-sizing:border-box;height:32px;padding:0 12px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px #e2e8f0;font-size:13px;font-weight:500;display:flex;align-items:center;gap:6px;white-space:nowrap;cursor:pointer}
.filtro.sel{background:#0f172a;color:#fff;box-shadow:none}
.pall{width:8px;height:8px;border-radius:99px;display:inline-block;flex:none}
.filtri select{height:32px;border-radius:9px;border:0;box-shadow:inset 0 0 0 1px #e2e8f0;background:#fff;font:inherit;font-size:13px;padding:0 8px}
.scatola{background:#fff;border-radius:14px;box-shadow:0 1px 3px rgba(15,23,42,.06)}
.tabella{overflow-x:auto}
table.t{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}
.t thead th{text-align:left;font-size:11px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:.04em;padding:11px 14px;border-bottom:1px solid #eef0f3;background:#fbfcfd;white-space:nowrap}
.t td,.t tbody th{padding:9px 14px;border-bottom:1px solid #f1f5f9;vertical-align:middle;text-align:left;font-weight:400}
.t tbody tr:last-child td,.t tbody tr:last-child th{border-bottom:0}
.t tbody tr.cliccabile{cursor:pointer}.t tbody tr.cliccabile:hover{background:#f8fafc}
.t tbody tr.sel{background:#f5f8ff}.t tbody tr.sel th{box-shadow:inset 3px 0 0 #1d4ed8}
.nome b{font-size:14px;display:block}.nome small{font-size:12px;color:#64748b}
.stato{display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}
.s-r{background:#fdecec;color:#b91c1c}.s-g{background:#fff4cc;color:#92400e}.s-v{background:#e7f5ec;color:#166534}.s-b{background:#eff4ff;color:#1d4ed8}.s-n{background:#f1f5f9;color:#475569}
.azioni{display:flex;gap:6px;align-items:center}
.vuoto{color:#64748b;font-size:13px;padding:16px}
.piede{display:flex;justify-content:space-between;font-size:13px;color:#64748b;padding:0 4px}
h2.sez{font-size:13px;font-weight:600;color:#475569;margin:6px 4px 0}
.riga{display:flex;align-items:center;gap:12px;padding:11px 14px;border-bottom:1px solid #f1f5f9}
.riga:last-child{border-bottom:0}.riga .t1{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.riga .t1 b{font-size:14px}.riga .t1 small{font-size:12px;color:#64748b}
.riga.cliccabile{cursor:pointer}.riga.cliccabile:hover{background:#f8fafc}
.barr{text-decoration:line-through;color:#64748b}
.seg{display:flex;gap:3px}.seg span{width:13px;height:6px;border-radius:3px;background:#e5e7eb}
.scheda{flex:0 0 400px;max-width:420px;background:#fff;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:14px;box-shadow:0 1px 3px rgba(15,23,42,.06);position:sticky;top:16px;max-height:calc(100vh - 32px);overflow-y:auto}
.scheda[hidden]{display:none}
.scheda .chiudi{all:unset;cursor:pointer;color:#64748b;font-size:20px;line-height:1;padding:2px 6px}
.et{font-size:11px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:.04em}
.kv{display:flex;justify-content:space-between;gap:10px;font-size:13px}.kv span:first-child{color:#64748b}.kv span:last-child{text-align:right;word-break:break-word}
.blocco{border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;background:#f6f7f9}
.blocco.r{background:#fdecec}.blocco.g{background:#fff4cc}
.lez{display:flex;justify-content:space-between;gap:8px;font-size:13px;padding:5px 0;border-bottom:1px solid #f1f5f9}.lez:last-child{border-bottom:0}
.mat{display:inline-flex;align-items:center;height:20px;padding:0 8px;border-radius:999px;font-size:11px;font-weight:600;white-space:nowrap}
.mat-ok{background:#e7f5ec;color:#166534}.mat-no{background:#e2e8f0;color:#475569}.blocco .mat-ok{background:#d9f0e1}.mats{display:inline-flex;gap:4px;flex:none}
.lez2{display:flex;align-items:center;gap:8px;font-size:13px;padding:7px 0;border-bottom:1px solid #f1f5f9}.lez2:last-child{border-bottom:0}
.lez2 .t1{flex:1;min-width:0}.lez2 .t1>span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lez2 small{display:block;font-size:11.5px;color:#64748b;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lez2 .riga2{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:3px}.lez2 .riga2 small{margin:0;min-width:0}
.lez2 .n{width:20px;flex:none;font-weight:700;color:#1d4ed8}.lez2 .ico{width:30px;height:30px}
.dur-ok{color:#166534;font-weight:600;white-space:nowrap}.dur-no{color:#64748b;font-weight:600;white-space:nowrap}.dur-att{color:#92400e;font-weight:600;white-space:nowrap}
.gruppi{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}
.elenco-g{flex:1 1 220px;max-width:280px;display:flex;flex-direction:column;gap:8px}
.gr{all:unset;box-sizing:border-box;background:#fff;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:3px;box-shadow:inset 0 0 0 1px #eef0f3;cursor:pointer}
.gr.sel{box-shadow:inset 0 0 0 2px #1d4ed8}.gr small{font-size:12px;color:#64748b}
.dettaglio{flex:999 1 440px;min-width:0;padding:20px;display:flex;flex-direction:column;gap:14px}
.num4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.num4 div{background:#f6f7f9;border-radius:12px;padding:10px 12px}.num4 b{font-size:20px;display:block}.num4 span{font-size:12px;color:#64748b}
.linguette{display:flex;gap:22px;border-bottom:1px solid #eef0f3;font-size:14px;font-weight:600}
.linguette button{all:unset;cursor:pointer;padding-bottom:10px;color:#64748b}.linguette button.sel{color:#1d4ed8;box-shadow:inset 0 -2px 0 #1d4ed8}
.segm{display:flex;background:#eef2f7;border-radius:10px;padding:3px;font-size:13px;font-weight:600;align-self:flex-start}
.segm button{all:unset;cursor:pointer;height:28px;padding:0 12px;border-radius:8px;display:flex;align-items:center;color:#475569}.segm button.sel{background:#fff;color:#0f172a}
.avviso{border-radius:12px;padding:12px 14px;font-size:13px;line-height:1.5}
.avviso.g{background:#fff4cc;color:#78350f}.avviso.b{background:#eff4ff;color:#1e3a8a}.avviso.r{background:#fdecec;color:#7f1d1d}
label{display:block;font-size:12px;font-weight:600;color:#475569;margin:10px 0 5px}
input,select,textarea{width:100%;height:42px;border:1px solid #d1d5db;border-radius:10px;padding:0 12px;font:inherit;font-size:15px;background:#fff;color:#0f172a}
textarea{height:auto;padding:10px 12px}.griglia2{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.errore{color:#b91c1c;font-size:14px;margin-top:10px}
.copia{display:flex;align-items:center;gap:10px;background:#f6f7f9;border-radius:12px;padding:10px 12px;margin-top:8px;word-break:break-all;font-weight:600}
dialog{border:0;border-radius:18px;padding:20px;max-width:460px;width:calc(100% - 32px)}dialog::backdrop{background:rgba(15,23,42,.35)}
dialog h2{margin:0 0 6px;font-size:18px}
.solo-tel{display:none}
@media (max-width:1500px){.solo-largo{display:none}}
@media (max-width:1180px){
  .scheda{position:fixed;top:0;right:0;bottom:0;max-height:none;height:100vh;border-radius:0;z-index:40;box-shadow:-10px 0 30px rgba(15,23,42,.18);width:min(400px,100vw);max-width:none}
}
@media (max-width:900px){
  .app{flex-direction:column}
  .lato{position:sticky;top:0;z-index:20;height:auto;flex:none;flex-direction:row;align-items:center;overflow-x:auto;padding:8px 10px;border-right:0;border-bottom:1px solid #eef0f3;gap:4px}
  .interr{margin:0 6px 0 0;flex:none}.interr a{padding:0 10px}
  .gruppo-voci{display:none}.voce{width:auto;flex:none;height:34px;padding:0 10px;font-size:13px}
  .testa{padding:14px 14px 0}.testa h1{font-size:20px}
  .contenuto{padding:14px 14px 40px}
  .kpi{grid-template-columns:repeat(2,minmax(0,1fr))}.num4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .elenco-g{max-width:none}.dettaglio{padding:14px}
  .solo-tel{display:inline}.solo-pc{display:none}
}
`;

export function paginaPannello() {
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Aula · Ripetizioni di Analisi</title><style>${CSS}</style></head><body>
<div class="app">
  <aside class="lato" id="lato"></aside>
  <div class="corpo">
    <div class="testa">
      <h1 id="titolo">Aula</h1>
      <div class="cerca"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>
        <input id="cerca" type="search" autocomplete="off" placeholder="Cerca in tutta l’Aula: studente, gruppo, telefono, causale…" aria-label="Cerca nell’Aula"><div class="risultati" id="risultati" hidden></div></div>
      <span id="testa-tasti"></span>
    </div>
    <div class="contenuto"><div id="vista"><p class="vuoto">Caricamento…</p></div><aside class="scheda" id="scheda" hidden></aside></div>
  </div>
</div>
<dialog id="dlg"></dialog>
<script>var __name = function (f) { return f; };
(${cliente.toString()})();</script>
</body></html>`;
}

function cliente() {
  const $ = (s) => document.querySelector(s);
  const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const euro = (n) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n || 0);
  const data = (g) => g ? new Date(g + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }) : '';
  const quando = (iso) => iso ? new Date(iso).toLocaleString('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
  const ibanSpazi = (x) => x.replace(/(.{4})/g, '$1 ').trim();
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const COL = { rosso: '#dc2626', giallo: '#ea7a0c', verde: '#16a34a', uscito: '#94a3b8' };
  const ICO = {
    meet: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"></rect><path d="M16 10l5-3v10l-5-3"></path></svg>',
    matita: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path></svg>',
    wa: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"></path></svg>',
  };
  let Q = null;
  const TOLTE = new Set(); // stanze appena eliminate: la ricerca del calendario le restituisce ancora per qualche secondo
  const S = { vista: 'oggi', id: '', filtro: 'tutti', ordina: 'pagare', materia: '', studente: '', gruppiArchivio: 'attivi', tabGruppo: 'iscritti', mostra: 40, stanze: null };

  // ---------- dati ----------
  async function api(azione, corpo) {
    const r = await fetch('/admin/aula/api/' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo || {}) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok && !d.errore) d.errore = 'Errore ' + r.status;
    return d;
  }
  async function carica() {
    const r = await fetch('/admin/aula/api/quadro');
    if (r.status === 401 || r.redirected) { location.href = '/admin'; return; }
    Q = await r.json();
    disegna();
  }
  const corsoDi = (id) => Q.corsi.find((c) => c.id === id);
  const righeDi = (stud) => Q.righe.filter((r) => r.studente === stud);
  const ultimaLezione = (corso, isc) => (corso?.recenti || []).find((l) => !l.annullata && (!isc || (l.giorno >= isc.dal && (!isc.al || l.giorno <= isc.al))));
  const individuali = () => Q.righe.filter((r) => r.tipo === 'individuale');
  const gruppi = () => Q.corsi.filter((c) => c.tipo === 'gruppo');
  // importo da chiedere adesso: solo a scadenza raggiunta (giallo o rosso) o per chi ha lasciato; prima è solo maturato
  const dovutoOra = (r) => (r.colore === 'rosso' || r.colore === 'giallo' || r.stato === 'uscito' || corsoDi(r.corso)?.stato === 'chiuso') ? r.daPagare : 0;
  const nomeCorso = (r) => r.tipo === 'individuale' ? 'Individuale · ' + (corsoDi(r.corso)?.materia || '') : r.corsoNome;
  const inattivo = (r) => r.stato === 'uscito' || corsoDi(r.corso)?.stato === 'chiuso';

  // lezioni dello storico (svolte prima dell'Aula, inserite a mano): senza data vera si scrive «prima dell'Aula»
  const giornoL = (l) => (l.storico && l.data_finta ? 'senza data' : data(l.giorno));
  function durata(l) {
    if (!l) return '';
    if (l.storico) return '<span class="dur-no">prima dell’Aula</span>';
    if (l.verifica === 'attesa') return '<span class="dur-att">' + (l.durata ? l.durata + ' min · ' : '') + 'in verifica</span>';
    if (l.verifica === 'breve') return '<span class="dur-no">' + (l.durata || 0) + ' min · non contata</span>';
    if (l.verifica === 'ignota') return '<span class="dur-att">durata non letta · contata</span>';
    if (l.verifica === 'manuale') return '<span class="dur-ok">' + (l.durata ? l.durata + ' min · ' : '') + 'contata a mano</span>';
    if (l.verifica === 'ok') return '<span class="dur-ok">' + l.durata + ' min · contata</span>';
    return l.annullata ? '<span class="dur-no">annullata</span>' : '<span class="dur-ok">contata</span>';
  }
  // PDF e video della lezione: scuro finché non sono nel registro dello studente, verde quando ci sono.
  function chipMat(ok, t) { return '<span class="mat ' + (ok ? 'mat-ok' : 'mat-no') + '" title="' + t + (ok ? ' pubblicato nel registro dello studente' : ' non ancora pubblicato') + '">' + t + '</span>'; }
  function segniMat(l) { return l.annullata || l.storico ? '' : '<span class="mats">' + chipMat(l.video, 'Video') + chipMat(l.pdf, 'PDF') + '</span>'; }
  function chipPagamento(r) {
    if (r.stato === 'uscito') return '<span class="stato s-n">' + (r.daPagare > 0 ? 'Uscito · deve ' + euro(r.daPagare) : 'Uscito il ' + data(r.al)) + '</span>';
    if (r.colore === 'rosso') return '<span class="stato s-r">In ritardo da ' + r.ritardo + (r.ritardo === 1 ? ' giorno' : ' giorni') + '</span>';
    if (r.colore === 'giallo') return '<span class="stato s-g">Da pagare ' + (r.ritardo ? 'da ' + r.ritardo + (r.ritardo === 1 ? ' giorno' : ' giorni') : 'da oggi') + '</span>';
    if (r.credito) return '<span class="stato s-b">Credito: ' + r.credito + (r.credito === 1 ? ' lezione' : ' lezioni') + '</span>';
    if (corsoDi(r.corso)?.stato === 'chiuso') return '<span class="stato s-n">Archiviato</span>';
    return '<span class="stato s-v">In regola</span>';
  }
  function tel(t) { const c = String(t || '').replace(/^\+/, '').replace(/[^0-9]/g, ''); return /^3\d{8,9}$/.test(c) ? '39' + c : c.replace(/^00/, ''); }
  function messaggio(r) {
    return 'Ciao ' + r.nome + ', ti ricordo il pagamento di ' + euro(r.daPagare) + ' per ' + (r.tipo === 'gruppo' ? 'le lezioni del ' + r.corsoNome : 'le lezioni individuali') + '.'
      + (Q.iban ? ' IBAN ' + ibanSpazi(Q.iban) + ' intestato a ' + Q.intestatario + ',' : '') + ' causale ' + r.causale + '. Grazie!';
  }
  const linkWa = (r, testo) => 'https://wa.me/' + tel(r.telefono) + (testo ? '?text=' + encodeURIComponent(testo) : '');

  // ---------- navigazione ----------
  const VOCI = [
    ['oggi', 'Oggi'], null, ['individuali', 'Individuali'], ['gruppi', 'Gruppi'], ['rubrica', 'Rubrica completa'],
    'Soldi', ['pagamenti', 'Pagamenti'], ['bonifici', 'Bonifici da abbinare'], ['fatture', 'Fatture'],
    'Lezioni', ['registro', 'Registro e durate'], ['stanze', 'Stanze di Meet'], null, ['impostazioni', 'Impostazioni'],
  ];
  function leggiIndirizzo() {
    const [v, id] = decodeURIComponent(location.hash.slice(1)).split('/');
    if (VOCI.some((x) => Array.isArray(x) && x[0] === v)) { S.vista = v; S.id = id || ''; }
  }
  function vai(v, id) {
    S.vista = v; S.id = id || ''; S.mostra = 40;
    history.replaceState(null, '', '#' + v + (id ? '/' + id : ''));
    disegna(); window.scrollTo(0, 0);
  }
  function lato() {
    const conti = {
      oggi: Q.righe.filter((r) => r.colore === 'rosso').length,
      individuali: individuali().filter((r) => !inattivo(r)).length,
      gruppi: gruppi().filter((c) => c.stato !== 'chiuso').length,
      rubrica: Q.rubrica.length, bonifici: Q.bonifici.length,
      fatture: Q.pagamenti.filter((p) => String(p.fattura_stato || '').startsWith('errore')).length,
    };
    let h = '<div class="interr" role="group" aria-label="Sito o Aula"><a href="/admin">Sito</a><a class="sel" href="/admin/aula" aria-current="page">Aula</a></div>';
    for (const v of VOCI) {
      if (v === null) { h += '<div style="height:6px"></div>'; continue; }
      if (typeof v === 'string') { h += '<div class="gruppo-voci">' + v + '</div>'; continue; }
      const [k, t] = v, n = conti[k];
      const cls = k === 'oggi' && n ? 'ross' : (k === 'bonifici' || k === 'fatture') && n ? 'avv' : '';
      h += '<button class="voce' + (S.vista === k ? ' sel' : '') + '" data-act="vai" data-a="' + k + '">' + t
        + (n ? '<span class="n ' + cls + '">' + (k === 'oggi' ? n + ' in ritardo' : k === 'gruppi' ? n + ' attivi' : n) + '</span>' : '') + '</button>';
    }
    $('#lato').innerHTML = h;
  }

  // ---------- viste ----------
  const TITOLI = { oggi: 'Oggi', individuali: 'Individuali', gruppi: 'Gruppi', rubrica: 'Rubrica completa', pagamenti: 'Pagamenti', bonifici: 'Bonifici da abbinare', fatture: 'Fatture', registro: 'Registro e durate', stanze: 'Stanze di Meet', impostazioni: 'Impostazioni' };
  function disegna() {
    if (!Q) return;
    lato();
    $('#titolo').textContent = TITOLI[S.vista] || 'Aula';
    $('#testa-tasti').innerHTML = S.vista === 'gruppi' ? '<button class="tasto" data-act="nuovo" data-a="gruppo">+ Nuovo gruppo</button>'
      : S.vista === 'individuali' ? '<button class="tasto chiaro" data-act="indiv-gia">+ Studente che seguo già</button> <button class="tasto" data-act="nuovo" data-a="individuale">+ Nuovo studente</button>'
        : '<button class="tasto chiaro" data-act="nuovo" data-a="gruppo">+ Gruppo</button> <button class="tasto" data-act="nuovo" data-a="individuale">+ Studente</button>';
    const f = { oggi: vOggi, individuali: vIndividuali, gruppi: vGruppi, rubrica: vRubrica, pagamenti: vPagamenti, bonifici: vBonifici, fatture: vFatture, registro: vRegistro, stanze: vStanze, impostazioni: vImpostazioni }[S.vista] || vOggi;
    $('#vista').innerHTML = f();
    disegnaScheda();
  }

  function kpi(lista) {
    const rossi = lista.filter((r) => r.colore === 'rosso'), gialli = lista.filter((r) => r.colore === 'giallo');
    const somma = (l) => l.reduce((s, r) => s + dovutoOra(r), 0);
    return '<div class="kpi">'
      + '<button class="k-r" data-act="filtro" data-a="ritardo"><span>In ritardo</span><b>' + rossi.length + ' · ' + euro(somma(rossi)) + '</b></button>'
      + '<button class="k-g" data-act="filtro" data-a="pagare"><span>Da pagare</span><b>' + gialli.length + ' · ' + euro(somma(gialli)) + '</b></button>'
      + '<button class="k-v" data-act="filtro" data-a="regola"><span>In regola</span><b>' + lista.filter((r) => r.colore === 'verde' && !inattivo(r)).length + '</b></button>'
      + '<button class="k-b" data-act="filtro" data-a="credito"><span>Con lezioni di credito</span><b>' + lista.filter((r) => r.credito > 0).length + '</b></button></div>';
  }
  const FILTRI = [['tutti', 'Tutti'], ['ritardo', 'In ritardo', COL.rosso], ['pagare', 'Da pagare', COL.giallo], ['regola', 'In regola', COL.verde], ['credito', 'Con credito'], ['inattivi', 'Archiviati e usciti']];
  function filtra(lista) {
    const f = S.filtro;
    let l = lista.filter((r) => f === 'tutti' ? !inattivo(r) || r.daPagare > 0 : f === 'ritardo' ? r.colore === 'rosso' : f === 'pagare' ? r.colore === 'giallo'
      : f === 'regola' ? r.colore === 'verde' && !inattivo(r) : f === 'credito' ? r.credito > 0 : inattivo(r));
    if (S.materia) l = l.filter((r) => (corsoDi(r.corso)?.materia || '') === S.materia);
    const ult = (r) => ultimaLezione(corsoDi(r.corso), r)?.giorno || '';
    return l.sort(S.ordina === 'nome' ? (a, b) => (a.cognome + a.nome).localeCompare(b.cognome + b.nome)
      : S.ordina === 'ultima' ? (a, b) => ult(b).localeCompare(ult(a))
        : (a, b) => b.daPagare - a.daPagare || (a.cognome || '').localeCompare(b.cognome || ''));
  }
  function barraFiltri(lista) {
    const materie = [...new Set(lista.map((r) => corsoDi(r.corso)?.materia).filter(Boolean))].sort();
    return '<div class="filtri">' + FILTRI.map(([k, t, c]) => '<button class="filtro' + (S.filtro === k ? ' sel' : '') + '" data-act="filtro" data-a="' + k + '">'
      + (c ? '<span class="pall" style="background:' + c + '"></span>' : '') + t + (k === 'tutti' ? ' · ' + lista.filter((r) => !inattivo(r)).length : '') + '</button>').join('')
      + (materie.length > 1 ? '<select data-ch="materia" aria-label="Materia"><option value="">Tutte le materie</option>' + materie.map((m) => '<option' + (S.materia === m ? ' selected' : '') + '>' + esc(m) + '</option>').join('') + '</select>' : '')
      + '<span style="flex:1"></span><select data-ch="ordina" aria-label="Ordina"><option value="pagare"' + (S.ordina === 'pagare' ? ' selected' : '') + '>Ordina per: da pagare</option><option value="nome"' + (S.ordina === 'nome' ? ' selected' : '') + '>Ordina per: nome</option><option value="ultima"' + (S.ordina === 'ultima' ? ' selected' : '') + '>Ordina per: ultima lezione</option></select></div>';
  }

  function vIndividuali() {
    const tutti = individuali();
    const lista = filtra(tutti);
    let h = kpi(tutti.filter((r) => !inattivo(r) || r.daPagare > 0)) + barraFiltri(tutti);
    if (!tutti.length) return h + '<div class="scatola vuoto">Nessuno studente individuale. Con «+ Nuovo studente» crei la sua aula e il link d’iscrizione da mandargli.</div>';
    h += '<div class="scatola tabella"><table class="t"><thead><tr><th scope="col" style="width:27%">Studente</th><th scope="col" class="solo-pc">Lezioni</th><th scope="col" class="solo-pc">Ultima lezione</th><th scope="col">Pagamento</th><th scope="col">Importo</th><th scope="col">Azioni</th></tr></thead><tbody>';
    h += lista.slice(0, S.mostra).map((r) => {
      const co = corsoDi(r.corso), ul = ultimaLezione(co, r);
      return '<tr class="cliccabile' + (S.studente === r.studente ? ' sel' : '') + '" data-act="studente" data-a="' + r.studente + '">'
        + '<th scope="row" class="nome"><b class="' + (r.stato === 'uscito' ? 'barr' : '') + '">' + esc(r.nome + ' ' + r.cognome) + '</b><small>' + esc(co?.materia || co?.nome || '') + '</small></th>'
        + '<td class="solo-pc">' + r.fatte + '</td><td class="solo-pc">' + (ul ? giornoL(ul) + '<br>' + durata(ul) : '<span class="dur-no">nessuna</span>') + '</td>'
        + '<td>' + chipPagamento(r) + '</td><td>' + (dovutoOra(r) > 0 ? '<b>' + euro(dovutoOra(r)) + '</b>' : '<span style="color:#64748b">—</span>') + '</td>'
        + '<td><div class="azioni">' + (co?.meet ? '<a class="ico" data-stop href="/admin/aula/entra/' + r.corso + '" target="_blank" rel="noopener" aria-label="Entra in lezione" title="Entra in lezione">' + ICO.meet + '</a>' : '')
        + '<a class="ico" data-stop href="' + esc(linkWa(r, r.daPagare > 0 ? messaggio(r) : '')) + '" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">' + ICO.wa + '</a>'
        + (dovutoOra(r) > 0 ? '<button class="tasto p" data-act="paga" data-a="' + r.corso + '" data-b="' + r.studente + '" data-c="' + r.daPagare + '">Pagato</button>' : '') + '</div></td></tr>';
    }).join('') + '</tbody></table>' + (lista.length ? '' : '<p class="vuoto">Nessuno in questo filtro.</p>') + '</div>';
    h += '<div class="piede"><span>' + Math.min(lista.length, S.mostra) + ' di ' + lista.length + '</span>' + (lista.length > S.mostra ? '<button class="tasto chiaro p" data-act="altri">Mostra altri ' + (lista.length - S.mostra) + '</button>' : '') + '</div>';
    return h;
  }

  function vGruppi() {
    const tutti = gruppi(), attivi = tutti.filter((c) => c.stato !== 'chiuso'), chiusi = tutti.filter((c) => c.stato === 'chiuso');
    const lista = S.gruppiArchivio === 'chiusi' ? chiusi : attivi;
    if (!S.id || !tutti.some((c) => c.id === S.id)) S.id = lista[0]?.id || tutti[0]?.id || '';
    const debito = (c) => c.iscritti.reduce((s, i) => s + dovutoOra(i), 0);
    let h = '<div class="segm"><button class="' + (S.gruppiArchivio === 'attivi' ? 'sel' : '') + '" data-act="archivio" data-a="attivi">Attivi · ' + attivi.length + '</button><button class="' + (S.gruppiArchivio === 'chiusi' ? 'sel' : '') + '" data-act="archivio" data-a="chiusi">Chiusi · ' + chiusi.length + '</button></div>';
    if (!tutti.length) return h + '<div class="scatola vuoto">Nessun gruppo. Con «+ Nuovo gruppo» crei il gruppo, la sua stanza di Meet e il link d’iscrizione.</div>';
    h += '<div class="gruppi"><div class="elenco-g">' + (lista.map((c) => {
      const d = debito(c), rosso = c.iscritti.some((i) => i.colore === 'rosso');
      return '<button class="gr' + (c.id === S.id ? ' sel' : '') + '" data-act="gruppo" data-a="' + c.id + '"><span style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(c.nome) + '</b>'
        + '<span style="font-size:12px;font-weight:600;color:' + (d > 0 ? (rosso ? '#b91c1c' : '#92400e') : '#166534') + '">' + (d > 0 ? euro(d) : 'In regola') + '</span></span>'
        + '<small>' + esc([c.materia, c.orari].filter(Boolean).join(' · ')) + '</small><small>' + c.iscritti.filter((i) => i.stato === 'attivo').length + ' iscritti · lezione ' + c.lezioniFatte + (c.stato === 'chiuso' ? ' · chiuso il ' + data(c.chiuso) : '') + '</small></button>';
    }).join('') || '<p class="vuoto">Nessun gruppo ' + (S.gruppiArchivio === 'chiusi' ? 'chiuso' : 'attivo') + '.</p>') + '</div>';
    const c = corsoDi(S.id);
    if (c) {
      const attiviI = c.iscritti.filter((i) => i.stato === 'attivo'), usciti = c.iscritti.filter((i) => i.stato !== 'attivo');
      const nonContate = c.recenti.filter((l) => l.verifica === 'breve').length;
      h += '<div class="scatola dettaglio"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:flex-start"><div><b style="font-size:21px">' + esc(c.nome) + (c.materia && c.materia !== c.nome ? ' · ' + esc(c.materia) : '') + '</b>'
        + '<div style="font-size:13px;color:#64748b;margin-top:2px">' + esc([c.orari, euro(c.prezzo) + ' a lezione, pagamento ogni ' + c.ogni].filter(Boolean).join(' · ')) + '</div></div>'
        + '<div style="display:flex;gap:8px;flex-wrap:wrap">' + (c.meet ? '<a class="tasto" href="/admin/aula/entra/' + c.id + '" target="_blank" rel="noopener">Apri l’aula</a>' : '<button class="tasto" data-act="modifica-corso" data-a="' + c.id + '">Aggiungi il link di Meet</button>')
        + '<button class="tasto chiaro" data-act="copia-invito" data-a="' + c.invito + '">Copia link d’iscrizione</button><button class="tasto chiaro" data-act="modifica-corso" data-a="' + c.id + '">Modifica</button></div></div>'
        + (c.stato === 'chiuso' ? '<div class="avviso g">Chiuso il ' + data(c.chiuso) + ' (10 giorni senza lezioni). Si riapre da solo alla prossima entrata.</div>' : '')
        + '<div class="num4"><div><b>' + c.lezioniFatte + '</b><span>lezioni valide</span></div><div><b>' + attiviI.length + '</b><span>iscritti attivi</span></div><div><b>' + nonContate + '</b><span>' + (nonContate === 1 ? 'lezione non contata' : 'lezioni non contate') + '</span></div>'
        + '<div style="' + (debito(c) > 0 ? 'background:#fdecec' : '') + '"><b style="color:' + (debito(c) > 0 ? '#b91c1c' : '#166534') + '">' + euro(debito(c)) + '</b><span>da incassare</span></div></div>'
        + '<div class="linguette">' + [['iscritti', 'Iscritti'], ['lezioni', 'Lezioni'], ['pagamenti', 'Pagamenti'], ['usciti', 'Usciti · ' + usciti.length]].map(([k, t]) => '<button class="' + (S.tabGruppo === k ? 'sel' : '') + '" data-act="tab" data-a="' + k + '">' + t + '</button>').join('') + '</div>';
      if (S.tabGruppo === 'iscritti' || S.tabGruppo === 'usciti') h += tabellaIscritti(c, S.tabGruppo === 'iscritti' ? attiviI : usciti)
        + (S.tabGruppo === 'iscritti' ? '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="tasto chiaro p" data-act="gruppo-gia" data-a="' + c.id + '">+ Studente che seguo già</button></div>' : '');
      else if (S.tabGruppo === 'lezioni') h += '<div>' + (c.recenti.map(rigaLezione).join('') || '<p class="vuoto">Nessuna lezione.</p>') + '</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="tasto chiaro p" data-act="aggiungi-lezione" data-a="' + c.id + '">+ Lezione fatta fuori dall’aula</button><button class="tasto chiaro p" data-act="storico-lezioni" data-a="' + c.id + '">+ Lezioni fatte prima dell’Aula</button>'
        + (Q.drive.collegato ? '<button class="tasto chiaro p" data-act="drive">Aggiorna video e PDF da Drive</button>' : '') + '</div>';
      else h += tabellaPagamenti(Q.pagamenti.filter((p) => p.corso === c.id));
      h += '</div>';
    }
    return h + '</div>';
  }
  function tabellaIscritti(c, lista) {
    if (!lista.length) return '<p class="vuoto">' + (S.tabGruppo === 'usciti' ? 'Nessuno ha lasciato il gruppo.' : 'Ancora nessuno iscritto: manda il link d’iscrizione.') + '</p>';
    return '<div class="tabella"><table class="t"><thead><tr><th scope="col" style="width:32%">Studente</th><th scope="col" class="solo-largo">Iscritto dal</th><th scope="col">Verso il pagamento</th><th scope="col">Stato</th><th scope="col">Da pagare</th></tr></thead><tbody>'
      + lista.map((r) => '<tr class="cliccabile' + (S.studente === r.studente ? ' sel' : '') + '" data-act="studente" data-a="' + r.studente + '"><th scope="row" class="nome"><b class="' + (r.stato === 'uscito' ? 'barr' : '') + '">' + esc(r.nome + ' ' + r.cognome) + '</b>'
        + (r.assenze >= Q.regole.assenzeAvviso && r.stato === 'attivo' ? '<small style="color:#b45309">assente da ' + r.assenze + ' lezioni</small>' : '') + '</th>'
        + '<td class="solo-largo">' + data(r.dal) + '</td><td><div class="seg">' + Array.from({ length: c.ogni }, (_, k) => '<span style="background:' + (k < (r.verso || 0) ? (r.colore === 'verde' ? '#1d4ed8' : COL[r.colore] || '#94a3b8') : '#e5e7eb') + '"></span>').join('') + '</div></td>'
        + '<td>' + chipPagamento(r) + '</td><td>' + (dovutoOra(r) > 0 ? '<b>' + euro(dovutoOra(r)) + '</b>' : r.daPagare > 0 ? '<span style="color:#64748b" title="maturato, non ancora da pagare">' + euro(r.daPagare) + ' maturati</span>' : '<span style="color:#64748b">—</span>') + '</td></tr>').join('')
      + '</tbody></table></div>';
  }
  function rigaLezione(l) {
    return '<div class="riga"><b style="width:24px;flex:none;color:#1d4ed8">' + (l.n || '') + '</b><div class="t1"><span class="' + (l.annullata && l.verifica !== 'breve' ? 'barr' : '') + '">'
      + (l.contenuto ? esc(l.contenuto) : '<span style="color:#64748b">' + (l.storico ? 'Lezione prima dell’Aula' : l.verifica === 'breve' ? 'Incontro breve' : l.annullata ? 'Annullata' : l.pdf ? 'Riassunto in arrivo' : 'In attesa del PDF') + '</span>') + '</span>'
      + '<small>' + (l.storico ? (l.data_finta ? 'prima dell’Aula · senza data' : data(l.giorno) + ' · prima dell’Aula') : data(l.giorno) + (l.manuale ? ' · aggiunta a mano' : '') + ' · ' + durata(l)) + '</small></div>'
      + segniMat(l)
      + (l.storico ? '<button class="tasto chiaro p" data-act="elimina" data-a="lezione" data-b="' + l.id + '" data-d="la lezione ' + (l.n || '') + ' dello storico">Togli</button>' : '')
      + (l.verifica === 'breve' ? '<button class="tasto chiaro p" data-act="conta" data-a="' + l.id + '">Contala</button>' : '')
      + '<button class="tasto chiaro p" data-act="lezione" data-a="' + l.id + '">Modifica</button></div>';
  }
  function tabellaPagamenti(lista) {
    if (!lista.length) return '<p class="vuoto">Nessun pagamento.</p>';
    return '<div class="tabella"><table class="t"><thead><tr><th scope="col">Data</th><th scope="col">Studente</th><th scope="col">Corso</th><th scope="col">Importo</th><th scope="col">Come</th><th scope="col">Fattura</th><th scope="col"></th></tr></thead><tbody>'
      + lista.map((p) => '<tr><td>' + data(p.data) + '</td><th scope="row" class="nome"><button class="voce" style="height:auto;padding:0;font-weight:600" data-act="studente" data-a="' + p.studente + '">' + esc((p.nome || '') + ' ' + (p.cognome || '')) + '</button></th>'
        + '<td>' + esc(p.corsoNome || '') + '</td><td><b>' + euro(p.importo) + '</b></td><td>' + (p.fonte === 'stripe' ? (p.testo === 'carta' ? 'carta, con Stripe' : 'bonifico, con Stripe') : p.fonte === 'sms' ? (String(p.testo || '').startsWith('[abbinato per importo]') ? 'SMS, per importo' : 'SMS della banca') : 'a mano') + '</td>'
        + '<td>' + statoFattura(p) + '</td><td><div class="azioni">' + (String(p.fattura_stato || '').startsWith('errore') || p.fattura_stato === 'da-fare' ? '<button class="tasto chiaro p" data-act="rifai" data-a="' + p.id + '">Rifai fattura</button>' : '')
        + (!p.fattura ? '<button class="tasto chiaro p" data-act="togli-pag" data-a="' + p.id + '">Togli</button>' : '') + '</div></td></tr>').join('') + '</tbody></table></div>';
  }
  function statoFattura(p) {
    const s = String(p.fattura_stato || '');
    if (p.fonte === 'storico') return '<span class="stato s-n" title="' + esc(p.testo || '') + '">Prima dell’Aula</span>';
    if (s.startsWith('errore')) return '<span class="stato s-r" title="' + esc(s) + '">Errore</span>';
    if (s.startsWith('inviata')) return '<span class="stato s-v" title="' + esc(s) + '">Inviata</span>';
    if (s.startsWith('creata')) return '<span class="stato s-b" title="' + esc(s) + '">Creata</span>';
    if (s === 'fuori-sito' || (!s && p.fonte !== 'stripe')) return '<span class="stato s-n" title="Pagamento fuori dal sito: la fattura automatica parte solo per i pagamenti sul sito">Non automatica</span>';
    return '<span class="stato s-n">Da fare</span>';
  }

  function vOggi() {
    const tutte = Q.righe, att = tutte.filter((r) => r.stato === 'attivo' || r.daPagare > 0);
    const rossi = tutte.filter((r) => r.colore === 'rosso'), gialli = tutte.filter((r) => r.colore === 'giallo');
    let h = '<div class="kpi" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button class="k-r" data-act="vai" data-a="individuali"><span>In ritardo</span><b>' + rossi.length + '</b></button>'
      + '<button class="k-g" data-act="vai" data-a="individuali"><span>Devono pagare</span><b>' + gialli.length + '</b></button>'
      + '<button class="k-v" data-act="vai" data-a="rubrica"><span>In regola</span><b>' + att.filter((r) => r.colore === 'verde').length + '</b></button></div>';
    if (!Q.meet.collegato) h += '<div class="avviso b">Le lezioni si contano ancora dall’entrata. Per contarle solo con almeno 30 minuti passati insieme su Meet, collega Google Meet da <button class="voce" style="display:inline;height:auto;padding:0;color:#1d4ed8;width:auto" data-act="vai" data-a="impostazioni">Impostazioni</button>.</div>';
    else if (Q.meet.errore) h += '<div class="avviso r">Google Meet non risponde: ' + esc(Q.meet.errore) + '</div>';
    const oggiL = Q.corsi.filter((c) => c.oggi);
    h += '<h2 class="sez">Lezioni di oggi</h2><div class="scatola">' + (oggiL.map((c) => {
      const l = c.recenti.find((x) => x.id === c.oggi.id) || c.oggi;
      return '<div class="riga cliccabile" data-act="' + (c.tipo === 'gruppo' ? 'gruppo' : 'studente') + '" data-a="' + (c.tipo === 'gruppo' ? c.id : (c.iscritti[0]?.studente || '')) + '"><div class="t1"><b>' + esc(c.nome) + '</b><small>'
        + (c.tipo === 'gruppo' ? c.oggi.presenti - (c.oggi.docente ? 1 : 0) + ' entrati dal sito su ' + c.iscritti.filter((i) => i.stato === 'attivo').length : 'individuale') + ' · ' + durata(l) + '</small></div>'
        + (l.verifica === 'breve' ? '<button class="tasto chiaro p" data-act="conta" data-a="' + l.id + '">Contala</button>' : '')
        + '<button class="tasto chiaro p" data-act="annulla" data-a="' + c.oggi.id + '" data-b="' + (c.oggi.annullata ? 0 : 1) + '">' + (c.oggi.annullata ? 'Ripristina' : 'Annulla') + '</button></div>';
    }).join('') || '<p class="vuoto">Nessuna lezione registrata oggi.</p>') + '</div>';
    const settimana = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
    const controllo = Q.corsi.flatMap((c) => c.recenti.filter((l) => (l.verifica === 'ignota' || l.verifica === 'breve') && l.giorno >= settimana && l.giorno !== Q.oggi).map((l) => ({ c, l })));
    if (controllo.length) h += '<h2 class="sez">Lezioni da controllare</h2><div class="scatola">' + controllo.map(({ c, l }) => '<div class="riga"><div class="t1"><b>' + esc(c.nome) + ' · ' + data(l.giorno) + '</b><small>'
      + (l.verifica === 'breve' ? 'Insieme meno di 30 minuti (' + (l.durata || 0) + ' min): non contata, non si paga' : 'Google Meet non ha dato la durata: per ora è contata') + '</small></div>'
      + (l.verifica === 'breve' ? '<button class="tasto chiaro p" data-act="conta" data-a="' + l.id + '">Contala</button>' : '<button class="tasto chiaro p" data-act="conta" data-a="' + l.id + '">Va bene</button><button class="tasto chiaro p" data-act="annulla" data-a="' + l.id + '" data-b="1">Non contarla</button>') + '</div>').join('') + '</div>';
    if (Q.pdfAttesa && Q.pdfAttesa.length) h += '<h2 class="sez">PDF da assegnare</h2><div class="scatola">' + Q.pdfAttesa.map((p) => '<div class="riga" style="flex-wrap:wrap"><div class="t1"><b>' + esc(p.nome || 'PDF') + '</b><small>Caricato ' + esc(quando(p.creato)) + (p.motivo ? ' · ' + esc(p.motivo) : '') + '</small>'
      + '<select id="pdf-' + esc(p.file) + '" style="margin-top:6px;height:36px;font-size:13px">' + Q.lezioniRecenti.map((l) => '<option value="' + esc(l.id) + '"' + (l.id === p.proposta ? ' selected' : '') + '>' + esc(l.nome + ' · ' + quando(l.inizio)) + (l.pdf ? ' (ha già un PDF)' : '') + '</option>').join('') + '</select></div>'
      + '<a class="tasto chiaro p" target="_blank" rel="noopener" href="https://drive.google.com/file/d/' + esc(p.file) + '/view">Apri</a><button class="tasto p" data-act="pdf-assegna" data-a="' + esc(p.file) + '">Assegna</button><button class="tasto chiaro p" data-act="pdf-ignora" data-a="' + esc(p.file) + '">Non è di una lezione</button></div>').join('') + '</div>';
    if (Q.bonifici.length) h += '<div class="avviso g" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span>' + (Q.bonifici.length === 1 ? '1 bonifico da abbinare' : Q.bonifici.length + ' bonifici da abbinare') + '</span><button class="tasto p" data-act="vai" data-a="bonifici">Abbina</button></div>';
    const lista = (t, l) => '<h2 class="sez">' + t + '</h2><div class="scatola">' + (l.map(rigaBreve).join('') || '<p class="vuoto">Nessuno.</p>') + '</div>';
    h += lista('In ritardo', rossi) + lista('Devono pagare', gialli);
    const arretrate = tutte.filter((r) => r.arretrate && r.arretrate.daPagare > 0 && r.colore !== 'giallo' && r.colore !== 'rosso');
    if (arretrate.length) h += lista('Lezioni precedenti da pagare', arretrate.map((r) => ({ ...r, daPagare: r.arretrate.daPagare })));
    const avvisi = tutte.filter((r) => r.assenze >= Q.regole.assenzeAvviso && r.stato === 'attivo');
    if (avvisi.length) h += '<h2 class="sez">Forse hanno lasciato</h2><div class="scatola">' + avvisi.map((r) => '<div class="riga"><div class="t1"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><small>' + esc(r.corsoNome) + ' · assente alle ultime ' + r.assenze + ' lezioni</small></div><button class="tasto p" data-act="esci" data-a="' + r.corso + '" data-b="' + r.studente + '">Ha lasciato</button></div>').join('') + '</div>';
    return h;
  }
  function rigaBreve(r) {
    return '<div class="riga cliccabile" data-act="studente" data-a="' + r.studente + '"><span class="pall" style="width:10px;height:10px;background:' + (COL[r.colore] || '#94a3b8') + '"></span><div class="t1"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><small>' + esc(nomeCorso(r)) + (r.ritardo ? ' · da ' + r.ritardo + ' giorni' : '') + '</small></div>'
      + (r.daPagare > 0 ? '<b>' + euro(r.daPagare) + '</b><a class="ico" data-stop href="' + esc(linkWa(r, messaggio(r))) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ICO.wa + '</a><button class="tasto p" data-act="paga" data-a="' + r.corso + '" data-b="' + r.studente + '" data-c="' + r.daPagare + '">Pagato</button>' : '') + '</div>';
  }

  function vRubrica() {
    const t = norm(S.rubricaCerca || '');
    const lista = Q.rubrica.map((s) => ({ ...s, righe: righeDi(s.id) })).filter((s) => !t || norm(s.nome + ' ' + s.cognome + ' ' + s.email + ' ' + s.telefono).includes(t))
      .sort((a, b) => (a.cognome + a.nome).localeCompare(b.cognome + b.nome));
    return '<input data-in="rubrica" value="' + esc(S.rubricaCerca || '') + '" placeholder="Filtra per nome, email o telefono" style="max-width:420px">'
      + '<div class="scatola tabella"><table class="t"><thead><tr><th scope="col" style="width:28%">Studente</th><th scope="col">Corsi</th><th scope="col">Telefono</th><th scope="col">Da pagare</th><th scope="col" class="solo-largo">Iscritto dal</th></tr></thead><tbody>'
      + lista.map((s) => { const deve = s.righe.reduce((x, r) => x + dovutoOra(r), 0); return '<tr class="cliccabile' + (S.studente === s.id ? ' sel' : '') + '" data-act="studente" data-a="' + s.id + '"><th scope="row" class="nome"><b>' + esc(s.cognome + ' ' + s.nome) + '</b><small>' + esc(s.email || '') + '</small></th>'
        + '<td>' + (s.righe.map((r) => esc(r.corsoNome) + (r.stato === 'uscito' ? ' (uscito)' : '')).join(', ') || '<span style="color:#64748b">nessuno</span>') + '</td><td>' + esc(s.telefono || '') + '</td>'
        + '<td>' + (deve > 0 ? '<b>' + euro(deve) + '</b>' : '—') + '</td><td>' + data((s.creato || '').slice(0, 10)) + '</td></tr>'; }).join('')
      + '</tbody></table>' + (lista.length ? '' : '<p class="vuoto">Nessuno studente.</p>') + '</div>';
  }

  function vPagamenti() {
    const daInc = Q.righe.reduce((s, r) => s + r.daPagare, 0);
    return '<div class="kpi" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="k-v" data-act="nulla"><span>Incassato questo mese</span><b>' + euro(Q.mesi.find((m) => m.mese === Q.oggi.slice(0, 7))?.totale || 0) + '</b></button>'
      + '<button class="k-g" data-act="filtro" data-a="pagare"><span>Da incassare</span><b>' + euro(daInc) + '</b></button></div>'
      + '<h2 class="sez">Per mese</h2><div class="scatola">' + (Q.mesi.map((m) => '<div class="riga"><div class="t1"><b>' + new Date(m.mese + '-15').toLocaleDateString('it-IT', { month: 'long', year: 'numeric' }) + '</b><small>' + m.n + (m.n === 1 ? ' pagamento' : ' pagamenti') + '</small></div><b>' + euro(m.totale) + '</b></div>').join('') || '<p class="vuoto">Nessun incasso ancora.</p>') + '</div>'
      + '<h2 class="sez">Ultimi pagamenti</h2><div class="scatola">' + tabellaPagamenti(Q.pagamenti.slice(0, 120)) + '</div>';
  }
  function vBonifici() {
    if (!Q.bonifici.length) return '<div class="scatola vuoto">Nessun bonifico da abbinare. Gli SMS della banca che il sito sa attribuire diventano pagamenti da soli.</div>';
    return '<div class="avviso b">Qui restano i bonifici che il sito non sa attribuire da solo: importo che non torna con nessuno, oppure più studenti con lo stesso importo. Gli SMS della banca non dicono chi paga, quindi ogni bonifico arriva qui e lo attribuisci tu con «Abbina». La fattura automatica parte solo per i pagamenti fatti sul sito.</div>'
      + '<div class="scatola">' + Q.bonifici.map((b) => { const pr = proposta(b.importo); return '<div class="riga"><div class="t1"><b>' + (b.importo ? euro(b.importo) : 'Importo non letto') + ' · ' + data(b.data) + '</b><small>'
        + (pr ? 'Forse: ' + esc(pr.nome + ' ' + pr.cognome + ' · ' + pr.corsoNome) + (pr.daPagare ? ' (deve ' + euro(pr.daPagare) + ')' : '') : candidati(b.importo).length ? 'Più studenti possono aver pagato questo importo' : 'Nessuno studente deve esattamente questo importo') + '</small></div>'
        + '<button class="tasto p" data-act="abbina" data-a="' + b.id + '" data-b="' + (b.importo || 0) + '" data-c="' + (b.data || '') + '">Abbina</button><button class="tasto chiaro p" data-act="scarta" data-a="' + b.id + '">Non è di uno studente</button></div>'; }).join('') + '</div>';
  }
  function vFatture() {
    const err = Q.pagamenti.filter((p) => String(p.fattura_stato || '').startsWith('errore') || p.fattura_stato === 'da-fare');
    return '<div class="avviso b">' + (Q.fic ? (!Q.ficAttive ? 'Fatture automatiche spente.' : Q.ficInvio ? 'A ogni pagamento fatto sul sito la fattura si crea su Fatture in Cloud e parte allo SdI. I pagamenti segnati a mano (bonifici, PayPal) non hanno la fattura automatica.' : 'A ogni pagamento fatto sul sito la fattura si crea su Fatture in Cloud; l’invio allo SdI lo fai tu da Fatture in Cloud. I pagamenti segnati a mano non hanno la fattura automatica.') : 'Fatture in Cloud non collegato (segreto FIC_TOKEN).') + '</div>'
      + (err.length ? '<h2 class="sez">Da sistemare</h2><div class="scatola">' + tabellaPagamenti(err) + '</div>' : '')
      + '<h2 class="sez">Tutte</h2><div class="scatola">' + tabellaPagamenti(Q.pagamenti.slice(0, 200)) + '</div>';
  }
  function vRegistro() {
    const tutte = Q.corsi.flatMap((c) => c.recenti.map((l) => ({ ...l, corso: c }))).sort((a, b) => String(b.inizio || b.giorno).localeCompare(String(a.inizio || a.giorno))).slice(0, 150);
    return '<div class="avviso b">Una lezione conta solo se ' + (Q.meet.collegato ? 'tu e lo studente (o almeno due persone, nei gruppi) siete stati insieme nella stanza di Meet per almeno 30 minuti. Durante la lezione resta «in verifica»; sotto i 30 minuti diventa «non contata» e non si paga. «Contala» la rimette fra quelle pagate.' : 'qualcuno entra dall’aula. Collega Google Meet in Impostazioni per contarla solo con almeno 30 minuti passati insieme.') + '</div>'
      + '<div class="scatola tabella"><table class="t"><thead><tr><th scope="col">Data</th><th scope="col">Corso</th><th scope="col">N°</th><th scope="col">Tempo insieme</th><th scope="col">Argomenti</th><th scope="col"></th></tr></thead><tbody>'
      + tutte.map((l) => '<tr><td>' + giornoL(l) + '</td><th scope="row" class="nome"><b>' + esc(l.corso.nome) + '</b><small>' + (l.corso.tipo === 'gruppo' ? 'gruppo' : 'individuale') + '</small></th><td>' + (l.n || '—') + '</td><td>' + durata(l) + '</td>'
        + '<td style="max-width:320px">' + esc(l.contenuto || '') + '</td><td><div class="azioni">' + (l.verifica === 'breve' ? '<button class="tasto chiaro p" data-act="conta" data-a="' + l.id + '">Contala</button>' : '') + '<button class="tasto chiaro p" data-act="lezione" data-a="' + l.id + '">Modifica</button></div></td></tr>').join('')
      + '</tbody></table>' + (tutte.length ? '' : '<p class="vuoto">Nessuna lezione ancora.</p>') + '</div>';
  }
  function vStanze() {
    if (!S.stanze) { setTimeout(caricaStanze, 0); return '<p class="vuoto">Leggo le stanze dal tuo calendario…</p>'; }
    if (S.stanze.errore) return '<div class="avviso r">' + esc(S.stanze.errore) + '</div>';
    const l = S.stanze.stanze.filter((x) => !TOLTE.has(x.id));
    return '<div class="avviso b">Ogni corso ha una stanza fissa di Google Meet, che è un evento nel tuo calendario. Una stanza senza corso (per esempio un doppione) si può eliminare qui; quella di un corso si elimina insieme al corso.</div>'
      + '<div class="scatola tabella"><table class="t"><thead><tr><th scope="col">Stanza</th><th scope="col">Creata</th><th scope="col">Usata da</th><th scope="col">Registrazioni</th><th scope="col"></th></tr></thead><tbody>'
      + l.map((x) => '<tr><th scope="row" class="nome"><b>' + esc(x.titolo.replace(/^Aula · /, '').replace(/ \(stanza fissa\)$/, '')) + '</b><small>' + esc(x.link.replace('https://', '')) + '</small></th><td>' + esc(quando(x.creato)) + '</td>'
        + '<td>' + (x.corsi.length ? x.corsi.map((c) => esc(c.nome)).join(', ') : '<span class="stato s-g">Nessun corso</span>') + '</td><td>' + (x.registrazioni || '—') + '</td>'
        + '<td>' + (x.corsi.length ? '' : '<button class="tasto elimina p" data-act="stanza-elimina" data-a="' + esc(x.id) + '">Elimina</button>') + '</td></tr>').join('')
      + '</tbody></table>' + (l.length ? '' : '<p class="vuoto">Nessuna stanza fissa nel calendario.</p>') + '</div>';
  }
  async function caricaStanze() {
    const d = await api('stanze', {});
    S.stanze = d.errore ? { errore: d.errore } : d;
    if (S.vista === 'stanze') disegna();
  }
  function vImpostazioni() {
    const kv = (a, b) => '<div class="kv" style="padding:8px 0;border-bottom:1px solid #f1f5f9"><span>' + a + '</span><span>' + b + '</span></div>';
    return '<div class="scatola" style="padding:6px 18px">'
      + kv('Google Meet (durata delle lezioni)', Q.meet.collegato ? (Q.meet.errore ? '<b style="color:#b91c1c">collegato, ma risponde con un errore</b>' : 'collegato') : '<a href="/admin/google/collega?drive=1">Collega Google Drive e Meet</a>')
      + kv('Google Drive (PDF, registrazioni, accessi ai video)', Q.drive.collegato ? 'collegato' + (Q.drive.cartella ? ' · <a href="' + esc(Q.drive.cartella) + '" target="_blank" rel="noopener">cartella «' + esc(Q.drive.nomeCartella) + '»</a>' : '') : '<a href="/admin/google/collega?drive=1">Collega Google Drive e Meet</a>')
      + kv('IBAN mostrato agli studenti', Q.iban ? esc(ibanSpazi(Q.iban)) : '<b style="color:#b91c1c">manca (segreto AULA_IBAN su Cloudflare)</b>')
      + kv('Fatture in Cloud', Q.fic ? 'collegato · ' + (!Q.ficAttive ? 'fatture automatiche spente' : Q.ficInvio ? 'creazione e invio allo SdI' : 'creazione; invio allo SdI a mano') : '<b style="color:#b91c1c">non collegato</b>')
      + kv('Regole', 'gruppi ' + euro(Q.regole.gruppo.prezzo) + ' a lezione, pagamento ogni ' + Q.regole.gruppo.ogni + '; individuali ' + euro(Q.regole.individuale.prezzo) + '; rosso dopo ' + Q.regole.giorniRosso + ' giorni; corso chiuso dopo ' + Q.regole.giorniChiusura + ' giorni senza lezioni; lezione contata da 30 minuti insieme')
      + '<details style="padding:10px 0"><summary style="cursor:pointer;color:#475569">Indirizzo per gli SMS della banca (Comandi Rapidi)</summary><p style="word-break:break-all;font-size:12px;color:#64748b">' + esc(Q.sms) + '</p></details></div>'
      + (Q.meet.collegato ? '' : '<div class="avviso b">Il collegamento chiede a Google tre permessi insieme: calendario, Drive e la lettura delle riunioni di Meet. Lascia selezionate tutte le voci.</div>');
  }

  // ---------- scheda dello studente ----------
  function disegnaScheda() {
    const el = $('#scheda');
    if (!S.studente) { el.hidden = true; el.innerHTML = ''; return; }
    const rr = righeDi(S.studente), s = rr[0] || Q.rubrica.find((x) => x.id === S.studente);
    if (!s) { S.studente = ''; el.hidden = true; return; }
    const id = S.studente, pag = Q.pagamenti.filter((p) => p.studente === id);
    const deve = rr.reduce((x, r) => x + dovutoOra(r), 0), peggio = rr.find((r) => r.colore === 'rosso') || rr.find((r) => r.colore === 'giallo');
    const indiv = rr.find((r) => r.tipo === 'individuale' && r.stato === 'attivo');
    let h = '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div><b style="font-size:20px">' + esc(s.nome + ' ' + s.cognome) + '</b><div style="font-size:13px;color:#64748b;margin-top:2px">'
      + esc(rr.map((r) => (r.tipo === 'gruppo' ? r.corsoNome : 'Individuale · ' + (corsoDi(r.corso)?.materia || r.corsoNome))).join(' · ') || 'Nessun corso') + '</div></div>'
      + '<div style="display:flex;gap:4px;align-items:center"><button class="tasto chiaro p" data-act="modifica-studente" data-a="' + id + '">Modifica</button><button class="chiudi" data-act="chiudi" aria-label="Chiudi la scheda">×</button></div></div>';
    h += '<div style="display:flex;gap:8px">' + (indiv && corsoDi(indiv.corso)?.meet ? '<a class="tasto" style="flex:1" href="/admin/aula/entra/' + indiv.corso + '" target="_blank" rel="noopener">Entra in lezione</a>' : '')
      + (s.telefono ? '<a class="tasto chiaro" style="flex:1" href="' + esc(linkWa(s, peggio ? messaggio(peggio) : '')) + '" target="_blank" rel="noopener">Scrivi su WhatsApp</a>' : '') + '</div>';
    // studente inserito da Carmine con lo storico, senza ancora l'account sul sito: il link personale lo aggancia
    const senzaAccount = rr.find((r) => !r.account && r.invito && r.stato === 'attivo');
    if (senzaAccount) h += '<div class="avviso b" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span>Non ha ancora l’account sul sito. Mandagli il suo link personale: iscrivendosi trova già il suo storico.</span>'
      + '<button class="tasto p" data-act="copia-personale" data-a="' + esc(corsoDi(senzaAccount.corso)?.invito || '') + '" data-b="' + esc(senzaAccount.invito) + '">Copia il link</button></div>';
    if (deve > 0) h += '<div class="blocco ' + (peggio?.colore === 'rosso' ? 'r' : 'g') + '" style="flex-direction:row;justify-content:space-between;align-items:center"><div><b style="font-size:15px;color:' + (peggio?.colore === 'rosso' ? '#b91c1c' : '#92400e') + '">Deve ' + euro(deve) + '</b>'
      + '<div style="font-size:12px">' + (peggio ? (peggio.colore === 'rosso' ? 'in ritardo da ' + peggio.ritardo + ' giorni' : 'scadenza raggiunta') : '') + '</div></div></div>';
    for (const r of rr) {
      const co = corsoDi(r.corso);
      // negli individuali tutte le lezioni, come nella linguetta «Lezioni» dei gruppi; nei gruppi le ultime 5
      const tutteL = (co?.recenti || []).filter((l) => l.giorno >= r.dal && (!r.al || l.giorno <= r.al));
      const lez = r.tipo === 'individuale' ? tutteL : tutteL.slice(0, 5);
      h += '<div class="blocco"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>' + esc(r.tipo === 'gruppo' ? r.corsoNome : 'Lezioni individuali') + '</b>' + chipPagamento(r) + '</div>'
        + '<div style="font-size:13px;line-height:1.55">' + euro(r.prezzo) + ' a lezione · ' + r.fatte + (r.fatte === 1 ? ' lezione contata' : ' lezioni contate') + ' · pagato ' + euro(r.pagato) + (dovutoOra(r) > 0 ? ' · <b>deve ' + euro(dovutoOra(r)) + '</b>' : r.daPagare > 0 ? ' · maturati ' + euro(r.daPagare) : '') + (r.credito ? ' · credito ' + r.credito : '')
        + (r.arretrate && r.arretrate.richieste ? '<br>Lezioni precedenti: ' + r.arretrate.n + ' aperte' + (r.arretrate.daPagare ? ', ' + euro(r.arretrate.daPagare) + ' in attesa del bonifico' : '') : '')
        + (r.saldateStorico ? '<br>Prima dell’Aula: ' + r.saldateStorico + (r.saldateStorico === 1 ? ' lezione saldata' : ' lezioni saldate') : '')
        + '<br><span style="color:#64748b">Causale ' + esc(r.causale) + ' · ' + (r.tipo === 'gruppo' && r.dalN ? 'dalla lezione ' + r.dalN : 'dal ' + data(r.dal)) + (r.al ? ' al ' + data(r.al) : '') + '</span></div>'
        + (r.tipo === 'individuale' ? '<div class="et" style="margin-top:2px">Lezioni · ' + lez.filter((l) => !l.annullata).length + '</div>' : '')
        + (lez.length ? '<div>' + lez.map((l) => '<div class="lez2">' + (r.tipo === 'individuale' ? '<span class="n">' + (l.n || '') + '</span>' : '')
          + '<div class="t1"><span' + (l.annullata && l.verifica !== 'breve' ? ' class="barr"' : '') + '>' + (l.contenuto ? esc(l.contenuto) : '<span style="color:#64748b">' + (l.storico ? 'Lezione prima dell’Aula' : l.verifica === 'breve' ? 'Incontro breve' : l.annullata ? 'Annullata' : 'In attesa del PDF') + '</span>') + '</span>'
          + '<div class="riga2"><small>' + giornoL(l) + ' · ' + durata(l) + '</small>' + segniMat(l) + '</div></div>'
          + (r.tipo === 'individuale' ? '<button class="ico" data-act="lezione" data-a="' + l.id + '" aria-label="Modifica la lezione" title="Modifica">' + ICO.matita + '</button>' : '') + '</div>').join('') + '</div>'
          : (r.tipo === 'individuale' ? '<p class="vuoto" style="margin:0">Nessuna lezione.</p>' : ''))
        + (r.tipo === 'individuale' ? '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="tasto chiaro p" data-act="aggiungi-lezione" data-a="' + r.corso + '">+ Lezione fatta fuori dall’aula</button>'
          + (Q.drive.collegato ? '<button class="tasto chiaro p" data-act="drive">Aggiorna video e PDF da Drive</button>' : '') + '</div>' : '')
        + '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="tasto p" data-act="paga" data-a="' + r.corso + '" data-b="' + id + '" data-c="' + (r.daPagare || r.prezzo) + '">Segna pagamento</button>'
        + '<button class="tasto chiaro p" data-act="storico" data-a="' + r.corso + '" data-b="' + id + '">Storico</button>'
        + '<button class="tasto chiaro p" data-act="prezzo" data-a="' + r.corso + '">' + (r.tipo === 'gruppo' ? 'Prezzo del gruppo' : 'Cambia prezzo') + '</button>'
        + (r.stato === 'attivo' ? '<button class="tasto chiaro p" data-act="esci" data-a="' + r.corso + '" data-b="' + id + '">Ha lasciato</button>' : '<button class="tasto chiaro p" data-act="rientra" data-a="' + r.corso + '" data-b="' + id + '">Rientra</button>')
        + (r.tipo === 'gruppo' ? '<button class="tasto chiaro p" data-act="gruppo" data-a="' + r.corso + '">Apri il gruppo</button>' : (co?.stato === 'chiuso' ? '<button class="tasto chiaro p" data-act="archivia" data-a="' + r.corso + '" data-b="attivo">Riattiva</button>' : '<button class="tasto chiaro p" data-act="archivia" data-a="' + r.corso + '" data-b="chiuso">Archivia</button>'))
        + '<button class="tasto elimina p" data-act="elimina" data-a="iscrizione" data-b="' + r.corso + '" data-c="' + id + '" data-d="l’iscrizione a ' + esc(r.corsoNome) + '">Togli dal corso</button></div></div>';
    }
    if (pag.length) h += '<div><div class="et" style="margin-bottom:4px">Pagamenti</div>' + pag.slice(0, 12).map((p) => '<div class="lez"><span>' + data(p.data) + ' · ' + esc(p.corsoNome || '') + '</span><span><b>' + euro(p.importo) + '</b> ' + statoFattura(p) + '</span></div>').join('') + '</div>';
    const f = s.fatturazione || {};
    const completi = f.cf && f.indirizzo && f.cap && f.comune;
    h += '<div style="display:flex;flex-direction:column;gap:6px"><div class="et">Dati</div>'
      + '<div class="kv"><span>Telefono</span><span>' + (s.telefono ? '<a href="' + esc(linkWa(s)) + '" target="_blank" rel="noopener">' + esc(s.telefono) + '</a>' : '—') + '</span></div>'
      + '<div class="kv"><span>Email</span><span>' + esc(s.email || '—') + '</span></div>'
      + (s.google && s.google !== s.email ? '<div class="kv"><span>Email Google</span><span>' + esc(s.google) + '</span></div>' : '')
      + '<div class="kv"><span>Dati per la fattura</span><span style="color:' + (completi ? '#166534' : '#92400e') + '">' + (rr.length ? (completi ? 'Completi' : 'Da completare') : '—') + '</span></div></div>'
      + '<div style="border-top:1px solid #f1f5f9;padding-top:12px"><button class="tasto elimina p" data-act="elimina" data-a="studente" data-b="' + id + '" data-d="lo studente ' + esc(s.nome + ' ' + s.cognome) + '">Elimina lo studente</button></div>';
    el.innerHTML = h; el.hidden = false;
  }

  // ---------- ricerca globale ----------
  let risultati = [], su = 0;
  function cerca(q) {
    const box = $('#risultati'), t = norm(q).trim();
    if (!t) { box.hidden = true; risultati = []; return; }
    const parole = t.split(/\s+/);
    const ok = (testo) => { const n = norm(testo); return parole.every((p) => n.includes(p)); };
    const stud = Q.rubrica.filter((s) => ok(s.nome + ' ' + s.cognome + ' ' + s.email + ' ' + (s.telefono || '') + ' ' + righeDi(s.id).map((r) => r.causale + ' ' + r.corsoNome).join(' '))).slice(0, 8)
      .map((s) => ({ tipo: 'studente', id: s.id, t: s.nome + ' ' + s.cognome, sotto: righeDi(s.id).map((r) => r.corsoNome).join(' · ') || 'nessun corso' }));
    const gr = gruppi().filter((c) => ok(c.nome + ' ' + (c.materia || '') + ' ' + (c.orari || ''))).slice(0, 6)
      .map((c) => ({ tipo: 'gruppo', id: c.id, t: c.nome, sotto: [c.materia, c.iscritti.filter((i) => i.stato === 'attivo').length + ' iscritti'].filter(Boolean).join(' · ') }));
    risultati = [...stud, ...gr]; su = 0;
    box.innerHTML = risultati.length ? risultati.map((r, k) => '<button data-k="' + k + '" class="' + (k === 0 ? 'su' : '') + '"><span class="stato ' + (r.tipo === 'gruppo' ? 's-b' : 's-n') + '" style="height:20px;font-size:11px">' + (r.tipo === 'gruppo' ? 'Gruppo' : 'Studente') + '</span><span><b>' + esc(r.t) + '</b><br><small>' + esc(r.sotto) + '</small></span></button>').join('')
      : '<p class="vuoto">Nessun risultato.</p>';
    box.hidden = false;
  }
  function scegli(r) {
    $('#cerca').value = ''; $('#risultati').hidden = true;
    if (!r) return;
    if (r.tipo === 'gruppo') { S.studente = ''; S.tabGruppo = 'iscritti'; vai('gruppi', r.id); return; }
    S.studente = r.id;
    if (!['individuali', 'gruppi', 'rubrica', 'oggi'].includes(S.vista)) vai(righeDi(r.id).some((x) => x.tipo === 'individuale') ? 'individuali' : 'rubrica');
    else disegna();
  }
  $('#cerca').addEventListener('input', (e) => cerca(e.target.value));
  $('#cerca').addEventListener('keydown', (e) => {
    const box = $('#risultati');
    if (e.key === 'Escape') { e.target.value = ''; box.hidden = true; return; }
    if (!risultati.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); su = (su + (e.key === 'ArrowDown' ? 1 : -1) + risultati.length) % risultati.length; box.querySelectorAll('button').forEach((b, k) => b.classList.toggle('su', k === su)); }
    if (e.key === 'Enter') { e.preventDefault(); scegli(risultati[su]); }
  });
  $('#risultati').addEventListener('click', (e) => { const b = e.target.closest('button[data-k]'); if (b) scegli(risultati[Number(b.dataset.k)]); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.cerca')) $('#risultati').hidden = true; });

  // ---------- azioni ----------
  const dlg = $('#dlg');
  const chiudiDlg = '<button class="tasto chiaro" data-act="chiudi-dlg">Annulla</button>';
  function mostra(html) { dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); }
  function candidati(importo) {
    const x = Math.round(Number(importo) * 100), out = [];
    if (!(x > 0)) return out;
    Q.righe.forEach((r) => {
      if (r.stato !== 'attivo' && !(r.daPagare > 0)) return;
      const deve = Math.round((r.daPagare || 0) * 100), prezzo = Math.round((r.prezzo || 0) * 100), blocco = prezzo * (r.ogni || 1);
      if (deve > 0 && x === deve) out.push([3, r]);
      else if (r.tipo === 'individuale' && prezzo > 0 && x % prezzo === 0) out.push([2, r]);
      else if (r.tipo === 'gruppo' && blocco > 0 && x % blocco === 0) out.push([1, r]);
    });
    return out.sort((a, b) => b[0] - a[0]);
  }
  function proposta(importo) { const c = candidati(importo); return c.length && (c.length === 1 || c[0][0] > c[1][0]) ? c[0][1] : null; }
  async function fatto(d) { if (d && d.errore) { alert(d.errore); return false; } await carica(); return true; }

  // ---------- storico dei ragazzi già seguiti prima dell'Aula (16/12/2026) ----------
  // Lezioni già fatte e già saldate; lezione per lezione date e argomenti sono facoltativi.
  // Negli individuali «saldata» funziona come le stelline: spuntare la quinta = saldate le prime cinque (si salda dalla più vecchia).
  function campiStorico(pre, o) {
    return '<div class="griglia2"><div><label for="' + pre + 'n">' + (o.etichetta || 'Lezioni già fatte') + '</label><input id="' + pre + 'n" type="number" min="0" max="200" inputmode="numeric" value="0"></div>'
      + (o.saldate ? '<div><label for="' + pre + 's">' + (o.etichettaS || 'Di queste, già saldate') + '</label><input id="' + pre + 's" type="number" min="0" max="500" inputmode="numeric" value="' + (o.saldateIniziali || 0) + '"></div>' : '<div></div>') + '</div>'
      + '<p id="' + pre + 'nota" style="font-size:12px;color:#64748b;margin:6px 0 0"></p>'
      + '<details style="margin-top:8px"><summary style="cursor:pointer;font-size:13px;font-weight:600;color:#1d4ed8">Lezione per lezione: date e argomenti (facoltativi)</summary><div id="' + pre + 'righe" style="max-height:260px;overflow-y:auto;margin-top:6px"></div></details>';
  }
  function collegaStorico(pre, o) {
    const q = (x) => dlg.querySelector('#' + pre + x);
    const n = () => Math.max(0, Math.min(200, Math.round(Number(q('n').value) || 0)));
    const sal = () => (o.saldate ? Math.max(0, Math.round(Number(q('s').value) || 0)) : 0);
    const scritte = [];
    function righe() {
      q('righe').querySelectorAll('[data-k]').forEach((r) => { scritte[Number(r.dataset.k)] = { d: r.querySelector('input[type=date]').value, t: r.querySelector('input[type=text]').value }; });
      let h = '';
      for (let k = 0; k < n(); k++) {
        const v = scritte[k] || { d: '', t: '' };
        h += '<div data-k="' + k + '" style="display:grid;grid-template-columns:24px 136px 1fr' + (o.stelle ? ' auto' : '') + ';gap:6px;align-items:center;margin-top:6px"><b style="color:#1d4ed8;font-size:13px">' + (k + 1) + '</b>'
          + '<input type="date" max="' + Q.oggi + '" value="' + esc(v.d) + '" aria-label="Data della lezione ' + (k + 1) + '" style="height:36px;font-size:13px;padding:0 6px">'
          + '<input type="text" value="' + esc(v.t) + '" placeholder="Argomenti" aria-label="Argomenti della lezione ' + (k + 1) + '" style="height:36px;font-size:13px">'
          + (o.stelle ? '<span style="display:flex;gap:4px;align-items:center;font-size:12px;color:#475569"><input type="checkbox" data-sal="' + (k + 1) + '" aria-label="Lezione ' + (k + 1) + ' saldata" style="width:16px;height:16px;margin:0">saldata</span>' : '') + '</div>';
      }
      q('righe').innerHTML = h || '<p class="vuoto" style="padding:6px 0">Scrivi prima quante lezioni.</p>';
    }
    function nota() {
      const a = n(), b = sal(), prezzo = o.prezzo ? o.prezzo() : 0;
      if (o.stelle) {
        q('nota').textContent = b > a ? 'Ha ' + (b - a) + (b - a === 1 ? ' lezione' : ' lezioni') + ' di credito.'
          : a > b ? 'Deve ancora ' + (a - b) + (a - b === 1 ? ' lezione' : ' lezioni') + (prezzo > 0 ? ' (' + euro((a - b) * prezzo) + ')' : '') + '.' : a ? 'In regola.' : '';
        q('righe').querySelectorAll('[data-sal]').forEach((c) => { c.checked = Number(c.dataset.sal) <= b; });
      }
    }
    q('n').addEventListener('input', () => { righe(); nota(); });
    if (o.saldate) q('s').addEventListener('input', nota);
    if (o.prezzo && o.campoPrezzo) o.campoPrezzo.addEventListener('input', nota);
    q('righe').addEventListener('change', (e) => {
      const k = e.target.dataset && e.target.dataset.sal;
      if (!k) return;
      q('s').value = e.target.checked ? k : Number(k) - 1;
      nota();
    });
    righe(); nota();
    return {
      n, saldate: sal,
      leggi() {
        const date = [], contenuti = [];
        q('righe').querySelectorAll('[data-k]').forEach((r) => { date.push(r.querySelector('input[type=date]').value); contenuti.push(r.querySelector('input[type=text]').value.trim()); });
        return { date, contenuti };
      },
      // date controllate prima di creare qualcosa: passate e tutte diverse
      errore() {
        const { date } = this.leggi(), viste = new Set();
        for (const d of date) {
          if (!d) continue;
          if (d >= Q.oggi) return 'Le date devono essere giorni passati.';
          if (viste.has(d)) return 'Due lezioni hanno la stessa data.';
          viste.add(d);
        }
        return '';
      },
    };
  }
  function campiStudente(pre) {
    return '<div class="griglia2"><div><label for="' + pre + '-no">Nome</label><input id="' + pre + '-no"></div><div><label for="' + pre + '-co">Cognome</label><input id="' + pre + '-co"></div></div>'
      + '<div class="griglia2"><div><label for="' + pre + '-te">Telefono</label><input id="' + pre + '-te" inputmode="tel"></div><div><label for="' + pre + '-em">Email del sito (facoltativa)</label><input id="' + pre + '-em" inputmode="email" placeholder="se la sai"></div></div>';
  }
  const leggiStudente = (pre) => ({ nome: dlg.querySelector('#' + pre + '-no').value.trim(), cognome: dlg.querySelector('#' + pre + '-co').value.trim(),
    telefono: dlg.querySelector('#' + pre + '-te').value.trim(), email: dlg.querySelector('#' + pre + '-em').value.trim() });
  function linkPersonale(titolo, link) {
    mostra('<h2>' + titolo + '</h2><p style="font-size:14px">Manda allo studente il suo link personale: si iscrive con il suo account del sito e trova già lezioni e saldo.</p><div class="copia">' + esc(link) + '</div>'
      + '<div style="display:flex;gap:8px;margin-top:12px"><button class="tasto" id="cop">Copia il link</button><button class="tasto chiaro" data-act="chiudi-dlg">Fatto</button></div>');
    dlg.querySelector('#cop').onclick = (e) => { navigator.clipboard.writeText(link); e.target.textContent = 'Copiato'; };
  }
  const opzioniLezioni = (tot, sel) => Array.from({ length: tot }, (_, k) => '<option value="' + (k + 1) + '"' + (k + 1 === sel ? ' selected' : '') + '>' + (k + 1) + '</option>').join('');

  const AZIONI = {
    prezzo: (corso) => {
      const c = corsoDi(corso);
      if (!c) return;
      const iscritti = c.iscritti.filter((i) => i.stato === 'attivo').length;
      mostra('<h2>Prezzo a lezione</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.tipo === 'gruppo' ? c.nome + ' · vale per tutti gli iscritti (' + iscritti + ')' : c.nome) + '</p>'
        + '<label for="pz">€ a lezione</label><input id="pz" inputmode="decimal" value="' + String(c.prezzo).replace('.', ',') + '">'
        + '<p style="font-size:12px;color:#64748b;margin:8px 0 0">Vale anche per le lezioni già fatte: il saldo si ricalcola subito. Le lezioni saldate prima dell’Aula restano saldate; i pagamenti già registrati (carta, bonifici, «Pagato») restano con il loro importo.</p>'
        + '<p id="pz-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="pz-ok">Salva</button>' + chiudiDlg + '</div>');
      dlg.querySelector('#pz-ok').onclick = async (e) => {
        const v = Number(dlg.querySelector('#pz').value.replace(',', '.'));
        if (!(v > 0)) { dlg.querySelector('#pz-e').textContent = 'Scrivi un prezzo valido.'; return; }
        e.target.disabled = true;
        const d = await api('corso-aggiorna', { id: corso, prezzo: v });
        if (d.errore) { dlg.querySelector('#pz-e').textContent = d.errore; e.target.disabled = false; return; }
        dlg.close(); carica();
      };
    },
    'copia-personale': (cod, pers, __, ___, b) => { navigator.clipboard.writeText(location.origin + '/aula/invito/' + cod + '?p=' + pers); const t = b.textContent; b.textContent = 'Link copiato'; setTimeout(() => { b.textContent = t; }, 1500); },
    'storico-lezioni': (corso) => {
      const c = corsoDi(corso);
      mostra('<h2>Lezioni fatte prima dell’Aula</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.nome) + ' · vanno prima delle lezioni già registrate e prendono i numeri dall’1 in poi.</p>' + campiStorico('sl', {})
        + '<p id="sl-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="sl-ok">Aggiungi</button>' + chiudiDlg + '</div>');
      const st = collegaStorico('sl', {});
      dlg.querySelector('#sl-ok').onclick = async (e) => {
        const err = !st.n() ? 'Scrivi quante lezioni.' : st.errore();
        if (err) { dlg.querySelector('#sl-e').textContent = err; return; }
        e.target.disabled = true;
        const d = await api('storico-lezioni', { corso, n: st.n(), ...st.leggi() });
        if (d.errore) { dlg.querySelector('#sl-e').textContent = d.errore; e.target.disabled = false; return; }
        dlg.close(); S.tabGruppo = 'lezioni'; carica();
      };
    },
    'gruppo-gia': (corso) => {
      const c = corsoDi(corso), tot = c.lezioniFatte;
      mostra('<h2>Studente che seguo già</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.nome) + '</p>' + campiStudente('gg')
        + (tot ? '<div class="griglia2"><div><label for="gg-dal">Ha cominciato dalla lezione</label><select id="gg-dal">' + opzioniLezioni(tot, 1) + '</select></div>'
          + '<div><label for="gg-s">Lezioni già saldate</label><input id="gg-s" type="number" min="0" inputmode="numeric" value="0"></div></div><p id="gg-nota" style="font-size:12px;color:#64748b;margin:6px 0 0"></p>'
          : '<div class="avviso g" style="margin-top:12px">Il gruppo non ha ancora lezioni: prima aggiungi quelle fatte prima dell’Aula dalla linguetta «Lezioni».</div>')
        + '<p id="gg-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="gg-ok">Aggiungi</button>' + chiudiDlg + '</div>');
      const q = (x) => dlg.querySelector('#gg-' + x);
      const nota = () => {
        const fatte = tot - Number(q('dal').value) + 1, s = Math.max(0, Math.round(Number(q('s').value) || 0));
        q('nota').textContent = fatte + (fatte === 1 ? ' lezione fatta' : ' lezioni fatte') + (s > fatte ? ' · ' + (s - fatte) + ' di credito' : s < fatte ? ' · deve ' + euro((fatte - s) * c.prezzo) : ' · in regola');
      };
      if (tot) { q('dal').addEventListener('change', nota); q('s').addEventListener('input', nota); nota(); }
      q('ok').onclick = async (e) => {
        const dati = leggiStudente('gg');
        if (dati.nome.length < 2 || dati.cognome.length < 2) { q('e').textContent = 'Scrivi nome e cognome.'; return; }
        e.target.disabled = true;
        const d = await api('studente-nuovo', { corso, ...dati });
        if (d.errore) { q('e').textContent = d.errore; e.target.disabled = false; return; }
        if (tot) {
          const r = await api('studente-storico', { corso, studente: d.studente, dalLezione: q('dal').value, saldate: q('s').value });
          if (r.errore) { q('e').textContent = r.errore + ' Lo studente è stato aggiunto: correggi dallo «Storico» della sua scheda.'; return; }
        }
        await carica(); S.studente = d.studente; disegna();
        linkPersonale('Studente aggiunto', d.link);
      };
    },
    'indiv-gia': () => {
      const R = Q.regole.individuale;
      mostra('<h2>Studente individuale che seguo già</h2>' + campiStudente('ig')
        + '<div class="griglia2"><div><label for="ig-ma">Materia</label><input id="ig-ma" placeholder="Analisi 1"></div><div><label for="ig-pr">€ a lezione</label><input id="ig-pr" inputmode="decimal" value="' + R.prezzo + '"></div></div>'
        + campiStorico('is', { saldate: true })
        + '<p id="ig-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="ig-ok">Aggiungi</button>' + chiudiDlg + '</div>');
      const q = (x) => dlg.querySelector('#ig-' + x);
      const prezzo = () => Number(q('pr').value.replace(',', '.')) || 0;
      const st = collegaStorico('is', { saldate: true, stelle: true, prezzo, campoPrezzo: q('pr') });
      const ok = q('ok');
      ok.onclick = async () => {
        const dati = leggiStudente('ig');
        const err = dati.nome.length < 2 || dati.cognome.length < 2 ? 'Scrivi nome e cognome.' : !(prezzo() > 0) ? 'Scrivi il prezzo a lezione.' : st.errore();
        if (err) { q('e').textContent = err; return; }
        ok.disabled = true; ok.textContent = 'Creo la sua aula…';
        const cr = await api('corso-nuovo', { tipo: 'individuale', nome: dati.nome + ' ' + dati.cognome, materia: q('ma').value, orari: '', prezzo: prezzo(), ogni: R.ogni, meet: '' });
        if (!cr.ok) { q('e').textContent = cr.errore || 'Non creato. Riprova.'; ok.disabled = false; ok.textContent = 'Aggiungi'; return; }
        const corso = cr.corso.id;
        const d = await api('studente-nuovo', { corso, ...dati });
        if (d.errore) { q('e').textContent = d.errore; return; }
        if (st.n()) { const r = await api('storico-lezioni', { corso, n: st.n(), ...st.leggi() }); if (r.errore) { q('e').textContent = r.errore; return; } }
        if (st.saldate()) await api('studente-storico', { corso, studente: d.studente, saldate: st.saldate() });
        await carica(); S.studente = d.studente; vai('individuali');
        linkPersonale('Studente aggiunto', d.link);
      };
    },
    storico: (corso, studente) => {
      const r = Q.righe.find((x) => x.corso === corso && x.studente === studente), c = corsoDi(corso);
      if (!r || !c) return;
      const nota = '<p style="font-size:12px;color:#64748b;margin:8px 0 0">I pagamenti già registrati nell’Aula (carta, bonifici abbinati, «Pagato») restano e si sommano a questi.</p>';
      if (r.tipo === 'gruppo') {
        mostra('<h2>Storico di ' + esc(r.nome + ' ' + r.cognome) + '</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.nome) + ' · ' + c.lezioniFatte + ' lezioni nel gruppo</p>'
          + '<div class="griglia2"><div><label for="sg-dal">Ha cominciato dalla lezione</label><select id="sg-dal">' + opzioniLezioni(c.lezioniFatte, r.dalN || 1) + '</select></div>'
          + '<div><label for="sg-s">Lezioni saldate prima dell’Aula</label><input id="sg-s" type="number" min="0" inputmode="numeric" value="' + (r.saldateStorico || 0) + '"></div></div>' + nota
          + '<p id="sg-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="sg-ok">Salva</button>' + chiudiDlg + '</div>');
        dlg.querySelector('#sg-ok').onclick = async (e) => {
          e.target.disabled = true;
          const d = await api('studente-storico', { corso, studente, dalLezione: dlg.querySelector('#sg-dal').value, saldate: dlg.querySelector('#sg-s').value });
          if (d.errore) { dlg.querySelector('#sg-e').textContent = d.errore; e.target.disabled = false; return; }
          dlg.close(); carica();
        };
        return;
      }
      mostra('<h2>Storico di ' + esc(r.nome + ' ' + r.cognome) + '</h2><p style="margin:0;font-size:13px;color:#64748b">Lezioni individuali · ' + (c.storico ? c.storico + (c.storico === 1 ? ' lezione' : ' lezioni') + ' dello storico già inserite' : 'nessuna lezione dello storico') + '</p>'
        + campiStorico('ss', { saldate: true, etichetta: 'Lezioni da aggiungere', etichettaS: 'Lezioni saldate prima dell’Aula', saldateIniziali: r.saldateStorico || 0 }) + nota
        + '<p id="ss-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="ss-ok">Salva</button>' + chiudiDlg + '</div>');
      const st = collegaStorico('ss', { saldate: true });
      dlg.querySelector('#ss-ok').onclick = async (e) => {
        const err = st.errore();
        if (err) { dlg.querySelector('#ss-e').textContent = err; return; }
        e.target.disabled = true;
        if (st.n()) { const d = await api('storico-lezioni', { corso, n: st.n(), ...st.leggi() }); if (d.errore) { dlg.querySelector('#ss-e').textContent = d.errore; e.target.disabled = false; return; } }
        const d = await api('studente-storico', { corso, studente, saldate: st.saldate() });
        if (d.errore) { dlg.querySelector('#ss-e').textContent = d.errore; e.target.disabled = false; return; }
        dlg.close(); carica();
      };
    },
    vai: (a) => { if (a !== 'individuali' && a !== 'gruppi' && a !== 'rubrica') S.studente = ''; vai(a); },
    filtro: (a) => { S.filtro = a; if (S.vista !== 'individuali') vai('individuali'); else disegna(); },
    altri: () => { S.mostra += 100; disegna(); },
    archivio: (a) => { S.gruppiArchivio = a; S.id = ''; disegna(); },
    tab: (a) => { S.tabGruppo = a; disegna(); },
    gruppo: (a) => { S.tabGruppo = 'iscritti'; vai('gruppi', a); },
    studente: (a) => { S.studente = S.studente === a && innerWidth > 1180 ? '' : a; disegna(); },
    chiudi: () => { S.studente = ''; disegna(); },
    nulla: () => {},
    'chiudi-dlg': () => dlg.close(),
    paga: async (corso, studente, importo, bonifico) => {
      const v = prompt('Importo ricevuto (€)', String(importo).replace('.', ',')); if (!v) return;
      await fatto(await api('paga', { corso, studente, importo: v, bonifico }));
    },
    esci: async (corso, studente) => { if (confirm('Segnare che ha lasciato il corso da oggi?')) await fatto(await api('esci', { corso, studente })); },
    rientra: async (corso, studente) => fatto(await api('rientra', { corso, studente })),
    archivia: async (corso, stato) => {
      if (stato === 'chiuso' && !confirm('Archiviare questo studente? Esce dagli elenchi attivi; i dati restano e alla prossima lezione torna attivo da solo.')) return;
      await fatto(await api('corso-aggiorna', { id: corso, stato }));
    },
    annulla: async (id, si) => fatto(await api('lezione-annulla', { id, annullata: si === '1' })),
    conta: async (id) => fatto(await api('lezione-conta', { id })),
    rifai: async (id) => fatto(await api('fattura-riprova', { id })),
    'togli-pag': async (id) => { if (confirm('Togliere questo pagamento?')) await fatto(await api('pagamento-annulla', { id })); },
    scarta: async (id) => fatto(await api('bonifico-scarta', { id })),
    'pdf-assegna': async (file) => { const s = document.getElementById('pdf-' + file); if (s && s.value) await fatto(await api('pdf-assegna', { file, lezione: s.value })); },
    'pdf-ignora': async (file) => fatto(await api('pdf-ignora', { file })),
    drive: async (_, __, ___, ____, b) => { b.disabled = true; b.textContent = 'Controllo Drive…'; const e = await api('sincronizza', {}); b.textContent = e.errore ? 'Drive non risponde' : 'Trovati: ' + (e.pdf || 0) + ' PDF, ' + (e.video || 0) + ' video'; setTimeout(carica, 1200); },
    'copia-invito': (cod, _, __, ___, b) => { navigator.clipboard.writeText(location.origin + '/aula/invito/' + cod); const t = b.textContent; b.textContent = 'Link copiato'; setTimeout(() => { b.textContent = t; }, 1500); },
    'aggiungi-lezione': async (corso) => { const g = prompt('Data della lezione (AAAA-MM-GG)', Q.oggi); if (g) await fatto(await api('lezione-aggiungi', { corso, giorno: g })); },
    'stanza-elimina': async (id) => {
      if (!confirm('Eliminare questa stanza dal calendario? Il suo link di Meet smette di servire; le registrazioni su Drive restano.')) return;
      const d = await api('stanza-elimina', { id });
      if (d.errore) { alert(d.errore); return; }
      TOLTE.add(id); disegna();
    },
    abbina: (id, importo, giorno) => {
      const pr = proposta(importo), lista = Q.righe.filter((r) => r.stato === 'attivo' || r.daPagare > 0);
      mostra('<h2>Di chi è il bonifico?</h2><select id="chi">' + lista.map((r, k) => '<option value="' + k + '"' + (r === pr ? ' selected' : '') + '>' + esc(r.nome + ' ' + r.cognome + ' · ' + r.corsoNome + (r.daPagare ? ' · ' + euro(r.daPagare) : '')) + '</option>').join('') + '</select>'
        + '<label for="imp">Importo</label><input id="imp" value="' + String(importo || '').replace('.', ',') + '"><div style="display:flex;gap:8px;margin-top:14px"><button class="tasto" id="okb">Abbina</button>' + chiudiDlg + '</div>');
      dlg.querySelector('#okb').onclick = async (e) => { e.target.disabled = true; const r = lista[Number(dlg.querySelector('#chi').value)]; const d = await api('paga', { corso: r.corso, studente: r.studente, importo: dlg.querySelector('#imp').value, bonifico: id, data: giorno || undefined }); dlg.close(); fatto(d); };
    },
    nuovo: (tipo) => {
      const R = Q.regole[tipo];
      mostra('<h2>' + (tipo === 'gruppo' ? 'Nuovo gruppo' : 'Nuovo studente individuale') + '</h2>'
        + '<label for="cn">' + (tipo === 'gruppo' ? 'Nome del gruppo' : 'Nome (per esempio nome e cognome dello studente)') + '</label><input id="cn" placeholder="' + (tipo === 'gruppo' ? 'Gruppo 18 · Analisi 1' : 'Marco Rossi') + '">'
        + '<label for="cm">Materia</label><input id="cm" placeholder="Analisi 1"><label for="co">Giorni e orari (facoltativo)</label><input id="co" placeholder="' + (tipo === 'gruppo' ? 'Lun · Mer · Ven 15:00' : 'da concordare') + '">'
        + '<div class="griglia2"><div><label for="cp">€ a lezione</label><input id="cp" inputmode="decimal" value="' + R.prezzo + '"></div><div><label for="cg">Pagamento ogni (lezioni)</label><input id="cg" inputmode="numeric" value="' + R.ogni + '"></div></div>'
        + '<label for="cmeet">Link di Google Meet (facoltativo)</label><input id="cmeet" placeholder="Se lo lasci vuoto lo creo io"><p id="cerr" class="errore"></p>'
        + '<div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="okc">Crea</button>' + chiudiDlg + '</div>');
      const ok = dlg.querySelector('#okc');
      ok.onclick = async () => {
        // un solo clic: il tasto si blocca finché il sito non risponde (prima tre clic creavano tre stanze di Meet)
        ok.disabled = true; ok.textContent = 'Creo il corso…';
        const r = await api('corso-nuovo', { tipo, nome: dlg.querySelector('#cn').value, materia: dlg.querySelector('#cm').value, orari: dlg.querySelector('#co').value, prezzo: dlg.querySelector('#cp').value.replace(',', '.'), ogni: dlg.querySelector('#cg').value, meet: dlg.querySelector('#cmeet').value.trim() });
        if (!r.ok) { dlg.querySelector('#cerr').textContent = r.errore || 'Non creato. Riprova.'; ok.disabled = false; ok.textContent = 'Crea'; return; }
        mostra('<h2>' + (r.gia ? 'Corso già creato' : 'Corso creato') + '</h2><p style="font-size:14px">Manda questo link a ' + (tipo === 'gruppo' ? 'tutti i ragazzi del gruppo' : 'lo studente') + ':</p><div class="copia">' + esc(r.invito) + '</div>'
          + (r.meetCreato ? '' : '<p class="errore">Non sono riuscito a creare la stanza di Meet: aggiungi il link con «Modifica».</p>')
          + '<div style="display:flex;gap:8px;margin-top:12px"><button class="tasto" id="cop">Copia il link</button><button class="tasto chiaro" data-act="chiudi-dlg">Fatto</button></div>');
        dlg.querySelector('#cop').onclick = (e) => { navigator.clipboard.writeText(r.invito); e.target.textContent = 'Copiato'; };
        await carica();
        if (tipo === 'gruppo') vai('gruppi', r.corso.id); else vai('individuali');
      };
    },
    'modifica-corso': (id) => {
      const c = corsoDi(id);
      mostra('<h2>Modifica ' + esc(c.nome) + '</h2><label for="mn">Nome</label><input id="mn" value="' + esc(c.nome) + '"><label for="mm">Materia</label><input id="mm" value="' + esc(c.materia || '') + '"><label for="mo">Giorni e orari</label><input id="mo" value="' + esc(c.orari || '') + '">'
        + '<div class="griglia2"><div><label for="mp">€ a lezione</label><input id="mp" value="' + c.prezzo + '"></div><div><label for="mg">Pagamento ogni</label><input id="mg" value="' + c.ogni + '"></div></div>'
        + '<label for="mmeet">Link di Google Meet</label><input id="mmeet" value="' + esc(c.meet || '') + '"><label for="ms">Stato</label><select id="ms"><option value="attivo"' + (c.stato === 'attivo' ? ' selected' : '') + '>In corso</option><option value="chiuso"' + (c.stato === 'chiuso' ? ' selected' : '') + '>Chiuso (archiviato)</option></select>'
        + '<div style="display:flex;gap:8px;margin-top:14px"><button class="tasto" id="okm">Salva</button>' + chiudiDlg + '</div>'
        + '<div style="border-top:1px solid #f1f5f9;margin-top:16px;padding-top:12px"><button class="tasto elimina p" data-act="elimina" data-a="corso" data-b="' + id + '" data-d="il corso «' + esc(c.nome) + '»">Elimina il corso e la sua stanza</button></div>');
      dlg.querySelector('#okm').onclick = async (e) => { e.target.disabled = true; const d = await api('corso-aggiorna', { id, nome: dlg.querySelector('#mn').value, materia: dlg.querySelector('#mm').value, orari: dlg.querySelector('#mo').value, prezzo: dlg.querySelector('#mp').value.replace(',', '.'), ogni: dlg.querySelector('#mg').value, meet: dlg.querySelector('#mmeet').value.trim(), stato: dlg.querySelector('#ms').value }); dlg.close(); fatto(d); };
    },
    lezione: (id) => {
      let c = null, l = null; for (const x of Q.corsi) { const y = x.recenti.find((r) => r.id === id); if (y) { c = x; l = y; } }
      if (!l) return;
      const link = (f) => f ? 'https://drive.google.com/file/d/' + esc(f) + '/view' : '';
      const limite = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
      const altre = Q.corsi.flatMap((x) => x.recenti.filter((r) => r.id !== id && !r.annullata && r.giorno >= limite).map((r) => ({ id: r.id, t: x.nome + ' · ' + data(r.giorno) + (r.pdf ? ' (ha già un PDF: si scambiano)' : '') })));
      mostra('<h2>Lezione ' + (l.n || '') + ' · ' + giornoL(l) + '</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.nome) + ' · ' + durata(l) + '</p>'
        + '<label for="lz-c">Che cosa abbiamo fatto</label><textarea id="lz-c" rows="2" placeholder="Si scrive da solo dal PDF della lezione">' + esc(l.contenuto || '') + '</textarea>'
        + '<label for="lz-v">Link del video su Drive</label><input id="lz-v" value="' + link(l.video) + '" placeholder="Arriva da solo dalla registrazione di Meet">'
        + '<label for="lz-p">Link del PDF su Drive</label><input id="lz-p" value="' + link(l.pdf) + '" placeholder="Arriva da solo dalla cartella dei PDF">'
        + (l.pdf && altre.length ? '<label for="lz-s">Il PDF è di un’altra lezione?</label><select id="lz-s"><option value="">No, resta qui</option>' + altre.map((a) => '<option value="' + a.id + '">Spostalo su ' + esc(a.t) + '</option>').join('') + '</select>' : '')
        + '<p id="lz-e" class="errore"></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="tasto" id="lz-ok">Salva</button>'
        + (l.verifica === 'breve' ? '<button class="tasto chiaro" data-act="conta" data-a="' + id + '">Contala</button>' : '<button class="tasto chiaro" id="lz-an">' + (l.annullata ? 'Ripristina la lezione' : 'Annulla la lezione') + '</button>')
        + (l.annullata ? '<button class="tasto elimina" data-act="elimina" data-a="lezione" data-b="' + id + '" data-d="la lezione del ' + data(l.giorno) + '">Elimina per sempre</button>' : '') + chiudiDlg + '</div>');
      dlg.querySelector('#lz-ok').onclick = async () => {
        const d = await api('lezione-dati', { id, contenuto: dlg.querySelector('#lz-c').value, video: dlg.querySelector('#lz-v').value, pdf: dlg.querySelector('#lz-p').value });
        if (d.errore) { dlg.querySelector('#lz-e').textContent = d.errore; return; }
        const a = dlg.querySelector('#lz-s')?.value;
        if (a) await api('lezione-sposta', { da: id, a, campo: 'pdf' });
        dlg.close(); carica();
      };
      const an = dlg.querySelector('#lz-an');
      if (an) an.onclick = async () => { dlg.close(); await fatto(await api('lezione-annulla', { id, annullata: !l.annullata })); };
    },
    'modifica-studente': (id) => {
      const r = righeDi(id)[0] || Q.rubrica.find((x) => x.id === id), f = r.fatturazione || {};
      if (!righeDi(id).length) { alert('Lo studente non è iscritto a nessun corso: i suoi dati si modificano quando si iscrive.'); return; }
      const campo = (k, t, v, extra) => '<label for="st-' + k + '">' + t + '</label><input id="st-' + k + '" value="' + esc(v || '') + '"' + (extra || '') + '>';
      mostra('<h2>Dati di ' + esc(r.nome + ' ' + r.cognome) + '</h2><p style="margin:0;font-size:13px;color:#64748b">Email dell’account: ' + esc(r.email || '') + ' (non si cambia: è quella con cui entra nel sito)</p>'
        + '<div class="griglia2"><div>' + campo('nome', 'Nome', r.nome) + '</div><div>' + campo('cognome', 'Cognome', r.cognome) + '</div></div>'
        + campo('tel', 'Telefono', r.telefono, ' inputmode="tel"') + campo('google', 'Email Google per i video', r.google || r.email, ' inputmode="email"')
        + '<details style="margin-top:12px"><summary style="font-size:13px;font-weight:600;color:#475569;cursor:pointer">Dati per la fattura</summary>'
        + '<div class="griglia2"><div>' + campo('fn', 'Nome', f.nome) + '</div><div>' + campo('fc', 'Cognome', f.cognome) + '</div></div>'
        + campo('fi', 'Indirizzo', f.indirizzo) + '<div class="griglia2"><div>' + campo('fcap', 'CAP', f.cap) + '</div><div>' + campo('fcom', 'Comune', f.comune) + '</div></div>'
        + '<div class="griglia2"><div>' + campo('fpr', 'Provincia (sigla)', f.provincia) + '</div><div>' + campo('fpa', 'Paese (sigla)', f.paese || 'IT') + '</div></div>' + campo('fcf', 'Codice fiscale', f.cf) + '</details>'
        + '<p id="st-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="st-ok">Salva</button>' + chiudiDlg + '</div>');
      const v = (k) => dlg.querySelector('#st-' + k).value;
      dlg.querySelector('#st-ok').onclick = async () => {
        const corpo = { id, nome: v('nome'), cognome: v('cognome'), telefono: v('tel'), google: v('google') };
        if (dlg.querySelector('details').open) corpo.fatturazione = { nome: v('fn'), cognome: v('fc'), indirizzo: v('fi'), cap: v('fcap'), comune: v('fcom'), provincia: v('fpr'), paese: v('fpa'), cf: v('fcf') };
        const e = await api('studente-modifica', corpo);
        if (!e.ok) { dlg.querySelector('#st-e').textContent = e.errore || 'Non salvato. Riprova.'; return; }
        dlg.close(); carica();
      };
    },
    elimina: async (tipo, a, b, che) => {
      const corpo = tipo === 'iscrizione' ? { tipo, corso: a, studente: b } : { tipo, id: a };
      const q = await api('elimina', { ...corpo, prova: true });
      if (q.motivo === 'fatture') { mostra('<h2>Non si può eliminare</h2><p style="font-size:14px">Ci ' + (q.fatture === 1 ? 'è 1 pagamento' : 'sono ' + q.fatture + ' pagamenti') + ' con la fattura già emessa: le fatture non si cancellano. ' + (tipo === 'corso' ? 'Puoi chiudere il corso da «Modifica».' : 'Puoi segnare che ha lasciato il corso.') + '</p><div style="margin-top:12px">' + chiudiDlg + '</div>'); return; }
      if (!q.ok) { alert('Non trovato: ricarica la pagina.'); return; }
      const parti = [];
      if (q.lezioni) parti.push(q.lezioni + (q.lezioni === 1 ? ' lezione' : ' lezioni') + ' con il registro');
      if (q.iscritti) parti.push(q.iscritti + (q.iscritti === 1 ? ' iscritto' : ' iscritti'));
      if (q.corsi) parti.push((q.corsi === 1 ? '1 iscrizione' : q.corsi + ' iscrizioni') + ' ai corsi');
      if (q.pagamenti) parti.push(q.pagamenti + (q.pagamenti === 1 ? ' pagamento segnato' : ' pagamenti segnati'));
      if (q.evento) parti.push('la stanza di Meet nel calendario');
      mostra('<h2>Eliminare ' + esc(che) + '?</h2><p style="font-size:14px">' + (parti.length ? 'Si cancellano anche: ' + parti.join(', ') + '. ' : '') + 'Non si può tornare indietro.'
        + (tipo === 'studente' ? ' L’account dello studente sul sito resta.' : '') + '</p><div style="display:flex;gap:8px;margin-top:12px"><button class="tasto elimina-pieno" id="el-ok">Elimina</button>' + chiudiDlg + '</div>');
      dlg.querySelector('#el-ok').onclick = async (e) => {
        e.target.disabled = true;
        const r = await api('elimina', corpo);
        if (!r.ok) { alert('Non eliminato. Riprova.'); e.target.disabled = false; return; }
        if (tipo === 'studente' || tipo === 'iscrizione') S.studente = tipo === 'studente' ? '' : S.studente;
        if (tipo === 'corso' && S.id === a) S.id = '';
        dlg.close(); S.stanze = null; carica();
      };
    },
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-stop]')) return;
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const f = AZIONI[b.dataset.act];
    if (!f) return;
    e.preventDefault();
    f(b.dataset.a, b.dataset.b, b.dataset.c, b.dataset.d, b);
  });
  document.addEventListener('change', (e) => {
    const k = e.target.dataset && e.target.dataset.ch;
    if (k === 'materia') { S.materia = e.target.value; disegna(); }
    if (k === 'ordina') { S.ordina = e.target.value; disegna(); }
  });
  document.addEventListener('input', (e) => {
    if (e.target.dataset && e.target.dataset.in === 'rubrica') {
      S.rubricaCerca = e.target.value; const pos = e.target.selectionStart; disegna();
      const n = document.querySelector('[data-in="rubrica"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); }
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && S.studente && !dlg.open && document.activeElement?.id !== 'cerca') { S.studente = ''; disegna(); } });
  window.addEventListener('hashchange', () => { leggiIndirizzo(); disegna(); });

  leggiIndirizzo();
  carica();
  setInterval(() => { if (!dlg.open && !['cerca'].includes(document.activeElement?.id) && !document.activeElement?.dataset?.in) carica(); }, 60000);
}
