import { datiIntestatario, preparaIndirizzo } from '../lib/campi-fattura';

const pagina = document.querySelector<HTMLElement>('[data-acquisto-digitale]')!;
const de = pagina.dataset.lingua === 'de', fr = pagina.dataset.lingua === 'fr';
const en = pagina.dataset.lingua === 'en';
const es = pagina.dataset.lingua === 'es';
const pref = es ? '/es' : fr ? "/fr" : de ? '/de' : en ? '/en' : '';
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
const regalo = params.get('regalo') === '1' && !en && !es && !de && !fr;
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
const catalogo = pref + '/prezzi';
const aggiornaIndirizzo = preparaIndirizzo(form.querySelector<HTMLElement>('[data-campi-fattura]')!);
const formatta = (centesimi: number) => (centesimi / 100).toLocaleString(es ? 'es-ES' : fr ? "fr-FR" : de ? "de-DE" : en ? 'en-IE' : 'it-IT', {style: 'currency', currency: 'EUR'});
const messaggioRete = es ? 'No se ha podido establecer la conexión. Inténtalo de nuevo.' : fr ? "Connexion impossible. Réessaie." : de ? "Verbindung fehlgeschlagen. Bitte versuche es erneut." : en ? 'Could not connect. Please try again.' : 'Connessione non disponibile. Riprova.';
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
  } : fr ? { applicato: `Code ${nome} appliqué, soit −${c.percentuale} %.`, inferiore: `Le code ${nome} donne droit à ${c.percentuale} % de réduction. Tu bénéficies déjà d’une remise plus avantageuse, que nous conservons.`, scaduto: `Le code ${nome} a expiré.`, usato: `Tu as déjà utilisé le code ${nome}.`, inesistente: `Le code ${nome} est invalide.` } : de ? { applicato: `Code ${nome} angewendet. Du sparst ${c.percentuale} %.`, inferiore: `Der Code ${nome} gewährt ${c.percentuale} %. Dein höherer Rabatt bleibt erhalten.`, scaduto: `Der Code ${nome} ist abgelaufen.`, usato: `Du hast den Code ${nome} bereits verwendet.`, inesistente: `Der Code ${nome} ist ungültig.` } : en ? {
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

// Per DE e FR i collegamenti sono aggiornati dalla vista Acquisto con la sola selezione.
if (!de && !fr) {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href="/acquisto"],a[href="/en/acquisto"],a[href="/es/acquisto"]')) {
    const ricerca = new URLSearchParams(location.search);
    ricerca.delete('lingua');
    a.search = ricerca.toString();
  }
}

function mostraAzione(testo: string, href: string) {
  azione.textContent = testo;
  azione.href = href;
  azione.hidden = false;
}

function accesso() {
  form.hidden = true;
  stato.textContent = regalo ? 'Per pagare il regalo serve un account: accedi oppure creane uno gratuito. Lì ritrovi il codice del regalo e la fattura.'
    : es ? 'Inicia sesión con la cuenta que vas a utilizar o que utilizaste para esta compra.' : fr ? "Connecte-toi au compte associé à cet achat." : de ? "Melde dich mit dem Konto für diesen Kauf an." : en ? 'Sign in to the account for this purchase.' : 'Accedi all’account con cui vuoi acquistare o hai acquistato il materiale.';
  mostraAzione(regalo ? 'Accedi o crea un account' : es ? 'Iniciar sesión' : fr ? "Se connecter" : de ? "Anmelden" : en ? 'Sign in' : 'Accedi', pref + '/accedi?' + new URLSearchParams({ dopo: location.pathname + location.search }));
}

async function richiedi(rotta: string, dati?: Record<string,unknown>) {
  if (es || en || de || fr) rotta += (rotta.includes('?') ? '&' : '?') + (fr ? 'lingua=fr' : de ? 'lingua=de' : es ? 'lingua=es' : 'lingua=en');
  const r = await fetch('/api/acquisti/' + rotta, dati ? {
    method: 'POST', cache: 'no-store', headers: { 'content-type': 'application/json' }, body: JSON.stringify(dati),
  } : { cache: 'no-store' });
  const d = await r.json();
  if (r.status === 401) { accesso(); return null; }
  if (r.status === 409 && typeof d.pendente === 'string') {
    annullaPendente.dataset.ordine = d.pendente;
    annullaPendente.hidden = false;
  }
  if (!r.ok && es) throw new Error(d.errore || 'Este pedido no está disponible. Revisa tu selección e inténtalo de nuevo.');
  if (!r.ok) throw new Error(d.errore || (fr ? "Cette commande est indisponible. Vérifie ta sélection et réessaie." : de ? "Diese Bestellung ist nicht verfügbar. Überprüfe deine Auswahl und versuche es erneut." : en ? 'This order is unavailable. Check your selection and try again.' : 'Questo acquisto non è disponibile. Controlla la selezione e riprova.'));
  return d;
}

