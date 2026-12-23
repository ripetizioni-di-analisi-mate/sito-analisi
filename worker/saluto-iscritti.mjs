// Saluto di Carmine ai nuovi iscritti e raccolta delle risposte (richiesta di Carmine del 23/12/2026).
//  - Circa un'ora dopo l'iscrizione parte un'email personale, in prima persona, che invita a rispondere e a provare
//    l'Orientamento. Solo account in italiano, senza materie, non studenti dei corsi, non Premium o GM.
//    Flusso «saluto» di worker/email-automatiche.mjs: si accende da Dashboard → Email automatiche → Flussi e risultati
//    (alla nascita è in pausa) e vale per chi si iscrive da quel momento in poi.
//  - L'email ha come indirizzo di risposta INDIRIZZO_RISPOSTE. Cloudflare Email Routing consegna quella posta a questo
//    Worker (gestore `email` in worker/index.mjs) e le risposte si leggono in /admin/risposte.
//    Senza la regola di Email Routing per INDIRIZZO_RISPOSTE le risposte tornano indietro: prima la regola, poi il flusso.
import { componiEmail, SITO_EMAIL } from './email.mjs';
import { htmlInTesto, leggiPosta } from './entrate-esterne.mjs';

export const TIPO_SALUTO = 'saluto';
export const INDIRIZZO_RISPOSTE = 'carmine@ripetizionidianalisi.com';
const RISPONDI_A = 'Carmine Tornincasa <' + INDIRIZZO_RISPOSTE + '>';
const GIORNO = 86400000;
const ORA = GIORNO / 24;
// L'email parte da ATTESA a FINESTRA dopo l'iscrizione; oltre, l'iscritto non la riceve più.
const ATTESA = ORA;
const FINESTRA = 3 * GIORNO;
const MAX_RISPOSTE_GIORNO = 80;
const MAX_TESTO = 4000;

// ---------- email ----------
// Testo scelto da Carmine il 23/12/2026 (versione «Amichevole e breve»).
export function componiSaluto(u, linkNo) {
  const nome = (u?.nome || '').trim().split(/\s+/)[0];
  return {
    ...componiEmail({
      lingua: 'it',
      subject: 'Un saluto da Carmine',
      titolo: 'Un saluto da Carmine',
      anteprima: 'Mi piacerebbe sapere che esame stai preparando.',
      righe: [
        nome ? 'Ciao ' + nome + ',' : 'Ciao,',
        'sono Carmine. Ho visto che ti sei iscritto a ripetizionidianalisi.com e ti scrivo per ringraziarti, mi ha fatto piacere.',
        'Mi piacerebbe sapere che esame stai preparando e come sta andando lo studio. Se ti va, rispondi a questa email e raccontamelo con calma. Le risposte le leggo io, e ti scrivo da quale parte del sito partirei al posto tuo.',
        'Intanto, con il tuo account puoi provare l’Orientamento. Ti chiede la materia e il tempo che hai prima dell’appello, e ti prepara il percorso con gli argomenti da studiare.',
      ],
      pulsante: ['Apri l’Orientamento', SITO_EMAIL + '/orientamento'],
      pulsantePrima: true,
      dopo: ['In bocca al lupo per l’esame,'],
      firma: 'Carmine',
      motivo: 'Ricevi questa email perché hai creato un account su ripetizionidianalisi.com.',
      disattiva: ['Non ricevere altre email come questa', linkNo],
    }),
    reply_to: RISPONDI_A,
  };
}

// Il mittente resta l'indirizzo del sito, con il nome di Carmine al posto di «Ripetizioni di Analisi».
export const mittenteSaluto = (mittente) => String(mittente || '').replace(/^[^<]*</, 'Carmine Tornincasa <');

