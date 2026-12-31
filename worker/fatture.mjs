// Fatture elettroniche su Fatture in Cloud, comuni a tutto il sito (16/12/2026, richiesta di Carmine: «la fattura
// deve essere automatica», per le lezioni dell'Aula e per gli acquisti delle materie).
//  - FIC_TOKEN: segreto su Cloudflare (app privata «Aula ripetizionidianalisi»).
//  - Aliquota, conto di saldo, numerazione e bollo si copiano dall'ultima fattura emessa da Carmine (impostazione «fic_modello»).
//  - Con AULA_FIC_INVIO = "1" la fattura parte allo SdI e Fatture in Cloud ne manda una copia per email al cliente.
// Usato da worker/aula.mjs (emettiFattura) e da worker/stripe-digitale.mjs (fatturaOrdine).
const FIC = 'https://api-v2.fattureincloud.it';

export const invioSdi = (env) => env.AULA_FIC_INVIO === '1';

export async function fic(env, metodo, percorso, corpo) {
  if (!env.FIC_TOKEN) throw new Error('Fatture in Cloud non collegato (manca FIC_TOKEN)');
  const r = await fetch(FIC + percorso, {
    method: metodo, headers: { authorization: `Bearer ${env.FIC_TOKEN}`, 'content-type': 'application/json', accept: 'application/json' },
    body: corpo ? JSON.stringify(corpo) : undefined, signal: AbortSignal.timeout(20000),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Fatture in Cloud ${r.status}: ${JSON.stringify(d.error || d).slice(0, 300)}`);
  return d;
}
export async function impostazioneFic(aDO, env, chiave, valore) {
  return valore === undefined ? (await aDO(env, '/aula-impostazione', { chiave })).valore : aDO(env, '/aula-impostazione', { chiave, valore });
}
export async function aziendaFic(env, aDO) {
  const gia = await impostazioneFic(aDO, env, 'fic_azienda');
  if (gia) return Number(gia);
  const d = await fic(env, 'GET', '/user/companies');
  const id = d.data?.companies?.[0]?.id;
  if (!id) throw new Error('Nessuna azienda su Fatture in Cloud');
  await impostazioneFic(aDO, env, 'fic_azienda', String(id));
  return id;
}
// Le scelte fiscali (aliquota, conto di saldo, numerazione, bollo) si copiano dall'ultima fattura emessa da Carmine.
export async function modelloFic(env, aDO, az) {
  const gia = await impostazioneFic(aDO, env, 'fic_modello');
  if (gia) return JSON.parse(gia);
  const elenco = await fic(env, 'GET', `/c/${az}/issued_documents?type=invoice&per_page=5&sort=-date&fieldset=detailed`);
  const f = (elenco.data || []).find((x) => x.items_list?.length && x.payments_list?.length);
  if (!f) throw new Error('Nessuna fattura precedente da usare come modello');
  const voce = f.items_list.find((i) => !/bollo/i.test(i.name || '')) || f.items_list[0];
  const m = {
    vat: voce.vat?.id ?? 0, conto: f.payments_list.find((p) => p.payment_account?.id)?.payment_account?.id ?? null,
    vat_kind: f.ei_data?.vat_kind || 'I', numeration: f.numeration || '', bollo: Boolean(f.stamp_duty) || f.items_list.some((i) => /bollo/i.test(i.name || '')),
    da: f.id,
  };
  if (!m.conto) throw new Error('Nell\'ultima fattura manca il conto di saldo');
  await impostazioneFic(aDO, env, 'fic_modello', JSON.stringify(m));
  return m;
}

const nomePaese = (codice) => {
  if (!codice || codice === 'IT') return 'Italia';
  try { return new Intl.DisplayNames(['it'], { type: 'region' }).of(codice) || codice; } catch { return codice; }
};
// Anagrafica del cliente per Fatture in Cloud dai dati di fatturazione del sito (worker/fatturazione.mjs).
// Clienti esteri: codice destinatario XXXXXXX e niente codice fiscale.
export function personaFic(f, { email = '', telefono = '' } = {}) {
  const paese = f.paese || 'IT';
  return {
    name: `${f.nome || ''} ${f.cognome || ''}`.trim(), first_name: f.nome || '', last_name: f.cognome || '', type: 'person',
    tax_code: paese === 'IT' ? f.cf || '' : '', address_street: f.indirizzo || '', address_postal_code: f.cap || '', address_city: f.comune || '',
    address_province: paese === 'IT' ? f.provincia || '' : '', country: nomePaese(paese), country_iso: paese, email, phone: telefono,
    e_invoice: true, ei_code: paese === 'IT' ? '0000000' : 'XXXXXXX',
  };
}

// Cliente già presente su Fatture in Cloud con lo stesso codice fiscale (21/12/2026, richiesta di Carmine).
// Caso tipico: la studentessa scrive il suo nome e il codice fiscale del padre, che paga e che su Fatture in Cloud
// è già un cliente. Prima il sito creava un cliente nuovo con quel codice fiscale e Fatture in Cloud dava errore;
// ora la fattura va al cliente esistente, con la sua anagrafica (nome del padre), come Carmine faceva a mano.
const stessoCodice = (a, b) => String(a || '').trim().toUpperCase() === String(b || '').trim().toUpperCase();
async function leggiClienteFic(env, az, id) {
  try { return (await fic(env, 'GET', `/c/${az}/entities/clients/${id}?fieldset=detailed`)).data || null; } catch { return null; }
}
// Gli errori della ricerca passano a chi chiama: senza la ricerca non si crea un cliente che potrebbe essere un doppione.
export async function clientePerCodiceFiscale(env, az, cf) {
  const codice = String(cf || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!codice) return null;
  const q = encodeURIComponent(`tax_code = '${codice}'`);
  const d = await fic(env, 'GET', `/c/${az}/entities/clients?fieldset=detailed&per_page=5&q=${q}`);
  return (Array.isArray(d.data) ? d.data : []).find((c) => c?.id && stessoCodice(c.tax_code, codice)) || null;
}
// Anagrafica del cliente di Fatture in Cloud per l'intestazione della fattura; dai dati del sito si prende solo ciò che manca.
export function anagraficaFic(c, persona) {
  const e = { type: c.type || 'person' };
  for (const k of ['name', 'first_name', 'last_name', 'vat_number', 'tax_code', 'address_street', 'address_postal_code',
    'address_city', 'address_province', 'address_extra', 'country', 'country_iso', 'certified_email', 'ei_code']) {
    if (c[k] != null && c[k] !== '') e[k] = c[k];
  }
  if (!e.name) e.name = `${c.first_name || ''} ${c.last_name || ''}`.trim() || persona.name;
  for (const k of ['address_street', 'address_postal_code', 'address_city', 'address_province', 'country', 'country_iso']) {
    if (!e[k] && persona[k]) e[k] = persona[k];
  }
  return { ...e, email: c.email || persona.email || '', e_invoice: true, ei_code: e.ei_code || persona.ei_code };
}

// Crea la fattura (e, con AULA_FIC_INVIO = "1", la invia allo SdI e ne manda la copia al cliente).
// Restituisce { doc, cliente, stato }; gli errori passano a chi chiama.
export async function creaFatturaFic(env, aDO, { persona, cliente, data, importo, voce, metodo, email, numerazione, pagatoIl = data }) {
  const az = await aziendaFic(env, aDO);
  const m = await modelloFic(env, aDO, az);
  const cf = persona.tax_code;
  // Cliente già collegato: vale solo se ha ancora lo stesso codice fiscale. Altrimenti si cerca il codice fiscale.
  let c = cliente ? await leggiClienteFic(env, az, cliente) : null;
  if (c && cf && !stessoCodice(c.tax_code, cf)) c = null;
  if (!c && cf) c = await clientePerCodiceFiscale(env, az, cf);
  if (c) cliente = c.id;
  else if (!cliente || cf) cliente = (await fic(env, 'POST', `/c/${az}/entities/clients`, { data: persona })).data?.id;
  const intestatario = c && cf ? anagraficaFic(c, persona) : persona;
  const corpo = { data: {
    type: 'invoice', entity: { id: cliente, ...intestatario }, date: data, ...((numerazione || m.numeration) ? { numeration: numerazione || m.numeration } : {}),
    use_gross_prices: true, items_list: [{ name: voce, gross_price: importo, qty: 1, vat: { id: m.vat } }],
    payments_list: [{ amount: importo, due_date: pagatoIl, paid_date: pagatoIl, status: 'paid', payment_account: { id: m.conto } }],
    // MP08 = carta di pagamento, MP05 = bonifico
    e_invoice: true, ei_data: { vat_kind: m.vat_kind, payment_method: metodo === 'carta' ? 'MP08' : 'MP05' },
    ...(m.bollo && importo > 77.47 ? { stamp_duty: 2 } : {}),
  } };
  const doc = (await fic(env, 'POST', `/c/${az}/issued_documents`, corpo)).data;
  let stato = 'creata';
  if (invioSdi(env)) {
    await fic(env, 'POST', `/c/${az}/issued_documents/${doc.id}/e_invoice/send`, { data: {} });
    stato = 'inviata';
    if (await copiaFattura(env, az, doc.id, email).catch((e) => { console.log('copia fattura', String(e?.message || e)); return false; }))
      stato = 'inviata e mandata al cliente';
  }
  return { doc, cliente, stato };
}

// Copia della fattura per email al cliente, con il mittente e i testi predefiniti di Fatture in Cloud.
async function copiaFattura(env, az, idDoc, email) {
  if (!email) return false;
  const d = (await fic(env, 'GET', `/c/${az}/issued_documents/${idDoc}/email`)).data || {};
  const mittente = d.default_sender_email?.id ?? d.sender_emails_list?.[0]?.id;
  await fic(env, 'POST', `/c/${az}/issued_documents/${idDoc}/email`, { data: {
    ...(mittente != null ? { sender_id: mittente } : {}), recipient_email: email,
    subject: d.subject || 'La tua fattura', body: d.body || 'In allegato la fattura. Grazie!',
    include: { document: true, delivery_note: false, attachment: false, accompanying_invoice: false }, attach_pdf: true, send_copy: false,
  } });
  return true;
}
