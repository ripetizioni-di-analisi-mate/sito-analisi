// Pagina «Risposte» della dashboard (/admin/risposte), rifatta il 31/12/2026 su richiesta di Carmine: due spazi, «Nuove mail»
// e «Archivio», una riga per persona con nome e indirizzo; toccandola si apre tutta la conversazione, come in una chat.
// I dati e le azioni stanno in worker/saluto-iscritti.mjs (POST /admin/risposte?risposta=<azione>); qui ci sono solo pagina e codice del browser.
const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// JSON dentro <script>: nessun testo di uno studente può chiudere il tag.
const jsonSicuro = (x) => JSON.stringify(x).replace(/[<>&\u2028\u2029]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));

const BOZZA = (max) => `<div class="bozza">
<p class="attesa" role="status" hidden>Opus 5.6 sta scrivendo la risposta…</p>
<p class="avviso errore" role="alert" hidden></p>
<div class="corpo"><div class="fila larga"><label for="testo-risposta">La tua risposta</label><span class="piccolo chi"></span></div>
<p class="avviso controllo" hidden><b>Da controllare prima di inviare.</b> <span></span></p>
<textarea id="testo-risposta" maxlength="${max}"></textarea>
<div class="fila ritocchi"><button type="button" class="secondario" data-fai="breve">Più breve</button><button type="button" class="secondario" data-fai="cordiale">Più cordiale</button><button type="button" class="secondario" data-fai="rigenera">Rigenera</button>
<input id="nota-risposta" maxlength="500" aria-label="Che cosa cambiare nella bozza" placeholder="Oppure scrivi che cosa cambiare"></div>
<div class="fila scelta-nota" hidden><button type="button" class="secondario" data-fai="nota">Cambia solo questa mail</button><button type="button" class="secondario" data-fai="ricorda">Cambia e ricorda per le prossime</button></div>
<p class="piccolo ricordata" role="status" hidden></p>
<div class="fila finale"><button type="button" data-fai="chiedi">Invia</button><button type="button" class="secondario" data-fai="chiudi">Chiudi la bozza</button></div>
<div class="fila conferma" hidden><b></b><button type="button" data-fai="invia">Sì, invia</button><button type="button" class="secondario" data-fai="annulla">Annulla</button></div></div>
</div>`;

