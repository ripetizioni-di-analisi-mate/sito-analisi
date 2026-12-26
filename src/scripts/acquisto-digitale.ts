import { datiIntestatario, preparaIndirizzo } from '../lib/campi-fattura';

const pagina = document.querySelector<HTMLElement>('[data-acquisto-digitale]')!;
const en = pagina.dataset.lingua === 'en';
const es = pagina.dataset.lingua === 'es';
const pref = es ? '/es' : en ? '/en' : '';
const nomi: Record<string,string> = JSON.parse(pagina.dataset.materie || '{}');
const form = document.querySelector<HTMLFormElement>('#modulo-digitale')!;
const stato = document.getElementById('stato-acquisto')!;
const errore = document.getElementById('errore-acquisto')!;
const azione = document.querySelector<HTMLAnchorElement>('#azione-acquisto')!;
const paga = document.querySelector<HTMLButtonElement>('#paga-digitale')!;
const annullaPendente = document.querySelector<HTMLButtonElement>('#annulla-pendente')!;
const params = new URLSearchParams(location.search);
const tipo = params.get('tipo');
const slug = params.get('slug') || '';
const materie = (params.get('materie') || '').split(',').filter(Boolean);
const selezione = tipo === 'materie' ? { tipo, materie }
  : tipo === 'video' ? { tipo, pacchetto: params.get('pacchetto') }
  : tipo === 'post' ? { tipo }
  : { tipo, slug };