async function preventivo() {
  // Regali non più in vendita dal 27/12/2026 (richiesta di Carmine); l'esito di quelli già pagati resta leggibile.
  if (regalo) throw new Error('I regali non sono più disponibili sul sito.');
  const d = await richiedi('preventivo', { ...selezione, lingua: es ? 'es' : fr ? "fr" : de ? 'de' : en ? 'en' : 'it', ...(codice ? { codice } : {}), ...(regalo ? { regalo: true } : {}) });
  if (!d) return;
  esitoCodice(d.codice);
  if (!Number.isSafeInteger(d.totale) || d.totale <= 0) throw new Error(es ? 'El precio no está disponible.' : fr ? "Le prix est indisponible." : de ? "Der Preis ist nicht verfügbar." : en ? 'The price is unavailable.' : 'Il prezzo non è disponibile.');
  totaleAtteso = d.totale;
  const titolo = tipo === 'materia' && nomi[slug] ? nomi[slug]
    : fr && tipo === 'post' ? 'Toutes les publications Instagram en PDF'
    : de && tipo === 'post' ? 'Alle Instagram-Beiträge als PDF'
    : es && tipo === 'materie' ? 'Paquete de asignaturas' : d.titolo;
  document.getElementById('titolo-prodotto')!.textContent = (regalo ? 'Regalo: ' : '') + titolo;
  const elenco = document.getElementById('voci-prodotto')!;
  if (tipo === 'materie') {
    elenco.textContent = materie.map((s) => nomi[s] || s).join(' · ');
    elenco.hidden = false;
  } else if (tipo === 'post') {
    elenco.textContent = fr ? "Tous les carrousels Instagram en PDF, en téléchargement illimité." : de ? "Alle Instagram-Karussellbeiträge als PDF, unbegrenzt herunterladbar." : en ? 'All PDFs of Instagram carousel posts, with unlimited downloads.' : es ? 'Todos los PDF de los carruseles publicados en Instagram, sin límite de descargas.' : 'I PDF di tutti i caroselli pubblicati su Instagram, senza limite di download.';
    elenco.hidden = false;
  }
  const sconto = document.getElementById('sconto-digitale')!;
  // Una riga per ogni sconto, nell'ordine in cui si applica; il 10% del primo acquisto dice che dipende dall'iscrizione.
  const righe: string[] = (Array.isArray(d.sconti) ? d.sconti : []).map((s: { tipo: string; percentuale: number; importo: number }) => {
    const quanto = `−${s.percentuale}${fr ? ' ' : de ? ' ' : ''}% (−${formatta(s.importo)})`;
    if (s.tipo === 'pacchetto') return (es ? 'Descuento por paquete ' : fr ? "Remise sur le pack " : de ? "Paketrabatt " : en ? 'Bundle discount ' : 'Sconto pacchetto ') + quanto;
    if (s.tipo === 'benvenuto') return (es ? 'Descuento de bienvenida ' : fr ? "Remise à l’inscription " : de ? "Willkommensrabatt " : en ? 'Sign-up discount ' : 'Sconto iscrizione ') + quanto
      + (es ? ', por registrarte' : fr ? ", grâce à ton compte" : de ? "dank deines Kontos" : en ? ', thanks to your account' : ', grazie alla tua iscrizione');
    if (s.tipo === 'amico' || s.tipo === 'premio') return (es ? 'Descuento por invitación ' : fr ? "Réduction de parrainage " : de ? "Freunde einladen " : en ? 'Invite a friend ' : 'Invita un amico ') + quanto;
    if (s.tipo === 'codice') return (es ? 'Código promocional ' : fr ? "Code promo " : de ? "Rabattcode " : en ? 'Promo code ' : 'Codice promozionale ') + quanto;
    return (es ? 'Descuento personal ' : fr ? "Remise personnelle " : de ? "Persönlicher Rabatt " : en ? 'Personal discount ' : 'Sconto riservato ') + quanto;
  });
  if (righe.length && Number.isSafeInteger(d.listino) && d.listino > d.totale)
    righe.unshift((es ? 'Precio sin descuentos: ' : fr ? "Prix avant remises : " : de ? "Preis ohne Rabatte: " : en ? 'Price without discounts: ' : 'Prezzo senza sconti: ') + formatta(d.listino));
  if (!righe.length && d.percentuale > 0) righe.push(es ? `Se ha aplicado un descuento del ${d.percentuale} %` : fr ? `Remise de ${d.percentuale} % incluse` : de ? `${d.percentuale} % Rabatt enthalten` : en ? `${d.percentuale}% discount included` : `Sconto del ${d.percentuale}% incluso`);
  sconto.hidden = !righe.length;
  sconto.textContent = righe.join('\n');
  const importo = formatta(totaleAtteso);
  document.getElementById('totale-digitale')!.textContent = importo;
  paga.textContent = (es ? 'Continuar a Stripe · ' : fr ? "Continuer sur Stripe · " : de ? "Weiter zu Stripe · " : en ? 'Continue to Stripe · ' : 'Continua su Stripe · ') + importo;
  paga.disabled = false;
  form.hidden = false;
}

