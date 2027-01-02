// Avviso «Prova terminata» (demo di 24 ore, worker/demo.mjs; scelta di Carmine del 14/12/2026).
// Quando una demo è scaduta il Worker scrive su <html> data-demo-finite con materia, titolo e prezzo:
// al primo ingresso lo studente vede una volta questo cartoncino, in basso a sinistra come l'invito della
// Guida per l'esame, con il tasto per sbloccare la materia al prezzo normale. Dopo «Sblocca» o «Non ora»
// il sito lo segna come visto (/api/demo/vista) e non compare più.

import { leggiCatalogoStudio } from '../lib/percorso-studio.mjs';

interface Finita { s: string; t: string; b?: string; p: number | null }

// Pagine in cui un cartoncino disturberebbe: lì non compare e resta per la pagina dopo.
const SENZA_AVVISO = /\/(acquisto|sblocca|domande|simulazione|duelli|studio-guidato|admin)(\/|$)/;

const STILE = `
.demo-fine{position:fixed;left:1rem;bottom:calc(var(--altezza-bs,0px) + 1rem);z-index:40;width:min(22rem,calc(100vw - 2rem));padding:1rem 1.15rem .95rem;border:1px solid var(--riga,#e1dcd2);border-radius:14px;background:#fdfcfa;color:var(--inchiostro,#23302e);box-shadow:0 .8rem 2.4rem rgb(20 40 38 / 16%);font:400 .95rem/1.45 var(--ui,system-ui,sans-serif);animation:demo-fine-su .45s cubic-bezier(.2,.7,.2,1) both;transition:opacity .25s,transform .25s}
.demo-fine.via{opacity:0;transform:translateY(.6rem)}
.demo-fine p{margin:0}
.demo-fine-occhiello{display:flex;align-items:center;gap:.4rem;margin-bottom:.35rem!important;font-size:.78rem;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--inchiostro-2,#59645f)}
.demo-fine-occhiello svg{width:1rem;height:1rem;flex:none}
.demo-fine-titolo{font:600 1.14rem/1.25 var(--titoli,Georgia,serif);letter-spacing:-.005em}
.demo-fine-testo{margin:.3rem 0 .85rem!important;color:var(--inchiostro-2,#59645f)}
.demo-fine-azioni{display:flex;align-items:center;gap:.4rem 1rem;flex-wrap:wrap}
.demo-fine-si{display:inline-flex;align-items:center;min-height:2.5rem;padding:.4rem 1.1rem;border-radius:999px;background:var(--azione,#2f6f68);color:#fff;font:600 .95rem/1.2 var(--ui,system-ui,sans-serif);text-decoration:none}
.demo-fine-si:hover{color:#fff;filter:brightness(1.08)}
.demo-fine-no{padding:.5rem .2rem;border:0;background:none;color:var(--inchiostro-2,#59645f);font:500 .93rem/1.2 var(--ui,system-ui,sans-serif);cursor:pointer}
.demo-fine-no:hover{color:var(--inchiostro,#23302e)}
.demo-fine :focus-visible{outline:2px solid var(--azione,#2f6f68);outline-offset:2px}
@keyframes demo-fine-su{from{opacity:0;transform:translateY(1rem)}}
@media (max-width:720px){.demo-fine{left:.7rem;right:4.5rem;width:auto;bottom:calc(var(--altezza-bs,0px) + .7rem);padding:.85rem .95rem .8rem}}
@media (prefers-reduced-motion:reduce){.demo-fine{animation:none;transition:none}}
@media print{.demo-fine{display:none}}
`;

// Con l'avviso dei cookie aperto (stesso angolo) o in Concentrazione il cartoncino aspetta.
const occupato = () => document.documentElement.matches('.studio-concentrato, .con-consenso');

export function avvia(tentativi = 40) {
  if (SENZA_AVVISO.test(location.pathname)) return;
  setTimeout(() => {
    if (occupato()) { if (tentativi > 0) avvia(tentativi - 1); return; }
    mostra();
  }, 1500);
}