// Regalo (worker/regali.mjs): stesso pagamento, il materiale va a chi riceve il codice. Solo in italiano.
const regalo = params.get('regalo') === '1' && !en && !es;
const sezioneRegalo = document.getElementById('dati-regalo');
const campo = <T extends HTMLElement = HTMLInputElement>(nome: string) => form.querySelector<T>(`[name="${nome}"]`);
function consegnaRegalo() {
  const perEmail = campo('regaloConsegna')?.form && new FormData(form).get('regaloConsegna') !== 'mano';
  const blocco = document.getElementById('regalo-per-email');
  if (blocco) blocco.hidden = !perEmail;
  const email = campo('regaloEmail');
  if (email) email.required = Boolean(perEmail);
}
if (regalo && sezioneRegalo) {
  sezioneRegalo.hidden = false;
  document.querySelector('.acquisto h1')!.textContent = 'Il tuo regalo';
  document.getElementById('nota-fattura')!.textContent = 'Inserisci i dati della persona a cui intestare la fattura, cioè di chi paga il regalo.';
  campo('regaloDa')!.required = true;
  const giorno = campo('regaloGiorno')!;
  const oggi = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  giorno.min = oggi;
  giorno.max = new Date(Date.parse(oggi) + 90 * 86400000).toISOString().slice(0, 10);
  for (const r of form.querySelectorAll<HTMLInputElement>('[name="regaloConsegna"]')) r.addEventListener('change', consegnaRegalo);
  // tornando da Stripe senza pagare il biglietto resta com'era (solo in questa scheda del browser)
  try {
    const salvato = JSON.parse(sessionStorage.getItem('biglietto-regalo') || 'null');
    if (salvato) {
      for (const [nome, chiave] of [['regaloDa', 'da'], ['regaloA', 'a'], ['regaloMessaggio', 'messaggio'], ['regaloEmail', 'email'], ['regaloGiorno', 'giorno']])
        if (typeof salvato[chiave] === 'string') campo<HTMLInputElement>(nome)!.value = salvato[chiave];
      if (giorno.value && giorno.value < oggi) giorno.value = '';
      const scelta = form.querySelector<HTMLInputElement>(`[name="regaloConsegna"][value="${salvato.consegna === 'mano' ? 'mano' : 'email'}"]`);
      if (scelta) scelta.checked = true;
    }
  } catch { /* senza memoria della scheda il modulo parte vuoto */ }
  consegnaRegalo();
}
function datiRegalo(f: FormData) {
  const consegna = f.get('regaloConsegna') === 'mano' ? 'mano' : 'email';
  return { da: f.get('regaloDa'), a: f.get('regaloA'), messaggio: f.get('regaloMessaggio'), consegna,
    ...(consegna === 'email' ? { email: f.get('regaloEmail'), giorno: f.get('regaloGiorno') || '' } : {}) };
}
const catalogo = regalo ? '/regala' : pref + '/prezzi';
const aggiornaIndirizzo = preparaIndirizzo(form.querySelector<HTMLElement>('[data-campi-fattura]')!);
const formatta = (centesimi: number) => (centesimi / 100).toLocaleString(es ? 'es-ES' : en ? 'en-IE' : 'it-IT', {style: 'currency', currency: 'EUR'});
const messaggioRete = es ? 'No se ha podido establecer la conexión. Inténtalo de nuevo.' : en ? 'Could not connect. Please try again.' : 'Connessione non disponibile. Riprova.';
let totaleAtteso: number;
let occupato = false;
// Codice promozionale (worker/codici-promo.mjs): si può passare anche nel link, ?codice=NATALE20
let codice = (params.get('codice') || '').trim().toUpperCase();
const codiceApri = document.querySelector<HTMLButtonElement>('#codice-apri')!;
const codiceCampo = document.getElementById('codice-campo')!;
const codiceInput = document.querySelector<HTMLInputElement>('#codice-input')!;
const codiceApplica = document.querySelector<HTMLButtonElement>('#codice-applica')!;
const codiceEsito = document.getElementById('codice-esito')!;
const codiceTogli = document.querySelector<HTMLButtonElement>('#codice-togli')!;
function apriCodice() {
  codiceApri.hidden = true;
  codiceCampo.hidden = false;
}
function esitoCodice(c?: { codice: string; stato: string; percentuale?: number }) {
  codiceEsito.className = 'codice-esito';
  codiceTogli.hidden = true;
  if (!codice || !c) { codiceEsito.textContent = ''; return; }
  const nome = c.codice || codice;
  const testi: Record<string, string> = es ? {
    applicato: `Se ha aplicado el código ${nome} con un ${c.percentuale} % de descuento.`,
    inferiore: `El código ${nome} ofrece un descuento del ${c.percentuale} %. Se mantiene el descuento que ya tenías porque es mayor.`,
    scaduto: `El código ${nome} ha caducado.`,
    usato: `Ya has utilizado el código ${nome}.`,
    inesistente: `El código ${nome} no es válido.`,
  } : en ? {
    applicato: `Code ${nome} applied: −${c.percentuale}%.`,
    inferiore: `The code ${nome} gives ${c.percentuale}%: you already have a higher discount, which stays applied.`,
    scaduto: `The code ${nome} has expired.`,
    usato: `You have already used the code ${nome}.`,
    inesistente: `The code ${nome} is not valid.`,
  } : {
    applicato: `Codice ${nome} applicato: −${c.percentuale}%.`,
    inferiore: `Il codice ${nome} dà il ${c.percentuale}%: hai già uno sconto più alto, che resta applicato.`,
    scaduto: `Il codice ${nome} è scaduto.`,
    usato: `Hai già usato il codice ${nome}.`,
    inesistente: `Il codice ${nome} non è valido.`,
  };
  codiceEsito.textContent = testi[c.stato] || testi.inesistente;
  codiceEsito.classList.add(c.stato === 'applicato' ? 'ok' : c.stato === 'inferiore' ? 'info' : 'no');
  codiceTogli.hidden = false;
}
codiceApri.addEventListener('click', () => { apriCodice(); codiceInput.focus(); });
async function applicaCodice() {
  const nuovo = codiceInput.value.trim().toUpperCase();
  if (!nuovo || occupato) return;
  codice = nuovo;
  codiceApplica.disabled = true;
  errore.textContent = '';
  try { await preventivo(); }
  catch (err) { errore.textContent = err instanceof TypeError ? messaggioRete : (err as Error).message; }
  finally { codiceApplica.disabled = false; }
}
codiceApplica.addEventListener('click', applicaCodice);
codiceInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); applicaCodice(); } });
codiceTogli.addEventListener('click', async () => {
  codice = '';
  codiceInput.value = '';
  try { await preventivo(); } catch (err) { errore.textContent = (err as Error).message; }
  codiceInput.focus();
});
if (codice) { codiceInput.value = codice; apriCodice(); }