async function esito(sessione: string, tentativo = 0): Promise<void> {
  const d = await richiedi('stato?session_id=' + encodeURIComponent(sessione));
  if (!d) return;
  if (d.stato === 'pagato' && d.regalo) {
    try { sessionStorage.removeItem('biglietto-regalo'); } catch { /* facoltativo */ }
    stato.textContent = fr ? "Paiement confirmé. Ta carte cadeau est prête, avec un code et un lien à transmettre au destinataire. Nous t’avons également envoyé ces informations par e-mail." : de ? "Zahlung bestätigt. Deine Geschenkkarte mit Code und Link zum Einlösen ist fertig. Wir haben dir die Angaben auch per E-Mail geschickt." : en ? 'Payment confirmed. Your gift card is ready with a code and a link for the recipient. We have also sent you an email with these details.' : es ? 'Pago confirmado. El regalo está listo. En la tarjeta encontrarás el código y el enlace para el destinatario. También te hemos enviado un correo con esos datos.' : 'Pagamento confermato. Il regalo è pronto: nel biglietto trovi il codice e il link per chi lo riceve. Ti è arrivata anche un’email con gli stessi dati.';
    const biglietto = new URL(d.destinazione, location.origin);
    mostraAzione(fr ? "Ouvrir ta carte cadeau" : de ? "Geschenkkarte öffnen" : en ? 'Open your gift card' : es ? 'Abrir la tarjeta de regalo' : 'Apri il biglietto del regalo',
      pref + (biglietto.pathname === '/regalo/biglietto' ? biglietto.pathname + biglietto.search : '/regalo'));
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
    stato.textContent = es ? 'Pago confirmado. El material que has comprado ya está disponible en tu cuenta.' : fr ? "Paiement confirmé. Ton achat est maintenant disponible dans ton compte." : de ? "Zahlung bestätigt. Dein Kauf ist jetzt in deinem Konto verfügbar." : en ? 'Payment confirmed. Your purchase is now available in your account.' : 'Pagamento confermato. Il materiale acquistato è disponibile nel tuo account.';
    const destinazione = new URL(d.destinazione || pref + '/account', location.origin);
    if ((de || es || fr) && destinazione.pathname === '/account') destinazione.pathname = pref + '/account';
    mostraAzione(es ? 'Abrir el material' : fr ? "Accéder à ton achat" : de ? "Kauf öffnen" : en ? 'Open your purchase' : 'Apri il materiale', destinazione.origin === location.origin ? destinazione.href : pref + '/account');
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
    stato.textContent = es ? 'La sesión de pago ha caducado. Vuelve al catálogo para empezar de nuevo.' : fr ? "Cette session de paiement a expiré. Retourne au catalogue pour recommencer." : de ? "Diese Zahlungssitzung ist abgelaufen. Kehre zum Katalog zurück, um neu zu beginnen." : en ? 'This payment session has expired. Return to the catalogue to start again.' : 'La sessione di pagamento è scaduta. Puoi ripartire dal catalogo.';
    mostraAzione(es ? 'Ver asignaturas' : fr ? "Parcourir les matières" : de ? "Fächer ansehen" : en ? 'Browse subjects' : 'Vai alle materie', catalogo);
    return;
  }
  if (d.stato === 'fallito') {
    stato.textContent = es ? 'El pago no se ha completado. Puedes intentarlo de nuevo con otro método de pago.' : fr ? "Le paiement a échoué. Tu peux réessayer avec un autre moyen de paiement." : de ? "Die Zahlung ist fehlgeschlagen. Du kannst es mit einer anderen Zahlungsart erneut versuchen." : en ? 'Your payment was unsuccessful. You can try again with another payment method.' : 'Il pagamento non è riuscito. Puoi riprovare con un altro metodo di pagamento.';
    mostraAzione(es ? 'Volver a intentarlo' : fr ? "Réessayer" : de ? "Erneut versuchen" : en ? 'Try again' : 'Riprova', es && d.riprova?.startsWith('/acquisto?') ? pref + d.riprova : d.riprova);
    return;
  }
  if (d.stato === 'in_elaborazione') {
    stato.textContent = es ? 'Estamos procesando el pago. Te enviaremos un correo cuando se confirme. Puedes consultar su estado aquí.' : fr ? "Ton paiement est en cours de traitement. Nous t’enverrons un e-mail dès sa confirmation. Tu peux suivre son état ici." : de ? "Die Zahlung wird bearbeitet. Wir senden dir eine E-Mail, sobald sie bestätigt ist. Du kannst den Status hier prüfen." : en ? 'Your payment is processing. We’ll email you when it is confirmed. You can check its status here.' : 'Il pagamento è in elaborazione. Ti invieremo un’email di conferma quando sarà completato. Puoi controllare lo stato da qui.';
    mostraAzione(es ? 'Consultar el estado del pago' : fr ? "Vérifier l’état du paiement" : de ? "Zahlungsstatus prüfen" : en ? 'Check payment status' : 'Controlla lo stato del pagamento', location.href);
    return;
  }
  if (tentativo >= 15) {
    stato.textContent = es ? 'Seguimos verificando el pago. Vuelve a consultar su estado en unos instantes.' : fr ? "La vérification de ton paiement est toujours en cours. Tu pourras consulter son état ici dans un instant." : de ? "Deine Zahlung wird noch geprüft. Du kannst den Status gleich noch einmal abrufen." : en ? 'Your payment is still being verified. You can check again here in a moment.' : 'La verifica del pagamento è ancora in corso. Tra poco puoi controllare nuovamente lo stato da qui.';
    mostraAzione(es ? 'Consultar el estado del pago' : fr ? "Vérifier l’état du paiement" : de ? "Zahlungsstatus prüfen" : en ? 'Check payment status' : 'Controlla lo stato del pagamento', location.href);
    return;
  }
  stato.textContent = es ? 'Verificando el pago y activando el acceso al material…' : fr ? "Vérification de ton paiement et activation de ton achat…" : de ? "Deine Zahlung wird geprüft und dein Kauf freigeschaltet…" : en ? 'Checking your payment and activating your purchase…' : 'Verifica del pagamento e attivazione del materiale in corso…';
  await new Promise((ok) => setTimeout(ok, 2000));
  return esito(sessione, tentativo + 1);
}

