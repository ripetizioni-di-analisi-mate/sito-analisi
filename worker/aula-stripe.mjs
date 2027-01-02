// Aula: pagamento delle lezioni con Stripe (richiesta di Carmine del 16/12/2026: «l'importante è che sia tutto automatico»).
// Lo studente sceglie quante lezioni pagare dalla sua pagina (Account o /corso-dal-vivo) e va su Stripe Checkout, dove
// paga con la carta (Apple Pay e Google Pay compresi). Il bonifico SEPA verso un IBAN di Stripe riservato a lui
// (metodo «customer_balance») è pronto ma spento: si accende con AULA_BONIFICO_STRIPE = "1" (scelta di Carmine del 16/12/2026).
// Quando il pagamento è confermato (subito con la carta, all'arrivo del bonifico) il sito lo registra nell'Aula e parte
// la fattura su Fatture in Cloud (emettiFattura in worker/aula.mjs). Fonti dell'esito, nell'ordine:
//  1) webhook di Stripe (/api/stripe/webhook): checkout.session.completed, async_payment_succeeded/failed, expired;
//  2) ritorno dello studente da Stripe (/api/aula/io?sessione=…);
//  3) controllo orario delle sessioni ancora aperte (manutenzioneAula), utile se un avviso del webhook non arriva.
// Tariffe di Stripe per l'Italia (16/12/2026): carte SEE 1,5% + 0,25 €, bonifico SEPA 0,5% con un massimo di 5 €.
import { stripe } from './prenotazioni.mjs';
import { leggiFatturazione } from './fatturazione.mjs';

export const MAX_LEZIONI = 60;

const tondo = (x) => Math.round(x * 100) / 100;
const oggiRoma = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(Date.now());

// Importo di un pagamento: n lezioni del corso più, se lo studente lo sceglie, le lezioni precedenti all'iscrizione in attesa.
// Con n almeno pari alle lezioni non pagate si paga il saldo esatto delle lezioni (q.dovuto, che tiene conto dei pagamenti
// parziali) più le lezioni in anticipo; con n più piccolo, n lezioni a prezzo pieno.
export function importoPagamento(isc, n, conArretrate) {
  const q = isc.quadro, prezzo = isc.corso.prezzo;
  const lezioni = Math.max(0, Math.min(MAX_LEZIONI, Math.floor(Number(n) || 0)));
  const arretrate = conArretrate ? tondo(q.arretrate?.daPagare || 0) : 0;
  const nonPagate = q.nonPagate || 0;
  const lezioniEuro = lezioni >= nonPagate && nonPagate > 0
    ? Math.max(0, q.dovuto || 0) + (lezioni - nonPagate) * prezzo
    : lezioni * prezzo;
  return { lezioni, arretrate, importo: tondo(lezioniEuro + arretrate) };
}

// Apre la pagina di pagamento di Stripe. h = { aDO, origine }
export async function apriPagamento(env, h, { studente, iscrizione, lezioni, conArretrate, email, lingua }) {
  const fr = lingua === 'fr', de = lingua === 'de';
  const { aDO, origine } = h;
  if (!env.STRIPE_SECRET_KEY) return { errore: 'Il pagamento online non è ancora attivo. Scrivi a Carmine su WhatsApp.', status: 503 };
  const f = leggiFatturazione(studente.fatturazione || {});
  if (f.errore) return { errore: 'I tuoi dati per la fattura sono incompleti: ' + f.errore + ' Scrivi a Carmine su WhatsApp per completarli.', codice: 'dati', status: 400 };
  const c = iscrizione.corso;
  const { lezioni: n, arretrate, importo } = importoPagamento(iscrizione, lezioni, conArretrate);
  if (importo < 1) return { errore: 'Scegli almeno una lezione da pagare.', status: 400 };
  // Cliente Stripe dello studente: serve per il bonifico (l'IBAN di Stripe resta lo stesso per lui).
  let cliente = studente.stripe;
  if (!cliente) {
    cliente = (await stripe(env, 'POST', '/customers', {
      email, name: `${studente.nome} ${studente.cognome}`.trim(), preferred_locales: { 0: 'it' }, metadata: { aula_studente: studente.id },
    }, 'aula-cliente-' + studente.id)).id;
    await aDO(env, '/aula-stripe-cliente', { studente: studente.id, cliente });
  }
  const voce = [n ? `${n} ${n === 1 ? 'lezione' : 'lezioni'} ${c.tipo === 'gruppo' ? 'del corso di gruppo' : 'individuali'}` : '',
    arretrate ? 'lezioni precedenti all’iscrizione' : ''].filter(Boolean).join(' e ');
  const nome = `${voce[0].toUpperCase()}${voce.slice(1)} · ${c.nome}`.slice(0, 250);
  let nomeCliente = nome;
  if (fr) {
    const tipo = c.tipo === 'gruppo' ? 'collectif' : 'particulier';
    const voceFr = [n ? `${n} cours ${tipo}${n === 1 ? '' : 's'}` : '',
      arretrate ? 'cours suivis avant l’inscription' : ''].filter(Boolean).join(' et ');
    nomeCliente = `${voceFr[0].toUpperCase()}${voceFr.slice(1)} · ${c.nome}`.slice(0, 250);
  }
  const pagina = `${origine}${fr ? '/fr' : de ? '/de' : ''}/corso-dal-vivo?c=${encodeURIComponent(c.id)}`;
  const meta = { aula_pagamento: '1', corso: c.id, studente: studente.id, lezioni: String(n), arretrate: String(arretrate) };
  const s = await stripe(env, 'POST', '/checkout/sessions', {
    mode: 'payment', locale: fr ? 'fr' : de ? 'de' : 'it', customer: cliente, client_reference_id: 'aula-' + studente.id,
    // Dal 16/12/2026 solo carta (scelta di Carmine). Il bonifico su Stripe si riaccende con AULA_BONIFICO_STRIPE = "1".
    ...(env.AULA_BONIFICO_STRIPE === '1' ? {
      payment_method_types: { 0: 'card', 1: 'customer_balance' },
      payment_method_options: { customer_balance: { funding_type: 'bank_transfer',
        bank_transfer: { type: 'eu_bank_transfer', eu_bank_transfer: { country: env.AULA_IBAN_PAESE || 'IE' } } } },
    } : { payment_method_types: { 0: 'card' } }),
    line_items: { 0: { quantity: 1, price_data: { currency: 'eur', unit_amount: Math.round(importo * 100), product_data: { name: nomeCliente } } } },
    metadata: meta,
    payment_intent_data: { description: nome, metadata: meta },
    success_url: pagina + '&sessione={CHECKOUT_SESSION_ID}',
    cancel_url: pagina,
  }, 'aula-' + crypto.randomUUID());
  await aDO(env, '/aula-stripe-apri', { sessione: s.id, studente: studente.id, corso: c.id, importo, lezioni: n, arretrate, url: s.url });
  return { url: s.url };
}