for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href="/acquisto"],a[href="/en/acquisto"],a[href="/es/acquisto"]')) {
  const ricerca = new URLSearchParams(location.search);
  ricerca.delete('lingua');
  a.search = ricerca.toString();
}

function mostraAzione(testo: string, href: string) {
  azione.textContent = testo;
  azione.href = href;
  azione.hidden = false;
}

function accesso() {
  form.hidden = true;
  stato.textContent = regalo ? 'Per pagare il regalo serve un account: accedi oppure creane uno gratuito. Lì ritrovi il codice del regalo e la fattura.'
    : es ? 'Inicia sesión con la cuenta que vas a utilizar o que utilizaste para esta compra.' : en ? 'Sign in to the account for this purchase.' : 'Accedi all’account con cui vuoi acquistare o hai acquistato il materiale.';
  mostraAzione(regalo ? 'Accedi o crea un account' : es ? 'Iniciar sesión' : en ? 'Sign in' : 'Accedi', pref + '/accedi?' + new URLSearchParams({ dopo: location.pathname + location.search }));
}

// Il contratto e Stripe restano in italiano. Le risposte del servizio si presentano in spagnolo.
const erroresES: Record<string, string> = {
  'Controlla i dati di fatturazione inseriti.': 'Revisa los datos de facturación.',
  'Seleziona il Paese di residenza dell’intestatario.': 'Selecciona el país de residencia del titular de la factura.',
  'Completa nome, cognome, indirizzo e comune di residenza dell’intestatario.': 'Completa el nombre, los apellidos, la dirección y el municipio del titular de la factura.',
  'Il CAP italiano deve avere cinque cifre.': 'El código postal italiano debe tener cinco cifras.',
  'Inserisci la sigla della provincia (due lettere).': 'Introduce el código de la provincia italiana (dos letras).',
  'Controlla il codice fiscale dell’intestatario della fattura.': 'Revisa el código fiscal italiano del titular de la factura.',
  'Ricarica la pagina per leggere le condizioni di vendita aggiornate.': 'Vuelve a cargar la página para leer las condiciones de venta actualizadas.',
  'Accetta le condizioni di vendita per continuare.': 'Acepta las condiciones de venta para continuar.',
  'Il prezzo è cambiato. Aggiorna il riepilogo prima di pagare.': 'El precio ha cambiado. Actualiza el resumen del pedido antes de pagar.',
  'Hai già acquistato questo materiale.': 'Ya has comprado este material.',
  'Hai già accesso a questo materiale. Controlla il tuo account prima di acquistare.': 'Ya tienes acceso a este material. Revisa tu cuenta antes de comprarlo.',
  'Il tuo account è cambiato. Aggiorna il riepilogo prima di pagare.': 'Ha habido cambios en tu cuenta. Actualiza el resumen del pedido antes de pagar.',
  'Pagamento già aperto o limite di tentativi raggiunto. Riprova più tardi.': 'Hay un pago pendiente o se ha alcanzado el límite de intentos. Inténtalo más tarde.',
  'Hai già un pagamento aperto per questo acquisto o sconto. Puoi annullarlo prima di riprovare.': 'Tienes un pago pendiente para esta compra o descuento. Puedes cancelarlo antes de volver a intentarlo.',
  'Verifica lo stato del pagamento prima di riprovare.': 'Comprueba el estado del pago antes de volver a intentarlo.',
  'Pagamento temporaneamente non disponibile.': 'El pago no está disponible en este momento.',
  'Non è stato possibile aprire il pagamento. Riprova tra poco.': 'No se ha podido iniciar el pago. Inténtalo de nuevo en unos minutos.',
  'Ordine non trovato.': 'No se ha encontrado el pedido.',
  'Sessione non valida.': 'La sesión no es válida.',
  'Verifica del pagamento in corso. Riprova.': 'Estamos verificando el pago. Vuelve a intentarlo en unos instantes.',
  'Sessione in preparazione. Riprova tra due minuti.': 'Se está preparando la sesión de pago. Vuelve a intentarlo en dos minutos.',
  'Verifica il tuo ordine.': 'Revisa tu pedido.',
  'Verifica il tuo ordine prima di riprovare.': 'Revisa el pedido antes de volver a intentarlo.',
  'Tutti i PDF dei post si scaricano gratis con un account.': 'Puedes descargar gratis todos los PDF de las publicaciones si tienes una cuenta.',
};
async function richiedi(rotta: string, dati?: Record<string,unknown>) {
  const r = await fetch('/api/acquisti/' + rotta, dati ? {
    method: 'POST', cache: 'no-store', headers: { 'content-type': 'application/json' }, body: JSON.stringify(dati),
  } : { cache: 'no-store' });
  const d = await r.json();
  if (r.status === 401) { accesso(); return null; }
  if (r.status === 409 && typeof d.pendente === 'string') {
    annullaPendente.dataset.ordine = d.pendente;
    annullaPendente.hidden = false;
  }
  if (!r.ok && es) throw new Error(erroresES[d.errore] || 'Este pedido no está disponible. Revisa tu selección e inténtalo de nuevo.');
  if (!r.ok) throw new Error(d.errore || (en ? 'This order is unavailable. Check your selection and try again.' : 'Questo acquisto non è disponibile. Controlla la selezione e riprova.'));
  return d;
}