async function apri() {
  // Il vecchio modulo per pagare un regalo è solo italiano. Non convertirlo in un acquisto personale.
  if ((de || es || en || fr) && params.get('regalo') === '1') {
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
      stato.textContent = es ? 'El pago ya está confirmado. El material está disponible en tu cuenta.' : fr ? "Paiement déjà confirmé. Ton achat est disponible dans ton compte." : de ? "Zahlung bereits bestätigt. Dein Kauf ist in deinem Konto verfügbar." : en ? 'Payment already confirmed. Your purchase is available in your account.' : 'Il pagamento risulta già confermato. Il materiale è disponibile nel tuo account.';
      mostraAzione(es ? 'Ir a tu cuenta' : fr ? "Accéder à ton compte" : de ? "Zum Konto" : en ? 'Go to your account' : 'Vai al tuo account', pref + '/account');
      return;
    }
    if (!['scaduto', 'fallito'].includes(d.stato)) throw new Error(es ? 'Comprueba el estado del pago anterior antes de volver a intentarlo.' : fr ? "Vérifie l’état de ton paiement précédent avant de réessayer." : de ? "Überprüfe den Status deiner letzten Zahlung, bevor du es erneut versuchst." : en ? 'Check the status of your previous payment before trying again.' : 'Verifica lo stato del pagamento precedente prima di riprovare.');
    params.delete('annullato');
    history.replaceState(null, '', location.pathname + '?' + params);
    stato.textContent = es ? 'El pago anterior no se completó. Puedes revisar tu pedido a continuación.' : fr ? "Le paiement précédent n’a pas abouti. Tu peux consulter ta commande ci-dessous." : de ? "Die vorherige Zahlung wurde nicht abgeschlossen. Du kannst die Bestellung unten prüfen." : en ? 'The previous payment was not completed. You can review the order below.' : 'Il pagamento precedente non è stato completato. Qui puoi ricontrollare l’ordine.';
  } else stato.textContent = '';
  if (!['materia','videocorso','materie','video','post'].includes(tipo || '')) {
    stato.textContent = es ? 'Elige una asignatura o un curso para iniciar la compra.' : fr ? "Choisis une matière ou un cours pour commencer ta commande." : de ? "Wähle ein Fach oder einen Kurs aus, um deine Bestellung zu beginnen." : en ? 'Choose a subject or course to start your order.' : 'Scegli una materia o un videocorso per iniziare l’acquisto.';
    mostraAzione(es ? 'Ver asignaturas' : fr ? "Parcourir les matières" : de ? "Fächer ansehen" : en ? 'Browse subjects' : 'Vai alle materie', catalogo);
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
      stato.textContent = es ? 'El pago anterior ya está confirmado.' : fr ? "Ton paiement précédent a été confirmé." : de ? "Deine letzte Zahlung wurde bestätigt." : en ? 'Your previous payment was confirmed.' : 'Il pagamento precedente è già stato confermato.';
      mostraAzione(es ? 'Ir a tu cuenta' : fr ? "Accéder à ton compte" : de ? "Zum Konto" : en ? 'Go to your account' : 'Vai al tuo account', pref + '/account');
      return;
    }
    errore.textContent = '';
    await preventivo();
    stato.textContent = es ? 'El pago anterior no se completó. Puedes continuar con los datos de facturación que aparecen a continuación.' : fr ? "Le paiement précédent n’a pas abouti. Tu peux maintenant utiliser les coordonnées de facturation ci-dessous." : de ? "Die vorherige Zahlung wurde nicht abgeschlossen. Du kannst jetzt die folgenden Rechnungsdaten verwenden." : en ? 'The previous payment was not completed. You can now use the billing details below.' : 'Il pagamento precedente non è stato completato. Puoi proseguire con i dati di fatturazione qui sotto.';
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
    const d = await richiedi('checkout', { ...selezione, lingua: es ? 'es' : fr ? "fr" : de ? 'de' : en ? 'en' : 'it', totaleAtteso, ...(codice ? { codice } : {}),
      ...(regalo ? { regalo: biglietto } : {}),
      fatturazione: datiIntestatario(f), versioneCondizioni: f.get('versioneCondizioni'), condizioni: f.has('condizioni') });
    if (!d) return;
    if (d.sessione) return mostraStatoSessione(d.sessione);
    const url = new URL(d.url);
    if (url.origin !== 'https://checkout.stripe.com') throw new Error(es ? 'El enlace de pago no está disponible.' : fr ? "Lien de paiement indisponible." : de ? "Zahlungslink nicht verfügbar." : en ? 'Payment link unavailable.' : 'Link al pagamento non disponibile.');
    location.assign(url.href);
  } catch (err) {
    errore.textContent = err instanceof TypeError ? messaggioRete : (err as Error).message;
    try { await preventivo(); } catch { form.hidden = true; stato.textContent = errore.textContent; }
    occupato = false;
  }
});
apri().catch((err) => {
  stato.textContent = err instanceof TypeError ? messaggioRete : err.message;
  mostraAzione(es ? 'Volver a tu cuenta' : fr ? "Retour à ton compte" : de ? "Zurück zu deinem Konto" : en ? 'Back to your account' : 'Vai al tuo account', pref + '/account');
});
