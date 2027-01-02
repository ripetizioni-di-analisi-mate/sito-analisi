// Pannello dell'Aula per Carmine (/admin/aula), versione «misto A + B» scelta il 16/12/2026 sulla tavola «Aula — anteprime»:
// barra laterale fissa (come la B), mondo degli Individuali con tabella, filtri e scheda dello studente a destra (come la A),
// mondo dei Gruppi con elenco e dettaglio (come la B), a tutto schermo. Dati da /admin/aula/api/quadro, azioni da /admin/aula/api/<azione>.
// Il codice del browser è la funzione `cliente`, inserita come sorgente: il bundler può inserire chiamate a __name,
// che la pagina definisce vuote.
import { strumentiSolleciti } from './aula-solleciti.mjs';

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
.tasto.agg svg{width:16px;height:16px;flex:none}.tasto.agg.ruota svg{animation:ruota .8s linear infinite}@keyframes ruota{to{transform:rotate(360deg)}}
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
.lez2 .riga1{display:flex;align-items:center;justify-content:space-between;gap:8px}.lez2 .riga1>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lez2 .riga2{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:3px}.lez2 .riga2 small{margin:0;min-width:0}
.lez2 .n{min-width:20px;flex:none;white-space:nowrap;font-weight:700;color:#1d4ed8}.lez2 .ico{width:30px;height:30px}
.dur-ok{color:#166534;font-weight:600;white-space:nowrap}.dur-no{color:#64748b;font-weight:600;white-space:nowrap}.dur-att{color:#92400e;font-weight:600;white-space:nowrap}
.gruppi{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}
.elenco-g{flex:1 1 220px;max-width:280px;display:flex;flex-direction:column;gap:8px}
.gr{all:unset;box-sizing:border-box;background:#fff;border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:3px;box-shadow:inset 0 0 0 1px #eef0f3;cursor:pointer}
.gr.sel{box-shadow:inset 0 0 0 2px #1d4ed8}.gr small{font-size:12px;color:#64748b}
.dettaglio{flex:999 1 440px;min-width:0;padding:20px;display:flex;flex-direction:column;gap:14px}
.num4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.num4 div{background:#f6f7f9;border-radius:12px;padding:10px 12px}.num4 b{font-size:20px;display:block}.num4 span{font-size:12px;color:#64748b}
.num4 span.n4l{display:block;font-weight:600;color:#7f1d1d}
.saldo{display:flex;flex-direction:column;gap:1px;line-height:1.3;white-space:nowrap}
.saldo b{font-size:14px}.saldo .sl{font-size:12px;font-weight:600;color:#334155}.saldo .so{font-size:12px;color:#64748b}.saldo .zero,.saldo .sl.zero{color:#64748b;font-weight:400}.saldo .matur{font-size:14px;color:#475569}
.t.stretta thead th,.t.stretta td,.t.stretta tbody th{padding-left:10px;padding-right:10px}
.riga .saldo{align-items:flex-end}
.kpi small{font-size:12px;font-weight:600}.k-r small{color:#b91c1c}.k-g small{color:#92400e}
.due-num{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.due-num>div{background:#fff;border-radius:10px;padding:8px 12px;display:flex;flex-direction:column;gap:1px}
.blocco.r .due-num>div,.blocco.g .due-num>div{background:rgba(255,255,255,.7)}
.due-num small{font-size:11px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:.04em}
.due-num b{font-size:20px;line-height:1.25}.due-num em{font-style:normal;font-size:12px;color:#64748b}
.due-num.tre{grid-template-columns:repeat(3,minmax(0,1fr))}.due-num.tre>div{padding:8px 10px}.due-num .n-v{color:#166534}
.due-num .n-r{color:#b91c1c}.due-num .n-g{color:#92400e}.due-num .zero{color:#64748b}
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
dialog h2{margin:0 0 6px;font-size:18px}dialog.largo{max-width:660px}
.so-striscia{display:flex;justify-content:space-between;align-items:center;gap:10px}.so-striscia .tasto{flex:none}
.so-l{max-height:min(270px,34vh);overflow:auto;border:1px solid #e2e8f0;border-radius:12px}dialog label.so-r,.so-r{display:flex;align-items:center;gap:12px;margin:0;padding:9px 12px;border-bottom:1px solid #f1f5f9;color:#0f172a;font-weight:400;cursor:pointer}.so-l .so-r:last-child{border:0}.so-r input{width:16px;height:16px;flex:none;margin:0}.so-r .t1{flex:1;min-width:0;display:flex;flex-direction:column}.so-r b{font-size:14px}.so-r small{font-size:12px;color:#64748b}.so-r.no{opacity:.55;cursor:default}
.so-ant{white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;line-height:1.5;color:#475569;background:#f6f7f9;border-radius:10px;padding:10px 12px;margin:8px 0 0;max-height:150px;overflow:auto}.so-tasti{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.pagl{display:inline-flex;align-items:center;gap:2px;height:24px;border-radius:12px;background:#f1f5f9;color:#475569;font-size:11.5px;font-weight:600;flex:none;white-space:nowrap}
.pagl button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;height:24px;padding:0 8px 0 4px;border-radius:12px}
.pagl button.imp{padding:0 8px 0 2px;text-decoration:underline dotted;text-underline-offset:2px}
.pagl i{width:24px;height:14px;border-radius:7px;background:#cbd5e1;position:relative;flex:none}
.pagl i::after{content:'';position:absolute;top:2px;left:2px;width:10px;height:10px;border-radius:50%;background:#fff;transition:left .12s}
.pagl.on{background:#e7f5ec;color:#166534}.pagl.on i{background:#16a34a}.pagl.on i::after{left:12px}
.pagl.cop{background:#eef4ff;color:#1d4ed8;padding:0 9px;cursor:help}
.int{all:unset;box-sizing:border-box;width:34px;height:20px;border-radius:10px;background:#cbd5e1;position:relative;cursor:pointer;flex:none;transition:background .12s}
.int::after{content:'';position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#fff;transition:left .12s}
.int[aria-checked="true"]{background:#1d4ed8}.int[aria-checked="true"]::after{left:17px}.int.sal[aria-checked="true"]{background:#16a34a}
.int:disabled{opacity:.35;cursor:default}.int:focus-visible{outline:2px solid #1d4ed8;outline-offset:2px}
.pl-testa,.pl-riga.due{grid-template-columns:42px 62px 1fr 56px 112px}
.pl-testa{display:grid;gap:8px;align-items:end;font-size:12px;font-weight:600;color:#475569;padding:0 4px 8px 0;border-bottom:1px solid #e2e8f0;margin-top:14px}
.pl-testa .tutte{grid-column:1/4;font-size:13px;color:#0f172a}.pl-col{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.pl-sal{display:flex;align-items:center;gap:6px}.pl-riga.due .st-imp{width:50px;padding:0 6px}.pl-riga.due .st-imp[hidden]{display:block;visibility:hidden}.pl-riga.due .st-imp[hidden]+span{visibility:hidden}
.pl-riga.spenta b,.pl-riga.spenta .t,.pl-riga.spenta small{color:#94a3b8}
.st-elenco.alta{max-height:min(52vh,520px)}
.ant{margin-top:12px;border:1px solid #d9e2f1;background:#f5f8ff;border-radius:12px;padding:10px 12px}.ant label{margin:0 0 6px;display:block}.ant label small{font-weight:400;color:#64748b}
.ant-r{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.ant-r input{width:86px;flex:none}.ant-r span{font-size:13px;color:#334155;line-height:1.45;flex:1;min-width:200px}
.pagl.cop{background:#e7f5ec;color:#166534}
.st-conto{font-size:13px;color:#334155;background:#f6f7f9;border-radius:10px;padding:9px 12px;margin:10px 0 0;line-height:1.5}
.lez2 .riga3{display:flex;align-items:center;gap:7px;margin-top:6px;font-size:12px;font-weight:600;color:#475569}.lez2 .riga3 .dopo{margin-left:10px}
.lez2 .riga3 .imp-l{all:unset;cursor:pointer;color:#166534;text-decoration:underline dotted;text-underline-offset:2px}.lez2.spenta .riga1,.lez2.spenta .riga2{opacity:.5}
.st-testa,.st-riga{display:grid;grid-template-columns:40px 138px 1fr 64px var(--pg,0px) 30px;gap:6px;align-items:center}
.st-riga select{height:36px;font-size:13px;padding:0 6px}
.st-testa{font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#64748b;margin-top:12px}
.st-riga{margin-top:6px}.st-riga input{height:36px;font-size:13px;padding:0 8px}.st-riga b{color:#1d4ed8;font-size:13px}
.st-pag{display:flex;align-items:center;gap:6px}.st-pag input[type=checkbox]{width:16px;height:16px;margin:0;flex:none}.st-pag .st-imp{width:70px}
.st-pag .st-imp:disabled{background:#f6f7f9;color:#94a3b8}
.st-x{all:unset;cursor:pointer;width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:18px}.st-x:hover{background:#fdecec;color:#b91c1c}
.st-elenco{max-height:300px;overflow-y:auto;padding-right:4px}
.st-link{all:unset;cursor:pointer;color:#1d4ed8;font-size:13px;font-weight:600;margin-top:8px;display:inline-block}
.pdf-zona{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;min-height:58px;padding:10px 14px;border:1.5px dashed #94a3b8;border-radius:10px;background:#f8fafc;font-size:13px;color:#475569;cursor:pointer;box-sizing:border-box}
.pdf-zona .st-link{margin-top:0}.pdf-zona.ha{border-style:solid;border-color:#bbe5c8;background:#f3fbf6;cursor:default}.pdf-zona.sopra{border-color:#1d4ed8;background:#eff6ff}
.pdf-zona a{color:#1d4ed8;font-weight:600;text-decoration:none}.pz-ok{color:#166534;font-weight:600}.pz-err{flex-basis:100%;color:#b91c1c;font-size:12px}
.riga[data-drop-lez].sopra{background:#eff6ff;box-shadow:inset 0 0 0 2px #1d4ed8}.riga.carica{opacity:.55;pointer-events:none}
.pl-riga{display:grid;grid-template-columns:24px 70px 1fr auto;gap:8px;align-items:center;font-size:13px;padding:5px 0;border-bottom:1px solid #f1f5f9}
.pl-riga input.st-imp{height:32px;font-size:13px;padding:0 8px}.pl-riga b{color:#1d4ed8}.pl-riga .t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#334155}.pl-riga small{color:#64748b}
button.mat{border:0;font-family:inherit;cursor:pointer;gap:4px;padding:0 9px 0 7px}button.mat svg{flex:none}
button.mat-ok:hover{background:#c5e9d1}.blocco button.mat-ok:hover{background:#c5e9d1}button.mat:focus-visible{outline:2px solid #1d4ed8;outline-offset:2px}
dialog.visore{max-width:none;max-height:none;width:min(1180px,calc(100% - 32px));height:min(92vh,860px);padding:0;overflow:hidden;background:#0f172a}
dialog.visore[open]{display:flex;flex-direction:column}dialog.visore::backdrop{background:rgba(15,23,42,.6)}
.vs-testa{display:flex;align-items:center;gap:10px;padding:10px 12px 10px 18px;background:#fff;flex:none}
.vs-tit{flex:1;min-width:0}.vs-tit b,.vs-tit small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vs-tit b{font-size:15px}.vs-tit small{font-size:12px;color:#64748b;margin-top:1px}
.vs-seg{display:inline-flex;background:#f1f5f9;border-radius:10px;padding:3px;flex:none}
.vs-seg button{all:unset;cursor:pointer;height:28px;line-height:28px;padding:0 13px;border-radius:8px;font-size:13px;font-weight:600;color:#475569}
.vs-seg button[aria-pressed="true"]{background:#fff;color:#0f172a;box-shadow:0 1px 2px rgba(15,23,42,.14)}.vs-seg button:focus-visible{outline:2px solid #1d4ed8}
.vs-corpo{flex:1;min-height:0;position:relative;background:#0f172a}.vs-corpo.pdf{background:#e5e7eb}
.vs-corpo video,.vs-corpo iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.vs-corpo video{background:#000}
.vs-att{position:absolute;inset:0;margin:0;display:flex;align-items:center;justify-content:center;color:#cbd5e1;font-size:14px}
.vs-nota{position:absolute;left:0;right:0;top:0;z-index:1;margin:0;padding:7px 16px;background:#1e293b;color:#e2e8f0;font-size:12.5px}.vs-nota+iframe{top:32px;height:calc(100% - 32px)}
.ico[disabled]{opacity:.4;cursor:default}
.or-barra{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.or-nav{display:flex;align-items:center;gap:6px}.or-nav b{font-size:15px;white-space:nowrap;padding:0 4px}
.or-kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.or-kpi div{border-radius:14px;padding:12px 16px;display:flex;flex-direction:column;gap:2px}.or-kpi span{font-size:12px;font-weight:600}.or-kpi b{font-size:22px}
.or-griglia{display:grid;gap:4px;padding:14px 14px 10px;min-width:0}
.or-gt{font-size:12px;font-weight:600;color:#64748b;text-align:center;padding:0 0 6px;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0}
.or-festa{font-size:11.5px;font-weight:600;color:#b91c1c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.or-gt.festa b{color:#b91c1c}
.or-gt b{font-size:14px;color:#0f172a}.or-gt.oggi b{color:#1d4ed8}.or-gt.oggi span{color:#1d4ed8}
.or-gt button,.or-el-t button{all:unset;cursor:pointer;font-size:11.5px;font-weight:600;color:#64748b;text-decoration:underline dotted;text-underline-offset:2px}
.or-gt button:hover,.or-el-t button:hover{color:#1d4ed8}
.or-h{font-size:12px;color:#64748b;text-align:right;padding:5px 6px 0 0;font-variant-numeric:tabular-nums}
.or-c{all:unset;box-sizing:border-box;min-height:48px;border-radius:9px;padding:5px 9px;display:flex;flex-direction:column;justify-content:center;gap:1px;font-size:12px;line-height:1.25;min-width:0;overflow:hidden}
button.or-c{cursor:pointer}button.or-c:focus-visible{outline:2px solid #1d4ed8;outline-offset:1px}
.or-c b{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.or-c small{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.or-lib{background:#fff;box-shadow:inset 0 0 0 1.5px #cbd5e1;color:#0f172a}.or-lib small{color:#64748b}button.or-lib:hover{box-shadow:inset 0 0 0 1.5px #1d4ed8}
.or-chi{background:repeating-linear-gradient(135deg,#e9ecf1 0 6px,#f6f7f9 6px 12px);color:#475569}.or-chi small{color:#64748b}
.or-fuo{background:#f6f7f9;color:#cbd5e1;align-items:center;font-size:16px}button.or-fuo:hover,button.or-fuo:focus-visible{color:#475569;box-shadow:inset 0 0 0 1.5px #cbd5e1}
.or-pre{background:#e3ecff;color:#1e3a8a;box-shadow:inset 3px 0 0 #1d4ed8}
.or-pag{background:#dff3e6;color:#14532d;box-shadow:inset 3px 0 0 #16a34a}
.or-att{background:#fff4cc;color:#78350f;box-shadow:inset 3px 0 0 #ea7a0c}
.or-imp{background:#e2e8f0;color:#475569}
.or-gru{background:#efe9fd;color:#4c1d95;box-shadow:inset 3px 0 0 #7c3aed}
.or-prop{background:#fff4cc;color:#78350f;box-shadow:inset 3px 0 0 #d97706}
.or-ten{background:repeating-linear-gradient(135deg,#e3ecff 0 6px,#f4f7ff 6px 12px);color:#1e3a8a;box-shadow:inset 0 0 0 1.5px #b9c9f3}
button.or-ten{cursor:pointer}
[data-drag]{cursor:grab;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
body.or-trascina,body.or-trascina *{cursor:grabbing!important;user-select:none;-webkit-user-select:none}
body.or-trascina [data-posa]{box-shadow:inset 0 0 0 1.5px #93b4f5}
body.or-trascina [data-solo]{box-shadow:inset 0 0 0 1.5px #b9c9f3}
.or-c.or-sopra{background:#dbe7ff!important;box-shadow:inset 0 0 0 2.5px #1d4ed8!important;color:#1e3a8a}
.or-orig{opacity:.35}
.or-fant{position:fixed;z-index:80;pointer-events:none;margin:0;box-shadow:0 12px 28px rgba(15,23,42,.28),inset 3px 0 0 #1d4ed8!important;transform:rotate(-2deg);opacity:.96}
.or-attese{display:flex;flex-direction:column;gap:6px}
.or-attese button{all:unset;cursor:pointer;font-weight:600;text-decoration:underline;text-underline-offset:2px}
.or-pas{opacity:.42}
.or-leg{display:flex;gap:6px 16px;flex-wrap:wrap;font-size:12px;color:#475569;padding:4px 14px 14px}
.or-leg i{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-3px;margin-right:6px}
.or-giorni{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}.or-giorni .filtro{flex:none}
.or-el{padding:12px 14px;border-bottom:1px solid #f1f5f9}.or-el:last-child{border-bottom:0}
.or-el-t{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:8px}.or-el-t b{font-size:14px}.or-el-t small{font-size:12px;color:#64748b;flex:1}
.or-chips{display:flex;flex-wrap:wrap;gap:6px}
.or-chips .or-c{min-height:34px;flex-direction:row;align-items:center;gap:7px;padding:0 11px;border-radius:999px;font-size:12.5px}
.or-chips .or-c time{font-weight:700;font-variant-numeric:tabular-nums}
.ob-g{display:grid;grid-template-columns:44px repeat(7,minmax(0,1fr));gap:3px;margin-top:10px}
.ob-g span{font-size:11.5px;font-weight:600;color:#64748b;text-align:center;align-self:center}
.ob-g .ob-h{text-align:right;padding-right:6px;font-variant-numeric:tabular-nums;font-weight:500}
.ob-g button{all:unset;box-sizing:border-box;cursor:pointer;height:26px;border-radius:6px;background:#f1f5f9}
.ob-g button[aria-pressed="true"]{background:#1d4ed8}.ob-g button:focus-visible{outline:2px solid #0f172a;outline-offset:1px}
.ob-g button.sito{box-shadow:inset 0 0 0 2px #4ade80}
.solo-tel{display:none}
@media (max-width:700px){dialog.visore{width:100%;height:100%;border-radius:0}.vs-testa{flex-wrap:wrap;padding:8px 10px 8px 12px;gap:8px}.vs-tit{flex-basis:calc(100% - 44px);order:-2}.vs-testa .ico{order:-1}}
@media (max-width:1500px){.solo-largo{display:none}}
/* con la scheda dello studente aperta le tacche lasciano il posto alle ore: il saldo resta in vista senza scorrere */
@media (max-width:1700px){.contenuto:has(.scheda:not([hidden])) .verso{display:none}}
@media (max-width:1180px){
  .scheda{position:fixed;top:0;right:0;bottom:0;max-height:none;height:100vh;border-radius:0;z-index:40;box-shadow:-10px 0 30px rgba(15,23,42,.18);width:min(400px,100vw);max-width:none}
}
@media (max-width:900px){
  .app{flex-direction:column}
  .lato{position:sticky;top:0;z-index:20;height:auto;flex:none;flex-direction:row;align-items:center;overflow-x:auto;padding:8px 10px;border-right:0;border-bottom:1px solid #eef0f3;gap:4px}
  .interr{margin:0 6px 0 0;flex:none}.interr a{padding:0 10px}
  .gruppo-voci{display:none}.voce{width:auto;flex:none;height:34px;padding:0 10px;font-size:13px}
  .interr{order:-2}.voce.posta{order:-1} /* il numero delle mail si vede senza scorrere la riga */
  .testa{padding:14px 14px 0}.testa h1{font-size:20px}
  .contenuto{padding:14px 14px 40px}
  .kpi{grid-template-columns:repeat(2,minmax(0,1fr))}.num4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .elenco-g{max-width:none}.dettaglio{padding:14px}
  .solo-tel{display:inline}.solo-pc{display:none}
  .tasto.agg{width:40px;height:40px;padding:0;flex:none}.cerca{min-width:150px}
  .or-kpi{grid-template-columns:repeat(2,minmax(0,1fr))}.or-griglia{padding:10px}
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
      <button type="button" class="tasto chiaro agg" id="aggiorna" title="Aggiorna i dati" aria-label="Aggiorna i dati"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/></svg><span class="solo-pc">Aggiorna</span></button>
      <span id="testa-tasti"></span>
    </div>
    <div class="contenuto"><div id="vista"><p class="vuoto">Caricamento…</p></div><aside class="scheda" id="scheda" hidden></aside></div>
  </div>
</div>
<dialog id="dlg"></dialog>
<dialog id="visore" class="visore" aria-label="Video e PDF della lezione"></dialog>
<script>var __name = function (f) { return f; };
var SOL = (${strumentiSolleciti.toString()})();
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
    chiudi: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>',
    video: '<svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor" aria-hidden="true"><path d="M0 .9v8.2a.6.6 0 0 0 .9.5l7.2-4.1a.6.6 0 0 0 0-1L.9.4a.6.6 0 0 0-.9.5z"></path></svg>',
    pdf: '<svg width="10" height="12" viewBox="0 0 10 12" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="M1 .9h5l3 3v7.2H1z"></path><path d="M6 .9v3h3"></path></svg>',
  };
  let Q = null;
  const TOLTE = new Set(); // stanze appena eliminate: la ricerca del calendario le restituisce ancora per qualche secondo
  const S = { vista: 'oggi', id: '', filtro: 'tutti', ordina: 'pagare', materia: '', studente: '', gruppiArchivio: 'attivi', tabGruppo: 'iscritti', mostra: 40, stanze: null, orSett: 0, orModo: 'griglia', orGiorno: '', orTr: 0 };

  // ---------- dati ----------
  async function api(azione, corpo) {
    const r = await fetch('/admin/aula/api/' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo || {}) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok && !d.errore) d.errore = 'Errore ' + r.status;
    return d;
  }
  let posta = 0; // studenti che aspettano una risposta per email
  async function contaPosta() {
    try {
      const r = await fetch('/admin/risposte?risposta=conta', { method: 'POST' });
      const d = r.ok ? await r.json() : null;
      if (!d || !Number.isInteger(d.nuove)) return;
      posta = d.nuove;
      document.title = (posta ? '(' + posta + ') ' : '') + 'Aula · Ripetizioni di Analisi';
      if (Q) lato();
    } catch { /* si riprova al prossimo giro */ }
  }
  async function carica() {
    contaPosta();
    const r = await fetch('/admin/aula/api/quadro');
    if (r.status === 401 || r.redirected) { location.href = '/admin'; return; }
    // se il server risponde con un errore restano a schermo gli ultimi dati buoni
    const d = await r.json().catch(() => null);
    if (!r.ok || !d || !Array.isArray(d.righe)) throw new Error('quadro non letto');
    Q = d;
    segnaAgg();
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
  // Ore pagate (31/12/2026, Carmine: «il numero di ore pagate è più importante del numero di lezioni»): ore delle lezioni saldate
  // più quelle in anticipo, accanto alle ore fatte. Il numero di una lezione segue le sue ore («16+17»), quindi il conto delle
  // lezioni e quello delle ore coincidono e il pannello scrive solo le ore.
  const testoFatte = (n) => n + (n === 1 ? ' fatta' : ' fatte');
  const orePag = (r) => r.orePagate || 0;
  function cellaOre(l) {
    const pagate = l.reduce((s, r) => s + orePag(r), 0), ore = l.reduce((s, r) => s + (r.ore || 0), 0);
    return '<div class="saldo"><b' + (pagate ? '' : ' class="zero"') + '>' + pagate + (pagate === 1 ? ' pagata' : ' pagate') + '</b><small class="so">' + testoFatte(ore) + '</small></div>';
  }
  const oreTel = (r) => '<span class="solo-tel"><small style="display:block;font-weight:600;color:#334155;white-space:nowrap">' + testoOre(orePag(r)) + (orePag(r) === 1 ? ' pagata' : ' pagate') + '</small></span>';
  // Ore da saldare accanto al saldo (22/12/2026, Carmine: «oltre al saldo devono uscire anche quante lezioni corrispettive
  // devono essere saldate»). `ore` = ore contate non ancora saldate; `prec` = ore delle lezioni precedenti chieste dallo studente e non ancora pagate.
  const precAttesa = (r) => ((r.arretrate && r.arretrate.oreAttesa) || 0);
  const contaLez = (r) => (r.soloPrec ? { ore: 0, prec: precAttesa(r) } : { ore: r.nonPagate || 0, prec: precAttesa(r) });
  const sommaLez = (l) => l.reduce((s, r) => { const c = contaLez(r); return { ore: s.ore + c.ore, prec: s.prec + c.prec }; }, { ore: 0, prec: 0 });
  function testoLez(c) {
    if (!c.ore && c.prec) return testoOre(c.prec) + (c.prec === 1 ? ' precedente' : ' precedenti');
    return testoOre(c.ore) + (c.prec ? ' + ' + c.prec + (c.prec === 1 ? ' precedente' : ' precedenti') : '');
  }
  // Saldo e, sotto, le ore a cui corrisponde: sempre tutti e due, anche a zero. Nelle tabelle le lezioni
  // precedenti vanno su una riga loro, così la colonna resta stretta. `maturato` = importo non ancora in scadenza (grigio).
  function cellaSaldo(importo, c, maturato) {
    const sotto = '<small class="sl' + (c.ore + c.prec ? '' : ' zero') + '">' + (!c.ore && c.prec ? testoLez(c) : testoOre(c.ore)) + '</small>'
      + (c.ore && c.prec ? '<small class="so">+ ' + c.prec + (c.prec === 1 ? ' precedente' : ' precedenti') + '</small>' : '');
    if (importo > 0) return '<div class="saldo"><b>' + euro(importo) + '</b>' + sotto + '</div>';
    if (maturato > 0) return '<div class="saldo" title="Maturato, non ancora in scadenza"><span class="matur">' + euro(maturato) + '</span>' + sotto + '</div>';
    return '<div class="saldo"><span class="zero">0 €</span>' + sotto + '</div>';
  }
  const saldoRiga = (r) => cellaSaldo(dovutoOra(r), contaLez(r), r.daPagare);
  // I tre numeri in grande nella scheda dello studente, per ogni corso: ore pagate, ore da saldare, saldo.
  function dueNumeri(r) {
    const c = contaLez(r), tinta = r.colore === 'rosso' ? 'n-r' : r.colore === 'giallo' ? 'n-g' : '';
    return '<div class="due-num tre"><div><small>Ore pagate</small><b class="' + (orePag(r) ? 'n-v' : 'zero') + '">' + orePag(r) + '</b><em>' + testoFatte(r.ore || 0) + '</em></div>'
      + '<div><small>Da saldare</small><b class="' + (c.ore ? tinta : 'zero') + '">' + testoOre(c.ore) + '</b>' + (c.prec ? '<em>+ ' + c.prec + (c.prec === 1 ? ' precedente' : ' precedenti') + '</em>' : '') + '</div>'
      + '<div><small>Saldo</small><b class="' + (r.daPagare > 0 ? tinta : 'zero') + '">' + euro(r.daPagare || 0) + '</b>'
      + (r.daPagare > 0 && !(dovutoOra(r) > 0) ? '<em>maturati, non ancora in scadenza</em>' : '') + '</div></div>';
  }
  const inattivo = (r) => r.stato === 'uscito' || corsoDi(r.corso)?.stato === 'chiuso';

  // lezioni dello storico (svolte prima dell'Aula, inserite a mano): senza data vera si scrive «prima dell'Aula»
  const giornoL = (l) => (l.storico && l.data_finta ? 'senza data' : data(l.giorno));
  const giornoPrima = (g) => { const d = new Date(g + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10); };
  // Ore della lezione (18/12/2026): una lezione di 2 ore vale 2 lezioni; da Meet (da 90 minuti 2 ore) o scelte a mano.
  // Si leggono dal numero («16+17», 31/12/2026), non più da «2 ore» accanto alla durata.
  const oreDi = (l) => Math.max(1, Number(l && l.ore) || 1);
  const testoOre = (n) => n + (n === 1 ? ' ora' : ' ore');
  function durata(l) {
    if (!l) return '';
    if (l.storico) return '<span class="dur-no">prima dell’Aula</span>';
    if (l.verifica === 'attesa') return '<span class="dur-att">' + (l.durata ? l.durata + ' min · ' : '') + 'in verifica</span>';
    if (l.verifica === 'breve') return '<span class="dur-no">' + (l.durata || 0) + ' min · non contata</span>';
    if (l.verifica === 'ignota') return '<span class="dur-att">durata non letta · contata</span>';
    if (l.verifica === 'prenotata') return '<span class="dur-ok" title="Ora prenotata dallo studente e non disdetta: conta come lezione fatta">' + (l.durata ? l.durata + ' min · ' : '') + 'prenotata · contata</span>';
    if (l.verifica === 'manuale') return '<span class="dur-ok">' + (l.durata ? l.durata + ' min · ' : '') + 'contata a mano</span>';
    if (l.verifica === 'ok') return '<span class="dur-ok">' + l.durata + ' min · contata</span>';
    return l.annullata ? '<span class="dur-no">annullata</span>' : '<span class="dur-ok">contata</span>';
  }
  // PDF e video della lezione: scuro finché non sono nel registro dello studente, verde quando ci sono.
  // Il segno verde è un tasto (22/12/2026, richiesta di Carmine: «visualizzare videolezioni e PDF nel gestionale, non
  // vedere solo se ci sono o no»): apre il video o il PDF nel visore del pannello.
  function chipMat(ok, t, l) {
    if (!ok) return '<span class="mat mat-no" title="' + t + ' non ancora pubblicato">' + t + '</span>';
    const k = t === 'PDF' ? 'pdf' : 'video';
    return '<button type="button" class="mat mat-ok" data-act="vedi" data-a="' + esc(l.id) + '" data-b="' + k + '" title="' + (k === 'pdf' ? 'Apri il PDF' : 'Guarda il video') + ' qui nel pannello">' + ICO[k] + t + '</button>';
  }
  // Lezioni dello storico (18/12/2026, richiesta di Carmine): grigie finché non hanno video o PDF, poi «accese» come le altre.
  const spenta = (l) => Boolean(l.storico && !l.pdf && !l.video);
  function segniMat(l) { return l.annullata || spenta(l) ? '' : '<span class="mats">' + chipMat(l.video, 'Video', l) + chipMat(l.pdf, 'PDF', l) + '</span>'; }
  // Pagamento della lezione per lo studente (17/12/2026): interruttore acceso con l'importo (che si tocca per cambiarlo),
  // spento «da pagare»; «col saldo» = coperta dai pagamenti senza lezione (carta, bonifici, «Pagato»).
  function chipPag(r, l) {
    const st = r && r.perLezione && r.perLezione[l.id];
    if (!st) return '';
    const dati = ' data-a="' + l.id + '" data-b="' + r.studente + '"';
    if (st.s === 'pagata') return '<span class="pagl on"><button data-act="lez-paga"' + dati + ' data-c="" aria-pressed="true" title="Pagata: tocca per segnarla da pagare"><i></i></button>'
      + '<button class="imp" data-act="lez-importo"' + dati + ' data-c="' + st.importo + '" title="Cambia l’importo pagato">' + euro(st.importo) + '</button></span>';
    if (st.s === 'coperta') return '<span class="pagl cop" title="Coperta dai pagamenti registrati senza una lezione (carta, bonifico, «Pagato»). Per cambiarla togli quel pagamento dall’elenco dei pagamenti.">saldata col saldo</span>';
    const imp = Math.round(r.prezzo * oreDi(l) * 100) / 100;
    return '<span class="pagl"><button data-act="lez-paga"' + dati + ' data-c="' + imp + '" aria-pressed="false" title="Da pagare: tocca per segnarla pagata (' + euro(imp) + ')"><i></i>da pagare</button></span>';
  }
  // Gruppi (19/12/2026, Carmine): due interruttori per ogni lezione dello studente. Visibile = la lezione è nel suo registro;
  // Saldata = pagata. Visibile e non saldata = da pagare; non visibile = fuori dal registro e dai conti.
  function interruttoriLez(r, l) {
    const st = r && r.perLezione && r.perLezione[l.id];
    if (!st || l.annullata) return '';
    const dati = ' data-a="' + l.id + '" data-b="' + r.studente + '"', n = l.n || '';
    const vis = st.s !== 'nascosta';
    let h = '<div class="riga3"><span>Visibile</span><button class="int" role="switch" aria-checked="' + vis + '" data-act="lez-visibile"' + dati + ' data-c="' + (vis ? '' : '1') + '" aria-label="Lezione ' + n + ' visibile"></button>';
    if (!vis) return h + '</div>';
    h += '<span class="dopo">Saldata</span>';
    if (st.s === 'coperta') return h + '<span class="pagl cop" title="Coperta dai pagamenti registrati senza una lezione (carta, bonifico, «Pagato»). Per cambiarla togli quel pagamento dall’elenco dei pagamenti.">col saldo</span></div>';
    const imp = Math.round(r.prezzo * oreDi(l) * 100) / 100;
    if (st.s === 'pagata') return h + '<button class="int sal" role="switch" aria-checked="true" data-act="lez-paga"' + dati + ' data-c="" aria-label="Lezione ' + n + ' saldata"></button>'
      + '<button class="imp-l" data-act="lez-importo"' + dati + ' data-c="' + st.importo + '" title="Cambia l’importo pagato">' + euro(st.importo) + '</button></div>';
    return h + '<button class="int sal" role="switch" aria-checked="false" data-act="lez-paga"' + dati + ' data-c="' + imp + '" aria-label="Lezione ' + n + ' saldata" title="Da pagare: ' + euro(imp) + '"></button></div>';
  }
  function chipPagamento(r) {
    if (r.stato === 'uscito') return '<span class="stato s-n">' + (r.daPagare > 0 ? 'Uscito · deve ' + euro(r.daPagare) : 'Uscito il ' + data(r.al)) + '</span>';
    if (r.colore === 'rosso') return '<span class="stato s-r">In ritardo da ' + r.ritardo + (r.ritardo === 1 ? ' giorno' : ' giorni') + '</span>';
    if (r.colore === 'giallo') return '<span class="stato s-g">Da pagare ' + (r.ritardo ? 'da ' + r.ritardo + (r.ritardo === 1 ? ' giorno' : ' giorni') : 'da oggi') + '</span>';
    if (r.credito) return '<span class="stato s-b" title="Ore già pagate che restano da fare: a ogni lezione ne scala una">In anticipo: ' + r.credito + (r.credito === 1 ? ' ora' : ' ore') + '</span>';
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
    ['oggi', 'Oggi'], ['orario', 'Orario'], ['mail', 'Mail'], null, ['individuali', 'Individuali'], ['gruppi', 'Gruppi'], ['rubrica', 'Rubrica completa'],
    'Soldi', ['pagamenti', 'Pagamenti'], ['bonifici', 'Bonifici da abbinare'], ['fatture', 'Fatture'],
    'Lezioni', ['registro', 'Registro e durate'], ['stanze', 'Stanze di Meet'], null, ['impostazioni', 'Impostazioni'],
  ];
  function leggiIndirizzo() {
    const [v, id] = decodeURIComponent(location.hash.slice(1)).split('/');
    if (v !== 'mail' && VOCI.some((x) => Array.isArray(x) && x[0] === v)) { S.vista = v; S.id = id || ''; }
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
      orario: Q.orario ? Q.orario.prenotate.filter((x) => x.k > Q.orario.adesso).length : 0,
    };
    let h = '<div class="interr" role="group" aria-label="Aula o Sito"><a class="sel" href="/admin/aula" aria-current="page">Aula</a><a href="/admin/sito">Sito</a></div>';
    for (const v of VOCI) {
      if (v === null) { h += '<div style="height:6px"></div>'; continue; }
      if (typeof v === 'string') { h += '<div class="gruppo-voci">' + v + '</div>'; continue; }
      const [k, t] = v, n = conti[k];
      // Si leggono nella dashboard del sito; qui c'è il numero di quelle nuove (31/12/2026, Carmine: «deve avvisarmi con (2)»).
      if (k === 'mail') { h += '<a class="voce posta" href="/admin/sito#risposte" title="Mail degli studenti">' + t + (posta ? '<span class="n ross" aria-label="' + posta + ' da leggere">' + posta + '</span>' : '') + '</a>'; continue; }
      const cls = k === 'oggi' && n ? 'ross' : (k === 'bonifici' || k === 'fatture') && n ? 'avv' : '';
      h += '<button class="voce' + (S.vista === k ? ' sel' : '') + '" data-act="vai" data-a="' + k + '">' + t
        + (n ? '<span class="n ' + cls + '">' + (k === 'oggi' ? n + ' in ritardo' : k === 'gruppi' ? n + ' attivi' : k === 'orario' ? n + (n === 1 ? ' prenotata' : ' prenotate') : n) + '</span>' : '') + '</button>';
    }
    $('#lato').innerHTML = h;
  }

  // ---------- viste ----------
  const TITOLI = { oggi: 'Oggi', orario: 'Orario', individuali: 'Individuali', gruppi: 'Gruppi', rubrica: 'Rubrica completa', pagamenti: 'Pagamenti', bonifici: 'Bonifici da abbinare', fatture: 'Fatture', registro: 'Registro e durate', stanze: 'Stanze di Meet', impostazioni: 'Impostazioni' };
  function disegna() {
    if (!Q) return;
    lato();
    $('#titolo').textContent = TITOLI[S.vista] || 'Aula';
    $('#testa-tasti').innerHTML = S.vista === 'orario' ? (Q.orario ? '<button class="tasto chiaro" data-act="or-base">Orario base e regole</button> <button class="tasto" data-act="or-aggiungi">+ Aggiungi lezione</button>' : '')
      : S.vista === 'gruppi' ? '<button class="tasto" data-act="nuovo" data-a="gruppo">+ Nuovo gruppo</button>'
      : S.vista === 'individuali' ? '<button class="tasto chiaro" data-act="indiv-gia">+ Studente che seguo già</button> <button class="tasto" data-act="nuovo" data-a="individuale">+ Nuovo studente</button>'
        : '<button class="tasto chiaro" data-act="nuovo" data-a="gruppo">+ Gruppo</button> <button class="tasto" data-act="nuovo" data-a="individuale">+ Studente</button>';
    const f = { oggi: vOggi, orario: vOrario, individuali: vIndividuali, gruppi: vGruppi, rubrica: vRubrica, pagamenti: vPagamenti, bonifici: vBonifici, fatture: vFatture, registro: vRegistro, stanze: vStanze, impostazioni: vImpostazioni }[S.vista] || vOggi;
    $('#vista').innerHTML = f();
    disegnaScheda();
  }

  function kpi(lista) {
    const rossi = lista.filter((r) => r.colore === 'rosso'), gialli = lista.filter((r) => r.colore === 'giallo');
    const somma = (l) => l.reduce((s, r) => s + dovutoOra(r), 0);
    return '<div class="kpi">'
      + '<button class="k-r" data-act="filtro" data-a="ritardo"><span>In ritardo</span><b>' + rossi.length + ' · ' + euro(somma(rossi)) + '</b><small>' + testoLez(sommaLez(rossi)) + '</small></button>'
      + '<button class="k-g" data-act="filtro" data-a="pagare"><span>Da pagare</span><b>' + gialli.length + ' · ' + euro(somma(gialli)) + '</b><small>' + testoLez(sommaLez(gialli)) + '</small></button>'
      + '<button class="k-v" data-act="filtro" data-a="regola"><span>In regola</span><b>' + lista.filter((r) => r.colore === 'verde' && !inattivo(r)).length + '</b></button>'
      + '<button class="k-b" data-act="filtro" data-a="credito"><span>Con ore pagate in anticipo</span><b>' + lista.filter((r) => r.credito > 0).length + '</b></button></div>';
  }
  const FILTRI = [['tutti', 'Tutti'], ['ritardo', 'In ritardo', COL.rosso], ['pagare', 'Da pagare', COL.giallo], ['regola', 'In regola', COL.verde], ['credito', 'In anticipo'], ['inattivi', 'Archiviati e usciti']];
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

  // ---------- Orario prenotabile (22/12/2026, richiesta di Carmine) ----------
  // Una casella per ogni ora: libera (per gli studenti individuali, per il sito a pagamento o per entrambi), tolta da Carmine,
  // prenotata da uno studente individuale (senza pagamento), prenotata a pagamento dal sito, impegno del calendario Google.
  // Inserimento a mano (26/12/2026, richiesta di Carmine): «+ Aggiungi lezione» mette in tabella una lezione individuale (casella blu,
  // vale come una prenotazione) o una lezione di gruppo (casella viola, la vede solo lui), un giorno solo oppure ogni settimana.
  // I dati arrivano già in ora italiana, con la chiave «AAAA-MM-GGTHH»: qui non si fanno conti sui fusi orari.
  const GS_BREVI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
  const GS_LUNGHI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const gPiu = (g, n) => { const d = new Date(g + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const gSett = (g) => new Date(g + 'T12:00:00Z').getUTCDay();
  const gNum = (g) => Number(g.slice(8));
  const gMese = (g) => new Date(g + 'T12:00:00Z').toLocaleDateString('it-IT', { month: 'long', timeZone: 'UTC' });
  const gLungo = (g) => GS_LUNGHI[gSett(g)] + ' ' + gNum(g) + ' ' + gMese(g);
  const kOra = (g, h) => g + 'T' + String(h).padStart(2, '0');
  const oraT = (h) => String(h).padStart(2, '0') + ':00';
  const alTelefono = () => window.matchMedia('(max-width:900px)').matches;
  const nomeBreve = (x) => esc(x.nome + (x.cognome ? ' ' + x.cognome.charAt(0) + '.' : ''));
  const oraBreve = (k) => GS_BREVI[gSett(k.slice(0, 10))] + ' ' + gNum(k.slice(0, 10)) + ', ' + oraT(Number(k.slice(11)));
  const oraLunga = (k) => gLungo(k.slice(0, 10)) + ', ' + oraT(Number(k.slice(11))) + '–' + oraT(Number(k.slice(11)) + 1);
  function slotOr(g, h) {
    const O = Q.orario, k = kOra(g, h), gs = gSett(g);
    const s = { k, g, h, passata: k <= O.adesso };
    const pr = O.prenotate.find((x) => x.k === k);
    if (pr) return { ...s, t: 'prenotata', d: pr };
    // ora di prima di una lezione spostata: resta dello studente finché non risponde alla proposta
    const te = O.prenotate.find((x) => x.prima === k);
    if (te) return { ...s, t: 'tenuta', d: te };
    const pg = O.pagate.find((x) => x.k === k);
    if (pg) return { ...s, t: pg.attesa ? 'attesa' : 'pagamento', d: pg };
    const gr = (O.gruppi || []).find((x) => x.k === k);
    if (gr) return { ...s, t: 'gruppo', d: gr };
    // lezione individuale di ogni settimana, più avanti delle prossime 4 settimane: l'ora è già tenuta per lo studente
    const fi = (O.fisse || []).find((x) => x.k === k);
    if (fi) return { ...s, t: 'fissa', d: fi };
    if (O.impegni.includes(k)) return { ...s, t: 'impegno' };
    const rosso = !!(O.feste && O.feste[g]); // festività: niente orario, resta solo un'ora aperta apposta con «+»
    const stud = (!rosso && (O.base[gs] || []).includes(h)) || O.aperte.includes(k);
    const sito = !rosso && O.sito.giorni.includes(gs) && O.sito.ore.includes(h);
    if (!stud && !sito) return { ...s, t: 'fuori' };
    return { ...s, t: O.chiuse.includes(k) ? 'chiusa' : 'libera', stud, sito };
  }
  // chip = versione su una riga, con l'ora dentro (impaginazione «Elenco»)
  function casellaOr(s, chip) {
    const ora = chip ? '<time>' + oraT(s.h) + '</time>' : '', pas = s.passata ? ' or-pas' : '';
    // Una lezione prenotata e non ancora cominciata si trascina su un'altra ora (data-drag); le ore su cui si può lasciare hanno data-posa.
    if (s.t === 'prenotata') return '<button class="or-c ' + (s.d.prima ? 'or-prop' : 'or-pre') + pas + '" data-act="or-pren" data-a="' + esc(s.d.id) + '"' + (s.passata ? '' : ' data-drag="' + esc(s.d.id) + '"')
      + ' title="' + (s.d.prima ? 'Spostata da te: ' + esc(s.d.nome) + ' non ha ancora risposto' : (s.d.da === 'docente' || s.d.da === 'fisso' ? 'Inserita da te per ' + esc(s.d.nome + ' ' + s.d.cognome) + (s.d.ripete ? ', ogni settimana' : '') : 'Prenotata da ' + esc(s.d.nome + ' ' + s.d.cognome) + ', senza pagamento')) + (s.passata ? '' : '. Trascinala su un’altra ora per spostarla.') + '">' + ora + '<b>' + nomeBreve(s.d) + '</b>'
      + (s.d.prima ? '<small>da confermare</small>' : s.d.nonConfermata ? '<small>non confermata</small>' : chip ? '' : '<small>' + esc(s.d.materia || 'Individuale') + '</small>') + '</button>';
    if (s.t === 'tenuta') return s.passata ? '<span class="or-c or-fuo or-pas"></span>'
      : '<button class="or-c or-ten" data-act="or-pren" data-a="' + esc(s.d.id) + '" data-posa="' + s.k + '" data-solo="' + esc(s.d.id) + '" title="Ora di prima della lezione spostata: resta di ' + esc(s.d.nome) + ' finché non risponde">' + ora + '<b>' + nomeBreve(s.d) + '</b><small>ora di prima</small></button>';
    if (s.t === 'pagamento' || s.t === 'attesa') return '<button class="or-c ' + (s.t === 'attesa' ? 'or-att' : 'or-pag') + pas + '" data-act="or-pag" data-a="' + esc(s.d.id) + '" title="Prenotata a pagamento dal sito">' + ora + '<b>' + nomeBreve(s.d) + '</b>'
      + '<small>' + (s.t === 'attesa' ? 'sta pagando' : chip ? 'a pagamento' : 'a pagamento · ' + euro(s.d.importo || Q.orario.sito.prezzo)) + '</small></button>';
    if (s.t === 'gruppo') return '<button class="or-c or-gru' + pas + '" data-act="or-gruppo" data-a="' + esc(s.d.id) + '" data-b="' + s.k + '" title="Lezione di gruppo inserita da te' + (s.d.ripete ? ', ogni settimana' : '') + ': l’ora non è prenotabile">'
      + ora + '<b>' + esc(s.d.nome) + '</b>' + (chip ? '<small>gruppo</small>' : '<small>' + (s.d.ripete ? 'Gruppo · ogni settimana' : 'Gruppo') + '</small>') + '</button>';
    if (s.t === 'fissa') return '<span class="or-c or-pre" title="Lezione fissa di ' + esc(s.d.nome + ' ' + s.d.cognome) + ', ogni settimana. L’ora è già tenuta: si potrà spostare o disdire quando mancheranno meno di 4 settimane.">' + ora + '<b>' + nomeBreve(s.d) + '</b>' + (chip ? '' : '<small>ogni settimana</small>') + '</span>';
    if (s.t === 'impegno') return '<span class="or-c or-imp' + pas + '" title="Impegno nel tuo Google Calendar: l’ora non è prenotabile">' + ora + '<b>Impegno</b>' + (chip ? '' : '<small>Google Calendar</small>') + '</span>';
    if (s.t === 'fuori') return s.passata || chip ? '<span class="or-c or-fuo' + pas + '"></span>'
      : '<button class="or-c or-fuo" data-posa="' + s.k + '" data-act="or-slot" data-a="' + s.k + '" data-b="aperto" title="Fuori dall’orario base. Tocca per aprirla ai tuoi studenti solo questo giorno." aria-label="Apri le ' + oraT(s.h) + ' di ' + gLungo(s.g) + '">+</button>';
    const chi = s.stud && s.sito && !(s.g > Q.orario.sito.fino) ? 'studenti e sito' : s.stud ? 'solo i tuoi studenti' : 'solo a pagamento';
    const corpo = s.t === 'chiusa' ? '<b>Tolta</b>' + (chip ? '' : '<small>non prenotabile</small>') : '<b>Libera</b><small>' + chi + '</small>';
    if (s.passata) return '<span class="or-c or-fuo or-pas"></span>'; // ore già trascorse senza lezione: vuote
    return s.t === 'chiusa'
      ? '<button class="or-c or-chi" data-posa="' + s.k + '" data-act="or-slot" data-a="' + s.k + '" data-b="" title="Tolta da te: nessuno può prenotarla. Tocca per riaprirla.">' + ora + corpo + '</button>'
      : '<button class="or-c or-lib" data-posa="' + s.k + '" data-act="or-slot" data-a="' + s.k + '" data-b="chiuso" title="Libera. Tocca per toglierla dalla disponibilità.">' + ora + corpo + '</button>';
  }
  function vOrario() {
    const O = Q.orario;
    if (!O) return '<div class="scatola vuoto">L’orario prenotabile non è ancora attivo.</div>';
    const max = Math.max(1, O.regole.settimane);
    S.orSett = Math.min(Math.max(0, S.orSett), max - 1);
    const lun = gPiu(Q.oggi, -((gSett(Q.oggi) + 6) % 7) + 7 * S.orSett);
    const occupati = [...O.prenotate, ...O.pagate, ...(O.gruppi || []), ...(O.fisse || [])].map((x) => x.k).concat(O.aperte);
    const giorni = [];
    for (let i = 0; i < 7; i++) {
      const g = gPiu(lun, i);
      if (gSett(g) !== 0 || (O.base[0] || []).length || occupati.some((k) => k.startsWith(g))) giorni.push(g);
    }
    const oreS = new Set(O.sito.ore);
    for (const gs of Object.keys(O.base)) for (const hh of O.base[gs]) oreS.add(hh);
    for (const k of occupati) if (giorni.includes(k.slice(0, 10))) oreS.add(Number(k.slice(11)));
    const ore = [];
    for (let hh = Math.min(...oreS); hh <= Math.max(...oreS); hh++) ore.push(hh);
    const tutti = giorni.flatMap((g) => ore.map((hh) => slotOr(g, hh)));
    const futuri = tutti.filter((s) => !s.passata);
    const titolo = gNum(giorni[0]) + (gMese(giorni[0]) !== gMese(giorni.at(-1)) ? ' ' + gMese(giorni[0]) : '') + ' – ' + gNum(giorni.at(-1)) + ' ' + gMese(giorni.at(-1));
    const accesso = O.aperto === 'tutti' ? '<span class="stato s-v">Aperto a tutti gli studenti individuali</span>'
      : O.aperto === 'gm' ? '<span class="stato s-g">In prova: prenotano solo gli account GM</span>' : '<span class="stato s-n">Prenotazioni degli studenti spente</span>';
    let h = (O.google === false ? '<div class="avviso g">Google Calendar non risponde: gli impegni del calendario qui non si vedono.</div>' : '')
      + '<div class="or-barra"><div class="or-nav"><button class="ico" data-act="or-sett" data-a="-1"' + (S.orSett === 0 ? ' disabled' : '') + ' aria-label="Settimana precedente">‹</button><b>' + titolo + '</b>'
      + '<button class="ico" data-act="or-sett" data-a="1"' + (S.orSett >= max - 1 ? ' disabled' : '') + ' aria-label="Settimana successiva">›</button>'
      + (S.orSett ? '<button class="tasto chiaro p" data-act="or-sett" data-a="0">Questa settimana</button>' : '') + '</div>' + accesso + '<span style="flex:1"></span>'
      + '<div class="segm" style="align-self:center" role="group" aria-label="Impaginazione"><button class="' + (S.orModo === 'griglia' ? 'sel' : '') + '" data-act="or-modo" data-a="griglia">Settimana</button>'
      + '<button class="' + (S.orModo === 'elenco' ? 'sel' : '') + '" data-act="or-modo" data-a="elenco">Elenco</button></div></div>';
    // spostamenti proposti da te che aspettano la risposta dello studente (tutte le settimane)
    const attese = O.prenotate.filter((x) => x.prima && x.k > O.adesso);
    if (attese.length) h += '<div class="avviso g or-attese"><b>' + (attese.length === 1 ? 'Uno spostamento aspetta' : attese.length + ' spostamenti aspettano') + ' la risposta dello studente</b>'
      + attese.map((x) => '<span>' + nomeBreve(x) + ': da ' + oraBreve(x.prima) + ' a ' + oraBreve(x.k) + ' · <button data-act="or-pren" data-a="' + esc(x.id) + '">Apri</button></span>').join('') + '</div>';
    h += '<div class="or-kpi"><div class="k-b" style="background:#eff4ff"><span>Prenotate dai tuoi studenti</span><b>' + tutti.filter((s) => s.t === 'prenotata' || s.t === 'fissa').length + '</b></div>'
      + '<div class="k-v" style="background:#e7f5ec"><span>A pagamento dal sito</span><b>' + tutti.filter((s) => s.t === 'pagamento' || s.t === 'attesa').length + '</b></div>'
      + '<div class="k-n scatola"><span>Ore ancora libere</span><b>' + futuri.filter((s) => s.t === 'libera').length + '</b></div>'
      + '<div class="k-n scatola"><span>Tolte da te</span><b>' + futuri.filter((s) => s.t === 'chiusa').length + '</b></div></div>';
    // «Chiudi il giorno» toglie tutte le ore ancora libere di quel giorno; «Riapri» le rimette
    const tastoGiorno = (g) => {
      const sl = futuri.filter((s) => s.g === g);
      if (sl.some((s) => s.t === 'libera')) return '<button data-act="or-giorno" data-a="' + g + '" data-b="1">Chiudi il giorno</button>';
      if (sl.some((s) => s.t === 'chiusa')) return '<button data-act="or-giorno" data-a="' + g + '" data-b="0">Riapri il giorno</button>';
      if (O.feste && O.feste[g]) return '<span class="or-festa">' + esc(O.feste[g]) + '</span>';
      return '<span style="font-size:11.5px;visibility:hidden">–</span>';
    };
    const legenda = '<div class="or-leg"><span><i style="background:#e3ecff;box-shadow:inset 3px 0 0 #1d4ed8"></i>Prenotata da un tuo studente, senza pagamento: si trascina su un’altra ora</span>'
      + (O.prenotate.some((x) => x.prima) ? '<span><i style="background:#fff4cc;box-shadow:inset 3px 0 0 #d97706"></i>Spostata da te: aspetta la risposta</span>'
        + '<span><i style="background:repeating-linear-gradient(135deg,#e3ecff 0 4px,#f4f7ff 4px 8px);box-shadow:inset 0 0 0 1.5px #b9c9f3"></i>Ora di prima, tenuta per lo studente</span>' : '')
      + ((O.gruppi || []).length ? '<span><i style="background:#efe9fd;box-shadow:inset 3px 0 0 #7c3aed"></i>Lezione di gruppo, inserita da te</span>' : '')
      + '<span><i style="background:#dff3e6;box-shadow:inset 3px 0 0 #16a34a"></i>Prenotata a pagamento dal sito</span>'
      + '<span><i style="background:#fff;box-shadow:inset 0 0 0 1.5px #cbd5e1"></i>Libera: un tocco la toglie</span>'
      + '<span><i style="background:repeating-linear-gradient(135deg,#dfe3ea 0 4px,#f6f7f9 4px 8px)"></i>Tolta da te: un tocco la riapre</span>'
      + '<span><i style="background:#e2e8f0"></i>Impegno su Google Calendar</span></div>';
    if (S.orModo === 'elenco') {
      return h + '<div class="scatola">' + giorni.map((g) => {
        const sl = ore.map((hh) => slotOr(g, hh)).filter((s) => s.t !== 'fuori' && !(s.passata && (s.t === 'libera' || s.t === 'chiusa')));
        const np = sl.filter((s) => s.t === 'prenotata' || s.t === 'fissa' || s.t === 'pagamento' || s.t === 'attesa' || (s.t === 'gruppo' && s.d.inizio === s.k)).length, nl = sl.filter((s) => s.t === 'libera' && !s.passata).length;
        return '<div class="or-el"><div class="or-el-t"><b' + (g === Q.oggi ? ' style="color:#1d4ed8"' : '') + '>' + gLungo(g) + '</b><small>' + (np ? np + (np === 1 ? ' lezione' : ' lezioni') : 'nessuna lezione')
          + ' · ' + nl + (nl === 1 ? ' ora libera' : ' ore libere') + '</small>' + tastoGiorno(g) + '</div>'
          + '<div class="or-chips">' + (sl.map((s) => casellaOr(s, true)).join('') || '<span style="font-size:13px;color:#64748b">Nessun orario.</span>') + '</div></div>';
      }).join('') + '</div>' + legenda;
    }
    // al telefono la settimana non ci sta: un giorno per volta, scelto dalle pillole
    let colonne = giorni;
    if (alTelefono()) {
      if (!giorni.includes(S.orGiorno)) S.orGiorno = giorni.includes(Q.oggi) ? Q.oggi : giorni[0];
      colonne = [S.orGiorno];
      h += '<div class="or-giorni">' + giorni.map((g) => '<button class="filtro' + (g === S.orGiorno ? ' sel' : '') + '" data-act="or-giorno-vedi" data-a="' + g + '">' + GS_BREVI[gSett(g)] + ' ' + gNum(g) + '</button>').join('') + '</div>';
    }
    // con un giorno solo, le ore già trascorse senza lezione non si mostrano
    const righe = colonne.length > 1 ? ore : ore.filter((hh) => { const s = slotOr(colonne[0], hh); return !(s.passata && (s.t === 'libera' || s.t === 'chiusa' || s.t === 'fuori')); });
    return h + '<div class="scatola"><div class="or-griglia" style="grid-template-columns:48px repeat(' + colonne.length + ',minmax(0,1fr))"><span></span>'
      + colonne.map((g) => '<div class="or-gt' + (g === Q.oggi ? ' oggi' : '') + (O.feste && O.feste[g] ? ' festa' : '') + '"><span>' + (colonne.length === 1 ? gLungo(g) : GS_BREVI[gSett(g)]) + '</span>' + (colonne.length === 1 ? '' : '<b>' + gNum(g) + '</b>') + tastoGiorno(g) + '</div>').join('')
      + righe.map((hh) => '<span class="or-h">' + oraT(hh) + '</span>' + colonne.map((g) => casellaOr(slotOr(g, hh))).join('')).join('')
      + (righe.length ? '' : '<span></span><p class="vuoto" style="padding:8px 0">Nessun orario rimasto in questo giorno.</p>') + '</div>' + legenda + '</div>';
  }

  function vIndividuali() {
    const tutti = individuali();
    const lista = filtra(tutti);
    let h = kpi(tutti.filter((r) => !inattivo(r) || r.daPagare > 0)) + barraFiltri(tutti) + strisciaSoll('individuali');
    if (!tutti.length) return h + '<div class="scatola vuoto">Nessuno studente individuale. In «+ Nuovo studente» trovi il link da mandare ai ragazzi: si registrano da soli e la scheda nasce da sola.</div>';
    h += '<div class="scatola tabella"><table class="t"><thead><tr><th scope="col" style="width:27%">Studente</th><th scope="col" class="solo-pc">Ore</th><th scope="col" class="solo-pc">Ultima lezione</th><th scope="col">Pagamento</th><th scope="col">Saldo</th><th scope="col">Azioni</th></tr></thead><tbody>';
    h += lista.slice(0, S.mostra).map((r) => {
      const co = corsoDi(r.corso), ul = ultimaLezione(co, r);
      return '<tr class="cliccabile' + (S.studente === r.studente ? ' sel' : '') + '" data-act="studente" data-a="' + r.studente + '">'
        + '<th scope="row" class="nome"><b class="' + (r.stato === 'uscito' ? 'barr' : '') + '">' + esc(r.nome + ' ' + r.cognome) + '</b><small>' + esc(co?.materia || co?.nome || '') + '</small>' + oreTel(r) + '</th>'
        + '<td class="solo-pc">' + cellaOre([r]) + '</td><td class="solo-pc">' + (ul ? giornoL(ul) + ' · n. ' + (ul.n || '—') + '<br>' + durata(ul) : '<span class="dur-no">nessuna</span>') + '</td>'
        + '<td>' + chipPagamento(r) + '</td><td>' + saldoRiga(r) + '</td>'
        + '<td><div class="azioni">' + (co?.meet ? '<a class="ico" data-stop href="/admin/aula/entra/' + r.corso + '" target="_blank" rel="noopener" aria-label="Entra in lezione" title="Entra in lezione">' + ICO.meet + '</a>' : '')
        + '<a class="ico" data-stop href="' + esc(linkWa(r, r.daPagare > 0 ? messaggio(r) : '')) + '" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">' + ICO.wa + '</a>'
        + (dovutoOra(r) > 0 ? '<button class="tasto p" data-act="paga" data-a="' + r.corso + '" data-b="' + r.studente + '" data-c="' + r.daPagare + '">Pagato</button>' : '')
        + (r.daPagare > 0 ? '<button class="tasto chiaro p" data-act="sollecita-uno" data-a="' + r.studente + '" data-b="' + r.corso + '" title="' + esc(testoUltimo(r.studente)) + '">Sollecita</button>' : '') + '</div></td></tr>';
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
        + (c.stato === 'chiuso' ? '<div class="avviso g">Chiuso il ' + data(c.chiuso) + '. Si riapre da solo alla prossima entrata.</div>' : '')
        + '<div class="num4"><div><b>' + c.lezioniFatte + '</b><span>ore di lezione</span></div><div><b>' + attiviI.length + '</b><span>iscritti attivi</span></div><div><b>' + nonContate + '</b><span>' + (nonContate === 1 ? 'lezione non contata' : 'lezioni non contate') + '</span></div>'
        + '<div style="' + (debito(c) > 0 ? 'background:#fdecec' : '') + '"><b style="color:' + (debito(c) > 0 ? '#b91c1c' : '#166534') + '">' + euro(debito(c)) + '</b><span>da incassare</span>'
        + '<span class="n4l"' + (debito(c) > 0 ? '' : ' style="color:#64748b;font-weight:400"') + '>' + testoLez(sommaLez(c.iscritti.filter((i) => dovutoOra(i) > 0))) + '</span></div></div>'
        + strisciaSoll(c.id) + '<div class="linguette">' + [['iscritti', 'Iscritti'], ['lezioni', 'Lezioni'], ['pagamenti', 'Pagamenti'], ['usciti', 'Usciti · ' + usciti.length]].map(([k, t]) => '<button class="' + (S.tabGruppo === k ? 'sel' : '') + '" data-act="tab" data-a="' + k + '">' + t + '</button>').join('') + '</div>';
      if (S.tabGruppo === 'iscritti' || S.tabGruppo === 'usciti') h += tabellaIscritti(c, S.tabGruppo === 'iscritti' ? attiviI : usciti)
        + (S.tabGruppo === 'iscritti' ? '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="tasto chiaro p" data-act="gruppo-gia" data-a="' + c.id + '">+ Studente che seguo già</button></div>' : '');
      else if (S.tabGruppo === 'lezioni') h += '<div>' + (c.recenti.map(rigaLezione).join('') || '<p class="vuoto">Nessuna lezione.</p>') + '</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="tasto chiaro p" data-act="aggiungi-lezione" data-a="' + c.id + '">+ Lezione fatta fuori dall’aula</button><button class="tasto chiaro p" data-act="storico-lezioni" data-a="' + c.id + '">+ Lezioni fatte prima dell’Aula</button>'
        + (Q.drive.collegato ? '<button class="tasto chiaro p" data-act="drive">Aggiorna video e PDF da Drive</button>' : '') + '</div>';
      else h += tabellaPagamenti(Q.pagamenti.filter((p) => p.corso === c.id));
      h += '</div>';
    }
    return h + '</div>';
  }
  const testoOscurate = (n) => (n === 1 ? 'prima lezione oscurata' : 'prime ' + n + ' lezioni oscurate');
  function tabellaIscritti(c, lista) {
    if (!lista.length) return '<p class="vuoto">' + (S.tabGruppo === 'usciti' ? 'Nessuno ha lasciato il gruppo.' : 'Ancora nessuno iscritto: manda il link d’iscrizione.') + '</p>';
    return '<div class="tabella"><table class="t stretta"><thead><tr><th scope="col" style="width:32%">Studente</th><th scope="col" class="solo-largo">Iscritto dal</th><th scope="col" class="solo-pc">Ore</th><th scope="col" class="solo-pc verso" style="white-space:normal">Verso il pagamento</th><th scope="col">Stato</th><th scope="col">Saldo</th></tr></thead><tbody>'
      + lista.map((r) => '<tr class="cliccabile' + (S.studente === r.studente ? ' sel' : '') + '" data-act="studente" data-a="' + r.studente + '"><th scope="row" class="nome"><b class="' + (r.stato === 'uscito' ? 'barr' : '') + '">' + esc(r.nome + ' ' + r.cognome) + '</b>'
        + (r.assenze >= Q.regole.assenzeAvviso && r.stato === 'attivo' ? '<small style="color:#b45309">assente da ' + r.assenze + ' lezioni</small>' : '')
        + (r.oscurate ? '<small style="color:#64748b">' + testoOscurate(r.oscurate) + '</small>' : '') + oreTel(r) + '</th>'
        + '<td class="solo-largo">' + data(r.dal) + '</td><td class="solo-pc">' + cellaOre([r]) + '</td><td class="solo-pc verso"><div class="seg">' + Array.from({ length: c.ogni }, (_, k) => '<span style="background:' + (k < (r.verso || 0) ? (r.colore === 'verde' ? '#1d4ed8' : COL[r.colore] || '#94a3b8') : '#e5e7eb') + '"></span>').join('') + '</div></td>'
        + '<td>' + chipPagamento(r) + '</td><td>' + saldoRiga(r) + '</td></tr>').join('')
      + '</tbody></table></div>';
  }
  function rigaLezione(l) {
    return '<div class="riga"' + (l.annullata ? '' : ' data-drop-lez="' + l.id + '" title="Trascina qui il PDF della lezione"') + '><b style="min-width:42px;flex:none;color:#1d4ed8;white-space:nowrap">' + (l.n || '') + '</b><div class="t1"><span class="' + (l.annullata && l.verifica !== 'breve' ? 'barr' : '') + '">'
      + (l.contenuto ? esc(l.contenuto) : '<span style="color:#64748b">' + (spenta(l) ? 'Lezione prima dell’Aula' : l.verifica === 'breve' ? 'Incontro breve' : l.annullata ? 'Annullata' : l.pdf ? 'Riassunto in arrivo' : l.storico ? 'Lezione prima dell’Aula' : 'In attesa del PDF') + '</span>') + '</span>'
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
        + '<td>' + esc(p.corsoNome || '') + '</td><td><b>' + euro(p.importo) + '</b></td><td>' + (p.fonte === 'stripe' ? (p.testo === 'carta' ? 'carta, con Stripe' : 'bonifico, con Stripe') : p.fonte === 'sms' ? (String(p.testo || '').startsWith('[abbinato per importo]') ? 'SMS, per importo' : 'SMS della banca') : p.fonte === 'anticipo' ? 'a mano, in anticipo' : 'a mano') + '</td>'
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
      + '<button class="tasto chiaro p" data-act="vedi-file" data-a="' + esc(p.file) + '" data-b="' + esc(p.nome || 'PDF') + '">Apri</button><button class="tasto p" data-act="pdf-assegna" data-a="' + esc(p.file) + '">Assegna</button><button class="tasto chiaro p" data-act="pdf-ignora" data-a="' + esc(p.file) + '">Non è di una lezione</button></div>').join('') + '</div>';
    if (Q.bonifici.length) h += '<div class="avviso g" style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span>' + (Q.bonifici.length === 1 ? '1 bonifico da abbinare' : Q.bonifici.length + ' bonifici da abbinare') + '</span><button class="tasto p" data-act="vai" data-a="bonifici">Abbina</button></div>';
    // Iscritti dal link a corso già iniziato (22/12/2026, Carmine): vedono tutte le lezioni, da pagare; qui si decide se oscurarle.
    const nuovi = tutte.filter((r) => r.tipo === 'gruppo' && r.avviso && r.stato === 'attivo');
    if (nuovi.length) h += '<h2 class="sez">Iscritti a corso già iniziato</h2><div class="scatola">' + nuovi.map((r) => '<div class="riga" style="flex-wrap:wrap"><div class="t1"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><small>' + esc(r.corsoNome)
      + ' · iscrizione del ' + data(r.iscritto) + ', dopo ' + r.lezioniPrima + (r.lezioniPrima === 1 ? ' lezione' : ' lezioni') + ' · le vede tutte, da pagare</small></div>'
      + '<button class="tasto p" data-act="oscura" data-a="' + r.corso + '" data-b="' + r.studente + '">Oscura lezioni</button><button class="tasto chiaro p" data-act="oscura-no" data-a="' + r.corso + '" data-b="' + r.studente + '">Va bene così</button></div>').join('') + '</div>';
    // Registrati da soli con il link unico (23/12/2026, Carmine): sono già attivi; qui li si conferma o li si toglie.
    const dalLink = tutte.filter((r) => r.tipo === 'individuale' && r.dalLink && r.avviso && r.stato === 'attivo');
    if (dalLink.length) h += '<h2 class="sez">Nuovi studenti</h2><div class="scatola">' + dalLink.map((r) => '<div class="riga" style="flex-wrap:wrap"><div class="t1" style="cursor:pointer" data-act="studente" data-a="' + r.studente + '"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><small>'
      + esc([r.materia, (r.dalSito ? 'dal sito, il ' : 'dal tuo link, il ') + data(r.iscritto), euro(r.prezzo) + ' a lezione'].filter(Boolean).join(' · ')) + (r.senzaMeet ? ' · <span style="color:#b91c1c">stanza di Meet non creata: aggiungila dalla sua scheda</span>' : '') + '</small></div>'
      + '<button class="tasto p" data-act="link-visto" data-a="' + r.corso + '" data-b="' + r.studente + '">Va bene così</button><button class="tasto chiaro p" data-act="link-rimuovi" data-a="' + r.corso + '" data-b="' + r.studente + '">Rimuovi</button></div>').join('') + '</div>';
    const lista = (t, l) => '<h2 class="sez">' + t + '</h2><div class="scatola">' + (l.map(rigaBreve).join('') || '<p class="vuoto">Nessuno.</p>') + '</div>';
    h += strisciaSoll('tutti') + lista('In ritardo', rossi) + lista('Devono pagare', gialli);
    const arretrate = tutte.filter((r) => r.arretrate && r.arretrate.daPagare > 0 && r.colore !== 'giallo' && r.colore !== 'rosso');
    if (arretrate.length) h += lista('Lezioni precedenti da pagare', arretrate.map((r) => ({ ...r, daPagare: r.arretrate.daPagare, soloPrec: true })));
    const avvisi = tutte.filter((r) => r.assenze >= Q.regole.assenzeAvviso && r.stato === 'attivo');
    if (avvisi.length) h += '<h2 class="sez">Forse hanno lasciato</h2><div class="scatola">' + avvisi.map((r) => '<div class="riga"><div class="t1"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><small>' + esc(r.corsoNome) + ' · assente alle ultime ' + r.assenze + ' lezioni</small></div><button class="tasto p" data-act="esci" data-a="' + r.corso + '" data-b="' + r.studente + '">Ha lasciato</button></div>').join('') + '</div>';
    return h;
  }
  function rigaBreve(r) {
    return '<div class="riga cliccabile" data-act="studente" data-a="' + r.studente + '"><span class="pall" style="width:10px;height:10px;background:' + (COL[r.colore] || '#94a3b8') + '"></span><div class="t1"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><small>' + esc(nomeCorso(r)) + (r.ritardo ? ' · da ' + r.ritardo + (r.ritardo === 1 ? ' giorno' : ' giorni') : '') + '</small></div>'
      + (r.daPagare > 0 ? cellaSaldo(r.daPagare, contaLez(r), 0) + '<a class="ico" data-stop href="' + esc(linkWa(r, messaggio(r))) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ICO.wa + '</a><button class="tasto p" data-act="paga" data-a="' + r.corso + '" data-b="' + r.studente + '" data-c="' + r.daPagare + '">Pagato</button>' : '') + '</div>';
  }

  function vRubrica() {
    const t = norm(S.rubricaCerca || '');
    const lista = Q.rubrica.map((s) => ({ ...s, righe: righeDi(s.id) })).filter((s) => !t || norm(s.nome + ' ' + s.cognome + ' ' + s.email + ' ' + s.telefono).includes(t))
      .sort((a, b) => (a.cognome + a.nome).localeCompare(b.cognome + b.nome));
    return '<input data-in="rubrica" value="' + esc(S.rubricaCerca || '') + '" placeholder="Filtra per nome, email o telefono" style="max-width:420px">'
      + '<div class="scatola tabella"><table class="t"><thead><tr><th scope="col" style="width:28%">Studente</th><th scope="col">Corsi</th><th scope="col">Telefono</th><th scope="col">Ore</th><th scope="col">Saldo</th><th scope="col" class="solo-largo">Iscritto dal</th></tr></thead><tbody>'
      + lista.map((s) => { const deve = s.righe.reduce((x, r) => x + dovutoOra(r), 0); return '<tr class="cliccabile' + (S.studente === s.id ? ' sel' : '') + '" data-act="studente" data-a="' + s.id + '"><th scope="row" class="nome"><b>' + esc(s.cognome + ' ' + s.nome) + '</b><small>' + esc(s.email || '') + '</small></th>'
        + '<td>' + (s.righe.map((r) => esc(r.corsoNome) + (r.stato === 'uscito' ? ' (uscito)' : '')).join(', ') || '<span style="color:#64748b">nessuno</span>') + '</td><td>' + esc(s.telefono || '') + '</td><td>' + (s.righe.length ? cellaOre(s.righe) : '—') + '</td>'
        + '<td>' + (s.righe.length ? (deve > 0 ? cellaSaldo(deve, sommaLez(s.righe.filter((r) => dovutoOra(r) > 0)), 0) : cellaSaldo(0, sommaLez(s.righe.filter((r) => r.daPagare > 0)), s.righe.reduce((x, r) => x + r.daPagare, 0))) : '—')
        + '</td><td class="solo-largo">' + data((s.creato || '').slice(0, 10)) + '</td></tr>'; }).join('')
      + '</tbody></table>' + (lista.length ? '' : '<p class="vuoto">Nessuno studente.</p>') + '</div>';
  }

  function vPagamenti() {
    const daInc = Q.righe.reduce((s, r) => s + r.daPagare, 0);
    return '<div class="kpi" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="k-v" data-act="nulla"><span>Incassato questo mese</span><b>' + euro(Q.mesi.find((m) => m.mese === Q.oggi.slice(0, 7))?.totale || 0) + '</b></button>'
      + '<button class="k-g" data-act="filtro" data-a="pagare"><span>Da incassare</span><b>' + euro(daInc) + '</b><small>' + testoLez(sommaLez(Q.righe.filter((r) => r.daPagare > 0))) + '</small></button></div>' + strisciaSoll('tutti')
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
      + kv('Regole', 'gruppi ' + euro(Q.regole.gruppo.prezzo) + ' a lezione, pagamento ogni ' + Q.regole.gruppo.ogni + '; individuali ' + euro(Q.regole.individuale.prezzo) + '; rosso dopo ' + Q.regole.giorniRosso + ' giorni; gruppi e studenti si chiudono solo a mano; lezione contata da 30 minuti insieme')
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
    if (deve > 0) h += '<div class="blocco ' + (peggio?.colore === 'rosso' ? 'r' : 'g') + '" style="flex-direction:row;justify-content:space-between;align-items:center"><div><b style="font-size:15px;color:' + (peggio?.colore === 'rosso' ? '#b91c1c' : '#92400e') + '">Deve ' + euro(deve) + ' · ' + testoLez(sommaLez(rr.filter((r) => dovutoOra(r) > 0))) + '</b>'
      + '<div style="font-size:12px">' + (peggio ? (peggio.colore === 'rosso' ? 'in ritardo da ' + peggio.ritardo + ' giorni' : 'scadenza raggiunta') : '') + '</div></div></div>';
    if (rr.some((r) => r.daPagare > 0)) h += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><small style="font-size:12px;color:#64748b">' + (testoUltimo(id).charAt(0).toUpperCase() + testoUltimo(id).slice(1)) + '</small><button class="tasto chiaro p" data-act="sollecita-uno" data-a="' + id + '">Sollecita</button></div>';
    for (const r of rr) {
      const co = corsoDi(r.corso);
      // tutte le lezioni dello studente, anche nei gruppi (20/12/2026, Carmine: con gli interruttori Visibile e Saldata
      // per ogni lezione l'elenco non può fermarsi alle ultime 5)
      const lez = (co?.recenti || []).filter((l) => l.giorno >= r.dal && (!r.al || l.giorno <= r.al));
      h += '<div class="blocco"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>' + esc(r.tipo === 'gruppo' ? r.corsoNome : 'Lezioni individuali') + '</b>' + chipPagamento(r) + '</div>'
        + dueNumeri(r)
        + '<div style="font-size:13px;line-height:1.55">' + euro(r.prezzo) + ' l’ora' + (r.tipo === 'gruppo' && co && co.lezioniFatte > r.vedeOre ? ' · vede ' + r.vedeOre + ' lezioni su ' + co.lezioniFatte + (r.oscurate ? ' (' + testoOscurate(r.oscurate) + ')' : '') : '') + ' · pagato ' + euro(r.pagato) + (r.credito ? ' · <b>' + r.credito + (r.credito === 1 ? ' ora pagata' : ' ore pagate') + ' in anticipo</b>' : '')
        + (r.arretrate && r.arretrate.richieste ? '<br>Lezioni precedenti: ' + r.arretrate.n + ' aperte' + (r.arretrate.daPagare ? ', ' + euro(r.arretrate.daPagare) + ' in attesa del bonifico' : '') : '')
        + '<br><span style="color:#64748b">Causale ' + esc(r.causale) + ' · ' + (r.tipo === 'gruppo' && r.dalN ? 'dalla lezione ' + r.dalN : 'dal ' + data(r.dal)) + (r.al ? ' al ' + data(r.al) : '') + '</span></div>'
        + (r.tipo === 'individuale' ? '<div class="et" style="margin-top:2px">Lezioni · ' + lez.filter((l) => !l.annullata).reduce((x, l) => x + oreDi(l), 0) + '</div>' : '')
        + (lez.length ? '<div>' + lez.map((l) => '<div class="lez2' + (r.perLezione && r.perLezione[l.id] && r.perLezione[l.id].s === 'nascosta' ? ' spenta' : '') + '">' + '<span class="n"' + (lez.some((x) => oreDi(x) > 1 && !x.annullata) ? ' style="min-width:42px"' : '') + '>' + (l.n || '') + '</span>'
          + '<div class="t1"><div class="riga1"><span' + (l.annullata && l.verifica !== 'breve' ? ' class="barr"' : '') + '>' + (l.contenuto ? esc(l.contenuto) : '<span style="color:#64748b">' + (spenta(l) ? 'Lezione prima dell’Aula' : l.verifica === 'breve' ? 'Incontro breve' : l.annullata ? 'Annullata' : l.pdf ? 'Riassunto in arrivo' : l.storico ? 'Lezione prima dell’Aula' : 'In attesa del PDF') + '</span>') + '</span>' + (r.tipo === 'gruppo' ? '' : chipPag(r, l)) + '</div>'
          + '<div class="riga2"><small>' + giornoL(l) + ' · ' + durata(l) + '</small>' + segniMat(l) + '</div>' + (r.tipo === 'gruppo' ? interruttoriLez(r, l) : '') + '</div>'
          + (r.tipo === 'individuale' ? '<button class="ico" data-act="lezione" data-a="' + l.id + '" aria-label="Modifica la lezione" title="Modifica">' + ICO.matita + '</button>' : '') + '</div>').join('') + '</div>'
          : (r.tipo === 'individuale' ? '<p class="vuoto" style="margin:0">Nessuna lezione.</p>' : ''))
        + (r.tipo === 'individuale' ? '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="tasto chiaro p" data-act="aggiungi-lezione" data-a="' + r.corso + '">+ Lezione fatta fuori dall’aula</button>'
          + (Q.drive.collegato ? '<button class="tasto chiaro p" data-act="drive">Aggiorna video e PDF da Drive</button>' : '') + '</div>' : '')
        + '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="tasto p" data-act="paga" data-a="' + r.corso + '" data-b="' + id + '" data-c="' + (r.daPagare || r.prezzo) + '">Segna pagamento</button>'
        + '<button class="tasto chiaro p" data-act="storico" data-a="' + r.corso + '" data-b="' + id + '">Storico</button>'
        + (r.tipo === 'gruppo' ? '<button class="tasto chiaro p" data-act="oscura" data-a="' + r.corso + '" data-b="' + id + '">Oscura lezioni</button>' : '')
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

  // ---------- solleciti di pagamento (31/12/2026, Carmine: versione A) ----------
  // Una voce per studente con un saldo; testo, segnaposto e raggruppamento in worker/aula-solleciti.mjs (SOL).
  const vociSoll = (righe) => SOL.voci(righe, Q.corsi, location.origin).sort((a, b) => b.importo - a.importo);
  const ultimoSoll = (id) => (Q.solleciti && Q.solleciti.ultimi[id]) || null;
  const giornoIso = (iso) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));
  const sollOggi = (id) => { const u = ultimoSoll(id); return Boolean(u && giornoIso(u.creato) === Q.oggi); };
  function testoUltimo(id) {
    const u = ultimoSoll(id);
    return u ? 'ultimo sollecito ' + (sollOggi(id) ? 'oggi' : data(giornoIso(u.creato))) + ', ' + (u.canale === 'whatsapp' ? 'WhatsApp' : 'email') : 'mai sollecitato';
  }
  // Striscia «N devono saldare · X €» con il tasto; `ambito`: tutti, individuali oppure l'id di un gruppo.
  const righeAmbito = (a) => (a === 'tutti' ? Q.righe : a === 'individuali' ? individuali() : Q.righe.filter((r) => r.corso === a));
  function strisciaSoll(ambito) {
    const v = vociSoll(righeAmbito(ambito));
    if (!v.length) return '';
    return '<div class="avviso ' + (v.some((x) => x.colore === 'rosso') ? 'r' : 'g') + ' so-striscia"><span><b>' + v.length + (v.length === 1 ? ' deve saldare' : ' devono saldare') + '</b> · ' + euro(v.reduce((x, y) => x + y.importo, 0)) + '</span>'
      + '<button class="tasto p" data-act="sollecita" data-a="' + ambito + '">' + (v.length === 1 ? 'Sollecita' : 'Sollecita tutti') + '</button></div>';
  }
  const puoSoll = (v, wa) => (wa ? tel(v.telefono).length >= 8 : Boolean(v.email));
  function apriSoll(voci, uno) {
    if (!voci.length) { alert('Nessuno deve saldare in questo momento.'); return; }
    const so = { voci, uno, wa: uno && !voci[0].email, ritardo: false, sel: new Set(voci.filter((v) => uno || !sollOggi(v.studente)).map((v) => v.studente)),
      testo: uno ? SOL.riempi(Q.solleciti.testo || SOL.TESTO, voci[0]) : Q.solleciti.testo || SOL.TESTO,
      richiesta: crypto.randomUUID() };
    disegnaSoll(so);
  }
  const corpoSoll = (so, v) => ({ canale: so.wa ? 'whatsapp' : 'email', testo: so.testo, richiesta: so.richiesta, collettivo: !so.uno, voci: v.map((x) => ({ studente: x.studente, corsi: x.corsi })) });
  function disegnaSoll(so) {
    const q = (k) => dlg.querySelector('#so-' + k);
    const viste = so.voci.filter((v) => !so.ritardo || v.colore === 'rosso');
    const scelte = () => viste.filter((v) => so.sel.has(v.studente) && puoSoll(v, so.wa));
    const v0 = so.voci[0], nRit = so.voci.filter((v) => v.colore === 'rosso').length;
    const riga = (v) => {
      const ok = puoSoll(v, so.wa), scad = v.colore === 'verde' ? ' · non ancora in scadenza' : '';
      return '<label class="so-r' + (ok ? '' : ' no') + '">' + (so.uno ? '' : '<input type="checkbox" data-s="' + v.studente + '"' + (ok && so.sel.has(v.studente) ? ' checked' : '') + (ok ? '' : ' disabled') + '>')
        + '<span class="pall" style="width:10px;height:10px;flex:none;background:' + (COL[v.colore] || '#94a3b8') + '"></span><span class="t1"><b>' + esc(v.nome + ' ' + v.cognome) + '</b><small>' + esc(v.righe.map(nomeCorso).join(' · ')) + scad + ' · '
        + (ok ? testoUltimo(v.studente) : so.wa ? 'manca il numero di telefono' : 'manca l’email') + '</small></span>'
        + '<span class="saldo" style="align-items:flex-end;flex:none"><b>' + euro(v.importo) + '</b><small class="so">' + (v.ore ? testoOre(v.ore) : v.prec + ' prec.') + '</small></span></label>';
    };
    mostra('<h2>' + (so.uno ? 'Sollecita ' + esc(v0.nome + ' ' + v0.cognome) : 'Sollecita chi deve saldare') + '</h2>'
      + '<div class="segm" style="display:inline-flex;margin:8px 0 10px"><button type="button" id="so-email" class="' + (so.wa ? '' : 'sel') + '" aria-pressed="' + !so.wa + '">Email</button><button type="button" id="so-wa" class="' + (so.wa ? 'sel' : '') + '" aria-pressed="' + Boolean(so.wa) + '">WhatsApp</button></div>'
      + (so.uno || !nRit || nRit === so.voci.length ? '' : '<div class="filtri" style="margin-bottom:8px"><button type="button" id="so-tutti" class="filtro' + (so.ritardo ? '' : ' sel') + '">Tutti · ' + so.voci.length + '</button><button type="button" id="so-rit" class="filtro' + (so.ritardo ? ' sel' : '') + '">Solo in ritardo · ' + nRit + '</button></div>')
      + '<div class="so-l">' + viste.map(riga).join('') + '</div>'
      + '<label for="so-testo">Messaggio' + (so.uno ? '' : ' · le parole fra graffe cambiano da sole per ogni studente') + '</label><textarea id="so-testo" rows="6">' + esc(so.testo) + '</textarea>'
      + (so.uno ? '' : '<p class="so-ant" id="so-ant"></p>')
      + '<p style="margin:8px 0 0;font-size:13px;color:#64748b">' + (so.wa ? (so.uno ? 'Si apre la chat con il messaggio già scritto: l’invio lo fai tu.' : 'Le chat si aprono una alla volta con il messaggio già scritto: tu premi Invia e passi alla successiva.') : 'Nell’email il link diventa il tasto «Apri la tua area». Le risposte arrivano in «Email e risposte».') + '</p>'
      + '<p id="so-e" class="errore"></p><div class="so-tasti">' + (so.uno && so.wa ? '<a class="tasto" id="so-ok" data-stop target="_blank" rel="noopener">Apri WhatsApp</a>' : '<button type="button" class="tasto" id="so-ok"></button>')
      + (so.uno ? '' : '<button type="button" class="tasto chiaro" id="so-base">Rimetti il testo di partenza</button>') + chiudiDlg + '</div>', true);
    const aggiorna = () => {
      so.testo = q('testo').value;
      const l = scelte();
      if (!so.uno) q('base').style.display = so.testo === SOL.TESTO ? 'none' : '';
      if (!so.uno) q('ant').textContent = l[0] ? 'Esempio, per ' + l[0].nome + ':\n' + SOL.riempi(so.testo, l[0]) : 'Nessuno selezionato.';
      const b = q('ok');
      if (b.tagName === 'BUTTON') { b.disabled = !l.length; b.textContent = so.wa ? 'Comincia · 1 di ' + l.length : so.uno ? 'Invia l’email' : l.length === 1 ? 'Invia 1 email' : 'Invia ' + l.length + ' email'; }
    };
    const errore = (t) => { q('e').textContent = t; };
    const cambia = (f) => () => { so.testo = q('testo').value; f(); disegnaSoll(so); };
    q('email').onclick = cambia(() => { so.wa = false; }); q('wa').onclick = cambia(() => { so.wa = true; });
    if (q('tutti')) { q('tutti').onclick = cambia(() => { so.ritardo = false; }); q('rit').onclick = cambia(() => { so.ritardo = true; }); }
    if (q('base')) q('base').onclick = () => { so.testo = SOL.TESTO; disegnaSoll(so); };
    dlg.querySelectorAll('.so-l input').forEach((x) => { x.onchange = () => { if (x.checked) so.sel.add(x.dataset.s); else so.sel.delete(x.dataset.s); aggiorna(); }; });
    q('testo').oninput = aggiorna;
    aggiorna();
    q('ok').onclick = async (ev) => {
      const e = SOL.controlla(so.testo), l = scelte();
      if (e) { ev.preventDefault(); errore(e); return; }
      if (!l.length) { ev.preventDefault(); errore(so.wa ? 'Manca il numero di telefono: aggiungilo dalla scheda dello studente.' : 'Manca l’email dello studente.'); return; }
      if (so.wa && so.uno) { ev.currentTarget.href = linkWa(l[0], SOL.riempi(so.testo, l[0])); segnaWa(so, l[0]); setTimeout(() => { dlg.close(); }, 300); return; }
      if (so.wa) { chatSoll(so, l, 0, 0); return; }
      inviaSoll(so, l);
    };
  }
  async function segnaWa(so, v) {
    const d = await api('sollecita', { ...corpoSoll(so, [v]) }).catch(() => ({ errore: 'rete' }));
    if (!d.errore) carica();
  }
  // Email a gruppi di 10: se la rete cade, «Riprova» usa la stessa richiesta e chi l'ha già ricevuta non la riceve due volte.
  async function inviaSoll(so, l) {
    const b = dlg.querySelector('#so-ok'), esiti = {};
    dlg.querySelectorAll('button,input,textarea').forEach((x) => { x.disabled = true; });
    for (let i = 0; i < l.length; i += 10) {
      b.textContent = l.length > 10 ? 'Invio in corso · ' + i + ' di ' + l.length : 'Invio in corso';
      const pezzo = l.slice(i, i + 10);
      const d = await api('sollecita', corpoSoll(so, pezzo)).catch(() => ({ errore: 'Connessione assente.' }));
      pezzo.forEach((v) => { esiti[v.studente] = (d.esiti || []).find((x) => x.studente === v.studente)?.esito || 'errore'; });
    }
    const con = (k) => l.filter((v) => esiti[v.studente] === k), nomi = (x) => esc(x.map((v) => v.nome + ' ' + v.cognome).join(', '));
    const ok = con('ok'), male = con('errore'), saldati = con('saldato'), senza = con('senza-email');
    mostra('<h2>' + (ok.length ? (ok.length === 1 ? 'Email inviata' : ok.length + ' email inviate') : 'Nessuna email inviata') + '</h2>'
      + (ok.length ? '<p style="font-size:14px;margin:6px 0">A ' + nomi(ok) + '.</p>' : '')
      + (saldati.length ? '<p style="font-size:14px;margin:6px 0">Non inviata a ' + nomi(saldati) + ': nel frattempo il saldo è a zero.</p>' : '')
      + (senza.length ? '<p style="font-size:14px;margin:6px 0">Non inviata a ' + nomi(senza) + ': l’email manca o non è valida.</p>' : '')
      + (male.length ? '<p class="errore" style="font-size:14px;margin:6px 0">Non partita per ' + nomi(male) + '.</p>' : '')
      + '<div class="so-tasti">' + (male.length ? '<button type="button" class="tasto" id="so-ri">Riprova</button>' : '') + '<button class="tasto' + (male.length ? ' chiaro' : '') + '" data-act="chiudi-dlg">Chiudi</button></div>');
    if (male.length) dlg.querySelector('#so-ri').onclick = (e) => { e.target.id = 'so-ok'; inviaSoll(so, male); };
    carica();
  }
  // WhatsApp a più studenti: una chat per volta. Il sollecito si segna quando si apre la chat.
  function chatSoll(so, l, i, aperte) {
    if (i >= l.length) {
      mostra('<h2>Fatto</h2><p style="font-size:14px">' + (aperte === 1 ? 'Hai aperto 1 chat' : 'Hai aperto ' + aperte + ' chat') + ' su ' + l.length + '.</p><div class="so-tasti"><button class="tasto" data-act="chiudi-dlg">Chiudi</button></div>');
      return;
    }
    const v = l[i], testo = SOL.riempi(so.testo, v);
    mostra('<h2>WhatsApp · ' + (i + 1) + ' di ' + l.length + '</h2><p style="font-size:15px;margin:4px 0 0"><b>' + esc(v.nome + ' ' + v.cognome) + '</b> · ' + euro(v.importo) + '</p><p class="so-ant" style="max-height:none">' + esc(testo) + '</p>'
      + '<div class="so-tasti"><a class="tasto" id="so-apri" data-stop target="_blank" rel="noopener" href="' + esc(linkWa(v, testo)) + '">Apri la chat</a><button type="button" class="tasto chiaro" id="so-salta">' + (i + 1 < l.length ? 'Salta' : 'Salta e finisci') + '</button><button class="tasto chiaro" data-act="chiudi-dlg">Interrompi</button></div>');
    dlg.querySelector('#so-apri').onclick = () => { segnaWa(so, v); setTimeout(() => chatSoll(so, l, i + 1, aperte + 1), 300); };
    dlg.querySelector('#so-salta').onclick = () => chatSoll(so, l, i + 1, aperte);
  }

  // ---------- azioni ----------
  const dlg = $('#dlg');
  const chiudiDlg = '<button class="tasto chiaro" data-act="chiudi-dlg">Annulla</button>';
  function mostra(html, largo) { dlg.innerHTML = html; dlg.classList.toggle('largo', Boolean(largo)); if (!dlg.open) dlg.showModal(); }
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

  // ---------- storico dei ragazzi già seguiti prima dell'Aula (16/12/2026; data e pagamento di ogni lezione dal 17/12/2026) ----------
  // Una riga per lezione: data, argomenti e, dove c'è uno studente, quanto è stata pagata. Tutto facoltativo (18/12/2026):
  // senza data la lezione va prima di quelle già registrate; pagata senza importo vale il prezzo a lezione.
  // La × toglie la riga del tutto; il numero in alto aggiunge o toglie righe in fondo.
  function campiStorico(pre, o) {
    return '<div class="griglia2"><div><label for="' + pre + 'n">' + (o.etichetta || 'Lezioni già fatte') + '</label><input id="' + pre + 'n" type="number" min="0" max="200" inputmode="numeric" value="0"></div><div></div></div>'
      + '<div id="' + pre + 'righe"></div>'
      + '<div style="display:flex;gap:16px;flex-wrap:wrap"><button type="button" class="st-link" id="' + pre + 'piu">+ Aggiungi una lezione</button>'
      + (o.pagate ? '<button type="button" class="st-link" id="' + pre + 'tutte">Segna tutte pagate</button>' : '') + '</div>'
      + '<p id="' + pre + 'nota" style="font-size:12px;color:#64748b;margin:8px 0 0"></p>';
  }
  function collegaStorico(pre, o) {
    const q = (x) => dlg.querySelector('#' + pre + x);
    const prezzo = () => (o.prezzo ? o.prezzo() : 0);
    let righe = [];
    const n = () => righe.length;
    // numero della riga, come nel registro: una lezione di 2 ore ne prende due («3+4»)
    const oreFino = (k) => righe.slice(0, k).reduce((x, v) => x + (v.o || 1), 0);
    const numero = (k) => Array.from({ length: righe[k].o || 1 }, (_, i) => oreFino(k) + i + 1).join('+');
    const leggiDom = () => q('righe').querySelectorAll('[data-k]').forEach((r) => {
      const k = Number(r.dataset.k), v = righe[k];
      if (!v) return;
      v.d = r.querySelector('input[type=date]').value; v.t = r.querySelector('input[type=text]').value; v.o = Number(r.querySelector('select[data-ore]').value) || 1;
      const c = r.querySelector('[data-pg]');
      if (c) { v.p = c.checked; v.imp = r.querySelector('.st-imp').value; }
    });
    function disegnaRighe() {
      q('n').value = n();
      if (!n()) { q('righe').innerHTML = '<p class="vuoto" style="padding:8px 0">Scrivi quante lezioni oppure «+ Aggiungi una lezione».</p>'; nota(); return; }
      const pg = o.pagate ? '150px' : '0px';
      let h = '<div class="st-testa" style="--pg:' + pg + '"><span>N°</span><span>Data (facoltativa)</span><span>Argomenti (facoltativi)</span><span>Ore</span><span>' + (o.pagate ? 'Pagata' : '') + '</span><span></span></div><div class="st-elenco">';
      righe.forEach((v, k) => {
        h += '<div class="st-riga" data-k="' + k + '" style="--pg:' + pg + '"><b>' + numero(k) + '</b>'
          + '<input type="date" max="' + Q.oggi + '" value="' + esc(v.d) + '" aria-label="Data della lezione ' + numero(k) + '">'
          + '<input type="text" value="' + esc(v.t) + '" placeholder="Argomenti" aria-label="Argomenti della lezione ' + numero(k) + '">'
          + '<select data-ore aria-label="Ore della lezione ' + numero(k) + '" title="Una lezione di 2 ore vale 2 lezioni">' + [1, 2, 3, 4].map((x) => '<option value="' + x + '"' + (v.o === x ? ' selected' : '') + '>' + x + ' h</option>').join('') + '</select>'
          + (o.pagate ? '<span class="st-pag"><input type="checkbox" data-pg' + (v.p ? ' checked' : '') + ' aria-label="Lezione ' + numero(k) + ' pagata">'
            + '<input class="st-imp" inputmode="decimal" value="' + esc(v.imp) + '"' + (v.p ? '' : ' disabled') + ' aria-label="Importo pagato per la lezione ' + numero(k) + '"><span>€</span></span>' : '<span></span>')
          + '<button type="button" class="st-x" data-x="' + k + '" aria-label="Togli la lezione ' + numero(k) + '" title="Togli questa lezione">×</button></div>';
      });
      q('righe').innerHTML = h + '</div>';
      nota();
    }
    // importo proposto per una lezione: prezzo a lezione × ore (18/12/2026)
    const prezzoDi = (v) => String(Math.round((prezzo() || 0) * (v.o || 1) * 100) / 100 || '').replace('.', ',');
    const nuova = () => { const v = { d: '', t: '', o: 1, p: false }; v.imp = prezzoDi(v); return v; };
    const importo = (v) => Number(String(v.imp).replace(',', '.'));
    function nota() {
      if (!o.pagate) { q('nota').textContent = o.notaGruppo || ''; return; }
      const pag = righe.filter((v) => v.p);
      const tot = pag.reduce((x, v) => x + (importo(v) || 0), 0);
      const oreDa = righe.filter((v) => !v.p).reduce((x, v) => x + (v.o || 1), 0), oreTot = righe.reduce((x, v) => x + (v.o || 1), 0);
      q('nota').textContent = n() ? testoOre(oreTot) + ' · pagate ' + (oreTot - oreDa) + (pag.length ? ' (' + euro(tot) + ')' : '')
        + (oreDa ? ' · da pagare ' + oreDa + (prezzo() ? ' (' + euro(oreDa * prezzo()) + ')' : '') : ' · in regola') : '';
    }
    q('n').addEventListener('input', () => {
      leggiDom();
      const m = Math.max(0, Math.min(200, Math.round(Number(q('n').value) || 0)));
      while (righe.length < m) righe.push(nuova());
      righe.length = m;
      disegnaRighe(); q('n').focus();
    });
    q('piu').addEventListener('click', () => { leggiDom(); righe.push(nuova()); disegnaRighe(); q('righe').querySelector('[data-k="' + (n() - 1) + '"] input[type=date]')?.focus(); });
    if (o.pagate) q('tutte').addEventListener('click', () => { leggiDom(); righe.forEach((v) => { v.p = true; if (!(importo(v) > 0)) v.imp = prezzoDi(v); }); disegnaRighe(); });
    q('righe').addEventListener('click', (e) => {
      const x = e.target.closest('[data-x]');
      if (!x) return;
      leggiDom(); righe.splice(Number(x.dataset.x), 1); disegnaRighe();
    });
    q('righe').addEventListener('change', (e) => {
      if (e.target.matches('[data-ore]')) {
        // cambiando le ore, l'importo proposto segue (se non è stato scritto a mano)
        const v = righe[Number(e.target.closest('[data-k]').dataset.k)], prima = prezzoDi(v);
        leggiDom();
        if (!v.p || v.imp === prima || !(importo(v) > 0)) v.imp = prezzoDi(v);
        disegnaRighe(); return;
      }
      if (!e.target.matches('[data-pg]')) return;
      leggiDom();
      const v = righe[Number(e.target.closest('[data-k]').dataset.k)];
      if (v.p && !(importo(v) > 0)) v.imp = prezzoDi(v);
      disegnaRighe();
    });
    q('righe').addEventListener('input', (e) => { if (e.target.classList.contains('st-imp')) { leggiDom(); nota(); } });
    if (o.campoPrezzo) o.campoPrezzo.addEventListener('input', () => { leggiDom(); righe.forEach((v) => { if (!v.p) v.imp = prezzoDi(v); }); disegnaRighe(); });
    disegnaRighe();
    return {
      n,
      leggi() {
        leggiDom();
        return { date: righe.map((v) => v.d), contenuti: righe.map((v) => v.t.trim()), ore: righe.map((v) => v.o || 1),
          ...(o.pagate ? { pagate: righe.map((v) => (v.p ? (importo(v) > 0 ? importo(v) : ((prezzo() || o.prezzoStandard || 0) * (v.o || 1)) || null) : null)) } : {}) };
      },
      // ogni lezione con la sua data: passata e diversa dalle altre; importo valido per le lezioni pagate
      errore() {
        leggiDom();
        const viste = new Set();
        for (let k = 0; k < righe.length; k++) {
          const v = righe[k];
          if (!v.d) continue; // senza data: la lezione va prima di quelle già registrate (18/12/2026, richiesta di Carmine)
          if (v.d >= Q.oggi) return 'La data della lezione ' + numero(k) + ' deve essere un giorno passato.';
          if (viste.has(v.d)) return 'Le lezioni ' + numero(righe.findIndex((x) => x.d === v.d)) + ' e ' + numero(k) + ' hanno la stessa data.';
          viste.add(v.d);
        }
        return '';
      },
    };
  }
  // Ore pagate in anticipo (20/12/2026, Carmine: «mi paga fuori dal sito 10 ore: 6 fatte e 4 da fare»): le ore già pagate che
  // restano da fare. Si salvano come pagamento senza lezione: a ogni lezione nuova ne scala una e la lezione risulta saldata da sola.
  // `prezzo` = funzione che dà il prezzo a lezione; `iniziale` = ore in anticipo che lo studente ha già.
  function campoAnticipo(pre, iniziale) {
    return '<div class="ant"><label for="' + pre + 'an">Ore pagate in anticipo <small>(lezioni già pagate, ancora da fare)</small></label>'
      + '<div class="ant-r"><input id="' + pre + 'an" inputmode="numeric" value="' + (iniziale || '') + '" placeholder="0" aria-describedby="' + pre + 'an-n"><span id="' + pre + 'an-n"></span></div></div>';
  }
  function collegaAnticipo(pre, prezzo, iniziale) {
    const campo = dlg.querySelector('#' + pre + 'an'), nota = dlg.querySelector('#' + pre + 'an-n');
    const ore = () => { const t = campo.value.trim(); return t === '' ? 0 : Number(t.replace(',', '.')); };
    const valido = () => Number.isInteger(ore()) && ore() >= 0 && ore() <= 200;
    function disegnaA() {
      const n = ore();
      nota.textContent = !valido() ? 'Scrivi un numero intero di ore.'
        : n ? (prezzo() ? euro(n * prezzo()) + ' già ricevuti. ' : '') + (n === 1 ? 'La prossima ora di lezione risulterà saldata da sola.' : 'Le prossime ' + n + ' ore di lezione risulteranno saldate da sole.')
          : 'Se ha già pagato lezioni che dovete ancora fare, scrivi quante ore.';
    }
    campo.addEventListener('input', disegnaA);
    disegnaA();
    return {
      aggiorna: disegnaA,
      errore: () => (valido() ? '' : 'Le ore pagate in anticipo devono essere un numero intero.'),
      cambiato: () => valido() && ore() !== (iniziale || 0),
      // salva solo se Carmine ha cambiato il numero; risposta dell'archivio: { ok, credito, nonPagate, resto }
      salva: async (corso, studente) => (valido() && ore() !== (iniziale || 0) ? api('anticipo', { corso, studente, ore: ore() }) : { ok: true }),
    };
  }
  // Dopo il salvataggio: avvisa se le ore in anticipo hanno coperto lezioni non saldate o se resta credito di altri pagamenti.
  function avvisoAnticipo(d, chiesto) {
    if (!d || d.errore) return d && d.errore ? d.errore : '';
    if (d.resto > 0) return 'Restano ' + d.credito + ' ore in anticipo: vengono da pagamenti già registrati (carta, bonifici, «Pagato»). Per toglierle elimina quel pagamento dall’elenco dei pagamenti.';
    if (chiesto > 0 && d.credito < chiesto) return 'Le ore pagate in anticipo hanno coperto prima le lezioni non saldate: ne restano ' + d.credito + ' per le prossime lezioni.';
    return '';
  }
  // Lezioni del gruppo per uno studente («Studente che seguo già» e «Storico»). Dal 19/12/2026 (Carmine) ogni lezione ha due
  // interruttori: Visibile (è nel suo registro) e Saldata (pagata, con l'importo). In testa i due comandi generali.
  // `r` = riga dell'iscrizione già esistente (Storico); senza, tutte visibili e nessuna saldata.
  function listaPagamenti(pre, c, r) {
    const tutte = (c.recenti || []).filter((l) => !l.annullata).slice().reverse();
    const prezzo = c.prezzo;
    const pieno = (l) => String(Math.round(prezzo * oreDi(l) * 100) / 100).replace('.', ',');
    const val = {};
    for (const l of tutte) {
      const st = r && r.perLezione ? r.perLezione[l.id] : null;
      // stessa regola di contata() nell'archivio: nei gruppi la lezione del giorno di uscita non è dello studente
      const v = r ? l.giorno >= r.dal && (r.stato !== 'uscito' || !r.al || (r.tipo === 'gruppo' ? l.giorno < r.al : l.giorno <= r.al)) && !(st && st.s === 'nascosta') : true;
      val[l.id] = { v, s: v && Boolean(st) && st.s === 'pagata', imp: st && st.s === 'pagata' ? String(st.importo).replace('.', ',') : pieno(l), cop: v && Boolean(st) && st.s === 'coperta' };
    }
    const q = (x) => dlg.querySelector('#' + pre + x);
    const leggiDom = () => q('el').querySelectorAll('[data-l]').forEach((x) => { val[x.dataset.l].imp = x.querySelector('.st-imp').value; });
    const importo = (v) => Number(String(v.imp).replace(',', '.'));
    const visti = () => tutte.filter((l) => val[l.id].v);
    function disegnaL() {
      const su = q('el').scrollTop;
      q('el').innerHTML = tutte.map((l) => {
        const v = val[l.id], n = l.n || '';
        return '<div class="pl-riga due' + (v.v ? '' : ' spenta') + '" data-l="' + l.id + '"><b>' + n + '</b><small>' + giornoL(l) + '</small><span class="t">' + esc(l.contenuto || (l.storico ? 'Lezione prima dell’Aula' : '')) + (v.cop && !v.s ? ' <small>· col saldo</small>' : '') + '</span>'
          + '<span><button type="button" class="int" role="switch" data-v aria-checked="' + v.v + '" aria-label="Lezione ' + n + ' visibile"></button></span>'
          + '<span class="pl-sal"><button type="button" class="int sal" role="switch" data-s aria-checked="' + v.s + '"' + (v.v ? '' : ' disabled') + ' aria-label="Lezione ' + n + ' saldata"></button>'
          + '<input class="st-imp" inputmode="decimal" value="' + esc(v.imp) + '"' + (v.s ? '' : ' hidden') + ' aria-label="Importo pagato per la lezione ' + n + '"><span>€</span></span></div>';
      }).join('') || '<p class="vuoto" style="padding:8px 0">Nessuna lezione.</p>';
      q('el').scrollTop = su;
      const vis = visti();
      q('tv').setAttribute('aria-checked', String(tutte.length > 0 && vis.length === tutte.length));
      q('ts').setAttribute('aria-checked', String(vis.length > 0 && vis.every((l) => val[l.id].s)));
      q('ts').disabled = !vis.length;
      notaL();
    }
    function notaL() {
      const vis = visti(), pag = vis.filter((l) => val[l.id].s), da = vis.filter((l) => !val[l.id].s), so = (l) => l.reduce((x, y) => x + oreDi(y), 0);
      q('nota').innerHTML = 'Vede <b>' + testoOre(so(vis)) + '</b> su ' + so(tutte)
        + ' · saldate <b>' + so(pag) + '</b>' + (pag.length ? ' (' + euro(pag.reduce((x, l) => x + (importo(val[l.id]) || 0), 0)) + ')' : '')
        + ' · da saldare <b>' + so(da) + '</b>' + (da.length ? ' (' + euro(da.reduce((x, l) => x + prezzo * oreDi(l), 0)) + ')' : '');
    }
    return {
      html: '<div class="pl-testa"><span class="tutte">Tutte le lezioni</span>'
        + '<span class="pl-col">Visibile<button type="button" class="int" role="switch" id="' + pre + 'tv" aria-checked="false" aria-label="Tutte visibili"></button></span>'
        + '<span class="pl-col">Saldata<button type="button" class="int sal" role="switch" id="' + pre + 'ts" aria-checked="false" aria-label="Tutte saldate"></button></span></div>'
        + '<div class="st-elenco alta" id="' + pre + 'el"></div><p class="st-conto" id="' + pre + 'nota"></p>',
      collega() {
        q('el').addEventListener('click', (e) => {
          const b = e.target.closest('button.int'); if (!b || b.disabled) return;
          leggiDom();
          const l = tutte.find((x) => x.id === b.closest('[data-l]').dataset.l), v = val[l.id];
          if (b.hasAttribute('data-v')) { v.v = !v.v; if (!v.v) v.s = false; } else { v.s = !v.s; if (v.s && !(importo(v) > 0)) v.imp = pieno(l); }
          disegnaL();
          const dopo = q('el').querySelector('[data-l="' + l.id + '"] ' + (b.hasAttribute('data-v') ? '[data-v]' : '[data-s]')); if (dopo) dopo.focus();
        });
        q('el').addEventListener('input', (e) => { if (e.target.classList.contains('st-imp')) { leggiDom(); notaL(); } });
        // comandi generali: accesi mettono tutte le lezioni visibili (o saldate tutte quelle visibili), spenti le spengono
        q('tv').onclick = () => { leggiDom(); const su = visti().length !== tutte.length; tutte.forEach((l) => { val[l.id].v = su; if (!su) val[l.id].s = false; }); disegnaL(); };
        q('ts').onclick = () => { leggiDom(); const vis = visti(), su = !vis.every((l) => val[l.id].s); vis.forEach((l) => { val[l.id].s = su; if (su && !(importo(val[l.id]) > 0)) val[l.id].imp = pieno(l); }); disegnaL(); };
        disegnaL();
      },
      errore() { leggiDom(); const x = visti().find((l) => val[l.id].s && !(importo(val[l.id]) > 0)); return x ? 'Scrivi quanto è stata pagata la lezione ' + x.n + '.' : ''; },
      lezioni() { leggiDom(); return tutte.map((l) => ({ lezione: l.id, visibile: val[l.id].v, importo: val[l.id].v && val[l.id].s ? importo(val[l.id]) : null })); },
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
  // ---------- Visore di video e PDF dentro il pannello (22/12/2026, richiesta di Carmine) ----------
  // PDF: anteprima di Drive (il PDF ha il link aperto). Video: resta privato su Drive e passa dal sito
  // (/admin/aula/video/<lezione>, solo con la sessione della dashboard); se da lì non si legge, il visore ripiega
  // sul lettore di Drive, che funziona nel browser dove Carmine è entrato con il suo account Google.
  const visore = $('#visore');
  const drv = (f, modo) => 'https://drive.google.com/file/d/' + encodeURIComponent(f) + '/' + (modo || 'view');
  let VS = null; // { titolo, sotto, video: { file, src } | null, pdf: file | null, parte: 'video' | 'pdf' }
  function disegnaVisore() {
    const v = VS, parte = v.parte, file = parte === 'video' ? v.video.file : v.pdf;
    visore.innerHTML = '<div class="vs-testa"><div class="vs-tit"><b>' + esc(v.titolo) + '</b><small>' + esc(v.sotto) + '</small></div>'
      + (v.video && v.pdf ? '<div class="vs-seg" role="group" aria-label="Video o PDF">' + ['video', 'pdf'].map((k) => '<button type="button" data-act="visore-parte" data-a="' + k + '" aria-pressed="' + (parte === k) + '">' + (k === 'video' ? 'Video' : 'PDF') + '</button>').join('') + '</div>' : '')
      + '<a class="tasto chiaro p" target="_blank" rel="noopener" href="' + drv(file) + '">Apri su Drive</a>'
      + '<button type="button" class="ico" data-act="chiudi-visore" aria-label="Chiudi" title="Chiudi">' + ICO.chiudi + '</button></div>'
      + '<div class="vs-corpo ' + parte + '"></div>';
    const corpo = visore.querySelector('.vs-corpo');
    if (parte === 'pdf') { corpo.innerHTML = '<iframe title="PDF della lezione" src="' + drv(file, 'preview') + '"></iframe>'; return; }
    corpo.innerHTML = '<p class="vs-att">Carico il video…</p><video controls playsinline preload="metadata" src="' + esc(v.video.src) + '"></video>';
    const el = corpo.querySelector('video');
    el.addEventListener('loadedmetadata', () => { const a = corpo.querySelector('.vs-att'); if (a) a.remove(); });
    el.addEventListener('error', () => {
      if (VS !== v || v.parte !== 'video') return;
      corpo.innerHTML = '<p class="vs-nota">Il video si apre con il lettore di Google Drive. Se non parte, premi «Apri su Drive».</p><iframe title="Video della lezione" src="' + drv(file, 'preview') + '" allow="autoplay; fullscreen" allowfullscreen></iframe>';
    }, { once: true });
  }
  function apriVisore(v) { VS = v; disegnaVisore(); if (!visore.open) visore.showModal(); }
  visore.addEventListener('close', () => { VS = null; visore.innerHTML = ''; }); // toglie anche il video, che così si ferma
  visore.addEventListener('click', (e) => { if (e.target === visore) visore.close(); });

  // ---------- PDF delle lezioni trascinati nel pannello (18/12/2026, richiesta di Carmine; i video restano con il link di Drive) ----------
  async function caricaPdf(lezione, file) {
    if (!file) return { errore: 'Nessun file.' };
    if (!/pdf$/i.test(file.type || '') && !/\.pdf$/i.test(file.name || '')) return { errore: 'Il file non è un PDF.' };
    if (file.size > 60 * 1024 * 1024) return { errore: 'Il PDF supera i 60 MB.' };
    const r = await fetch('/admin/aula/api/pdf-carica?lezione=' + encodeURIComponent(lezione) + '&nome=' + encodeURIComponent(file.name || ''), { method: 'POST', headers: { 'content-type': 'application/pdf' }, body: file });
    const d = await r.json().catch(() => ({}));
    if (!r.ok && !d.errore) d.errore = 'Errore ' + r.status;
    return d;
  }
  const filePdf = (e) => [...((e.dataTransfer && e.dataTransfer.files) || [])].find((f) => /pdf$/i.test(f.type || '') || /\.pdf$/i.test(f.name || '')) || (e.dataTransfer && e.dataTransfer.files[0]);
  const conFile = (e) => [...((e.dataTransfer && e.dataTransfer.types) || [])].includes('Files');
  // Zona della finestra «Modifica»: mostra il PDF attuale (Apri, Togli) e accetta un file trascinato o scelto.
  function zonaPdf(zona, scegli, campo, lezione) {
    const disegna = (stato) => {
      const ha = campo.value;
      zona.classList.toggle('ha', Boolean(ha));
      zona.innerHTML = stato ? '<span class="pz-t">' + stato + '</span>'
        : ha ? '<span class="pz-ok">PDF caricato</span><a href="' + esc(ha) + '" target="_blank" rel="noopener">Apri</a><button type="button" class="st-link" data-pz="cambia">Sostituisci</button><button type="button" class="st-link" data-pz="togli">Togli</button>'
          : '<span class="pz-t"><b>Trascina qui il PDF</b> della lezione oppure <button type="button" class="st-link" data-pz="cambia">scegli il file</button></span>';
    };
    async function invia(file) {
      if (!file) return;
      disegna('Carico «' + esc(file.name || 'PDF') + '» su Drive…');
      const d = await caricaPdf(lezione, file);
      if (d.errore) { disegna(); zona.insertAdjacentHTML('beforeend', '<span class="pz-err">' + esc(d.errore) + '</span>'); return; }
      campo.value = d.link; disegna();
      carica(); // il registro si aggiorna subito: il PDF è già collegato alla lezione, anche senza «Salva»
    }
    zona.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pz]');
      if (b && b.dataset.pz === 'togli') { campo.value = ''; disegna(); return; }
      if ((b && b.dataset.pz === 'cambia') || (!b && !e.target.closest('a') && !campo.value)) scegli.click();
    });
    zona.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === zona) { e.preventDefault(); scegli.click(); } });
    scegli.addEventListener('change', () => { invia(scegli.files[0]); scegli.value = ''; });
    zona.addEventListener('dragover', (e) => { if (!conFile(e)) return; e.preventDefault(); e.stopPropagation(); zona.classList.add('sopra'); });
    zona.addEventListener('dragleave', () => zona.classList.remove('sopra'));
    zona.addEventListener('drop', (e) => { if (!conFile(e)) return; e.preventDefault(); e.stopPropagation(); zona.classList.remove('sopra'); invia(filePdf(e)); });
    disegna();
  }
  // Riga di una lezione (linguetta «Lezioni» dei gruppi): il PDF trascinato sopra la riga va a quella lezione.
  document.addEventListener('dragover', (e) => {
    if (!conFile(e)) return;
    e.preventDefault(); // un file lasciato fuori dalle zone non deve aprirsi al posto del pannello
    document.querySelectorAll('.riga.sopra').forEach((r) => r.classList.remove('sopra'));
    const r = !dlg.open && e.target.closest && e.target.closest('[data-drop-lez]');
    if (r) r.classList.add('sopra');
    e.dataTransfer.dropEffect = r ? 'copy' : 'none';
  });
  document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) document.querySelectorAll('.riga.sopra').forEach((r) => r.classList.remove('sopra')); });
  document.addEventListener('drop', async (e) => {
    if (!conFile(e)) return;
    e.preventDefault();
    document.querySelectorAll('.riga.sopra').forEach((r) => r.classList.remove('sopra'));
    const r = !dlg.open && e.target.closest && e.target.closest('[data-drop-lez]');
    if (!r) return;
    const file = filePdf(e);
    r.classList.add('carica');
    const d = await caricaPdf(r.dataset.dropLez, file);
    r.classList.remove('carica');
    if (d.errore) { alert(d.errore); return; }
    carica();
  });


  // ---------- Orario: spostare una lezione (25/12/2026, richiesta di Carmine) ----------
  // Una lezione prenotata da uno studente si trascina su un'altra ora (mouse; con il dito dopo una pressione lunga) oppure si sposta
  // dal tasto «Sposta» della sua finestra. La lezione resta fissata nella nuova ora; lo studente conferma o rifiuta dal suo account
  // e fino alla risposta l'ora di prima resta tenuta per lui.
  const posabile = (s, id) => !s.passata && (s.t === 'libera' || s.t === 'chiusa' || s.t === 'fuori' || (s.t === 'tenuta' && s.d.id === id));
  function chiediSposta(id, k) {
    const x = Q.orario.prenotate.find((p) => p.id === id);
    if (!x || k === x.k) return;
    const ritira = x.prima === k, da = ritira ? x.k : (x.prima || x.k), dove = slotOr(k.slice(0, 10), Number(k.slice(11)));
    mostra('<h2>' + (ritira ? 'Rimetti la lezione dov’era' : 'Sposta la lezione') + '</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(x.nome + ' ' + x.cognome) + (x.materia ? ' · ' + esc(x.materia) : '') + '</p>'
      + '<div class="blocco" style="margin-top:12px"><div class="kv"><span>Da</span><span>' + oraLunga(da) + '</span></div><div class="kv"><span>A</span><span><b>' + oraLunga(k) + '</b></span></div></div>'
      + '<p style="font-size:12.5px;color:#475569;line-height:1.5;margin:10px 0 0">' + (ritira ? 'La proposta di spostamento viene ritirata. Lo studente riceve un’email.'
        : 'La lezione resta fissata nella nuova ora. Lo studente riceve un’email e dal suo account conferma o rifiuta. Fino alla risposta l’ora di prima resta tenuta per lui: se conferma torna libera, se rifiuta la lezione torna lì.'
          + (dove.t === 'chiusa' ? ' L’ora scelta è fra quelle tolte da te.' : dove.t === 'fuori' ? ' L’ora scelta è fuori dall’orario base.' : '')) + '</p>'
      + '<p id="os-e" class="errore"></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="tasto" id="os-ok">' + (ritira ? 'Rimetti dov’era' : 'Sposta e chiedi conferma') + '</button>' + chiudiDlg + '</div>');
    dlg.querySelector('#os-ok').onclick = async (e) => {
      e.target.disabled = true;
      const d = await api('orario-sposta', { id, k });
      if (d.errore) { dlg.querySelector('#os-e').textContent = d.errore; e.target.disabled = false; return; }
      dlg.close(); carica();
    };
  }
  // Senza trascinare (telefono, oppure un'altra settimana): giorno e ora da due menu.
  function scegliOraSposta(id) {
    const x = Q.orario.prenotate.find((p) => p.id === id);
    if (!x) return;
    const lun = gPiu(Q.oggi, -((gSett(Q.oggi) + 6) % 7)), giorni = [];
    for (let i = 0; i < 7 * Math.max(1, Q.orario.regole.settimane); i++) {
      const g = gPiu(lun, i), ore = [];
      if (g < Q.oggi) continue;
      for (let hh = 7; hh <= 21; hh++) if (posabile(slotOr(g, hh), id)) ore.push(hh);
      if (ore.length) giorni.push({ g, ore });
    }
    if (!giorni.length) { alert('Nelle prossime settimane non ci sono ore in cui spostarla.'); return; }
    const stesso = giorni.find((d) => d.g === x.k.slice(0, 10)) || giorni[0];
    const menuOre = (d) => d.ore.map((hh) => { const s = slotOr(d.g, hh); return '<option value="' + hh + '">' + oraT(hh) + '–' + oraT(hh + 1) + (s.t === 'tenuta' ? ' · ora di prima' : s.t === 'chiusa' ? ' · tolta da te' : s.t === 'fuori' ? ' · fuori orario' : '') + '</option>'; }).join('');
    mostra('<h2>Sposta la lezione</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(x.nome + ' ' + x.cognome) + ' · adesso ' + oraLunga(x.k) + '</p>'
      + '<div class="griglia2"><div><label for="sp-g">Giorno</label><select id="sp-g">' + giorni.map((d) => '<option value="' + d.g + '"' + (d === stesso ? ' selected' : '') + '>' + gLungo(d.g) + '</option>').join('') + '</select></div>'
      + '<div><label for="sp-h">Ora</label><select id="sp-h">' + menuOre(stesso) + '</select></div></div>'
      + '<div style="display:flex;gap:8px;margin-top:14px"><button class="tasto" id="sp-ok">Continua</button>' + chiudiDlg + '</div>');
    const sg = dlg.querySelector('#sp-g'), sh = dlg.querySelector('#sp-h');
    sg.onchange = () => { sh.innerHTML = menuOre(giorni.find((d) => d.g === sg.value)); };
    dlg.querySelector('#sp-ok').onclick = () => chiediSposta(id, kOra(sg.value, Number(sh.value)));
  }
  // Trascinamento con il puntatore (mouse, penna, dito). TR = lezione presa; attivo = il trascinamento è cominciato.
  let TR = null;
  const posaSotto = (x, y) => { const e = document.elementFromPoint(x, y), c = e && e.closest('[data-posa]'); return c && (!c.dataset.solo || c.dataset.solo === TR.id) ? c : null; };
  function muoviTr(x, y) {
    TR.fant.style.left = (x - TR.dx) + 'px'; TR.fant.style.top = (y - TR.dy) + 'px';
    const c = posaSotto(x, y);
    if (c === TR.sopra) return;
    if (TR.sopra) TR.sopra.classList.remove('or-sopra');
    if (c) c.classList.add('or-sopra');
    TR.sopra = c;
  }
  function avviaTr() {
    const r = TR.el.getBoundingClientRect(), f = TR.el.cloneNode(true);
    TR.attivo = true; TR.dx = TR.x - r.left; TR.dy = TR.y - r.top;
    for (const a of ['data-act', 'data-drag', 'title']) f.removeAttribute(a);
    f.classList.add('or-fant'); f.style.width = r.width + 'px'; f.style.height = r.height + 'px';
    document.body.appendChild(f); TR.fant = f;
    TR.el.classList.add('or-orig'); document.body.classList.add('or-trascina');
    muoviTr(TR.x, TR.y);
  }
  function fineTr() {
    clearTimeout(TR.timer);
    if (TR.fant) TR.fant.remove();
    if (TR.sopra) TR.sopra.classList.remove('or-sopra');
    TR.el.classList.remove('or-orig'); document.body.classList.remove('or-trascina');
    TR = null;
  }
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest && e.target.closest('[data-drag]');
    if (!el || e.button > 0 || dlg.open || TR) return;
    TR = { id: el.dataset.drag, el, x: e.clientX, y: e.clientY, pid: e.pointerId, attivo: false, tocco: e.pointerType === 'touch', sopra: null };
    // con il dito il trascinamento parte dopo una pressione lunga, così uno scorrimento della pagina resta uno scorrimento
    if (TR.tocco) TR.timer = setTimeout(() => { if (TR && !TR.attivo) avviaTr(); }, 380);
  });
  document.addEventListener('pointermove', (e) => {
    if (!TR || e.pointerId !== TR.pid) return;
    if (!TR.attivo) {
      if (Math.hypot(e.clientX - TR.x, e.clientY - TR.y) < 7) return;
      if (TR.tocco) { fineTr(); return; }
      avviaTr();
    }
    muoviTr(e.clientX, e.clientY);
  });
  document.addEventListener('touchmove', (e) => { if (TR && TR.attivo) e.preventDefault(); }, { passive: false });
  const lasciaTr = (e) => {
    if (!TR || e.pointerId !== TR.pid) return;
    const attivo = TR.attivo, id = TR.id, c = attivo && e.type === 'pointerup' ? posaSotto(e.clientX, e.clientY) : null, k = c ? c.dataset.posa : '';
    fineTr();
    if (!attivo) return;
    S.orTr = Date.now(); // il clic che segue il rilascio non deve aprire la finestra della lezione
    if (k) setTimeout(() => chiediSposta(id, k), 0); // dopo il clic del rilascio
  };
  document.addEventListener('pointerup', lasciaTr);
  document.addEventListener('pointercancel', lasciaTr);

  const AZIONI = {
    sollecita: (ambito) => apriSoll(vociSoll(righeAmbito(ambito))),
    'sollecita-uno': (studente, corso) => apriSoll(vociSoll(Q.righe.filter((r) => r.studente === studente && (!corso || r.corso === corso))), true),
    // ----- Orario prenotabile (22/12/2026) -----
    'or-sett': (n) => { S.orSett = Number(n) ? S.orSett + Number(n) : 0; S.orGiorno = ''; disegna(); },
    'or-modo': (m) => { S.orModo = m; disegna(); },
    'or-giorno-vedi': (g) => { S.orGiorno = g; disegna(); },
    'or-slot': async (k, stato, _, __, b) => {
      b.disabled = true;
      const d = await api('orario-slot', { k, stato });
      if (d.errore) { alert(d.errore); b.disabled = false; return; }
      carica();
    },
    'or-giorno': async (g, chiudi) => {
      const d = await api('orario-giorno', { g, chiudi: chiudi === '1' });
      if (d.errore) { alert(d.errore); return; }
      carica();
    },
    'or-pren': (id) => {
      const x = Q.orario.prenotate.find((p) => p.id === id);
      if (!x) return;
      const g = x.k.slice(0, 10), hh = Number(x.k.slice(11)), passata = x.k <= Q.orario.adesso;
      mostra('<h2>' + esc(x.nome + ' ' + x.cognome) + '</h2><p style="margin:0;font-size:13px;color:#64748b">Lezione individuale' + (x.materia ? ' · ' + esc(x.materia) : '') + '</p>'
        + '<div class="blocco" style="margin-top:12px"><div class="kv"><span>Quando</span><span><b>' + gLungo(g) + ', ' + oraT(hh) + '–' + oraT(hh + 1) + '</b></span></div>'
        + '<div class="kv"><span>' + (x.da === 'docente' || x.da === 'fisso' ? 'Inserita' : 'Prenotata') + '</span><span>' + (x.da === 'gm' ? 'da un account GM, per prova' : x.da === 'docente' ? 'da te, a mano' : x.da === 'fisso' ? 'da te, ogni settimana' : 'dallo studente, dal suo account') + (x.creato ? ' · ' + esc(quando(x.creato)) : '') + '</span></div>'
        + '<div class="kv"><span>Pagamento</span><span>nessuno alla prenotazione</span></div>'
        + (x.prima ? '<div class="kv"><span>Spostata da te</span><span>era ' + oraLunga(x.prima) + (x.spostataIl ? ' · ' + esc(quando(x.spostataIl)) : '') + '</span></div>'
          + '<div class="kv"><span>Risposta</span><span><b>lo studente non ha ancora risposto</b></span></div>' : '') + '</div>'
        + '<p style="font-size:12px;color:#64748b;margin:10px 0 0">' + (x.prima ? 'Se conferma, l’ora di prima torna libera. Se rifiuta, la lezione torna nell’ora di prima. Senza risposta la lezione in questa ora non si conta da sola: si conta se la fate davvero.'
          : x.nonConfermata ? 'Lo studente non ha risposto alla proposta di spostamento: questa ora non si è contata da sola.'
            : x.studente ? 'Se non viene disdetta, quando comincia si conta come lezione fatta e si salda nell’Aula come sempre.' : 'È una prova: occupa l’ora, ma non conta lezioni.') + '</p>'
        + '<p id="op-e" class="errore"></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' + (x.studente ? '<button class="tasto" id="op-s">Apri la scheda</button>' : '')
        + (passata ? '' : '<button class="tasto chiaro" id="op-m">Sposta</button>')
        + (!passata && x.prima && x.prima > Q.orario.adesso ? '<button class="tasto chiaro" id="op-r">Rimetti dov’era</button>' : '')
        + (passata ? '' : '<button class="tasto elimina" id="op-x">Annulla la prenotazione</button>')
        + (!passata && x.ripete ? '<button class="tasto elimina" id="op-f">Togli da ogni settimana</button>' : '') + chiudiDlg + '</div>');
      const bf = dlg.querySelector('#op-f');
      if (bf) bf.onclick = async () => {
        if (bf.dataset.sicuro !== '1') { bf.dataset.sicuro = '1'; bf.className = 'tasto elimina-pieno'; bf.textContent = 'Confermi? Si annullano questa lezione e quelle delle settimane dopo; lo studente riceve un’email'; return; }
        bf.disabled = true;
        const d = await api('orario-fisso-togli', { id: x.fisso, g, tutte: true });
        if (d.errore) { dlg.querySelector('#op-e').textContent = d.errore; bf.disabled = false; return; }
        dlg.close(); carica();
      };
      if (x.studente) dlg.querySelector('#op-s').onclick = () => { dlg.close(); S.studente = x.studente; disegna(); };
      const bm = dlg.querySelector('#op-m'), br = dlg.querySelector('#op-r');
      if (bm) bm.onclick = () => scegliOraSposta(id);
      if (br) br.onclick = () => chiediSposta(id, x.prima);
      const bx = dlg.querySelector('#op-x');
      if (bx) bx.onclick = async () => {
        if (bx.dataset.sicuro !== '1') { bx.dataset.sicuro = '1'; bx.className = 'tasto elimina-pieno'; bx.textContent = 'Confermi? L’ora torna libera e lo studente riceve un’email'; return; }
        bx.disabled = true;
        const d = await api('orario-disdici', { id });
        if (d.errore) { dlg.querySelector('#op-e').textContent = d.errore; bx.disabled = false; return; }
        dlg.close(); carica();
      };
    },
    // ----- Inserimento a mano (26/12/2026) -----
    'or-aggiungi': () => {
      const O = Q.orario, stud = individuali().filter((r) => r.stato !== 'uscito').sort((a, b) => (a.nome + ' ' + a.cognome).localeCompare(b.nome + ' ' + b.cognome, 'it'));
      const gru = gruppi(); // prima i gruppi in corso, poi quelli chiusi (si riaprono da soli alla prossima lezione)
      const lun = gPiu(Q.oggi, -((gSett(Q.oggi) + 6) % 7)), giorni = [];
      for (let i = 0; i < 7 * Math.max(1, O.regole.settimane); i++) { const g = gPiu(lun, i); if (g >= Q.oggi) giorni.push(g); }
      let tipo = stud.length ? 'individuale' : 'gruppo';
      const libera = (s) => !s.passata && s.t !== 'prenotata' && s.t !== 'tenuta' && s.t !== 'pagamento' && s.t !== 'attesa' && s.t !== 'gruppo' && s.t !== 'fissa';
      const menuOre = (g) => { let h = ''; for (let hh = 7; hh <= 21; hh++) { const s = slotOr(g, hh), ok = libera(s);
        h += '<option value="' + hh + '"' + (ok ? '' : ' disabled') + '>' + oraT(hh) + (s.passata ? ' · passata' : !ok ? ' · occupata' : s.t === 'impegno' ? ' · impegno su Google Calendar' : s.t === 'chiusa' ? ' · tolta da te' : s.t === 'fuori' ? ' · fuori orario' : '') + '</option>'; } return h; };
      const primaOra = (g) => { for (let hh = 7; hh <= 21; hh++) { const s = slotOr(g, hh); if (libera(s) && s.t === 'libera') return hh; } for (let hh = 7; hh <= 21; hh++) if (libera(slotOr(g, hh))) return hh; return 15; };
      const g0 = giorni.includes(S.orGiorno) ? S.orGiorno : (giorni.find((g) => g >= lun && g < gPiu(lun, 7 * (S.orSett + 1)) && g >= gPiu(lun, 7 * S.orSett)) || giorni[0]);
      const NOTE = { individuale: 'Vale come una prenotazione: lo studente riceve un’email, la vede nel suo account e può disdirla. Se non viene disdetta, quando comincia si conta come lezione fatta.',
        gruppo: 'La vedi solo tu nell’Aula. In quell’ora gli studenti individuali e il sito non possono prenotare. La lezione del gruppo si conta come sempre, con la tua entrata in Meet.' };
      const menuChi = () => (tipo === 'gruppo' ? gru.map((c) => '<option value="' + c.id + '">' + esc(c.nome + (c.materia && c.materia !== c.nome ? ' · ' + c.materia : '') + (c.stato === 'chiuso' ? ' · chiuso' : '')) + '</option>')
        : stud.map((r) => '<option value="' + r.corso + '" data-s="' + r.studente + '">' + esc(r.nome + ' ' + r.cognome + (corsoDi(r.corso)?.materia ? ' · ' + corsoDi(r.corso).materia : '')) + '</option>')).join('');
      mostra('<h2>Aggiungi una lezione</h2><div class="segm" role="group" aria-label="Tipo di lezione" style="margin-top:10px;display:inline-flex"><button type="button" id="ag-ti">Lezione individuale</button><button type="button" id="ag-tg">Gruppo</button></div>'
        + '<label for="ag-chi" id="ag-chi-l"></label><select id="ag-chi"></select>'
        + '<div class="griglia2"><div><label for="ag-g">Giorno</label><select id="ag-g">' + giorni.map((g) => '<option value="' + g + '"' + (g === g0 ? ' selected' : '') + '>' + gLungo(g) + '</option>').join('') + '</select></div>'
        + '<div><label for="ag-h">Ora di inizio</label><select id="ag-h"></select></div>'
        + '<div><label for="ag-o">Durata</label><select id="ag-o"><option value="1">1 ora</option><option value="2">2 ore</option><option value="3">3 ore</option></select></div>'
        + '<div><label for="ag-r">Ripetizione</label><select id="ag-r"><option value="0">Solo questo giorno</option><option value="1">Ogni settimana</option></select></div></div>'
        + '<p id="ag-n" style="font-size:12.5px;color:#475569;line-height:1.5;margin:12px 0 0"></p><p id="ag-e" class="errore"></p>'
        + '<div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="ag-ok">Aggiungi</button>' + chiudiDlg + '</div>');
      const q = (id) => dlg.querySelector('#ag-' + id);
      const ore = () => { const v = q('h').value; q('h').innerHTML = menuOre(q('g').value); const o = [...q('h').options].find((x) => x.value === v && !x.disabled); q('h').value = o ? v : String(primaOra(q('g').value)); };
      const cambia = (t) => {
        tipo = t; q('ti').className = t === 'individuale' ? 'sel' : ''; q('tg').className = t === 'gruppo' ? 'sel' : '';
        q('chi-l').textContent = t === 'gruppo' ? 'Gruppo' : 'Studente'; q('chi').innerHTML = menuChi(); q('n').textContent = NOTE[t];
        const vuoto = !(t === 'gruppo' ? gru : stud).length;
        q('e').textContent = vuoto ? (t === 'gruppo' ? 'Non ci sono gruppi: creane uno da «Gruppi».' : 'Non ci sono studenti individuali attivi.') : '';
        q('ok').disabled = vuoto;
      };
      q('ti').onclick = () => cambia('individuale'); q('tg').onclick = () => cambia('gruppo'); q('g').onchange = ore;
      ore(); cambia(tipo);
      q('ok').onclick = async (e) => {
        const sel = q('chi').selectedOptions[0];
        if (!sel) return;
        e.target.disabled = true; q('e').textContent = '';
        const d = await api('orario-aggiungi', { tipo, corso: sel.value, studente: sel.dataset.s || '', g: q('g').value, h: Number(q('h').value), ore: Number(q('o').value), ripete: q('r').value === '1' });
        if (d.errore) { q('e').textContent = d.errore; e.target.disabled = false; return; }
        const altre = [...(d.conflitti || []), ...(d.saltate || [])];
        if (!altre.length) { dlg.close(); carica(); return; }
        // nelle settimane dopo l'ora è già di un'altra lezione: quella lezione resta, qui si dice dove
        mostra('<h2>Aggiunta</h2><p style="font-size:14px;line-height:1.5;margin:8px 0 0">' + (tipo === 'gruppo' ? 'In queste ore c’è già un’altra lezione, che resta al suo posto:' : 'In queste ore c’è già un’altra lezione: lì la lezione fissa non è stata messa.') + '</p>'
          + '<div class="blocco" style="margin-top:10px">' + altre.map((k) => '<div class="kv"><span>' + oraLunga(k) + '</span><span></span></div>').join('') + '</div><div style="margin-top:14px"><button class="tasto" data-act="chiudi-dlg">Chiudi</button></div>');
        carica();
      };
    },
    'or-gruppo': (id, k) => {
      const x = (Q.orario.gruppi || []).find((p) => p.id === id && p.k === k);
      if (!x) return;
      const g = x.inizio.slice(0, 10), h0 = Number(x.inizio.slice(11)), passata = k <= Q.orario.adesso;
      mostra('<h2>' + esc(x.nome) + '</h2><p style="margin:0;font-size:13px;color:#64748b">Lezione di gruppo' + (x.materia && x.materia !== x.nome ? ' · ' + esc(x.materia) : '') + '</p>'
        + '<div class="blocco" style="margin-top:12px"><div class="kv"><span>Quando</span><span><b>' + gLungo(g) + ', ' + oraT(h0) + '–' + oraT(h0 + x.ore) + '</b></span></div>'
        + '<div class="kv"><span>Ripetizione</span><span>' + (x.ripete ? 'ogni settimana' : 'solo questo giorno') + '</span></div>'
        + '<div class="kv"><span>Inserita</span><span>da te, a mano</span></div></div>'
        + '<p style="font-size:12px;color:#64748b;margin:10px 0 0">La vedi solo tu. In quest’ora gli studenti individuali e il sito non possono prenotare. La lezione si conta con la tua entrata in Meet.</p>'
        + '<p id="og-e" class="errore"></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="tasto" id="og-a">Apri il gruppo</button>'
        + (passata ? '' : x.ripete ? '<button class="tasto elimina" id="og-1">Togli solo questo giorno</button><button class="tasto elimina" id="og-t">Togli da ogni settimana</button>' : '<button class="tasto elimina" id="og-1">Togli</button>') + chiudiDlg + '</div>');
      dlg.querySelector('#og-a').onclick = () => { dlg.close(); vai('gruppi', x.corso); };
      const togli = (b, tutte) => { if (b) b.onclick = async () => {
        b.disabled = true;
        const d = await api('orario-fisso-togli', { id, g, tutte });
        if (d.errore) { dlg.querySelector('#og-e').textContent = d.errore; b.disabled = false; return; }
        dlg.close(); carica();
      }; };
      togli(dlg.querySelector('#og-1'), false); togli(dlg.querySelector('#og-t'), true);
    },
    'or-pag': (id) => {
      const x = Q.orario.pagate.find((p) => p.id === id);
      if (!x) return;
      const g = x.k.slice(0, 10), hh = Number(x.k.slice(11));
      mostra('<h2>' + esc(x.nome + (x.cognome ? ' ' + x.cognome : '')) + '</h2><p style="margin:0;font-size:13px;color:#64748b">Lezione prenotata dal sito' + (x.materia ? ' · ' + esc(x.materia) : '') + '</p>'
        + '<div class="blocco" style="margin-top:12px"><div class="kv"><span>Quando</span><span><b>' + gLungo(g) + ', ' + oraT(hh) + '–' + oraT(hh + 1) + '</b></span></div>'
        + '<div class="kv"><span>Pagamento</span><span>' + (x.attesa ? 'sta pagando adesso: l’ora resta bloccata finché non paga o rinuncia' : euro(x.importo || Q.orario.sito.prezzo) + ' con carta, già incassati') + '</span></div></div>'
        + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><a class="tasto" href="/admin/lezioni">Apri in «Lezioni a pagamento»</a>' + chiudiDlg + '</div>');
    },
    'or-base': () => {
      const O = Q.orario, base = {}, ordine = [1, 2, 3, 4, 5, 6, 0], ore = [];
      for (let gs = 0; gs < 7; gs++) base[gs] = new Set(O.base[gs] || []);
      for (let hh = 8; hh <= 21; hh++) ore.push(hh);
      const griglia = () => '<div class="ob-g"><span></span>' + ordine.map((gs) => '<span>' + GS_BREVI[gs] + '</span>').join('')
        + ore.map((hh) => '<span class="ob-h">' + oraT(hh) + '</span>' + ordine.map((gs) => '<button type="button" data-gs="' + gs + '" data-h="' + hh + '" aria-pressed="' + base[gs].has(hh) + '"'
          + (O.sito.giorni.includes(gs) && O.sito.ore.includes(hh) ? ' class="sito"' : '') + ' aria-label="' + GS_LUNGHI[gs] + ' ' + oraT(hh) + '"></button>').join('')).join('') + '</div>';
      mostra('<h2>Orario base e regole</h2><p style="margin:0;font-size:13px;color:#64748b;line-height:1.5">Le ore in blu sono quelle che i tuoi studenti individuali trovano prenotabili ogni settimana, senza pagamento. Un tocco le accende o le spegne. '
        + 'Il bordo verde segna le ore offerte a pagamento sul sito. Un’ora prenotata e non disdetta si conta come lezione fatta quando comincia.</p><div id="ob-g">' + griglia() + '</div>'
        + '<div class="griglia2"><div><label for="ob-a">Chi può prenotare senza pagare</label><select id="ob-a"><option value="gm">Solo gli account GM (prova)</option><option value="tutti">Tutti gli studenti con un corso individuale</option><option value="spento">Nessuno</option></select></div>'
        + '<div><label for="ob-s">Settimane prenotabili in avanti</label><input id="ob-s" inputmode="numeric" value="' + O.regole.settimane + '"></div>'
        + '<div><label for="ob-p">Preavviso per prenotare, in ore (0 = fino all’inizio)</label><input id="ob-p" inputmode="numeric" value="' + O.regole.preavviso + '"></div>'
        + '<div><label for="ob-d">Disdetta fino a, ore prima (0 = fino all’inizio)</label><input id="ob-d" inputmode="numeric" value="' + O.regole.disdetta + '"></div></div>'
        + '<p id="ob-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="ob-ok">Salva</button>' + chiudiDlg + '</div>', true);
      dlg.querySelector('#ob-a').value = O.aperto;
      dlg.querySelector('#ob-g').onclick = (e) => {
        const b = e.target.closest('button[data-h]');
        if (!b) return;
        const gs = Number(b.dataset.gs), hh = Number(b.dataset.h);
        if (base[gs].has(hh)) base[gs].delete(hh); else base[gs].add(hh);
        b.setAttribute('aria-pressed', String(base[gs].has(hh)));
      };
      dlg.querySelector('#ob-ok').onclick = async (e) => {
        const num = (id) => Math.round(Number(dlg.querySelector(id).value.replace(',', '.')));
        const regole = { settimane: num('#ob-s'), preavviso: num('#ob-p'), disdetta: num('#ob-d') };
        if (!(regole.settimane >= 1 && regole.settimane <= 104) || !(regole.preavviso >= 0) || !(regole.disdetta >= 0)) { dlg.querySelector('#ob-e').textContent = 'Controlla i numeri: le settimane vanno da 1 a 104, le ore non possono essere negative.'; return; }
        e.target.disabled = true;
        const d = await api('orario-base', { base: Object.fromEntries(Object.entries(base).map(([gs, s]) => [gs, [...s].sort((a, b) => a - b)])), aperto: dlg.querySelector('#ob-a').value, regole });
        if (d.errore) { dlg.querySelector('#ob-e').textContent = d.errore; e.target.disabled = false; return; }
        dlg.close(); carica();
      };
    },
    prezzo: (corso) => {
      const c = corsoDi(corso);
      if (!c) return;
      const iscritti = c.iscritti.filter((i) => i.stato === 'attivo').length;
      mostra('<h2>Prezzo a lezione</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.tipo === 'gruppo' ? c.nome + ' · vale per tutti gli iscritti (' + iscritti + ')' : c.nome) + '</p>'
        + '<label for="pz">€ a lezione</label><input id="pz" inputmode="decimal" value="' + String(c.prezzo).replace('.', ',') + '">'
        + '<p style="font-size:12px;color:#64748b;margin:8px 0 0">Vale anche per le lezioni già fatte: il saldo si ricalcola subito. Le lezioni segnate come pagate una per una restano pagate con il loro importo; anche i pagamenti già registrati (carta, bonifici, «Pagato») restano con il loro importo.</p>'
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
      mostra('<h2>Lezioni fatte prima dell’Aula</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.nome) + ' · vanno prima delle lezioni già registrate e prendono i numeri dall’1 in poi.</p>'
        + campiStorico('sl', {}) + '<p id="sl-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="sl-ok">Aggiungi</button>' + chiudiDlg + '</div>', true);
      const st = collegaStorico('sl', { notaGruppo: 'Quanto ha pagato ogni studente per ogni lezione si segna nella sua scheda: «Storico», oppure l’interruttore accanto alla lezione.' });
      dlg.querySelector('#sl-ok').onclick = async (e) => {
        const err = !st.n() ? 'Aggiungi almeno una lezione.' : st.errore();
        if (err) { dlg.querySelector('#sl-e').textContent = err; return; }
        e.target.disabled = true;
        const d = await api('storico-lezioni', { corso, n: st.n(), ...st.leggi() });
        if (d.errore) { dlg.querySelector('#sl-e').textContent = d.errore; e.target.disabled = false; return; }
        dlg.close(); S.tabGruppo = 'lezioni'; carica();
      };
    },
    'gruppo-gia': (corso) => {
      const c = corsoDi(corso), tot = c.lezioniFatte;
      const lp = listaPagamenti('gp', c, null);
      mostra('<h2>Studente che seguo già</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.nome) + '</p>' + campiStudente('gg')
        + (tot ? lp.html
          : '<div class="avviso g" style="margin-top:12px">Il gruppo non ha ancora lezioni: prima aggiungi quelle fatte prima dell’Aula dalla linguetta «Lezioni».</div>')
        + campoAnticipo('gg', 0)
        + '<p id="gg-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="gg-ok">Aggiungi</button>' + chiudiDlg + '</div>', true);
      const q = (x) => dlg.querySelector('#gg-' + x);
      if (tot) lp.collega();
      const an = collegaAnticipo('gg', () => c.prezzo, 0);
      q('ok').onclick = async (e) => {
        const dati = leggiStudente('gg');
        const err = dati.nome.length < 2 || dati.cognome.length < 2 ? 'Scrivi nome e cognome.' : (tot ? lp.errore() : '') || an.errore();
        if (err) { q('e').textContent = err; return; }
        e.target.disabled = true;
        const d = await api('studente-nuovo', { corso, ...dati });
        if (d.errore) { q('e').textContent = d.errore; e.target.disabled = false; return; }
        if (tot) {
          const r = await api('studente-storico', { corso, studente: d.studente, lezioni: lp.lezioni() });
          if (r.errore) { q('e').textContent = r.errore + ' Lo studente è stato aggiunto: correggi dallo «Storico» della sua scheda.'; return; }
        }
        const ra = await an.salva(corso, d.studente);
        if (ra.errore) { q('e').textContent = ra.errore + ' Lo studente è stato aggiunto: correggi dallo «Storico» della sua scheda.'; return; }
        await carica(); S.studente = d.studente; disegna();
        linkPersonale('Studente aggiunto', d.link);
      };
    },
    'indiv-gia': () => {
      const R = Q.regole.individuale;
      mostra('<h2>Studente individuale che seguo già</h2>' + campiStudente('ig')
        + '<div class="griglia2"><div><label for="ig-ma">Materia</label><input id="ig-ma" placeholder="Analisi 1"></div><div><label for="ig-pr">€ a lezione (facoltativo)</label><input id="ig-pr" inputmode="decimal" value="" placeholder="' + R.prezzo + ' (standard)"></div></div>'
        + '<p style="font-size:12px;color:#64748b;margin:6px 0 0">Prezzo e date si possono lasciare vuoti: senza prezzo vale quello standard (' + euro(R.prezzo) + '), che cambi quando vuoi dalla scheda con «Cambia prezzo»; senza data la lezione si mette prima delle altre.</p>'
        + campiStorico('is', { pagate: true })
        + campoAnticipo('ig', 0)
        + '<p id="ig-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="ig-ok">Aggiungi</button>' + chiudiDlg + '</div>', true);
      const q = (x) => dlg.querySelector('#ig-' + x);
      const prezzo = () => Number(q('pr').value.replace(',', '.')) || 0;
      const st = collegaStorico('is', { pagate: true, prezzo: () => prezzo() || R.prezzo, campoPrezzo: q('pr') });
      const an = collegaAnticipo('ig', () => prezzo() || R.prezzo, 0);
      q('pr').addEventListener('input', an.aggiorna);
      const ok = q('ok');
      ok.onclick = async () => {
        const dati = leggiStudente('ig');
        const err = dati.nome.length < 2 || dati.cognome.length < 2 ? 'Scrivi nome e cognome.' : q('pr').value.trim() && !(prezzo() > 0) ? 'Il prezzo a lezione non è un numero: correggilo oppure lascialo vuoto.' : st.errore() || an.errore();
        if (err) { q('e').textContent = err; return; }
        ok.disabled = true; ok.textContent = 'Creo la sua aula…';
        const cr = await api('corso-nuovo', { tipo: 'individuale', nome: dati.nome + ' ' + dati.cognome, materia: q('ma').value, orari: '', prezzo: prezzo() || R.prezzo, ogni: R.ogni, meet: '' });
        if (!cr.ok) { q('e').textContent = cr.errore || 'Non creato. Riprova.'; ok.disabled = false; ok.textContent = 'Aggiungi'; return; }
        const corso = cr.corso.id;
        const d = await api('studente-nuovo', { corso, ...dati });
        if (d.errore) { q('e').textContent = d.errore; return; }
        if (st.n()) { const r = await api('storico-lezioni', { corso, n: st.n(), ...st.leggi() }); if (r.errore) { q('e').textContent = r.errore; return; } }
        const ra = await an.salva(corso, d.studente);
        if (ra.errore) { q('e').textContent = ra.errore; return; }
        await carica(); S.studente = d.studente; vai('individuali');
        linkPersonale('Studente aggiunto', d.link);
      };
    },
    storico: (corso, studente) => {
      const r = Q.righe.find((x) => x.corso === corso && x.studente === studente), c = corsoDi(corso);
      if (!r || !c) return;
      if (r.tipo === 'gruppo') {
        const lp = listaPagamenti('sp', c, r);
        mostra('<h2>Storico di ' + esc(r.nome + ' ' + r.cognome) + '</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.nome) + ' · ' + c.lezioniFatte + ' lezioni nel gruppo · ' + euro(c.prezzo) + ' a lezione</p>'
          + lp.html
          + campoAnticipo('sg', r.credito)
          + '<p style="font-size:12px;color:#64748b;margin:8px 0 0">I pagamenti registrati senza una lezione (carta, bonifici, «Pagato», ore in anticipo) restano e coprono le lezioni non saldate, dalla più vecchia («col saldo»).</p>'
          + '<p id="sg-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="sg-ok">Salva</button>' + chiudiDlg + '</div>', true);
        lp.collega();
        const an = collegaAnticipo('sg', () => c.prezzo, r.credito);
        dlg.querySelector('#sg-ok').onclick = async (e) => {
          const err = lp.errore() || an.errore();
          if (err) { dlg.querySelector('#sg-e').textContent = err; return; }
          e.target.disabled = true;
          const d = await api('studente-storico', { corso, studente, lezioni: lp.lezioni() });
          if (d.errore) { dlg.querySelector('#sg-e').textContent = d.errore; e.target.disabled = false; return; }
          const chiesto = Number(dlg.querySelector('#sgan').value) || 0, ra = await an.salva(corso, studente);
          dlg.close(); await carica();
          const av = avvisoAnticipo(ra, chiesto); if (av) alert(av);
        };
        return;
      }
      mostra('<h2>Lezioni prima dell’Aula · ' + esc(r.nome + ' ' + r.cognome) + '</h2><p style="margin:0;font-size:13px;color:#64748b">' + (c.storico ? c.storico + (c.storico === 1 ? ' lezione dello storico già inserita' : ' lezioni dello storico già inserite') : 'Nessuna lezione dello storico') + ' · ' + euro(c.prezzo) + ' a lezione</p>'
        + campiStorico('ss', { pagate: true, etichetta: 'Lezioni da aggiungere' })
        + campoAnticipo('ss', r.credito)
        + '<p style="font-size:12px;color:#64748b;margin:8px 0 0">Le lezioni già inserite si cambiano dalla scheda: l’interruttore accanto a ogni lezione la segna pagata o da pagare, la matita cambia data e importo o la elimina.</p>'
        + '<p id="ss-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="ss-ok">Aggiungi</button>' + chiudiDlg + '</div>', true);
      const st = collegaStorico('ss', { pagate: true, prezzo: () => c.prezzo });
      const an = collegaAnticipo('ss', () => c.prezzo, r.credito);
      dlg.querySelector('#ss-ok').textContent = 'Salva';
      dlg.querySelector('#ss-ok').onclick = async (e) => {
        const err = !st.n() && !an.cambiato() ? (an.errore() || 'Aggiungi almeno una lezione oppure cambia le ore pagate in anticipo.') : st.errore() || an.errore();
        if (err) { dlg.querySelector('#ss-e').textContent = err; return; }
        e.target.disabled = true;
        if (st.n()) {
          const d = await api('storico-lezioni', { corso, n: st.n(), ...st.leggi() });
          if (d.errore) { dlg.querySelector('#ss-e').textContent = d.errore; e.target.disabled = false; return; }
        }
        const chiesto = Number(dlg.querySelector('#ssan').value) || 0, ra = await an.salva(corso, studente);
        dlg.close(); await carica();
        const av = avvisoAnticipo(ra, chiesto); if (av) alert(av);
      };
    },
    // Lezioni oscurate (22/12/2026, Carmine: «al momento della nuova iscrizione in un gruppo deve esserci l'opzione oscura tot
    // lezioni; finché il comando non è attivo devono poterle vedere tutte»): le prime N lezioni del gruppo escono dal registro e
    // dai conti dello studente, che le può aprire pagandole; 0 = le vede tutte e quelle non saldate risultano da pagare.
    oscura: (corso, studente) => {
      const c = corsoDi(corso), r = Q.righe.find((x) => x.corso === corso && x.studente === studente);
      if (!c || !r) return;
      const tot = c.lezioniFatte, parti = (n) => n + (n === 1 ? ' lezione' : ' lezioni');
      const proposta = r.oscurate || (r.avviso ? Math.min(r.lezioniPrima || 0, tot) : 0);
      mostra('<h2>Lezioni oscurate</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(r.nome + ' ' + r.cognome) + ' · ' + esc(c.nome) + ' · ' + parti(tot) + (tot === 1 ? ' svolta' : ' svolte')
        + (r.lezioniPrima ? '<br>Iscrizione del ' + data(r.iscritto) + ', dopo ' + parti(r.lezioniPrima) + '.' : '') + '</p>'
        + '<label for="os-n">Quante lezioni oscurare, partendo dalla prima</label><input id="os-n" type="number" min="0" max="' + tot + '" inputmode="numeric" value="' + proposta + '">'
        + '<p class="st-conto" id="os-nota"></p><p id="os-e" class="errore"></p>'
        + '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="tasto" id="os-ok">Salva</button><button class="tasto chiaro" id="os-tutte">Le vede tutte</button>' + chiudiDlg + '</div>');
      const campo = dlg.querySelector('#os-n'), nota = dlg.querySelector('#os-nota');
      const leggi = () => Math.round(Number(campo.value));
      const aggiorna = () => {
        const n = leggi();
        if (!(n >= 0 && n <= tot)) { nota.textContent = 'Scrivi un numero da 0 a ' + tot + '.'; return; }
        nota.innerHTML = n === 0 ? 'Vede <b>tutte le ' + parti(tot) + '</b>. Quelle non saldate risultano da pagare.'
          : (n === tot ? 'Non vede <b>nessuna</b> delle lezioni già svolte: vedrà le prossime.' : 'Vede le lezioni <b>dalla ' + (n + 1) + ' in poi</b>.')
            + ' ' + (n === 1 ? 'La prima è oscurata e non entra nel saldo: per aprirla la paga ' : 'Le prime ' + n + ' sono oscurate e non entrano nel saldo: per aprirle le paga ') + euro(Q.regole.arretrata) + ' per ogni ora.';
      };
      const salva = async (n, b) => {
        if (!(n >= 0 && n <= tot)) { dlg.querySelector('#os-e').textContent = 'Scrivi un numero da 0 a ' + tot + '.'; return; }
        b.disabled = true;
        const d = await api('oscura', { corso, studente, n });
        if (d.errore) { dlg.querySelector('#os-e').textContent = d.errore; b.disabled = false; return; }
        dlg.close(); carica();
      };
      campo.addEventListener('input', aggiorna);
      dlg.querySelector('#os-ok').onclick = (e) => salva(leggi(), e.target);
      dlg.querySelector('#os-tutte').onclick = (e) => salva(0, e.target);
      aggiorna(); campo.select();
    },
    // Nuovi studenti dal link unico: «Va bene così» toglie l'avviso, «Rimuovi» cancella l'aula appena nata (e la scheda, se non ha altro)
    'link-visto': async (corso, studente, _c, _d, b) => { b.disabled = true; await api('link-visto', { corso, studente }); carica(); },
    'link-rimuovi': async (corso, studente, _c, _d, b) => {
      const r = Q.righe.find((x) => x.corso === corso && x.studente === studente);
      const q = await api('link-rimuovi', { corso, studente, prova: true });
      if (!q.ok) { alert(q.motivo === 'fatture' ? 'Ha già un pagamento con la fattura emessa: non si può rimuovere da qui.' : 'Non rimosso. Riprova.'); return; }
      const cosa = [q.lezioni ? q.lezioni + (q.lezioni === 1 ? ' lezione' : ' lezioni') : '', q.pagamenti ? q.pagamenti + (q.pagamenti === 1 ? ' pagamento' : ' pagamenti') : ''].filter(Boolean).join(' e ');
      if (!confirm('Rimuovo ' + (r ? r.nome + ' ' + r.cognome : 'lo studente') + ' dall’Aula? Si cancellano la sua scheda e la stanza di Meet' + (cosa ? ', con ' + cosa : '') + '. Il suo account del sito resta.')) return;
      b.disabled = true;
      const d = await api('link-rimuovi', { corso, studente });
      if (!d.ok) { alert('Non rimosso. Riprova.'); b.disabled = false; return; }
      if (S.studente === studente) S.studente = '';
      carica();
    },
    // «Va bene così»: lo studente continua a vedere tutte le lezioni e l'avviso sparisce
    'oscura-no': async (corso, studente, _c, _d, b) => {
      b.disabled = true;
      const r = Q.righe.find((x) => x.corso === corso && x.studente === studente);
      const d = await api('oscura', { corso, studente, n: r ? r.oscurate || 0 : 0 });
      if (d.errore) { alert(d.errore); b.disabled = false; return; }
      carica();
    },
    // interruttore del pagamento di una lezione: data-c = importo da segnare, vuoto = togli il pagamento
    'lez-paga': async (lezione, studente, importo, _, b) => {
      b.disabled = true;
      const d = await api('lezione-pagata', { lezione, studente, importo: importo ? Number(importo) : null });
      if (d.errore) { alert(d.errore); b.disabled = false; return; }
      carica();
    },
    // interruttore «Visibile» di una lezione: data-c = 1 la accende, vuoto la spegne (esce dal registro e dai conti dello studente)
    'lez-visibile': async (lezione, studente, visibile, _, b) => {
      b.disabled = true;
      const d = await api('lezione-visibile', { lezione, studente, visibile: visibile === '1' });
      if (d.errore) { alert(d.errore); b.disabled = false; return; }
      carica();
    },
    'lez-importo': (lezione, studente, importo) => {
      mostra('<h2>Quanto è stata pagata?</h2><label for="li">€ per questa lezione</label><input id="li" inputmode="decimal" value="' + String(importo).replace('.', ',') + '">'
        + '<p id="li-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="li-ok">Salva</button><button class="tasto chiaro" id="li-no">Segna da pagare</button>' + chiudiDlg + '</div>');
      const salva = async (v) => {
        const d = await api('lezione-pagata', { lezione, studente, importo: v });
        if (d.errore) { dlg.querySelector('#li-e').textContent = d.errore; return; }
        dlg.close(); carica();
      };
      dlg.querySelector('#li').select();
      dlg.querySelector('#li-ok').onclick = () => { const v = Number(dlg.querySelector('#li').value.replace(',', '.')); if (!(v > 0)) { dlg.querySelector('#li-e').textContent = 'Scrivi un importo valido.'; return; } salva(v); };
      dlg.querySelector('#li-no').onclick = () => salva(null);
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
    // Video e PDF di una lezione nel visore (22/12/2026): si apre sulla parte toccata, con il passaggio all'altra se c'è.
    vedi: (id, parte) => {
      let c = null, l = null; for (const x of Q.corsi) { const y = x.recenti.find((r) => r.id === id); if (y) { c = x; l = y; } }
      if (!l || (!l.video && !l.pdf)) return;
      apriVisore({ titolo: 'Lezione ' + (l.n || '') + (l.contenuto ? ' · ' + l.contenuto : ''), sotto: c.nome + ' · ' + giornoL(l),
        video: l.video ? { file: l.video, src: '/admin/aula/video/' + encodeURIComponent(l.id) } : null, pdf: l.pdf || null,
        parte: (parte === 'pdf' && l.pdf) || !l.video ? 'pdf' : 'video' });
    },
    'vedi-file': (file, nome) => { if (file) apriVisore({ titolo: nome || 'PDF', sotto: 'PDF da assegnare a una lezione', video: null, pdf: file, parte: 'pdf' }); },
    'visore-parte': (parte) => { if (VS && VS.parte !== parte && (parte === 'pdf' ? VS.pdf : VS.video)) { VS.parte = parte; disegnaVisore(); } },
    'chiudi-visore': () => visore.close(),
    // Pagamento ricevuto fuori dal sito (20/12/2026): si scrive in ore o in euro. Ciò che avanza dopo le lezioni già fatte
    // resta come ore pagate in anticipo: le prossime lezioni risultano saldate da sole.
    paga: (corso, studente, importo, bonifico) => {
      const r = Q.righe.find((x) => x.corso === corso && x.studente === studente);
      if (!r) return;
      const num = (t) => Number(String(t).trim().replace(',', '.'));
      const scrivi = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
      const oreIni = Number(importo) / r.prezzo;
      mostra('<h2>Pagamento ricevuto fuori dal sito</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(r.nome + ' ' + r.cognome) + ' · ' + (r.tipo === 'gruppo' ? esc(r.corsoNome || '') : 'Lezioni individuali') + ' · ' + euro(r.prezzo) + ' a lezione</p>'
        + '<div class="griglia2"><div><label for="pg-o">Ore pagate</label><input id="pg-o" inputmode="decimal" value="' + (Number.isInteger(oreIni) ? oreIni : '') + '"></div>'
        + '<div><label for="pg-i">Importo ricevuto (€)</label><input id="pg-i" inputmode="decimal" value="' + scrivi(Number(importo) || 0) + '"></div></div>'
        + '<p class="st-conto" id="pg-n"></p><p id="pg-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="pg-ok">Salva</button>' + chiudiDlg + '</div>');
      const o = dlg.querySelector('#pg-o'), i = dlg.querySelector('#pg-i'), n = dlg.querySelector('#pg-n');
      const ore = (k) => k + (k === 1 ? ' ora' : ' ore');
      function nota() {
        const v = num(i.value);
        if (!(v > 0)) { n.textContent = 'Scrivi quante ore ha pagato oppure l’importo ricevuto.'; return; }
        // prima le lezioni già fatte e non saldate, poi le lezioni precedenti richieste, il resto in anticipo
        const fatte = Math.min(r.nonPagate, Math.floor((v + 0.005) / r.prezzo));
        const resto = v - r.dovuto - ((r.arretrate && r.arretrate.daPagare) || 0);
        const anticipo = resto > 0 ? Math.floor((resto + 0.005) / r.prezzo) : 0;
        const parti = [];
        if (fatte) parti.push('Copre <b>' + ore(fatte) + '</b> di lezione già ' + (fatte === 1 ? 'fatta' : 'fatte') + (fatte < r.nonPagate ? ' su ' + r.nonPagate + ' da saldare' : ''));
        if (anticipo) parti.push('<b>' + ore(anticipo) + ' in anticipo</b>: ' + (anticipo === 1 ? 'la prossima ora di lezione risulterà saldata da sola' : 'le prossime ' + anticipo + ' ore di lezione risulteranno saldate da sole'));
        n.innerHTML = (parti.join(' · ') || 'Importo più basso di una lezione') + '.' + (r.credito ? ' Ha già ' + ore(r.credito) + ' in anticipo.' : '');
      }
      o.addEventListener('input', () => { const k = num(o.value); if (k > 0) i.value = scrivi(k * r.prezzo); nota(); });
      i.addEventListener('input', () => { const k = num(i.value) / r.prezzo; o.value = k > 0 && Number.isInteger(Math.round(k * 100) / 100) ? String(Math.round(k)) : ''; nota(); });
      nota(); o.focus(); o.select();
      dlg.querySelector('#pg-ok').onclick = async (e) => {
        if (!(num(i.value) > 0)) { dlg.querySelector('#pg-e').textContent = 'Scrivi l’importo ricevuto.'; return; }
        e.target.disabled = true;
        const d = await api('paga', { corso, studente, importo: i.value, bonifico });
        if (d.errore) { dlg.querySelector('#pg-e').textContent = d.errore; e.target.disabled = false; return; }
        dlg.close(); carica();
      };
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
    'aggiungi-lezione': async (corso) => {
      const g = prompt('Data della lezione (AAAA-MM-GG)', Q.oggi);
      if (!g) return;
      const o = prompt('Quante ore? (da 1 a 4: una lezione di 2 ore vale 2 lezioni)', '1');
      if (o === null) return;
      await fatto(await api('lezione-aggiungi', { corso, giorno: g, ore: Math.max(1, Math.min(4, Math.round(Number(o) || 1))) }));
    },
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
      const modulo = '<label for="cn">' + (tipo === 'gruppo' ? 'Nome del gruppo' : 'Nome (per esempio nome e cognome dello studente)') + '</label><input id="cn" placeholder="' + (tipo === 'gruppo' ? 'Gruppo 18 · Analisi 1' : 'Marco Rossi') + '">'
        + '<label for="cm">Materia</label><input id="cm" placeholder="Analisi 1"><label for="co">Giorni e orari (facoltativo)</label><input id="co" placeholder="' + (tipo === 'gruppo' ? 'Lun · Mer · Ven 15:00' : 'da concordare') + '">'
        + '<div class="griglia2"><div><label for="cp">€ a lezione</label><input id="cp" inputmode="decimal" value="' + R.prezzo + '"></div><div><label for="cg">Pagamento ogni (lezioni)</label><input id="cg" inputmode="numeric" value="' + R.ogni + '"></div></div>'
        + '<label for="cmeet">Link di Google Meet (facoltativo)</label><input id="cmeet" placeholder="Se lo lasci vuoto lo creo io"><p id="cerr" class="errore"></p>'
        + '<div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="okc">Crea</button>' + chiudiDlg + '</div>';
      if (tipo === 'gruppo') mostra('<h2>Nuovo gruppo</h2>' + modulo);
      else {
        // Link unico (23/12/2026, Carmine: «con un link che mando io, il ragazzo registrandosi si crea il profilo»):
        // lo studente compila tutto da solo e la sua aula nasce da sola; la scheda fatta a mano resta qui sotto.
        // Messaggio da mandare a chiunque chieda una lezione individuale (26/12/2026, richiesta di Carmine): dice che ci si
        // registra dal link e che cosa si trova nell'area personale. Niente prezzo: è quello concordato con lui.
        const messaggioLink = (l) => 'Ciao! Per prenotare una lezione individuale con me ci si registra da questo link:\n' + l
          + '\n\nCon la registrazione entri nella tua area personale del sito, dove:\n• scegli giorno e ora della lezione fra quelli liberi\n• entri in lezione su Google Meet'
          + '\n• dopo ogni lezione trovi il video e il PDF\n• paghi le lezioni svolte, anche più lezioni insieme'
          + '\n\nLa registrazione è gratuita. Se non hai ancora un account sul sito, lo crei in quel momento.';
        const waLink = (l) => 'https://wa.me/?text=' + encodeURIComponent(messaggioLink(l));
        mostra('<h2>Nuovo studente individuale</h2>'
          + '<p style="font-size:14px;line-height:1.5;margin:6px 0 0">Manda questo link al ragazzo. Scrive lui nome, cognome, telefono, materia e dati per la fattura; la sua scheda nasce da sola, con la stanza di Meet e ' + euro(R.prezzo) + ' a lezione. Il link è lo stesso per tutti.</p>'
          + '<div class="copia" id="li-link">' + esc(Q.linkIndividuali || '') + '</div>'
          + '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="tasto" id="li-copia">Copia il link</button><button class="tasto chiaro" id="li-msg">Copia il messaggio</button><a class="tasto chiaro" id="li-wa" target="_blank" rel="noopener" style="text-decoration:none" href="' + esc(waLink(Q.linkIndividuali || '')) + '">WhatsApp</a><button class="tasto chiaro" data-act="chiudi-dlg">Fatto</button></div>'
          + '<p style="font-size:12px;color:#64748b;line-height:1.5;margin:12px 0 0">Appena un ragazzo si registra lo trovi in Oggi, sotto «Nuovi studenti», insieme a chi si registra da solo dal sito. Se il link è finito a chi non doveva averlo: <button id="li-nuovo" style="all:unset;cursor:pointer;color:#1d4ed8;font-weight:600">crea un link nuovo</button> (quello di adesso smette di funzionare).</p>'
          + '<details style="margin-top:16px;border-top:1px solid #e5e7eb;padding-top:12px"><summary style="font-size:13px;font-weight:600;color:#475569;cursor:pointer">Oppure crea tu la scheda a mano</summary>' + modulo + '</details>');
        dlg.querySelector('#li-copia').onclick = (e) => { navigator.clipboard.writeText(dlg.querySelector('#li-link').textContent); e.target.textContent = 'Link copiato'; setTimeout(() => { e.target.textContent = 'Copia il link'; }, 1500); };
        dlg.querySelector('#li-msg').onclick = (e) => { navigator.clipboard.writeText(messaggioLink(dlg.querySelector('#li-link').textContent)); e.target.textContent = 'Messaggio copiato'; setTimeout(() => { e.target.textContent = 'Copia il messaggio'; }, 1500); };
        dlg.querySelector('#li-nuovo').onclick = async (e) => {
          if (!confirm('Creo un link nuovo? Quello di adesso smette di funzionare: chi non si è ancora registrato dovrà usare il nuovo.')) return;
          e.target.style.pointerEvents = 'none';
          const d = await api('link-nuovo', {});
          e.target.style.pointerEvents = '';
          if (!d.link) { alert('Link non cambiato. Riprova.'); return; }
          Q.linkIndividuali = d.link; dlg.querySelector('#li-link').textContent = d.link; dlg.querySelector('#li-wa').href = waLink(d.link);
          e.target.textContent = 'link nuovo creato';
        };
      }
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
      // Data (solo lezioni inserite a mano) e pagamento della lezione (individuali, 17/12/2026); si elimina del tutto,
      // tranne la lezione di oggi registrata dall'entrata in aula, che si annulla.
      const aMano = Boolean(l.storico || l.manuale);
      const eliminabile = aMano || l.annullata || l.giorno < Q.oggi;
      const isc = c.tipo === 'individuale' ? Q.righe.find((x) => x.corso === c.id) : null;
      const st = isc && isc.perLezione ? isc.perLezione[l.id] : null;
      mostra('<h2>Lezione ' + (l.n || '') + ' · ' + giornoL(l) + '</h2><p style="margin:0;font-size:13px;color:#64748b">' + esc(c.nome) + ' · ' + durata(l) + '</p>'
        + (aMano || st ? '<div class="griglia2">' + (aMano ? '<div><label for="lz-d">Data</label><input id="lz-d" type="date" max="' + (l.storico ? giornoPrima(Q.oggi) : Q.oggi) + '" value="' + (l.data_finta ? '' : esc(l.giorno)) + '"></div>' : '<div></div>')
          + (st ? '<div><label for="lz-pi">Pagata</label><span class="st-pag" style="height:42px"><input type="checkbox" id="lz-pg"' + (st.s === 'pagata' ? ' checked' : '') + '><input id="lz-pi" class="st-imp" style="height:42px;width:90px" inputmode="decimal" value="' + String(st.s === 'pagata' ? st.importo : Math.round(c.prezzo * oreDi(l) * 100) / 100).replace('.', ',') + '"' + (st.s === 'pagata' ? '' : ' disabled') + '><span>€</span>'
            + (st.s === 'coperta' ? '<small style="color:#1d4ed8;margin-left:4px">ora col saldo</small>' : '') + '</span></div>' : '<div></div>') + '</div>' : '')
        // Ore della lezione (18/12/2026): automatiche dalla durata di Meet (da 90 minuti 2 ore) oppure scelte a mano.
        + '<label for="lz-o">Durata</label><select id="lz-o">'
        + (aMano ? '' : '<option value=""' + (l.ore_mano ? '' : ' selected') + '>Automatica: ' + testoOre(oreDi(l)) + (l.durata != null ? ' (' + l.durata + ' min su Meet)' : '') + '</option>')
        + [1, 2, 3, 4].map((n) => '<option value="' + n + '"' + ((aMano || l.ore_mano) && oreDi(l) === n ? ' selected' : '') + '>' + testoOre(n) + ' · vale ' + n + (n === 1 ? ' lezione' : ' lezioni') + '</option>').join('') + '</select>'
        + '<label for="lz-c">Che cosa abbiamo fatto</label><textarea id="lz-c" rows="2" placeholder="Si scrive da solo dal PDF della lezione">' + esc(l.contenuto || '') + '</textarea>'
        + '<label for="lz-v">Link del video su Drive</label><input id="lz-v" value="' + link(l.video) + '" placeholder="Arriva da solo dalla registrazione di Meet">'
        + '<label>PDF della lezione</label><input type="hidden" id="lz-p" value="' + link(l.pdf) + '">'
        + '<div class="pdf-zona" id="lz-zona" tabindex="0" role="button" aria-label="Trascina qui il PDF della lezione oppure scegli il file"></div>'
        + '<input type="file" id="lz-file" accept="application/pdf,.pdf" hidden>'
        + (l.pdf && altre.length ? '<label for="lz-s">Il PDF è di un’altra lezione?</label><select id="lz-s"><option value="">No, resta qui</option>' + altre.map((a) => '<option value="' + a.id + '">Spostalo su ' + esc(a.t) + '</option>').join('') + '</select>' : '')
        + '<p id="lz-e" class="errore"></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="tasto" id="lz-ok">Salva</button>'
        + (l.verifica === 'breve' ? '<button class="tasto chiaro" data-act="conta" data-a="' + id + '">Contala</button>' : l.annullata ? '<button class="tasto chiaro" id="lz-an">Ripristina la lezione</button>' : !eliminabile ? '<button class="tasto chiaro" id="lz-an">Annulla la lezione</button>' : '')
        + (eliminabile ? '<button class="tasto elimina" data-act="elimina" data-a="lezione" data-b="' + id + '" data-d="la lezione ' + (l.n || '') + ' (' + (l.storico && l.data_finta ? 'senza data' : data(l.giorno)) + ')">Elimina la lezione</button>' : '') + chiudiDlg + '</div>');
      const pg = dlg.querySelector('#lz-pg'), sOre = dlg.querySelector('#lz-o');
      const oreScelte = () => Number(sOre.value) || oreDi(l);
      if (pg) pg.onchange = () => { dlg.querySelector('#lz-pi').disabled = !pg.checked; };
      // non ancora pagata: l'importo proposto segue le ore
      if (pg && st.s !== 'pagata') sOre.onchange = () => { dlg.querySelector('#lz-pi').value = String(Math.round(c.prezzo * oreScelte() * 100) / 100).replace('.', ','); };
      zonaPdf(dlg.querySelector('#lz-zona'), dlg.querySelector('#lz-file'), dlg.querySelector('#lz-p'), id);
      dlg.querySelector('#lz-ok').onclick = async () => {
        const err = (t) => { dlg.querySelector('#lz-e').textContent = t; };
        const giorno = aMano ? dlg.querySelector('#lz-d').value : '';

        const imp = pg && pg.checked ? (Number(dlg.querySelector('#lz-pi').value.replace(',', '.')) || c.prezzo * oreScelte()) : null;
        const oreV = sOre.value;
        if (oreV !== ((aMano || l.ore_mano) ? String(oreDi(l)) : '')) { const r = await api('lezione-ore', { id, ore: oreV === '' ? null : Number(oreV) }); if (r.errore) return err(r.errore); }
        if (aMano && giorno && (giorno !== l.giorno || l.data_finta)) { const r = await api('lezione-data', { id, giorno }); if (r.errore) return err(r.errore); }
        if (pg && (pg.checked !== (st.s === 'pagata') || (pg.checked && imp !== st.importo))) { const r = await api('lezione-pagata', { lezione: id, studente: isc.studente, importo: imp }); if (r.errore) return err(r.errore); }
        const d = await api('lezione-dati', { id, contenuto: dlg.querySelector('#lz-c').value, video: dlg.querySelector('#lz-v').value, pdf: dlg.querySelector('#lz-p').value });
        if (d.errore) return err(d.errore);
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
      if (tipo === 'lezione') {
        mostra('<h2>Eliminare ' + esc(che) + '?</h2><p style="font-size:14px">La lezione sparisce del tutto: dal registro' + (q.iscritti > 1 ? ' di ' + q.iscritti + ' studenti' : '') + ', dal saldo'
          + (q.pagamenti ? ' e dai pagamenti (' + (q.pagamenti === 1 ? 'il suo pagamento' : 'i suoi ' + q.pagamenti + ' pagamenti') + ')' : '') + '. Le lezioni dopo scalano di un numero. Non si può tornare indietro.</p>'
          + '<div style="display:flex;gap:8px;margin-top:12px"><button class="tasto elimina-pieno" id="el-ok">Elimina</button>' + chiudiDlg + '</div>');
        dlg.querySelector('#el-ok').onclick = async (e) => { e.target.disabled = true; const r = await api('elimina', corpo); if (!r.ok) { alert('Non eliminata. Riprova.'); e.target.disabled = false; return; } dlg.close(); carica(); };
        return;
      }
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
    if (S.orTr && Date.now() - S.orTr < 350) { S.orTr = 0; return; } // clic che chiude un trascinamento: non apre la finestra della lezione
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
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && S.studente && !dlg.open && !visore.open && document.activeElement?.id !== 'cerca') { S.studente = ''; disegna(); } });
  window.addEventListener('hashchange', () => { leggiIndirizzo(); disegna(); });
  // l'Orario ha due impaginazioni (settimana intera al computer, un giorno per volta al telefono): si ridisegna al cambio
  window.matchMedia('(max-width:900px)').addEventListener('change', () => { if (S.vista === 'orario') disegna(); });

  // Tasto «Aggiorna» nella testata, come nella dashboard del sito (22/12/2026, Carmine: «deve essere anche nell'aula il pulsante
  // AGGIORNA»): rilegge subito il quadro senza aspettare il giro automatico del minuto. La freccia gira finché i dati arrivano;
  // l'ora dell'ultimo aggiornamento sta nel suggerimento del tasto.
  const tastoAgg = $('#aggiorna');
  const segnaAgg = () => { tastoAgg.title = 'Aggiorna i dati · aggiornati alle ' + new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }); };
  tastoAgg.addEventListener('click', async () => {
    if (tastoAgg.disabled) return;
    tastoAgg.disabled = true; tastoAgg.classList.add('ruota');
    const minimo = new Promise((ok) => setTimeout(ok, 500));
    try { await carica(); if (S.vista === 'stanze') { S.stanze = null; disegna(); } } catch { alert('Dati non aggiornati: controlla la connessione e riprova.'); }
    await minimo;
    tastoAgg.disabled = false; tastoAgg.classList.remove('ruota');
  });

  leggiIndirizzo();
  carica();
  setInterval(() => { if (!TR && !dlg.open && !visore.open && !['cerca'].includes(document.activeElement?.id) && !document.activeElement?.dataset?.in) carica(); }, 60000);
}