async function preventivo() {
  const d = await richiedi('preventivo', { ...selezione, lingua: en ? 'en' : 'it', ...(codice ? { codice } : {}), ...(regalo ? { regalo: true } : {}) });
  if (!d) return;
  esitoCodice(d.codice);
  if (!Number.isSafeInteger(d.totale) || d.totale <= 0) throw new Error(es ? 'El precio no está disponible.' : en ? 'The price is unavailable.' : 'Il prezzo non è disponibile.');
  totaleAtteso = d.totale;
  const titolo = tipo === 'materia' && nomi[slug] ? nomi[slug]
    : es && tipo === 'materie' ? 'Paquete de asignaturas' : d.titolo;
  document.getElementById('titolo-prodotto')!.textContent = (regalo ? 'Regalo: ' : '') + titolo;
  const elenco = document.getElementById('voci-prodotto')!;
  if (tipo === 'materie') {
    elenco.textContent = materie.map((s) => nomi[s] || s).join(' · ');
    elenco.hidden = false;
  } else if (tipo === 'post') {
    elenco.textContent = es ? 'Todos los PDF de los carruseles publicados en Instagram, sin límite de descargas.' : 'I PDF di tutti i caroselli pubblicati su Instagram, senza limite di download.';
    elenco.hidden = false;
  }
  const sconto = document.getElementById('sconto-digitale')!;
  // Una riga per ogni sconto, nell'ordine in cui si applica; il 10% del primo acquisto dice che dipende dall'iscrizione.
  const righe: string[] = (Array.isArray(d.sconti) ? d.sconti : []).map((s: { tipo: string; percentuale: number; importo: number }) => {
    const quanto = `−${s.percentuale}% (−${formatta(s.importo)})`;
    if (s.tipo === 'pacchetto') return (es ? 'Descuento por paquete ' : en ? 'Bundle discount ' : 'Sconto pacchetto ') + quanto;
    if (s.tipo === 'benvenuto') return (es ? 'Descuento de bienvenida ' : en ? 'Sign-up discount ' : 'Sconto iscrizione ') + quanto
      + (es ? ', por registrarte' : en ? ', thanks to your account' : ', grazie alla tua iscrizione');
    if (s.tipo === 'amico' || s.tipo === 'premio') return (es ? 'Descuento por invitación ' : en ? 'Invite a friend ' : 'Invita un amico ') + quanto;
    if (s.tipo === 'codice') return (es ? 'Código promocional ' : en ? 'Promo code ' : 'Codice promozionale ') + quanto;
    return (es ? 'Descuento personal ' : en ? 'Personal discount ' : 'Sconto riservato ') + quanto;
  });
  if (righe.length && Number.isSafeInteger(d.listino) && d.listino > d.totale)
    righe.unshift((es ? 'Precio sin descuentos: ' : en ? 'Price without discounts: ' : 'Prezzo senza sconti: ') + formatta(d.listino));
  if (!righe.length && d.percentuale > 0) righe.push(es ? `Se ha aplicado un descuento del ${d.percentuale} %` : en ? `${d.percentuale}% discount included` : `Sconto del ${d.percentuale}% incluso`);
  sconto.hidden = !righe.length;
  sconto.textContent = righe.join('\n');
  const importo = formatta(totaleAtteso);
  document.getElementById('totale-digitale')!.textContent = importo;
  paga.textContent = (es ? 'Continuar a Stripe · ' : en ? 'Continue to Stripe · ' : 'Continua su Stripe · ') + importo;
  paga.disabled = false;
  form.hidden = false;
}