// Iscritti da accodare: creati dopo l'accensione del flusso, da più di un'ora e da meno di tre giorni.
export function candidatiSaluto(ar, ora, dal) {
  const da = new Date(Math.max(Number(dal) || 0, ora - FINESTRA)).toISOString();
  const a = new Date(ora - ATTESA).toISOString();
  if (da > a) return [];
  return ar.righe(`
    SELECT u.email, u.creato FROM utenti u
    WHERE u.hash IS NOT NULL AND u.sospeso IS NULL AND COALESCE(u.promemoria, 1) = 1
      AND COALESCE(u.lingua, 'it') = 'it' AND u.creato BETWEEN ? AND ?
      AND COALESCE(u.corso, '') = '' AND u.premium_manuale IS NULL AND u.gm_manuale IS NULL
      AND NOT EXISTS (SELECT 1 FROM abilitazioni a WHERE a.email = u.email)
      AND NOT EXISTS (SELECT 1 FROM acquisti q WHERE q.email = u.email)
      AND NOT EXISTS (SELECT 1 FROM email_automatiche f WHERE f.email = u.email AND f.tipo = ?)
    ORDER BY u.creato LIMIT 40`, da, a, TIPO_SALUTO).map((r) => ({ ...r, scadenza: Date.parse(r.creato) + FINESTRA + GIORNO }));
}

