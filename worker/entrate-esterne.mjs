// Entrate dell'altro sito di Carmine, quello dei corsi (.it, negozio Hostinger), dentro la dashboard
// (richiesta di Carmine del 10/12/2026: «unire nella dashboard le entrate passive anche di quel sito»,
// sincronizzazione a partire dall'ordine 1039).
//  - Gli ordini del .it si pagano quasi sempre con PayPal (a volte Klarna): da Stripe non si vedono. La fonte sicura
//    è l'email «Hai ricevuto un nuovo ordine» che Hostinger manda a Carmine per ogni ordine, con qualsiasi metodo.
//  - Un filtro di Gmail inoltra quelle email a INDIRIZZO_ORDINI; Cloudflare Email Routing le consegna a questo
//    Worker (gestore `email` in worker/index.mjs), che legge numero d'ordine, corso, importo, metodo e data.
//  - Dell'acquirente non si salva nulla (nome, email e telefono restano nell'email di Hostinger).
//  - Le entrate si vedono in dashboard: Attività recenti, Vendite (incasso, grafico, tabella dei pagamenti).
//    Restano fuori dai conti degli studenti e delle campagne, che riguardano solo questo sito.
//  - Pagina /admin/entrate: elenco, aggiunta a mano, stato del collegamento con Gmail.

export const SITO_CORSI = 'corsi-it';
export const NOME_SITO_CORSI = 'Sito dei corsi (.it)';
export const INDIRIZZO_ORDINI = 'ordini@ripetizionidianalisi.com';
// La sincronizzazione automatica parte da questo ordine: quelli precedenti non entrano nei conti.
export const PRIMO_ORDINE = 1039;