async function esito(sessione: string, tentativo = 0): Promise<void> {
  const d = await richiedi('stato?session_id=' + encodeURIComponent(sessione));
  if (!d) return;
  if (d.stato === 'pagato' && d.regalo) {
    try { sessionStorage.removeItem('biglietto-regalo'); } catch { /* facoltativo */ }
    stato.textContent = es ? 'Pago confirmado. El regalo está listo. En la tarjeta encontrarás el código y el enlace para el destinatario. También te hemos enviado un correo con esos datos.' : 'Pagamento confermato. Il regalo è pronto: nel biglietto trovi il codice e il link per chi lo riceve. Ti è arrivata anche un’email con gli stessi dati.';
    mostraAzione(es ? 'Abrir la tarjeta de regalo (en italiano)' : 'Apri il biglietto del regalo', new URL(d.destinazione, location.origin).pathname.startsWith('/regalo/') ? d.destinazione : '/regala');
    try {
      const chiave = 'misurato-' + sessione;
      const misura = (window as any).misura;
      if (misura && !sessionStorage.getItem(chiave)) {
        misura('acquisto', { valore: d.totale / 100, valuta: 'EUR', id: sessione, voce: 'Regalo: ' + d.titolo });
        sessionStorage.setItem(chiave, '1');
      }
    } catch { /* la conferma funziona anche con le statistiche disattivate */ }
    return;
  }
  if (d.stato === 'pagato') {
    stato.textContent = es ? 'Pago confirmado. El material que has comprado ya está disponible en tu cuenta.' : en ? 'Payment confirmed. Your purchase is now available in your account.' : 'Pagamento confermato. Il materiale acquistato è disponibile nel tuo account.';
    const destinazione = new URL(d.destinazione || pref + '/account', location.origin);
    if (es && destinazione.pathname === '/account') destinazione.pathname = pref + '/account';
    mostraAzione(es ? 'Abrir el material' : en ? 'Open your purchase' : 'Apri il materiale', destinazione.origin === location.origin ? destinazione.href : pref + '/account');
    try {
      const chiave = 'misurato-' + sessione;
      const misura = (window as any).misura;
      if (misura && !sessionStorage.getItem(chiave)) {
        misura('acquisto', { valore: d.totale / 100, valuta: 'EUR', id: sessione, voce: d.titolo });
        sessionStorage.setItem(chiave, '1');
      }
    } catch { /* la conferma funziona anche con le statistiche disattivate */ }
    return;
  }
  if (d.stato === 'scaduto') {
    stato.textContent = es ? 'La sesión de pago ha caducado. Vuelve al catálogo para empezar de nuevo.' : en ? 'This payment session has expired. Return to the catalogue to start again.' : 'La sessione di pagamento è scaduta. Puoi ripartire dal catalogo.';
    mostraAzione(regalo ? 'Scegli il regalo' : es ? 'Ver asignaturas' : en ? 'Browse subjects' : 'Vai alle materie', catalogo);
    return;
  }
  if (d.stato === 'fallito') {
    stato.textContent = es ? 'El pago no se ha completado. Puedes intentarlo de nuevo con otro método de pago.' : en ? 'Your payment was unsuccessful. You can try again with another payment method.' : 'Il pagamento non è riuscito. Puoi riprovare con un altro metodo di pagamento.';
    mostraAzione(es ? 'Volver a intentarlo' : en ? 'Try again' : 'Riprova', es && d.riprova?.startsWith('/acquisto?') ? pref + d.riprova : d.riprova);
    return;
  }
  if (d.stato === 'in_elaborazione') {
    stato.textContent = es ? 'Estamos procesando el pago. Te enviaremos un correo cuando se confirme. Puedes consultar su estado aquí.' : en ? 'Your payment is processing. We’ll email you when it is confirmed. You can check its status here.' : 'Il pagamento è in elaborazione. Ti invieremo un’email di conferma quando sarà completato. Puoi controllare lo stato da qui.';
    mostraAzione(es ? 'Consultar el estado del pago' : en ? 'Check payment status' : 'Controlla lo stato del pagamento', location.href);
    return;
  }
  if (tentativo >= 15) {
    stato.textContent = es ? 'Seguimos verificando el pago. Vuelve a consultar su estado en unos instantes.' : en ? 'Your payment is still being verified. You can check again here in a moment.' : 'La verifica del pagamento è ancora in corso. Tra poco puoi controllare nuovamente lo stato da qui.';
    mostraAzione(es ? 'Consultar el estado del pago' : en ? 'Check payment status' : 'Controlla lo stato del pagamento', location.href);
    return;
  }
  stato.textContent = es ? 'Verificando el pago y activando el acceso al material…' : en ? 'Checking your payment and activating your purchase…' : 'Verifica del pagamento e attivazione del materiale in corso…';
  await new Promise((ok) => setTimeout(ok, 2000));
  return esito(sessione, tentativo + 1);
}