// Codice del browser, inserito come sorgente nella pagina: nessun riferimento a variabili del modulo.
// La bozza resta nella scheda del browser (sessionStorage), una per persona.
const cliente = String.raw`function () {
  const D = document, S = JSON.parse(D.getElementById('dati').textContent);
  const $ = (s, r = D) => r.querySelector(s), main = $('main'), lista = $('#lista'), lettura = $('#lettura');
  const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nf = new Intl.NumberFormat('it-IT'), roma = { timeZone: 'Europe/Rome' };
  const giorno = (t) => new Date(t).toLocaleDateString('sv-SE', roma), ora = (t) => new Date(t).toLocaleTimeString('it-IT', { ...roma, hour: '2-digit', minute: '2-digit' });
  const breve = (t) => giorno(t) === giorno(Date.now()) ? ora(t) : giorno(t) === giorno(Date.now() - 864e5) ? 'ieri'
    : new Date(t).toLocaleDateString('it-IT', { ...roma, day: 'numeric', month: 'short', ...(giorno(t).slice(0, 4) === giorno(Date.now()).slice(0, 4) ? {} : { year: 'numeric' }) });
  const intera = (t) => new Date(t).toLocaleDateString('it-IT', { ...roma, weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + ora(t);
  const bozze = {
    leggi: (e) => { try { return JSON.parse(sessionStorage.getItem('bozza-' + e)); } catch { return null; } },
    scrivi: (e, v) => { try { v && v.testo ? sessionStorage.setItem('bozza-' + e, JSON.stringify(v)) : sessionStorage.removeItem('bozza-' + e); } catch { /* memoria non disponibile */ } },
  };
  async function chiedi(azione, corpo) {
    try {
      const r = await fetch('/admin/risposte?risposta=' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) });
      const d = await r.json();
      return d && typeof d === 'object' ? d : { errore: 'Il sito non ha risposto. Riprova.' };
    } catch { return { errore: 'Il sito non ha risposto. Controlla la connessione e riprova.' }; }
  }

  let vista = S.vista, righe = S.posta.righe, altre = S.posta.altre, q = '', C = null, finite = new Set(), giro = 0;

  // ---- spazi ed elenco
  function numeri(d) {
    $('[data-n=nuove]').textContent = nf.format(d.nuove);
    $('[data-n=archivio]').textContent = nf.format(d.archivio ?? d.persone - d.nuove);
    // La dashboard che contiene questa pagina aggiorna il numero nel menu e nella linguetta (worker/admin.mjs).
    if (self === top) D.title = (d.nuove ? '(' + nf.format(d.nuove) + ') ' : '') + 'Risposte degli studenti';
    else try { parent.dispatchEvent(new parent.CustomEvent('posta', { detail: d.nuove })); } catch { /* cornice di un altro sito */ }
  }
  const riga = (r) => {
    const fatta = finite.has(r.email), segno = vista === 'nuove' && r.inviate ? 'ti ha riscritto' : '';
    return '<li' + (fatta ? ' class="fatta"' : '') + '><button type="button" class="riga" data-email="' + esc(r.email) + '" aria-expanded="' + (C?.email === r.email) + '">' +
      '<span class="nome">' + esc(r.nome || 'Senza nome') + '</span><span class="mail">' + esc(r.email) + '</span>' +
      '<span class="segno">' + (fatta ? 'fatta' : segno) + '</span><span class="quando">' + esc(breve(vista === 'archivio' ? r.ultimo : r.arrivata)) + '</span></button></li>';
  };
  function disegnaElenco() {
    main.dataset.spazio = vista;
    const fuoco = D.activeElement?.closest?.('.riga')?.dataset.email;
    lettura.remove(); // il riquadro aperto non si ridisegna: si sposta
    lista.innerHTML = righe.length ? '<ul>' + righe.map(riga).join('') + '</ul>' + (altre ? '<p><button type="button" class="secondario" id="altre">Mostra altre</button></p>' : '')
      : '<p class="vuoto">' + (q ? 'Nessun risultato per «' + esc(q) + '».' : vista === 'nuove' ? 'Nessuna mail da leggere.' : 'L’archivio è vuoto.') + '</p>';
    colloca();
    if (fuoco) lista.querySelector('[data-email="' + CSS.escape(fuoco) + '"]')?.focus({ preventScroll: true });
  }
  function colloca() {
    main.classList.toggle('aperta', Boolean(C));
    for (const b of lista.querySelectorAll('.riga')) b.setAttribute('aria-expanded', b.dataset.email === C?.email);
    const mia = C && lista.querySelector('[data-email="' + CSS.escape(C.email) + '"]')?.parentElement;
    if (main.dataset.stile === 'a' && mia) mia.append(lettura); else $('#spazi').append(lettura);
    lettura.hidden = !C && main.dataset.stile !== 'b';
    if (!C) lettura.innerHTML = '<p class="vuoto">' + (righe.length ? 'Tocca una riga per leggere la conversazione.' : '') + '</p>';
  }
  async function carica(da = 0) {
    const mio = ++giro, d = await chiedi('elenco', { vista, q, da });
    if (mio !== giro) return;
    if (d.errore) { lista.innerHTML = '<p class="avviso" role="alert">' + esc(d.errore) + '</p>'; return; }
    righe = da ? righe.concat(d.righe.filter((r) => !righe.some((x) => x.email === r.email))) : d.righe;
    altre = d.altre; if (!da) finite = new Set(); numeri(d); disegnaElenco();
  }
  function mostraVista(v) {
    vista = v; q = $('#cerca').value = ''; C = null;
    for (const b of D.querySelectorAll('[data-vista]')) b.setAttribute('aria-pressed', b.dataset.vista === v);
    $('#posta').hidden = v === 'impostazioni'; $('#impostazioni').hidden = v !== 'impostazioni';
    if (v === 'impostazioni') memoriaIa.alta(); else { righe = []; altre = false; lista.innerHTML = '<p class="vuoto">Caricamento…</p>'; colloca(); carica(); }
  }

  // ---- conversazione
  const bolla = (m) => '<li class="' + (m.mio ? 'mio' : 'suo') + (m.nuova ? ' nuova' : '') + '"><div>' + esc(m.testo) + '</div><span class="piccolo">' + (m.mio ? 'Tu' : esc((C.nome || 'Studente').split(/\s+/)[0])) + ' · ' + esc(intera(m.quando)) + '</span></li>';
  // Il saluto apre la conversazione come le altre mail di Carmine; il testo si apre con un tocco.
  const saluto = (x) => '<li class="mio"><div><details><summary>Il tuo saluto automatico</summary>' + esc(x.testo) + '</details></div><span class="piccolo">Tu · ' + esc(intera(x.quando)) + (x.cambiato ? ' · testo attuale, modificato dopo questo invio' : '') + '</span></li>';
  const messaggi = () => (C.saluto ? saluto(C.saluto) : '') + C.messaggi.map(bolla).join('');
  const stato = () => !C.iscritto ? 'Indirizzo non iscritto al sito'
    : (C.materie ? C.materie === 1 ? 'Ha 1 materia' : 'Ha ' + C.materie + ' materie' : 'Nessuna materia') + ' · iscritto il ' + new Date(C.iscritto).toLocaleDateString('it-IT', { ...roma, day: 'numeric', month: 'short', year: 'numeric' });
  function disegnaConversazione() {
    lettura.innerHTML = '<button type="button" class="secondario torna" data-fai="torna">← Torna all’elenco</button>' +
      '<header><h2>' + esc(C.nome || C.email) + '</h2><p class="piccolo">' + (C.nome ? esc(C.email) + ' · ' : '') + esc(stato()) + '</p></header><ol class="chat">' + messaggi() + '</ol>' +
      '<p class="esito" role="status" hidden></p><div class="azioni"></div><div class="spazio-bozza"></div>';
    azioni();
    const salvata = bozze.leggi(C.email);
    if (salvata && salvata.testo) { B = salvata; apriBozza(); mostraBozza(); }
  }
  function azioni(fine) {
    const casa = $('.azioni', lettura), dopo = prossima();
    casa.hidden = false;
    casa.innerHTML = (C.aperta ? '<button type="button" data-fai="genera">Genera risposta IA</button><button type="button" class="secondario" data-fai="mano">Scrivo io</button><button type="button" class="secondario" data-fai="archivia">Archivia senza rispondere</button>'
      : (dopo && fine ? '<button type="button" data-fai="prossima">Prossima mail</button>' : '') + '<button type="button" class="secondario" data-fai="mano">Scrivi ancora</button><button type="button" class="secondario" data-fai="riapri">Rimetti fra le nuove</button>') +
      '<button type="button" class="secondario pericolo" data-fai="elimina">Elimina</button>';
  }
  const prossima = () => vista !== 'nuove' ? null : righe.find((r) => r.email !== C?.email && !finite.has(r.email));
  async function apri(email) {
    if (C?.email === email && main.dataset.stile === 'a') { C = null; colloca(); return; }
    C = { email }; q_ = null; B = vuota(); colloca();
    lettura.innerHTML = '<p class="vuoto">Caricamento…</p>';
    const d = await chiedi('conversazione', { email });
    if (C?.email !== email) return;
    if (d.errore) { lettura.innerHTML = '<p class="avviso" role="alert">' + esc(d.errore) + '</p>'; return; }
    C = d; disegnaConversazione(); inVista();
  }
  // La pagina sta in una cornice alta quanto il contenuto: scrollIntoView muove la finestra della dashboard.
  const inVista = () => { const y = lettura.getBoundingClientRect().top + (self !== top ? frameElement?.getBoundingClientRect().top || 0 : 0); if (y < 0) lettura.scrollIntoView({ block: 'start' }); };
  async function rileggi() {
    const email = C.email, d = await chiedi('conversazione', { email });
    if (C?.email !== email || d.errore) return;
    C = d; $('.chat', lettura).innerHTML = messaggi(); if (!q_ || q_.hidden) azioni();
  }
  function detto(x) { const p = $('.esito', lettura); p.textContent = x; p.hidden = !x; }
  function fatta(d, testo) { finite.add(C.email); numeri(d); disegnaElenco(); detto(testo); azioni(true); }

  // ---- bozza
  const vuota = () => ({ testo: '', avviso: '', ia: false });
  let q_ = null, B = vuota(), occupata = false;
  const b$ = (s) => q_.querySelector(s);
  function apriBozza() {
    if (!q_) {
      q_ = D.getElementById('bozza').content.firstElementChild.cloneNode(true);
      const t = b$('textarea'), nota = b$('input');
      t.addEventListener('input', () => { B.testo = t.value; bozze.scrivi(C.email, B); alta(); });
      nota.addEventListener('input', () => { b$('.scelta-nota').hidden = !nota.value.trim(); });
      nota.addEventListener('keydown', (e) => { if (e.key === 'Enter' && nota.value.trim()) { e.preventDefault(); genera('', nota.value.trim()); } });
      $('.spazio-bozza', lettura).replaceChildren(q_);
    }
    q_.hidden = false; $('.azioni', lettura).hidden = true; detto(''); conferma(false); errore('');
  }
  function alta() { const t = b$('textarea'); t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; }
  function errore(x) { const e = b$('.errore'); e.textContent = x; e.hidden = !x; }
  function conferma(si) { b$('.conferma').hidden = !si; b$('.finale').hidden = si; if (si) b$('.conferma b').textContent = 'Inviare a ' + C.email + '?'; }
  function mostraBozza() {
    b$('.corpo').hidden = false; b$('textarea').value = B.testo; alta();
    b$('.chi').textContent = B.ia ? 'Bozza di Opus 5.6, la puoi modificare' : 'Scritta da te';
    b$('.controllo span').textContent = B.avviso || ''; b$('.controllo').hidden = !B.avviso;
  }
  function lavora(si) { occupata = si; if (q_) for (const x of q_.querySelectorAll('button, textarea, input')) x.disabled = si; }
  async function genera(stile, nota) {
    if (occupata) return false;
    const email = C.email;
    apriBozza(); lavora(true); b$('.attesa').hidden = false; b$('.ricordata').hidden = true;
    if (!B.testo.trim()) b$('.corpo').hidden = true;
    const d = await chiedi('genera', { email, stile, nota, testo: stile || nota ? B.testo : '' });
    const nuova = d.errore ? null : { testo: d.testo, avviso: d.avviso || '', ia: true };
    if (nuova) bozze.scrivi(email, nuova);
    // Se intanto Carmine ha aperto un'altra persona, la bozza lo aspetta nella conversazione giusta.
    if (C?.email !== email) { occupata = false; return false; }
    lavora(false); b$('.attesa').hidden = true;
    if (nuova) { B = nuova; b$('input').value = ''; b$('.scelta-nota').hidden = true; }
    mostraBozza(); errore(d.errore || '');
    return Boolean(nuova);
  }
  // «Cambia e ricorda»: l'indicazione entra nella memoria, poi si applica anche a questa bozza.
  async function ricorda(nota) {
    if (occupata || !nota) return;
    const email = C.email;
    lavora(true); errore('');
    const d = await chiedi('ricorda', { testo: nota });
    occupata = false; if (d.memoria !== undefined && !d.errore) memoriaIa.aggiorna(d.memoria);
    if (C?.email !== email) return;
    lavora(false);
    if (d.errore) { errore(d.errore); return; }
    await genera('', nota);
    if (C?.email !== email) return;
    const r = b$('.ricordata'); r.textContent = 'Aggiunta alla memoria: «' + nota + '»'; r.hidden = false;
  }
  async function invia() {
    if (occupata) return;
    const email = C.email;
    lavora(true); errore('');
    const d = await chiedi('invia', { email, testo: B.testo, ultima: C.ultima, inviate: C.inviate });
    if (!d.errore) bozze.scrivi(email, null);
    if (C?.email !== email) { occupata = false; if (!d.errore) { finite.add(email); numeri(d); disegnaElenco(); } return; }
    lavora(false);
    if (d.errore) { conferma(false); errore(d.errore); if (d.aggiorna) await rileggi(); return; }
    q_.remove(); q_ = null; B = vuota();
    await rileggi();
    fatta(d, 'Risposta inviata. La conversazione è in archivio e torna fra le nuove se questa persona ti riscrive.');
  }

  // ---- memoria dell'IA: testo modificabile, una istruzione per riga
  const memoriaIa = (() => {
    const box = D.getElementById('memoria'), t = $('textarea', box), salva = $('button', box), esito = $('[role=status]', box);
    let salvata = t.value;
    const conta = () => { const n = salvata.split('\n').filter((r) => r.trim()).length; $('.quante', box).textContent = n ? n === 1 ? '1 istruzione' : n + ' istruzioni' : 'vuota'; };
    const alta = () => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; };
    const cambia = () => { salva.disabled = t.value === salvata; alta(); };
    t.addEventListener('input', () => { esito.textContent = ''; cambia(); });
    salva.addEventListener('click', async () => {
      salva.disabled = true; esito.textContent = '';
      const d = await chiedi('memoria', { testo: t.value, prima: salvata });
      if (d.errore) { esito.textContent = d.errore; salva.disabled = false; return; }
      salvata = t.value = d.memoria; esito.textContent = 'Salvata: vale dalla prossima bozza.'; conta(); cambia();
    });
    return { alta, aggiorna(m) {
      // Se c'è una modifica non salvata si tiene, con l'istruzione nuova in fondo.
      if (t.value === salvata) t.value = m;
      else if (m !== salvata) t.value = t.value.trimEnd() + '\n' + m.split('\n').pop();
      salvata = m; conta(); cambia();
    } };
  })();

  // ---- comandi
  lettura.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-fai]'), fai = b?.dataset.fai;
    if (!fai || !C) return;
    if (fai === 'genera' || fai === 'rigenera') genera('', '');
    else if (fai === 'mano') { apriBozza(); mostraBozza(); b$('textarea').focus(); }
    else if (fai === 'breve' || fai === 'cordiale') genera(fai, '');
    else if (fai === 'nota') genera('', b$('input').value.trim());
    else if (fai === 'ricorda') ricorda(b$('input').value.trim());
    else if (fai === 'chiedi') { errore(''); if (B.testo.trim()) conferma(true); else errore('La risposta è vuota.'); }
    else if (fai === 'annulla') conferma(false);
    else if (fai === 'invia') invia();
    else if (fai === 'chiudi') { bozze.scrivi(C.email, null); q_.remove(); q_ = null; B = vuota(); azioni(); }
    else if (fai === 'torna') { const era = C.email; C = null; q_ = null; if (finite.size) await carica(); else colloca(); lista.querySelector('[data-email="' + CSS.escape(era) + '"]')?.focus(); }
    else if (fai === 'prossima') { const p = prossima(); if (p) apri(p.email); }
    else if (fai === 'elimina') $('.azioni', lettura).innerHTML = '<b>Eliminare tutta la conversazione? Non si può annullare.</b><button type="button" class="pericolo pieno" data-fai="elimina-si">Sì, elimina</button><button type="button" class="secondario" data-fai="elimina-no">Annulla</button>';
    else if (fai === 'elimina-no') azioni();
    else if (['archivia', 'riapri', 'elimina-si'].includes(fai)) {
      const email = C.email, ultima = C.ultima; b.disabled = true;
      const d = await chiedi(fai === 'elimina-si' ? 'elimina' : fai, { email, ultima });
      if (C?.email !== email) return;
      if (d.errore) { b.disabled = false; detto(d.errore); return; }
      if (fai === 'archivia') { await rileggi(); if (C.aperta) { numeri(d); detto('Nel frattempo è arrivata un’altra mail: resta fra le nuove.'); } else fatta(d, 'Conversazione archiviata.'); }
      else { bozze.scrivi(email, null); C = null; await carica(); }
    }
  });
  lista.addEventListener('click', (e) => {
    const r = e.target.closest('.riga');
    if (r) apri(r.dataset.email); else if (e.target.id === 'altre') { e.target.disabled = true; carica(righe.length); }
  });
  for (const b of D.querySelectorAll('[data-vista]')) b.addEventListener('click', () => mostraVista(b.dataset.vista));
  let attesa; $('#cerca').addEventListener('input', (e) => { clearTimeout(attesa); attesa = setTimeout(() => { q = e.target.value.trim(); C = null; carica(); }, 250); });

  // ---- mail arrivate mentre la pagina è aperta: un controllo al minuto, senza toccare quello che si sta scrivendo
  setInterval(async () => {
    if (D.hidden || occupata || vista === 'impostazioni') return;
    const mio = giro, d = await chiedi('elenco', { vista: 'nuove', q: '', da: 0 });
    if (d.errore || mio !== giro || occupata) return;
    numeri(d);
    if (vista === 'nuove' && !q && JSON.stringify(d.righe.map((r) => [r.email, r.arrivata])) !== JSON.stringify(righe.filter((r) => !finite.has(r.email)).slice(0, d.righe.length).map((r) => [r.email, r.arrivata]))) {
      finite = new Set(); righe = d.righe; altre = d.altre; disegnaElenco();
    }
    const aperta = C && d.righe.find((r) => r.email === C.email);
    if (aperta && C.messaggi && !C.messaggi.some((m) => !m.mio && m.quando === aperta.arrivata)) { await rileggi(); if (C) detto('È arrivata un’altra mail da questa persona.'); }
  }, 60000);

  const altezza = () => { let h = innerHeight; try { h = top.innerHeight; } catch { /* finestra di un altro sito */ } main.style.setProperty('--alta', Math.max(320, h - 210) + 'px'); };
  addEventListener('resize', altezza); altezza();
  for (const b of D.querySelectorAll('[data-vista]')) b.setAttribute('aria-pressed', b.dataset.vista === vista);
  $('#posta').hidden = vista === 'impostazioni'; $('#impostazioni').hidden = vista !== 'impostazioni';
  if (vista === 'impostazioni') { vista = 'nuove'; disegnaElenco(); vista = 'impostazioni'; memoriaIa.alta(); } else disegnaElenco();
  numeri(S.posta);
}`;