function mostra() {
  if (document.querySelector('.demo-fine')) return;
  let finite: Finita[] = [];
  try { finite = JSON.parse(document.documentElement.dataset.demoFinite || '[]'); } catch { return; }
  const f = finite[0];
  if (!f || !f.s) return;
  const en = document.documentElement.lang === 'en';
  const de = document.documentElement.lang === 'de', fr = document.documentElement.lang === 'fr';
  const es = document.documentElement.lang === 'es';
  const materia = es || en || de || fr ? leggiCatalogoStudio()[f.s]?.titolo || f.t : f.t;
  const prezzo = typeof f.p === 'number' ? ` · ${f.p} €` : '';
  const t = en
    ? { occhiello: 'Free trial', titolo: `Your free trial of ${materia} has ended.`, testo: 'The subject is back to the free preview. Your progress stays in your account.', si: `Unlock ${materia}${prezzo}`, no: 'Not now' }
    : fr ? { occhiello: "Essai gratuit", titolo: `Ton essai gratuit pour ${materia} est terminé.`, testo: "Tu as de nouveau accès à l’aperçu gratuit de cette matière. Ta progression reste enregistrée dans ton compte.", si: `Débloquer ${materia}${prezzo}`, no: "Pas maintenant" } : de ? { occhiello: 'Kostenloser Testzugang', titolo: `Dein Testzugang für ${materia} ist abgelaufen.`, testo: 'Du kannst weiterhin die kostenlose Vorschau nutzen. Dein Fortschritt bleibt in deinem Konto gespeichert.', si: `${materia} freischalten${prezzo}`, no: 'Jetzt nicht' }
    : es ? { occhiello: 'Prueba gratuita', titolo: `Tu prueba gratuita de ${materia} ha terminado.`, testo: 'Vuelves a tener acceso a la vista previa gratuita. Tu progreso queda guardado en tu cuenta.', si: `Desbloquear ${materia}${prezzo}`, no: 'Ahora no' }
    : { occhiello: 'Prova gratuita', titolo: `La prova gratuita di ${f.t} è terminata.`, testo: 'La materia è tornata in anteprima. I progressi fatti restano nel tuo account.', si: `Sblocca ${f.b || f.t}${prezzo}`, no: 'Non ora' };

  const stile = document.createElement('style');
  stile.textContent = STILE;
  document.head.append(stile);

  const box = document.createElement('aside');
  box.className = 'demo-fine';
  box.setAttribute('role', 'status');
  const occhiello = document.createElement('p');
  occhiello.className = 'demo-fine-occhiello';
  occhiello.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>';
  occhiello.append(t.occhiello);
  const titolo = document.createElement('p');
  titolo.className = 'demo-fine-titolo';
  titolo.textContent = t.titolo;
  const testo = document.createElement('p');
  testo.className = 'demo-fine-testo';
  testo.textContent = t.testo;
  const azioni = document.createElement('div');
  azioni.className = 'demo-fine-azioni';
  const si = document.createElement('a');
  si.className = 'demo-fine-si';
  si.href = `${en ? '/en' : fr ? "/fr" : de ? '/de' : es ? '/es' : ''}/${f.s}/sblocca`;
  si.textContent = t.si;
  const no = document.createElement('button');
  no.type = 'button';
  no.className = 'demo-fine-no';
  no.textContent = t.no;
  azioni.append(si, no);
  box.append(occhiello, titolo, testo, azioni);
  document.body.append(box);

  // visto: il sito non lo mostra più (keepalive: la richiesta parte anche se si cambia pagina con «Sblocca»)
  const visto = () => fetch('/api/demo/vista', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ materia: f.s }), keepalive: true,
  }).catch(() => {});
  si.addEventListener('click', () => { visto(); });
  no.addEventListener('click', () => {
    visto();
    box.classList.add('via');
    setTimeout(() => box.remove(), 260);
  });
}
