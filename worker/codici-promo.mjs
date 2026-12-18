// Codici promozionali (richiesta di Carmine del 09/12/2026).
//  - Li crea solo Carmine, da /admin/codici: codice, percentuale, scadenza facoltativa, nota per sé.
//  - Lo studente li scrive nella pagina di acquisto («Hai un codice promozionale?»).
//  - Valgono su materie, pacchetti e videocorsi, una volta per account.
//  - Non si sommano agli altri sconti: vale il più alto (worker/stripe-digitale.mjs, preventivoDigitale).
// L'id dello sconto nell'ordine è `PROMO:<CODICE>`: il controllo «sconto già usato» di /dig-apri
// (ordini pagati con lo stesso id e la stessa email) vale quindi anche per i codici.

export const PREFISSO_CODICE = 'PROMO:';
export const normalizzaCodice = (x) => String(x ?? '').trim().toUpperCase().replace(/\s+/g, '');
const CODICE_VALIDO = /^[A-Z0-9_-]{3,30}$/;

// ---------- archivio (Durable Object) ----------
export function creaTabelleCodiciPromo(sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS codici_promo (
    codice TEXT PRIMARY KEY, percentuale INTEGER NOT NULL, scade INTEGER, nota TEXT,
    creato TEXT NOT NULL, attivo INTEGER NOT NULL DEFAULT 1);`);
}

const usiDi = (o, codice) =>
  o.riga(
    "SELECT count(*) AS n FROM ordini_stripe WHERE stato='pagato' AND json_extract(ordine,'$.sconto.id')=?",
    PREFISSO_CODICE + codice,
  ).n;

export function archivioCodiciPromo(o, p, c) {
  switch (p) {
    case '/cp-verifica': {
      // { codice, email } → { percentuale } oppure { errore: 'inesistente' | 'scaduto' | 'usato' }
      const codice = normalizzaCodice(c.codice);
      const r = CODICE_VALIDO.test(codice) && o.riga('SELECT * FROM codici_promo WHERE codice=?', codice);
      if (!r || !r.attivo) return { errore: 'inesistente' };
      if (r.scade && r.scade <= Date.now()) return { errore: 'scaduto' };
      if (
        c.email &&
        o.riga(
          "SELECT 1 AS x FROM ordini_stripe WHERE email=? AND stato='pagato' AND json_extract(ordine,'$.sconto.id')=? LIMIT 1",
          c.email,
          PREFISSO_CODICE + codice,
        )
      )
        return { errore: 'usato' };
      return { codice, percentuale: r.percentuale };
    }
    case '/cp-crea': {
      const codice = normalizzaCodice(c.codice);
      const percentuale = Math.round(Number(c.percentuale));
      if (!CODICE_VALIDO.test(codice)) return { errore: 'Il codice deve avere da 3 a 30 lettere o numeri, senza spazi.' };
      if (!(percentuale >= 1 && percentuale <= 90)) return { errore: 'Lo sconto deve essere fra 1% e 90%.' };
      const scade = Number.isFinite(c.scade) && c.scade > 0 ? c.scade : null;
      if (scade && scade <= Date.now()) return { errore: 'La data di scadenza è già passata.' };
      if (o.riga('SELECT 1 AS x FROM codici_promo WHERE codice=?', codice)) return { errore: `Il codice ${codice} esiste già.` };
      o.sql.exec(
        'INSERT INTO codici_promo (codice, percentuale, scade, nota, creato) VALUES (?,?,?,?,?)',
        codice,
        percentuale,
        scade,
        String(c.nota || '').slice(0, 200),
        new Date().toISOString(),
      );
      return { ok: true, codice };
    }
    case '/cp-attivo':
      o.sql.exec('UPDATE codici_promo SET attivo=? WHERE codice=?', c.attivo ? 1 : 0, normalizzaCodice(c.codice));
      return { ok: true };
    case '/cp-elenco':
      return {
        righe: o.righe('SELECT * FROM codici_promo ORDER BY creato DESC').map((r) => ({ ...r, usi: usiDi(o, r.codice) })),
      };
    default:
      return null;
  }
}

// ---------- pagina /admin/codici ----------
// h = { aDO, leggiCookie, leggiToken }
export async function gestisciCodiciPromo(req, env, p, h) {
  if (p !== '/admin/codici') return null;
  const url = new URL(req.url);
  const ma = h.leggiCookie(req, 'admin');
  const sess = ma ? await h.leggiToken(env, ma) : null;
  if (!sess?.admin) return Response.redirect(`${url.origin}/admin`, 302);
  let avviso = '';
  if (req.method === 'POST') {
    const f = await req.formData();
    const azione = String(f.get('azione') || '');
    if (azione === 'crea') {
      // scadenza: fine della giornata scelta, ora italiana (23:59:59)
      const giorno = String(f.get('scade') || '');
      const scade = /^\d{4}-\d{2}-\d{2}$/.test(giorno) ? fineGiornoRoma(giorno) : null;
      const r = await h.aDO(env, '/cp-crea', {
        codice: f.get('codice'),
        percentuale: f.get('percentuale'),
        scade,
        nota: f.get('nota'),
      });
      avviso = r.errore ? `<p class="avviso">${esc(r.errore)}</p>` : `<p class="fatto">Codice <b>${esc(r.codice)}</b> creato.</p>`;
    } else if (azione === 'attivo') {
      await h.aDO(env, '/cp-attivo', { codice: f.get('codice'), attivo: f.get('attivo') === '1' });
    }
  }
  const { righe } = await h.aDO(env, '/cp-elenco', {});
  return pagina(righe, avviso);
}

function fineGiornoRoma(giorno) {
  // 23:59:59 del giorno scelto in Italia: si prova con +01:00 e +02:00 e si tiene quello coerente con Europe/Rome
  for (const off of ['+01:00', '+02:00']) {
    const t = Date.parse(`${giorno}T23:59:59${off}`);
    const ora = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', hour: '2-digit', hourCycle: 'h23' }).format(t);
    if (ora === '23') return t;
  }
  return Date.parse(`${giorno}T23:59:59+01:00`);
}

const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dataIt = (t) =>
  t ? new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', year: 'numeric' }).format(t) : '';

function pagina(righe, avviso) {
  const adesso = Date.now();
  const stato = (r) =>
    !r.attivo ? '<span class="et spento">Disattivato</span>' : r.scade && r.scade <= adesso ? '<span class="et spento">Scaduto</span>' : '<span class="et">Attivo</span>';
  const tab = righe
    .map(
      (r) => `<tr><td><b class="cod">${esc(r.codice)}</b>${r.nota ? `<br><span class="piccolo">${esc(r.nota)}</span>` : ''}</td>
<td>−${r.percentuale}%</td><td>${r.scade ? 'fino al ' + dataIt(r.scade) : '<span class="piccolo">nessuna</span>'}</td>
<td>${r.usi}</td><td>${stato(r)}</td>
<td><form method="post"><input type="hidden" name="azione" value="attivo"><input type="hidden" name="codice" value="${esc(r.codice)}">
<input type="hidden" name="attivo" value="${r.attivo ? '0' : '1'}"><button class="secondario">${r.attivo ? 'Disattiva' : 'Riattiva'}</button></form></td></tr>`,
    )
    .join('');
  return new Response(
    `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Codici promozionali</title><style>
body{font-family:'Source Sans 3',system-ui,sans-serif;background:#faf8f2;color:#22302f;margin:0;padding:24px 16px;line-height:1.45}
main{max-width:1000px;margin:0 auto}h1{font-family:Georgia,serif;font-weight:600;margin:0 0 6px}a{color:#2f6f68}
table{border-collapse:collapse;width:100%;background:#fff;border:1px solid #ddd6c8;font-size:15px}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid #eee8dc;vertical-align:middle}
th{background:#f1ede4;font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:#5a6664}.piccolo{font-size:13px;color:#5a6664}.tab{overflow-x:auto}
.cod{font-family:ui-monospace,Menlo,monospace;letter-spacing:.04em}
form.nuovo{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px 14px;background:#fff;border:1px solid #ddd6c8;border-radius:12px;padding:14px 16px;margin:16px 0 22px;align-items:end}
label{display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:600}input{font:inherit;padding:8px 10px;border:1px solid #cfc7b8;border-radius:8px;font-weight:400}
button{font:inherit;font-weight:600;background:#2f6f68;color:#fff;border:0;border-radius:999px;padding:9px 18px;cursor:pointer}
button.secondario{background:transparent;color:#2f6f68;border:1px solid #2f6f68;padding:5px 14px;font-size:14px}
.et{font-size:13px;font-weight:600;color:#2f6f68;background:#e4f1ec;border-radius:999px;padding:2px 10px}.et.spento{color:#7a6a55;background:#f1ece2}
.avviso{background:#fbeee0;border:1px solid #e8c9a3;border-radius:10px;padding:10px 14px}.fatto{background:#e4f1ec;border:1px solid #b9d9cd;border-radius:10px;padding:10px 14px}
</style></head><body><main>
<p class="piccolo"><a href="/admin/sito">← Dashboard</a></p>
<h1>Codici promozionali</h1>
<p class="piccolo">Lo studente scrive il codice nella pagina di acquisto, sotto «Hai un codice promozionale?». Vale su materie, pacchetti e videocorsi, una volta per account. Non si somma agli altri sconti (10% dell’iscrizione, pacchetti, invito): si applica il più alto.</p>
${avviso}
<form class="nuovo" method="post"><input type="hidden" name="azione" value="crea">
<label>Codice<input name="codice" required maxlength="30" placeholder="es. NATALE20" autocomplete="off" style="text-transform:uppercase"></label>
<label>Sconto (%)<input name="percentuale" type="number" min="1" max="90" required placeholder="20"></label>
<label>Scade il <span class="piccolo" style="font-weight:400">(facoltativo)</span><input name="scade" type="date"></label>
<label>Nota per te <span class="piccolo" style="font-weight:400">(facoltativa)</span><input name="nota" maxlength="200" placeholder="es. per i follower di Instagram"></label>
<button>Crea il codice</button></form>
${
  righe.length
    ? `<div class="tab"><table><thead><tr><th>Codice</th><th>Sconto</th><th>Scadenza</th><th>Usi</th><th>Stato</th><th></th></tr></thead><tbody>${tab}</tbody></table></div>`
    : '<p class="piccolo">Nessun codice per ora.</p>'
}
</main></body></html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } },
  );
}