const CSS = `:root{--fondo:#faf8f2;--carta:#fff;--testo:#22302f;--grigio:#5a6664;--filo:#ddd6c8;--verde:#2f6f68;--tenue:#eef5f2;--rosso:#8a4a3a;--campo:#fff;--orlo:#b9cfca}
*{box-sizing:border-box}body{font-family:'Source Sans 3',system-ui,sans-serif;background:var(--fondo);color:var(--testo);margin:0;padding:24px 16px;line-height:1.45}
main{max-width:1080px;margin:0 auto}h1,h2{font-family:Georgia,serif;font-weight:600}h1{margin:0 0 12px}a{color:var(--verde)}[hidden]{display:none!important}
.piccolo{font-size:13px;color:var(--grigio)}.vuoto{color:var(--grigio);padding:22px 16px;margin:0}
button{font:inherit;font-size:14px;font-weight:600;background:var(--verde);color:#fff;border:1px solid var(--verde);border-radius:999px;padding:6px 15px;cursor:pointer}
button.secondario{background:transparent;color:var(--verde)}button.pericolo{color:var(--rosso);border-color:#d9b9ae}button.pieno{background:#8a4a3a;color:#fff}button:disabled{opacity:.55;cursor:default}
:focus-visible{outline:2px solid var(--verde);outline-offset:2px}
.testata{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;border-bottom:1px solid var(--filo);margin:0 0 14px}
.testata button{background:none;border:0;border-bottom:3px solid transparent;border-radius:0;color:var(--grigio);font-size:16px;padding:8px 2px}
.testata button[aria-pressed=true]{color:var(--testo);border-color:var(--verde)}.testata [data-n]{font-weight:400;margin-left:5px}.testata .ultima{margin-left:auto;font-size:14px;font-weight:400}
#cerca{font:inherit;font-size:16px;width:100%;max-width:340px;border:1px solid var(--orlo);border-radius:999px;padding:7px 15px;background:var(--campo);color:inherit;margin:0 0 12px}
#lista{background:var(--carta);border:1px solid var(--filo);border-radius:12px;overflow:hidden}#lista>ul{list-style:none;margin:0;padding:0}#lista>ul>li+li{border-top:1px solid var(--filo)}#lista>p:not(.vuoto){margin:12px 16px}
.riga{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr) 105px 62px;gap:4px 16px;align-items:baseline;width:100%;text-align:left;background:none;border:0;border-radius:0;color:inherit;padding:11px 16px;font-size:16px;font-weight:400}
.riga:hover{background:var(--tenue)}.riga[aria-expanded=true]{background:var(--tenue);box-shadow:inset 3px 0 var(--verde)}.riga:focus-visible{outline-offset:-2px}
.nome,.mail{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nome{font-weight:700}.mail{color:var(--grigio);font-size:15px}.quando{font-size:13px;color:var(--grigio);text-align:right;white-space:nowrap}
.segno{text-align:right;font-size:13px;font-weight:600;color:var(--verde);white-space:nowrap}.fatta .riga{opacity:.6}[data-spazio=archivio] .nome{font-weight:400}
#lettura{padding:16px 18px 18px}#lettura header{margin:0 0 12px}#lettura h2{font-size:21px;margin:0}#lettura header p{margin:2px 0 0;overflow-wrap:anywhere}.torna{margin:0 0 12px}
.chat{list-style:none;margin:0 0 14px;padding:0;display:flex;flex-direction:column;gap:12px}.chat li{max-width:min(86%,620px)}.chat li>div{white-space:pre-wrap;overflow-wrap:anywhere;border-radius:14px;padding:10px 14px;border:1px solid var(--filo);background:var(--carta)}
.chat .suo{align-self:flex-start}.chat .suo>div{border-bottom-left-radius:4px}.chat .mio{align-self:flex-end;text-align:right}.chat .mio>div{text-align:left;background:var(--tenue);border-color:transparent;border-bottom-right-radius:4px}
.chat .nuova>div{border-color:var(--verde)}.chat summary{cursor:pointer;font-weight:600;color:var(--verde)}.chat details[open] summary{margin-bottom:8px}
.azioni,.fila{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.esito{color:var(--verde);font-weight:600;margin:0 0 10px}
.avviso{background:#fbeee0;border:1px solid #e8c9a3;border-radius:10px;padding:10px 14px;margin:8px 0}
.bozza,.bozza .corpo{display:flex;flex-direction:column;gap:12px}.bozza{background:var(--tenue);border-radius:12px;padding:14px 16px}.fila.larga{justify-content:space-between}.bozza label{font-weight:700}.bozza p{margin:0}.bozza .avviso{font-size:15px}.attesa{font-weight:600;color:var(--verde)}
textarea{font:inherit;font-size:16px;line-height:1.5;width:100%;min-height:180px;resize:vertical;border:1px solid var(--orlo);border-radius:8px;padding:12px 14px;background:var(--campo);color:inherit}
.bozza input{font:inherit;font-size:16px;flex:1 1 220px;min-width:0;border:1px solid var(--orlo);border-radius:999px;padding:6px 15px;background:var(--campo);color:inherit}
main[data-stile=a] #lettura{border-top:1px solid var(--filo);background:var(--fondo)}main[data-stile=a] :is(.torna,#lettura h2){display:none}
main[data-stile=c] #lettura{background:var(--carta);border:1px solid var(--filo);border-radius:12px}main[data-stile=c].aperta :is(#lista,#cerca){display:none}
main[data-stile=b] #lettura{background:var(--carta);border:1px solid var(--filo);border-radius:12px}
@media(min-width:761px){main[data-stile=b] #spazi{display:grid;grid-template-columns:minmax(260px,34%) minmax(0,1fr);gap:14px;align-items:start}main[data-stile=b] #lista{max-height:var(--alta,70vh);overflow-y:auto}
main[data-stile=b] .riga{grid-template-columns:minmax(0,1fr) auto}main[data-stile=b] .nome{order:1}main[data-stile=b] .quando{order:2}main[data-stile=b] .mail{order:3}main[data-stile=b] .segno{order:4;text-align:right}main[data-stile=b] .torna{display:none}}
@media(max-width:760px){.riga{grid-template-columns:minmax(0,1fr) auto;padding:12px 14px}.nome{order:1}.quando{order:2}.mail{order:3}.segno{order:4;text-align:right}.testata .ultima{margin-left:0}#cerca{max-width:none}
main[data-stile=b].aperta :is(#lista,#cerca),main[data-stile=b]:not(.aperta) #lettura{display:none}.chat li{max-width:94%}#lettura{padding:14px}}
.stato{background:var(--carta);border:1px solid var(--filo);border-radius:12px;padding:12px 16px;margin:0 0 14px}.stato h2{font-size:20px;margin:2px 0 10px}.stato h3{font-size:16px;margin:16px 0 4px}.stato form{margin:0}
.numeri{display:flex;flex-wrap:wrap;gap:8px 26px;margin:4px 0 0}.numeri b{font-family:Georgia,serif;font-size:22px;font-weight:600;margin-right:6px}
.riga-stato{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:8px 0}.et{font-size:13px;font-weight:600;color:var(--verde);background:var(--tenue);border-radius:999px;padding:2px 10px}.et.spento{color:var(--grigio)}
.recenti{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-top:10px}.recenti label{font-weight:600;font-size:14px}.recenti select{font:inherit;font-size:16px;max-width:100%;padding:6px 8px;border:1px solid var(--orlo);border-radius:8px;background:var(--campo);color:inherit;margin-left:6px}
.recenti .spunta{font-weight:400;display:flex;gap:6px;align-items:center}.memoria textarea{min-height:130px}.memoria .fila{margin-top:10px}
.dentro .solo-fuori{display:none}.dentro body{background:transparent;padding:0 0 4px;display:flow-root}.dentro main{margin:0;max-width:none}
@media(prefers-color-scheme:dark){.dentro{color-scheme:dark;--fondo:#141b1a;--carta:#192120;--testo:#e6ebe8;--grigio:#a3aeab;--filo:#2b3533;--verde:#8fd0c5;--tenue:#1c2b29;--rosso:#e3826f;--campo:#141b1a;--orlo:#3a4a47}
.dentro button:not(.secondario,.riga,.testata button){background:#2f6f68;border-color:#2f6f68}.dentro button.pieno{background:#8a4a3a;border-color:#8a4a3a}.dentro button.pericolo.secondario{border-color:#6b433a}.dentro .avviso{background:#33291b;border-color:#6b5533}}`;