// Metodo e istruzioni del bonifico dal pagamento di Stripe.
async function dettagliPagamento(env, idPagamento) {
  if (!idPagamento) return {};
  const pi = await stripe(env, 'GET', `/payment_intents/${encodeURIComponent(idPagamento)}?expand[]=payment_method`).catch(() => null);
  if (!pi) return {};
  const tipo = pi.payment_method?.type || pi.payment_method_types?.[0];
  return {
    metodo: tipo === 'card' ? 'carta' : tipo === 'customer_balance' ? 'bonifico' : null,
    istruzioni: pi.next_action?.display_bank_transfer_instructions?.hosted_instructions_url || null,
    stato: pi.status,
  };
}

// Avviso di Stripe per un pagamento dell'Aula; null se l'avviso non riguarda l'Aula.
// h = { aDO, emettiFattura }
export async function eventoAula(env, h, ev) {
  const s = ev.data?.object;
  if (!s || s.object !== 'checkout.session' || s.metadata?.aula_pagamento !== '1') return null;
  const { r } = await h.aDO(env, '/aula-stripe-leggi', { sessione: s.id });
  if (!r) return { ok: true, ignorato: true };
  if (['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(ev.type) && s.payment_status === 'paid') {
    const d = await dettagliPagamento(env, typeof s.payment_intent === 'object' ? s.payment_intent?.id : s.payment_intent);
    const metodo = d.metodo || (ev.type === 'checkout.session.async_payment_succeeded' ? 'bonifico' : 'carta');
    const esito = await h.aDO(env, '/aula-stripe-pagato', { sessione: s.id, metodo, importo: (s.amount_total || 0) / 100, data: oggiRoma() });
    if (esito.ok && !esito.gia && esito.id) await h.emettiFattura(env, h.aDO, esito.id);
    return { ok: true, pagato: true };
  }
  if (ev.type === 'checkout.session.completed') { // bonifico scelto: si aspetta che arrivi
    const d = await dettagliPagamento(env, s.payment_intent);
    await h.aDO(env, '/aula-stripe-stato', { sessione: s.id, stato: 'attesa-bonifico', istruzioni: d.istruzioni, metodo: 'bonifico' });
  } else if (ev.type === 'checkout.session.async_payment_failed') {
    await h.aDO(env, '/aula-stripe-stato', { sessione: s.id, stato: 'fallito' });
  } else if (ev.type === 'checkout.session.expired') {
    await h.aDO(env, '/aula-stripe-stato', { sessione: s.id, stato: 'scaduto' });
  }
  return { ok: true };
}

// Ricontrolla con Stripe le sessioni ancora aperte o in attesa del bonifico.
export async function riconciliaAula(env, h, filtro = {}) {
  if (!env.STRIPE_SECRET_KEY) return { controllate: 0 };
  const { righe } = await h.aDO(env, '/aula-stripe-aperti', { studente: filtro.studente, limite: filtro.limite || 20 });
  let n = 0;
  for (const r of righe) {
    if (filtro.sessione && r.sessione !== filtro.sessione) continue;
    const s = await stripe(env, 'GET', `/checkout/sessions/${encodeURIComponent(r.sessione)}`).catch(() => null);
    if (!s) continue;
    n++;
    let tipo = null;
    if (s.status === 'expired') tipo = 'checkout.session.expired';
    else if (s.status === 'complete' && s.payment_status === 'paid') tipo = r.stato === 'attesa-bonifico' ? 'checkout.session.async_payment_succeeded' : 'checkout.session.completed';
    else if (s.status === 'complete' && r.stato === 'aperto') tipo = 'checkout.session.completed';
    else if (s.status === 'complete') {
      const d = await dettagliPagamento(env, s.payment_intent);
      if (d.stato === 'canceled' || d.stato === 'requires_payment_method') tipo = 'checkout.session.async_payment_failed';
    }
    if (tipo) await eventoAula(env, h, { type: tipo, data: { object: s } });
  }
  return { controllate: n };
}