async function apri() {
  // Il biglietto regalo è disponibile solo in italiano. Non convertirlo in un acquisto personale.
  if (es && params.get('regalo') === '1') {
    params.set('lingua', 'it');
    location.replace('/acquisto?' + params);
    return;
  }
  const sessione = params.get('session_id');
  if (sessione) return esito(sessione);
  const annullato = params.get('annullato');
  if (annullato) {
    const d = await richiedi('annulla', { id: annullato });
    if (!d) return;
    if (d.stato === 'in_elaborazione') return mostraStatoSessione(d.sessione);
    if (d.stato === 'pagato') {
      stato.textContent = es ? 'El pago ya está confirmado. El material está disponible en tu cuenta.' : en ? 'Payment already confirmed. Your purchase is available in your account.' : 'Il pagamento risulta già confermato. Il materiale è disponibile nel tuo account.';
      mostraAzione(es ? 'Ir a tu cuenta' : en ? 'Go to your account' : 'Vai al tuo account', pref + '/account');
      return;
    }
    if (!['scaduto', 'fallito'].includes(d.stato)) throw new Error(es ? 'Comprueba el estado del pago anterior antes de volver a intentarlo.' : en ? 'Check the status of your previous payment before trying again.' : 'Verifica lo stato del pagamento precedente prima di riprovare.');
    params.delete('annullato');
    history.replaceState(null, '', location.pathname + '?' + params);
    stato.textContent = es ? 'El pago anterior no se completó. Puedes revisar tu pedido a continuación.' : en ? 'The previous payment was not completed. You can review the order below.' : 'Il pagamento precedente non è stato completato. Qui puoi ricontrollare l’ordine.';
  } else stato.textContent = '';
  if (!['materia','videocorso','materie','video','post'].includes(tipo || '')) {
    stato.textContent = es ? 'Elige una asignatura o un curso para iniciar la compra.' : en ? 'Choose a subject or course to start your order.' : 'Scegli una materia o un videocorso per iniziare l’acquisto.';
    mostraAzione(regalo ? 'Scegli il regalo' : es ? 'Ver asignaturas' : en ? 'Browse subjects' : 'Vai alle materie', catalogo);
    return;
  }
  await preventivo();
}