// ---------- archivio (Durable Object) ----------
export function creaTabelleEntrateEsterne(sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS entrate_esterne (
    id INTEGER PRIMARY KEY AUTOINCREMENT, sito TEXT NOT NULL, ordine TEXT NOT NULL, prodotto TEXT, importo REAL NOT NULL,
    metodo TEXT, link TEXT, creato TEXT NOT NULL, origine TEXT, registrato TEXT, UNIQUE (sito, ordine));`);
  // avvisi del collegamento (conferma dell'inoltro di Gmail, email non riconosciute): solo gli ultimi
  sql.exec('CREATE TABLE IF NOT EXISTS entrate_avvisi (id INTEGER PRIMARY KEY AUTOINCREMENT, quando TEXT, tipo TEXT, testo TEXT, link TEXT);');
}

export const datiEntrateEsterne = (o) =>
  o.righe('SELECT id, sito, ordine, prodotto, importo, metodo, link, creato FROM entrate_esterne ORDER BY creato DESC LIMIT 500');

export function archivioEntrateEsterne(o, p, c) {
  switch (p) {
    case '/ee-registra': {
      const ordine = String(c.ordine ?? '').trim().slice(0, 40);
      const importo = Math.round(Number(c.importo) * 100) / 100;
      const creato = Number.isFinite(Date.parse(c.creato)) ? new Date(c.creato).toISOString() : null;
      if (!ordine) return { errore: 'Manca il numero dell’ordine.' };
      if (!(importo > 0 && importo < 100000)) return { errore: 'L’importo non è valido.' };
      if (!creato) return { errore: 'La data non è valida.' };
      // dalle email entrano solo gli ordini da PRIMO_ORDINE in poi
      if (c.origine === 'email' && /^\d+$/.test(ordine) && Number(ordine) < PRIMO_ORDINE) return { ok: false, vecchio: true };
      const sito = SITO_CORSI;
      if (o.riga('SELECT 1 AS x FROM entrate_esterne WHERE sito=? AND ordine=?', sito, ordine)) return { ok: false, doppio: true };
      o.sql.exec(
        'INSERT INTO entrate_esterne (sito, ordine, prodotto, importo, metodo, link, creato, origine, registrato) VALUES (?,?,?,?,?,?,?,?,?)',
        sito,
        ordine,
        String(c.prodotto || '').slice(0, 200),
        importo,
        String(c.metodo || '').slice(0, 40),
        /^https:\/\/ecommerce\.hostinger\.com\//.test(String(c.link || '')) ? String(c.link).slice(0, 300) : null,
        creato,
        c.origine === 'email' ? 'email' : 'manuale',
        new Date().toISOString(),
      );
      o.copiaDati = null;
      return { ok: true, ordine };
    }
    case '/ee-elimina':
      o.sql.exec('DELETE FROM entrate_esterne WHERE id=?', Number(c.id));
      o.copiaDati = null;
      return { ok: true };
    case '/ee-avviso':
      o.sql.exec(
        'INSERT INTO entrate_avvisi (quando, tipo, testo, link) VALUES (?,?,?,?)',
        new Date().toISOString(),
        String(c.tipo || '').slice(0, 20),
        String(c.testo || '').slice(0, 300),
        c.link ? String(c.link).slice(0, 600) : null,
      );
      o.sql.exec('DELETE FROM entrate_avvisi WHERE id NOT IN (SELECT id FROM entrate_avvisi ORDER BY id DESC LIMIT 20)');
      return { ok: true };
    case '/ee-avviso-togli':
      o.sql.exec('DELETE FROM entrate_avvisi WHERE id=?', Number(c.id));
      return { ok: true };
    case '/ee-elenco':
      return {
        righe: o.righe('SELECT * FROM entrate_esterne ORDER BY creato DESC LIMIT 500'),
        avvisi: o.righe('SELECT * FROM entrate_avvisi ORDER BY id DESC LIMIT 20'),
        ultimaEmail: o.riga("SELECT MAX(registrato) AS t FROM entrate_esterne WHERE origine='email'")?.t || null,
      };
    default:
      return null;
  }
}

// ---------- lettura dell'email di Hostinger ----------
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

// Ora italiana → istante: si prova con +01:00 e +02:00 e si tiene quello coerente con Europe/Rome.
export function istanteRoma(anno, mese, giorno, ora, minuto) {
  const due = (n) => String(n).padStart(2, '0');
  const base = `${anno}-${due(mese)}-${due(giorno)}T${due(ora)}:${due(minuto)}:00`;
  for (const off of ['+01:00', '+02:00']) {
    const t = Date.parse(base + off);
    const h = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', hour: '2-digit', hourCycle: 'h23' }).format(t);
    if (Number(h) === Number(ora)) return new Date(t).toISOString();
  }
  return new Date(Date.parse(base + '+01:00')).toISOString();
}

const numero = (s) => {
  let x = String(s).trim();
  if (x.includes(',') && x.includes('.')) x = x.replace(/,/g, ''); // 1,234.50
  else if (x.includes(',')) x = x.replace(',', '.'); // 360,00
  return Math.round(Number(x) * 100) / 100;
};

// Testo dell'email (già senza HTML) → { ordine, creato, prodotto, importo, metodo, link } oppure null.
export function leggiOrdineHostinger(testo) {
  const t = String(testo || '').replace(/ /g, ' ');
  const ord = t.match(/Nuovo\s+Ordine\s*#\s*(\d+)/i);
  const tot = t.match(/\bTotale\b[^€\d]{0,20}€\s*([\d.,]+)/);
  if (!ord || !tot) return null;
  const importo = numero(tot[1]);
  if (!(importo > 0)) return null;
  const d = t.match(new RegExp(`(\\d{1,2})\\s+(${MESI.join('|')})\\s+(\\d{4})\\s*\\|?\\s*(\\d{1,2})[:.](\\d{2})`, 'i'));
  const creato = d ? istanteRoma(Number(d[3]), MESI.indexOf(d[2].toLowerCase()) + 1, Number(d[1]), Number(d[4]), Number(d[5])) : null;
  // articoli: fra «Riepilogo dell'ordine n. N» e «Subtotale», nella forma «Nome 1 × €360.00»
  const riep = t.search(/Riepilogo\s+dell.ordine/i), sub = t.search(/Subtotale/i);
  const nomi = [];
  if (riep >= 0 && sub > riep) {
    const pezzo = t
      .slice(riep, sub)
      .replace(/Riepilogo\s+dell.ordine\s+n\.?\s*\d+/i, ' ')
      .replace(/[|*#]/g, ' ')
      .replace(/\s+/g, ' ');
    for (const m of pezzo.matchAll(/(.+?)\s+(\d+)\s*[×x]\s*€\s*[\d.,]+(?:\s*=?\s*€\s*[\d.,]+)?/g)) {
      const nome = m[1].replace(/^[\s\-•·]+/, '').trim();
      if (nome) nomi.push(Number(m[2]) > 1 ? `${nome} × ${m[2]}` : nome);
    }
  }
  const met = t.match(/Metodo\s+di\s+pagamento:\s*\*?\s*([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' ]{1,30}?)\s*\*?\s*(?:\||\n|\r|Informazioni|$)/i);
  const link = t.match(/https:\/\/ecommerce\.hostinger\.com\/[A-Za-z0-9_/-]+\/orders\/edit\?id=order_[A-Za-z0-9]+/);
  return {
    ordine: ord[1],
    creato,
    prodotto: nomi.join(' + ').slice(0, 200) || 'Ordine',
    importo,
    metodo: met ? met[1].trim() : '',
    link: link ? link[0] : null,
  };
}

// ---------- lettura di un messaggio di posta (MIME), quanto basta per le email inoltrate da Gmail ----------
const ENTITA = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', euro: '€', times: '×' };
export function htmlInTesto(html) {
  return String(html || '')
    .replace(/<(style|script|head)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<\/(td|th)>/gi, ' | ')
    .replace(/<(br|\/p|\/div|\/tr|\/h[1-6]|\/li|\/table)[^>]*>/gi, '\n')
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>/gi, ' $1 ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITA[n.toLowerCase()] ?? m)
    .replace(/[ \t]+/g, ' ');
}

const byteDa = (s) => Uint8Array.from(s, (ch) => ch.charCodeAt(0) & 0xff);
function decodifica(corpo, codifica, insieme) {
  let b;
  if (/base64/i.test(codifica)) {
    try { b = byteDa(atob(corpo.replace(/[^A-Za-z0-9+/=]/g, ''))); } catch { b = new Uint8Array(); }
  } else if (/quoted-printable/i.test(codifica)) {
    const s = corpo.replace(/=\r?\n/g, '').replace(/=([0-9A-Fa-f]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
    b = byteDa(s);
  } else b = byteDa(corpo);
  try { return new TextDecoder(insieme || 'utf-8').decode(b); } catch { return new TextDecoder('utf-8').decode(b); }
}
const parolaCodificata = (s) =>
  String(s || '').replace(/=\?([^?]+)\?([BbQq])\?([^?]*)\?=/g, (_, ins, tipo, v) =>
    decodifica(/q/i.test(tipo) ? v.replace(/_/g, ' ') : v, /q/i.test(tipo) ? 'quoted-printable' : 'base64', ins));

function parte(grezzo, raccolta, livello = 0) {
  const taglio = grezzo.search(/\r?\n\r?\n/);
  const testa = taglio < 0 ? grezzo : grezzo.slice(0, taglio);
  const corpo = taglio < 0 ? '' : grezzo.slice(taglio).replace(/^\r?\n\r?\n/, '');
  const int = {};
  for (const riga of testa.replace(/\r?\n[ \t]+/g, ' ').split(/\r?\n/)) {
    const i = riga.indexOf(':');
    if (i > 0) int[riga.slice(0, i).trim().toLowerCase()] ??= riga.slice(i + 1).trim();
  }
  const tipo = int['content-type'] || 'text/plain';
  const confine = tipo.match(/boundary="?([^";]+)"?/i);
  if (/^multipart\//i.test(tipo) && confine && livello < 6) {
    for (const pezzo of corpo.split('--' + confine[1]).slice(1)) {
      if (pezzo.startsWith('--')) break;
      parte(pezzo.replace(/^\r?\n/, ''), raccolta, livello + 1);
    }
  } else if (/^text\/(plain|html)/i.test(tipo) && !/attachment/i.test(int['content-disposition'] || '')) {
    const insieme = (tipo.match(/charset="?([^";]+)"?/i) || [])[1];
    const testo = decodifica(corpo, int['content-transfer-encoding'] || '', insieme);
    if (/^text\/html/i.test(tipo)) raccolta.html ||= testo;
    else raccolta.testo ||= testo;
  }
  return int;
}

// Messaggio grezzo (stringa con un carattere per byte) → { da, oggetto, testo }
export function leggiMessaggio(grezzo) {
  const raccolta = { testo: '', html: '' };
  const int = parte(String(grezzo || ''), raccolta);
  const daHtml = raccolta.html ? htmlInTesto(raccolta.html) : '';
  return {
    da: parolaCodificata(int.from || ''),
    oggetto: parolaCodificata(int.subject || ''),
    // la versione ricavata dall'HTML tiene anche i link; quella in testo semplice è la riserva
    testo: leggiOrdineHostinger(raccolta.testo) ? raccolta.testo : daHtml || raccolta.testo,
  };
}

// Messaggio grezzo → intestazioni, mittente, oggetto e le due versioni del corpo, per le altre caselle del sito
// (risposte degli studenti al saluto di Carmine, worker/saluto-iscritti.mjs).
export function leggiPosta(grezzo) {
  const raccolta = { testo: '', html: '' };
  const int = parte(String(grezzo || ''), raccolta);
  return { int, da: parolaCodificata(int.from || ''), oggetto: parolaCodificata(int.subject || ''), testo: raccolta.testo, html: raccolta.html };
}

// ---------- email in arrivo (Cloudflare Email Routing → gestore `email` del Worker) ----------
const pulisci = (indirizzo) => String(indirizzo || '').trim().toLowerCase().replace(/\+[^@]*@/, '@');
function mittenteAmmesso(busta, env) {
  const b = pulisci(busta);
  if (/@([a-z0-9-]+\.)*hostinger\.com$/.test(b)) return true;
  // l'inoltro automatico di Gmail parte dall'indirizzo di Carmine (lo stesso degli avvisi di acquisto)
  return String(env.EMAIL_AVVISI || '').split(/[,;]/).map(pulisci).filter(Boolean).includes(b);
}

export async function riceviEmailOrdini(message, env, aDO) {
  const dimensione = Number(message.rawSize) || 0;
  if (dimensione > 2_000_000) return { scartata: 'grande' };
  const byte = new Uint8Array(await new Response(message.raw).arrayBuffer());
  let grezzo = '';
  for (let i = 0; i < byte.length; i += 8192) grezzo += String.fromCharCode(...byte.subarray(i, i + 8192));
  const m = leggiMessaggio(grezzo);
  // Conferma dell'indirizzo di inoltro: Gmail scrive a INDIRIZZO_ORDINI con un link da aprire. Si mostra in /admin/entrate.
  if (/forwarding-noreply@google\.com/i.test(m.da)) {
    const link = m.testo.match(/https:\/\/mail(?:-settings)?\.google\.com\/mail\/[^\s"'<>|]+/);
    await aDO(env, '/ee-avviso', { tipo: 'gmail', testo: m.oggetto.slice(0, 200), link: link ? link[0] : null });
    return { conferma: true };
  }
  if (!/@account\.hostinger\.com/i.test(m.da) || !mittenteAmmesso(message.from, env)) return { scartata: 'mittente' };
  const ordine = leggiOrdineHostinger(m.testo);
  if (!ordine || !ordine.creato) {
    await aDO(env, '/ee-avviso', { tipo: 'illeggibile', testo: 'Email di Hostinger non riconosciuta: ' + m.oggetto.slice(0, 120) });
    return { scartata: 'illeggibile' };
  }
  return aDO(env, '/ee-registra', { ...ordine, origine: 'email' });
}

// ---------- pagina /admin/entrate ----------
// h = { aDO, leggiCookie, leggiToken }
export async function gestisciEntrateEsterne(req, env, p, h) {
  if (p !== '/admin/entrate') return null;
  const url = new URL(req.url);
  const ma = h.leggiCookie(req, 'admin');
  const sess = ma ? await h.leggiToken(env, ma) : null;
  if (!sess?.admin) return Response.redirect(`${url.origin}/admin`, 302);
  let avviso = '';
  if (req.method === 'POST') {
    const f = await req.formData();
    const azione = String(f.get('azione') || '');
    if (azione === 'aggiungi') {
      const giorno = String(f.get('giorno') || ''), ora = String(f.get('ora') || '') || '12:00';
      const g = giorno.match(/^(\d{4})-(\d{2})-(\d{2})$/), o = ora.match(/^(\d{2}):(\d{2})$/);
      const r = !g || !o
        ? { errore: 'Scegli la data dell’ordine.' }
        : await h.aDO(env, '/ee-registra', {
          ordine: f.get('ordine'),
          prodotto: f.get('prodotto'),
          importo: String(f.get('importo') || '').replace(',', '.'),
          metodo: f.get('metodo'),
          creato: istanteRoma(Number(g[1]), Number(g[2]), Number(g[3]), Number(o[1]), Number(o[2])),
          origine: 'manuale',
        });
      avviso = r.errore
        ? `<p class="avviso">${esc(r.errore)}</p>`
        : r.doppio
          ? `<p class="avviso">L’ordine ${esc(f.get('ordine'))} è già in elenco.</p>`
          : `<p class="fatto">Ordine <b>${esc(r.ordine)}</b> aggiunto.</p>`;
    } else if (azione === 'togli') {
      await h.aDO(env, '/ee-elimina', { id: f.get('id') });
    } else if (azione === 'togli-avviso') {
      await h.aDO(env, '/ee-avviso-togli', { id: f.get('id') });
    }
  }
  return pagina(await h.aDO(env, '/ee-elenco', {}), avviso);
}

const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const eur = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const dataOra = (t) =>
  t ? new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(t)) : '';

function pagina({ righe, avvisi, ultimaEmail }, avviso) {
  const totale = righe.reduce((s, r) => s + (Number(r.importo) || 0), 0);
  const tab = righe
    .map(
      (r) => `<tr><td>${dataOra(r.creato)}</td><td><b>${esc(r.ordine)}</b></td><td>${esc(r.prodotto)}</td>
<td class="destra"><b>${eur.format(r.importo)}</b></td><td>${esc(r.metodo)}</td>
<td><span class="et${r.origine === 'email' ? '' : ' spento'}">${r.origine === 'email' ? 'Automatico' : 'A mano'}</span></td>
<td>${r.link ? `<a href="${esc(r.link)}" target="_blank" rel="noopener">Apri l’ordine</a>` : ''}</td>
<td><form method="post"><input type="hidden" name="azione" value="togli"><input type="hidden" name="id" value="${r.id}"><button class="secondario">Togli</button></form></td></tr>`,
    )
    .join('');
  const note = avvisi
    .map(
      (a) => `<div class="avviso">${a.tipo === 'gmail' ? '<b>Gmail chiede di confermare l’inoltro.</b> ' : ''}${esc(a.testo)}
${a.link ? ` <a href="${esc(a.link)}" target="_blank" rel="noopener">Apri il link di conferma</a>` : ''}
<form method="post" style="display:inline;margin-left:10px"><input type="hidden" name="azione" value="togli-avviso"><input type="hidden" name="id" value="${a.id}"><button class="secondario">Nascondi</button></form></div>`,
    )
    .join('');
  return new Response(
    `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Entrate del sito dei corsi</title><style>
body{font-family:'Source Sans 3',system-ui,sans-serif;background:#faf8f2;color:#22302f;margin:0;padding:24px 16px;line-height:1.45}
main{max-width:1050px;margin:0 auto}h1{font-family:Georgia,serif;font-weight:600;margin:0 0 6px}h2{font-family:Georgia,serif;font-weight:600;font-size:19px;margin:26px 0 8px}a{color:#2f6f68}
table{border-collapse:collapse;width:100%;background:#fff;border:1px solid #ddd6c8;font-size:15px}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid #eee8dc;vertical-align:middle}
th{background:#f1ede4;font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:#5a6664}.piccolo{font-size:13px;color:#5a6664}.tab{overflow-x:auto}.destra{text-align:right}
form.nuovo{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px 14px;background:#fff;border:1px solid #ddd6c8;border-radius:12px;padding:14px 16px;margin:10px 0 22px;align-items:end}
label{display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:600}input,select{font:inherit;padding:8px 10px;border:1px solid #cfc7b8;border-radius:8px;font-weight:400;background:#fff}
button{font:inherit;font-weight:600;background:#2f6f68;color:#fff;border:0;border-radius:999px;padding:9px 18px;cursor:pointer}
button.secondario{background:transparent;color:#2f6f68;border:1px solid #2f6f68;padding:5px 14px;font-size:14px}
.et{font-size:13px;font-weight:600;color:#2f6f68;background:#e4f1ec;border-radius:999px;padding:2px 10px}.et.spento{color:#7a6a55;background:#f1ece2}
.avviso{background:#fbeee0;border:1px solid #e8c9a3;border-radius:10px;padding:10px 14px;margin:8px 0}.fatto{background:#e4f1ec;border:1px solid #b9d9cd;border-radius:10px;padding:10px 14px}
.stato{background:#fff;border:1px solid #ddd6c8;border-radius:12px;padding:12px 16px;margin:14px 0}
code{font-family:ui-monospace,Menlo,monospace;background:#f1ede4;border-radius:6px;padding:1px 6px}
</style></head><body><main>
<p class="piccolo"><a href="/admin/sito">← Dashboard</a></p>
<h1>Entrate del sito dei corsi (.it)</h1>
<p class="piccolo">Ordini del negozio Hostinger, contati nell’incasso della dashboard a partire dall’ordine ${PRIMO_ORDINE}. Dell’acquirente qui non si salva nulla: nome e contatti restano nell’email di Hostinger.</p>
${avviso}${note}
<div class="stato"><b>Sincronizzazione automatica.</b> Ogni email «Hai ricevuto un nuovo ordine» di Hostinger inoltrata a <code>${INDIRIZZO_ORDINI}</code> diventa una riga di questo elenco.
${ultimaEmail ? `Ultimo ordine arrivato in automatico: ${dataOra(ultimaEmail)}.` : 'Finora nessun ordine è arrivato in automatico.'}</div>
<h2>Aggiungi un ordine a mano</h2>
<form class="nuovo" method="post"><input type="hidden" name="azione" value="aggiungi">
<label>Numero dell’ordine<input name="ordine" required maxlength="40" placeholder="es. 1040" autocomplete="off"></label>
<label>Data<input name="giorno" type="date" required></label>
<label>Ora <span class="piccolo" style="font-weight:400">(facoltativa)</span><input name="ora" type="time"></label>
<label>Corso<input name="prodotto" required maxlength="200" placeholder="es. Corso completo di Analisi 1"></label>
<label>Importo (€)<input name="importo" required inputmode="decimal" placeholder="360"></label>
<label>Metodo<select name="metodo"><option>PayPal</option><option>Carta</option><option>Klarna</option><option>Bonifico</option><option>Altro</option></select></label>
<button>Aggiungi</button></form>
<h2>Ordini registrati${righe.length ? ` · ${eur.format(totale)}` : ''}</h2>
${
  righe.length
    ? `<div class="tab"><table><thead><tr><th>Data</th><th>Ordine</th><th>Corso</th><th class="destra">Importo</th><th>Metodo</th><th>Origine</th><th></th><th></th></tr></thead><tbody>${tab}</tbody></table></div>`
    : '<p class="piccolo">Nessun ordine registrato per ora.</p>'
}
</main></body></html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } },
  );
}