// ---------- archivio delle risposte (Durable Object) ----------
export function creaTabelleRisposte(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS saluto_risposte (
      id INTEGER PRIMARY KEY AUTOINCREMENT, quando INTEGER NOT NULL, email TEXT NOT NULL, nome TEXT,
      oggetto TEXT, testo TEXT, gestita INTEGER, mid TEXT
    );
    CREATE INDEX IF NOT EXISTS saluto_risposte_quando ON saluto_risposte(quando DESC);
    CREATE UNIQUE INDEX IF NOT EXISTS saluto_risposte_mid ON saluto_risposte(mid) WHERE mid IS NOT NULL;
  `);
}

export const contaRisposte = (o) => ({
  totale: o.riga('SELECT COUNT(*) AS n FROM saluto_risposte')?.n || 0,
  nuove: o.riga('SELECT COUNT(*) AS n FROM saluto_risposte WHERE gestita IS NULL')?.n || 0,
});

export function archivioRisposte(o, p, c) {
  const ora = Date.now();
  switch (p) {
    case '/saluto-registra': {
      const email = String(c.email || '').trim().toLowerCase().slice(0, 200);
      const testo = String(c.testo || '').trim().slice(0, MAX_TESTO);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !testo) return { ok: false, scartata: 'vuota' };
      const mid = String(c.mid || '').trim().slice(0, 300) || null;
      if (mid && o.riga('SELECT 1 AS x FROM saluto_risposte WHERE mid = ?', mid)) return { ok: false, doppia: true };
      const oggi = o.riga('SELECT COUNT(*) AS n FROM saluto_risposte WHERE quando >= ?', ora - GIORNO)?.n || 0;
      if (oggi >= MAX_RISPOSTE_GIORNO) return { ok: false, scartata: 'limite' };
      o.sql.exec('INSERT INTO saluto_risposte (quando, email, nome, oggetto, testo, mid) VALUES (?, ?, ?, ?, ?, ?)',
        ora, email, String(c.nome || '').trim().slice(0, 120) || null, String(c.oggetto || '').trim().slice(0, 200) || null, testo, mid);
      o.sql.exec('DELETE FROM saluto_risposte WHERE id NOT IN (SELECT id FROM saluto_risposte ORDER BY id DESC LIMIT 2000)');
      return { ok: true };
    }
    case '/saluto-gestita':
      o.sql.exec('UPDATE saluto_risposte SET gestita = ? WHERE id = ?', c.gestita ? ora : null, Number(c.id));
      return { ok: true };
    case '/saluto-elimina':
      o.sql.exec('DELETE FROM saluto_risposte WHERE id = ?', Number(c.id));
      return { ok: true };
    case '/saluto-elenco':
      return {
        righe: o.righe(`
          SELECT r.id, r.quando, r.email, r.nome, r.oggetto, r.testo, r.gestita,
            u.nome AS nome_account, u.creato AS iscritto,
            (SELECT COUNT(*) FROM abilitazioni a WHERE a.email = r.email) AS materie
          FROM saluto_risposte r LEFT JOIN utenti u ON u.email = r.email
          ORDER BY r.quando DESC, r.id DESC LIMIT 300`),
        ...contaRisposte(o),
        inviati: o.riga('SELECT COUNT(*) AS n FROM email_automatiche WHERE tipo = ? AND inviato IS NOT NULL', TIPO_SALUTO)?.n || 0,
        attivo: o.riga('SELECT valore FROM email_config WHERE chiave = ?', TIPO_SALUTO)?.valore === '1',
      };
    default:
      return null;
  }
}

// ---------- email in arrivo (Cloudflare Email Routing → gestore `email` del Worker) ----------
export const perLeRisposte = (indirizzo) => String(indirizzo || '').trim().toLowerCase() === INDIRIZZO_RISPOSTE;

// Del messaggio si tiene solo quello che ha scritto lo studente: via il testo citato dell'email a cui risponde.
export function soloRisposta(testo) {
  let t = String(testo || '').replace(/\r\n?/g, '\n');
  const tagli = [
    /\n[ \t]*Il (?:giorno )?[^\n]{0,160}(?:\n[^\n]{0,160})?ha scritto:/i,
    /\n[ \t]*On [^\n]{0,160}(?:\n[^\n]{0,160})?wrote:/i,
    /\n[ \t]*-{2,}[ \t]*(?:Messaggio originale|Original Message|Messaggio inoltrato|Forwarded message)/i,
    /\n[ \t]*(?:Da|From):[^\n]*\n[ \t]*(?:Inviato|Sent|Data|Date):/i,
    /\n[ \t]*_{6,}[ \t]*\n/,
    /\n[ \t]*>/,
  ];
  const inizio = '\n' + t;
  let fine = inizio.length;
  for (const r of tagli) {
    const i = inizio.search(r);
    if (i >= 0 && i < fine) fine = i;
  }
  const pulito = inizio.slice(0, fine)
    .replace(/\n[ \t]*(?:Inviato da(?:l mio)? (?:iPhone|iPad|Android|Outlook)[^\n]*|Sent from my [^\n]*|Ottieni Outlook per [^\n]*)/gi, '\n')
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  // Chi scrive sotto il testo citato, o cita soltanto: si tiene il messaggio intero.
  return pulito || t.replace(/\n{3,}/g, '\n\n').trim();
}

function mittenteDi(da, busta) {
  const m = String(da || '').match(/^\s*(.*?)\s*<\s*([^<>\s]+@[^<>\s]+)\s*>\s*$/);
  const email = (m ? m[2] : (String(da || '').match(/[^\s<>"']+@[^\s<>"']+/) || [])[0] || String(busta || '')).trim().toLowerCase();
  const nome = m ? m[1].replace(/^["']+|["']+$/g, '').trim() : '';
  return { email, nome: nome && !nome.includes('@') ? nome : '' };
}

export function leggiRisposta(grezzo, busta) {
  const { int, testo, html, da, oggetto } = leggiPosta(grezzo);
  const chi = mittenteDi(da, busta);
  // Risposte automatiche, avvisi di mancata consegna e liste: non sono risposte degli studenti.
  const automatica = (int['auto-submitted'] && !/^no\b/i.test(int['auto-submitted'])) || int['x-autoreply'] || int['x-autorespond'] ||
    /bulk|junk|auto_reply|list/i.test(int.precedence || '') || int['list-id'] ||
    /^(mailer-daemon|postmaster|no-?reply|noreply|bounce)/i.test(chi.email) ||
    /^(risposta automatica|automatic reply|auto(?:matic)?[- ]?reply|out of office|fuori sede|undeliver|delivery status|mail delivery)/i.test(oggetto.trim());
  const dalHtml = () => htmlInTesto(String(html || '')
    .replace(/<blockquote[\s\S]*$/i, ' ').replace(/<div[^>]*class="[^"]*gmail_quote[\s\S]*$/i, ' '));
  const corpo = soloRisposta(testo.trim() ? testo : dalHtml());
  return { ...chi, oggetto: oggetto.trim(), testo: corpo.slice(0, MAX_TESTO), mid: (int['message-id'] || '').trim(), automatica: Boolean(automatica) };
}

export async function riceviRisposta(message, env, aDO) {
  if ((Number(message.rawSize) || 0) > 2_000_000) return { scartata: 'grande' };
  const byte = new Uint8Array(await new Response(message.raw).arrayBuffer());
  let grezzo = '';
  for (let i = 0; i < byte.length; i += 8192) grezzo += String.fromCharCode(...byte.subarray(i, i + 8192));
  const r = leggiRisposta(grezzo, message.from);
  if (r.automatica) return { scartata: 'automatica' };
  if (!r.testo) return { scartata: 'vuota' };
  const esito = await aDO(env, '/saluto-registra', r);
  // nei registri del Worker non finiscono né l'indirizzo né il testo
  return { ok: Boolean(esito.ok), ...(esito.scartata ? { scartata: esito.scartata } : {}), ...(esito.doppia ? { doppia: true } : {}) };
}

// ---------- pagina /admin/risposte ----------
// h = { aDO, leggiCookie, leggiToken }
export async function gestisciRisposte(req, env, p, h) {
  if (p !== '/admin/risposte') return null;
  const url = new URL(req.url);
  const ma = h.leggiCookie(req, 'admin');
  const sess = ma ? await h.leggiToken(env, ma) : null;
  if (!sess?.admin) return Response.redirect(`${url.origin}/admin`, 302);
  if (req.method === 'POST') {
    if (req.headers.get('origin') !== url.origin) return new Response('Origine non valida.', { status: 403 });
    const f = await req.formData();
    const azione = String(f.get('azione') || ''), id = Number(f.get('id'));
    if (azione === 'gestita' || azione === 'riapri') await h.aDO(env, '/saluto-gestita', { id, gestita: azione === 'gestita' });
    else if (azione === 'elimina') await h.aDO(env, '/saluto-elimina', { id });
    return Response.redirect(url.origin + '/admin/risposte' + (url.searchParams.get('vista') === 'tutte' ? '?vista=tutte' : ''), 303);
  }
  return pagina(await h.aDO(env, '/saluto-elenco', {}), url.searchParams.get('vista') === 'tutte');
}

const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dataOra = (t) => t ? new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
}).format(new Date(t)) : '';
const giornoDi = (t) => t ? new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(t)) : '';

function pagina({ righe, totale, nuove, inviati, attivo }, tutte) {
  const mostrate = tutte ? righe : righe.filter((r) => !r.gestita);
  const azione = (nome, id, testo, classe = 'secondario') => `<form method="post"${tutte ? ' action="/admin/risposte?vista=tutte"' : ''}>
<input type="hidden" name="azione" value="${nome}"><input type="hidden" name="id" value="${id}"><button class="${classe}">${testo}</button></form>`;
  const schede = mostrate.map((r) => {
    const nome = r.nome || r.nome_account || '';
    const stato = !r.iscritto ? '<span class="et spento">Indirizzo non iscritto al sito</span>'
      : `<span class="et${r.materie ? '' : ' spento'}">${r.materie ? (r.materie === 1 ? 'Ha 1 materia' : 'Ha ' + r.materie + ' materie') : 'Nessuna materia'}</span>
<span class="piccolo">Iscritto il ${esc(giornoDi(r.iscritto))}</span>`;
    const oggetto = /^re:/i.test(r.oggetto || '') ? r.oggetto : 'Re: ' + (r.oggetto || 'Un saluto da Carmine');
    return `<article class="risposta${r.gestita ? ' fatta' : ''}">
<header><div><b>${esc(nome || r.email)}</b>${nome ? ` <span class="piccolo">${esc(r.email)}</span>` : ''}</div><span class="piccolo">${esc(dataOra(r.quando))}</span></header>
<p class="stato-studente">${stato}</p>
<div class="testo">${esc(r.testo)}</div>
<div class="azioni"><a class="bottone" href="mailto:${esc(encodeURIComponent(r.email).replace(/%40/g, '@'))}?subject=${esc(encodeURIComponent(oggetto))}">Rispondi</a>
${r.gestita ? azione('riapri', r.id, 'Rimetti fra quelle da leggere') : azione('gestita', r.id, 'Fatto')}
${azione('elimina', r.id, 'Elimina', 'secondario pericolo')}</div></article>`;
  }).join('');
  const quota = inviati ? ` (${new Intl.NumberFormat('it-IT', { style: 'percent', maximumFractionDigits: 0 }).format(Math.min(1, totale / inviati))} dei saluti)` : '';
  return new Response(
    `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Risposte degli studenti</title><style>
body{font-family:'Source Sans 3',system-ui,sans-serif;background:#faf8f2;color:#22302f;margin:0;padding:24px 16px;line-height:1.45}
main{max-width:820px;margin:0 auto}h1{font-family:Georgia,serif;font-weight:600;margin:0 0 6px}a{color:#2f6f68}
.piccolo{font-size:13px;color:#5a6664}.stato{background:#fff;border:1px solid #ddd6c8;border-radius:12px;padding:12px 16px;margin:14px 0}
.numeri{display:flex;flex-wrap:wrap;gap:8px 26px;margin:4px 0 0}.numeri b{font-family:Georgia,serif;font-size:22px;font-weight:600;margin-right:6px}
.viste{display:flex;gap:8px;margin:18px 0 10px}.viste a{font-weight:600;font-size:14px;text-decoration:none;border:1px solid #2f6f68;border-radius:999px;padding:5px 14px}
.viste a[aria-current]{background:#2f6f68;color:#fff}
.risposta{background:#fff;border:1px solid #ddd6c8;border-radius:12px;padding:14px 16px;margin:0 0 12px}.risposta.fatta{opacity:.72}
.risposta header{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:baseline}
.stato-studente{margin:6px 0 10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.testo{white-space:pre-wrap;overflow-wrap:anywhere;border-left:3px solid #c9dcd6;padding:2px 0 2px 12px;margin:0 0 12px;font-size:16px}
.azioni{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.azioni form{margin:0}
button,.bottone{font:inherit;font-weight:600;background:#2f6f68;color:#fff;border:0;border-radius:999px;padding:7px 16px;cursor:pointer;text-decoration:none;font-size:14px}
button.secondario{background:transparent;color:#2f6f68;border:1px solid #2f6f68;padding:6px 14px}button.pericolo{color:#8a4a3a;border-color:#d9b9ae}
.et{font-size:13px;font-weight:600;color:#2f6f68;background:#e4f1ec;border-radius:999px;padding:2px 10px}.et.spento{color:#7a6a55;background:#f1ece2}
.avviso{background:#fbeee0;border:1px solid #e8c9a3;border-radius:10px;padding:10px 14px;margin:8px 0}.vuoto{color:#5a6664;padding:18px 0}
code{font-family:ui-monospace,Menlo,monospace;background:#f1ede4;border-radius:6px;padding:1px 6px}
</style></head><body><main>
<p class="piccolo"><a href="/admin/sito">← Dashboard</a></p>
<h1>Risposte degli studenti</h1>
<p class="piccolo">Chi risponde all’email «Un saluto da Carmine» scrive a <code>${INDIRIZZO_RISPOSTE}</code>: i messaggi arrivano qui. «Rispondi» apre il tuo programma di posta con l’indirizzo dello studente già scritto.</p>
${attivo ? '' : '<p class="avviso"><b>Il saluto automatico è in pausa.</b> Si accende da Dashboard → Email automatiche → Flussi e risultati, riga «Saluto ai nuovi iscritti».</p>'}
<div class="stato"><div class="numeri"><span><b>${inviati}</b>saluti inviati</span><span><b>${totale}</b>risposte ricevute${quota}</span><span><b>${nuove}</b>da leggere</span></div></div>
<nav class="viste"><a href="/admin/risposte"${tutte ? '' : ' aria-current="page"'}>Da leggere (${nuove})</a><a href="/admin/risposte?vista=tutte"${tutte ? ' aria-current="page"' : ''}>Tutte (${totale})</a></nav>
${schede || `<p class="vuoto">${tutte || !totale ? 'Nessuna risposta per ora.' : 'Nessuna risposta da leggere.'}</p>`}
</main></body></html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } },
  );
}