function mostraStatoSessione(sessione: string) {
  location.assign(location.pathname + '?' + new URLSearchParams({ session_id: sessione }));
}

annullaPendente.addEventListener('click', async () => {
  annullaPendente.disabled = true;
  paga.disabled = true;
  try {
    const d = await richiedi('annulla', { id: annullaPendente.dataset.ordine });
    if (!d) return;
    if (d.stato === 'in_elaborazione') return mostraStatoSessione(d.sessione);
    annullaPendente.hidden = true;
    if (d.stato === 'pagato') {
      form.hidden = true;
      stato.textContent = es ? 'El pago anterior ya está confirmado.' : en ? 'Your previous payment was confirmed.' : 'Il pagamento precedente è già stato confermato.';
      mostraAzione(es ? 'Ir a tu cuenta' : en ? 'Go to your account' : 'Vai al tuo account', pref + '/account');
      return;
    }
    errore.textContent = '';
    await preventivo();
    stato.textContent = es ? 'El pago anterior no se completó. Puedes continuar con los datos de facturación que aparecen a continuación.' : en ? 'The previous payment was not completed. You can now use the billing details below.' : 'Il pagamento precedente non è stato completato. Puoi proseguire con i dati di fatturazione qui sotto.';
  } catch (err) { errore.textContent = err instanceof TypeError ? messaggioRete : (err as Error).message; }
  finally { annullaPendente.disabled = false; }
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (occupato || paga.disabled) return;
  aggiornaIndirizzo();
  if (!form.reportValidity()) return;
  const f = new FormData(form);
  occupato = true;
  paga.disabled = true;
  errore.textContent = '';
  const biglietto = regalo ? datiRegalo(f) : null;
  if (biglietto) try { sessionStorage.setItem('biglietto-regalo', JSON.stringify(biglietto)); } catch { /* facoltativo */ }
  try {
    const d = await richiedi('checkout', { ...selezione, lingua: en ? 'en' : 'it', totaleAtteso, ...(codice ? { codice } : {}),
      ...(regalo ? { regalo: biglietto } : {}),
      fatturazione: datiIntestatario(f), versioneCondizioni: f.get('versioneCondizioni'), condizioni: f.has('condizioni') });
    if (!d) return;
    if (d.sessione) return mostraStatoSessione(d.sessione);
    const url = new URL(d.url);
    if (url.origin !== 'https://checkout.stripe.com') throw new Error(es ? 'El enlace de pago no está disponible.' : en ? 'Payment link unavailable.' : 'Link al pagamento non disponibile.');
    location.assign(url.href);
  } catch (err) {
    errore.textContent = err instanceof TypeError ? messaggioRete : (err as Error).message;
    try { await preventivo(); } catch { form.hidden = true; stato.textContent = errore.textContent; }
    occupato = false;
  }
});
apri().catch((err) => {
  stato.textContent = err instanceof TypeError ? messaggioRete : err.message;
  mostraAzione(es ? 'Volver a tu cuenta' : en ? 'Back to your account' : 'Vai al tuo account', pref + '/account');
});