// d = { vista, posta, memoria, istruzioni, maxMemoria, maxRisposta, indirizzo, saluto (HTML del riquadro «Il saluto»), stile }
export function paginaPosta(d) {
  const linguetta = (v, testo, n) => `<button type="button" data-vista="${v}"${n === undefined ? ' class="ultima"' : ''}>${testo}${n === undefined ? '' : `<span data-n="${v}">${n}</span>`}</button>`;
  return new Response(`<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Risposte degli studenti</title><style>${CSS}</style><script>if(self!==top)document.documentElement.classList.add('dentro')</script></head><body><main data-stile="${d.stile}">
<p class="piccolo solo-fuori"><a href="/admin/sito#risposte">← Dashboard</a></p><h1 class="solo-fuori">Risposte degli studenti</h1>
<div class="testata" role="group" aria-label="Posta">${linguetta('nuove', 'Nuove mail', d.posta.nuove)}${linguetta('archivio', 'Archivio', d.posta.archivio)}${linguetta('impostazioni', 'Impostazioni')}</div>
<section id="posta"><input type="search" id="cerca" maxlength="80" placeholder="Cerca un nome o un indirizzo" aria-label="Cerca un nome o un indirizzo" autocomplete="off">
<div id="spazi"><div id="lista"></div><section id="lettura" aria-label="Conversazione" hidden></section></div></section>
<section id="impostazioni" hidden>${d.saluto}
<section class="stato memoria" id="memoria"><h2>Memoria dell’IA</h2><p class="piccolo quante">${d.istruzioni ? d.istruzioni === 1 ? '1 istruzione' : d.istruzioni + ' istruzioni' : 'vuota'}</p>
<p class="piccolo"><label for="testo-memoria">Opus 5.6 la rilegge prima di scrivere ogni risposta. Un’istruzione per riga: come rispondere, che cosa proporre, informazioni che sul sito non ci sono. Per toglierne una cancella la riga.</label></p>
<textarea id="testo-memoria" maxlength="${d.maxMemoria}" rows="5" placeholder="Per esempio: Se chiedono una lezione individuale, chiedi prima la data dell’esame.">${esc(d.memoria)}</textarea>
<div class="fila"><button type="button" disabled>Salva la memoria</button><span class="piccolo" role="status"></span></div></section>
<p class="piccolo">Chi risponde all’email «Un saluto da Carmine» scrive a ${esc(d.indirizzo)}: i messaggi arrivano in «Nuove mail».</p></section>
</main><template id="bozza">${BOZZA(d.maxRisposta)}</template><script type="application/json" id="dati">${jsonSicuro({ vista: d.vista, posta: d.posta })}</script><script>(${cliente})()</script></body></html>`,
  { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}
