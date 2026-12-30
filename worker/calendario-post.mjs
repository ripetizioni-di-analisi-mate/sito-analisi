// Dashboard → «Post in attesa» (28/12/2026, versione B «Calendario» scelta da Carmine fra tre): due posti al giorno,
// 12:50 e 20:20 (dal 30/12/2026; prima 13:00 e 20:30, ma i post escono sempre un po' in ritardo). La data cambia
// su Metricool, che pubblica su Instagram; il sito la rilegge da lì, così il PDF esce insieme al post.
// Dal 30/12/2026 un post si apre: slide, PDF completo, caption che si modifica, «Pubblica ora», «Cambia data».
// La pagina è /admin/instagram; le azioni passano da /admin/risposte?post=<azione> (sessione controllata in
// worker/saluto-iscritti.mjs), così il file principale del Worker non cambia.
import { copertinaPost } from '../src/data/post-instagram.ts';
import { instagramConfigurato, chiamaInstagram } from './instagram.mjs';
import { abbinatiPost, codaPost, postInAttesa, rigaData, interruttore, oraItaliana, piano, postEsiste } from './pdf-post.mjs';
import { apriMetricool, codaMetricool, cambiaData, cambiaTesto, metricoolCollegato, indirizzoCollegamento, completaCollegamento, ErroreMetricool } from './metricool.mjs';

export const POSTI = ['12:50', '20:20'];
const FRA = 2; // «Pubblica ora»: minuti da adesso, perché Metricool rifiuta un orario già passato
const CAPTION_MAX = 2200;
const MARGINE = 5; // minuti: un post che esce fra meno di così non si tocca più
const posto = (ora) => (ora < '17:00' ? 0 : 1); // un orario diverso dai due soliti sta nella metà del giorno a cui appartiene
const quando = (p) => p.publicationDate.dateTime.slice(0, 16);
// Le slide da controllare sono quelle caricate su Metricool, che escono su Instagram; se la coda non si legge, le copie nel ramo coda-instagram.
const RAMO_SLIDE = 'https://raw.githubusercontent.com/ripetizioni-di-analisi-mate/sito-analisi/coda-instagram/';
const slideDi = (m, p) => (m ? m.media || [] : Array.from({ length: p.slide }, (_, i) => `${RAMO_SLIDE}${p.slug}/${String(i + 1).padStart(2, '0')}.jpg`));

// Quale post di Metricool corrisponde a ogni riga del sito non ancora uscita (stesso inizio della caption): slug → post.
function abbinaCoda(righe, coda, usciti) {
  const mappa = new Map(), presi = new Set();
  for (const p of righe) {
    const m = !usciti.has(p.slug) && coda.find((x) => !presi.has(x.uuid) && piano(x.text).startsWith(piano(p.caption)));
    if (m) { presi.add(m.uuid); mappa.set(p.slug, m); }
  }
  return mappa;
}

// Tutto quello che la pagina mostra. `coda` = i post letti da Metricool, oppure null (non collegato o non risponde).
export async function quadro(env, h, { adesso = Date.now(), coda = null, collegato = false, errore = '' } = {}) {
  const usciti = await abbinatiPost(env, h).catch(() => new Map());
  const salvato = await h.archivio('/pdfpost-abbinati', {});
  let righe = postInAttesa(salvato.date, undefined, salvato.inizi);
  const diMetricool = coda ? abbinaCoda(righe, coda, usciti) : new Map(), presi = new Set([...diMetricool.values()].map((m) => m.uuid));
  if (coda) {
    const daSalvare = [], originali = new Map(postInAttesa().map((p) => [p.slug, p]));
    righe = righe.map((p) => {
      const m = diMetricool.get(p.slug);
      if (!m) return p;
      const [data, ora] = quando(m).split('T');
      if (data === p.data && ora === p.ora) return p;
      daSalvare.push({ slug: p.slug, data, ora, riga: rigaData(originali.get(p.slug)) });
      return { ...p, data, ora };
    });
    if (daSalvare.length) await h.archivio('/pdfpost-date-salva', { righe: daSalvare });
  }
  const limite = oraItaliana(adesso + MARGINE * 60000);
  const post = codaPost(usciti, adesso, righe).map((p) => {
    const m = diMetricool.get(p.slug);
    // con Metricool letto, un post futuro che lì non c'è non uscirebbe da solo: va detto (se l'ora è appena passata è uscito)
    const stato = p.stato === 'in coda' && coda && !m && p.uscita > oraItaliana(adesso) ? 'fuori' : p.stato;
    return {
      id: m?.uuid || null, slug: p.slug, titolo: p.titolo, nota: `${p.categoria} · carosello di ${p.slide} slide · PDF di ${p.pagine} pagine`,
      cop: copertinaPost(p.slug), pagine: p.pagine, g: p.data, o: p.ora || '', stato, link: p.shortcode ? `https://www.instagram.com/p/${p.shortcode}/` : '',
      mobile: Boolean(m) && p.uscita > limite, slide: slideDi(m, p), testo: m?.text || '', inizio: p.caption,
    };
  });
  for (const m of coda || []) {
    if (presi.has(m.uuid)) continue;
    const [g, o] = quando(m).split('T');
    post.push({ id: m.uuid, slug: null, titolo: String(m.text || '').split('\n')[0].slice(0, 90) || 'Post senza testo', nota: `Solo su Instagram, senza PDF sul sito · ${(m.media || []).length} slide`, cop: m.media?.[0] || '', g, o, stato: 'in coda', link: '', mobile: quando(m) > limite, slide: slideDi(m), testo: m.text || '', inizio: '' });
  }
  post.sort((a, b) => (a.g + (a.o || '99')).localeCompare(b.g + (b.o || '99')));
  return { collegato, letto: Boolean(coda), errore, adesso: oraItaliana(adesso), posti: POSTI, post };
}

async function quadroVivo(env, h, adesso = Date.now()) {
  if (!(await metricoolCollegato(h))) return quadro(env, h, { adesso });
  try {
    const chiama = await apriMetricool(env, h);
    return await quadro(env, h, { adesso, collegato: true, coda: await codaMetricool(chiama, oraItaliana(adesso).slice(0, 10)) });
  } catch (e) { return quadro(env, h, { adesso, collegato: !e.scollegato, errore: testoErrore(e) }); }
}
const testoErrore = (e) => (e instanceof ErroreMetricool ? e.message : e?.name === 'TimeoutError' ? 'Metricool ci mette troppo a rispondere. Riprova fra poco.' : 'Metricool non risponde. Riprova fra poco.');

// Ogni modifica: legge la coda, fa il lavoro, rilegge e restituisce il calendario aggiornato. `lavoro` riceve
// c = { chiama, coda, oggi, limite, rileggi() } e lancia ErroreMetricool se qualcosa non va.
async function modifica(env, h, adesso, lavoro) {
  const oggi = oraItaliana(adesso).slice(0, 10);
  let errore = '';
  const c = { chiama: null, coda: null, oggi, limite: oraItaliana(adesso + MARGINE * 60000), rileggi: async () => (c.coda = await codaMetricool(c.chiama, oggi)) };
  try {
    c.chiama = await apriMetricool(env, h);
    await c.rileggi();
    await lavoro(c);
  } catch (e) { errore = testoErrore(e); if (e.scollegato) return { ok: false, errore, quadro: await quadro(env, h, { adesso, errore }) }; }
  return { ok: !errore, errore, quadro: await quadro(env, h, { adesso, collegato: true, coda: c.coda, errore: c.coda ? '' : errore }) };
}
const NON_IN_CODA = 'Il post non è più in coda: il calendario è stato aggiornato.';
const stesse = (a, b) => (a.media || []).length === (b.media || []).length;

// { id, g, o } sposta un post in un posto libero; { id, con } scambia due post.
export const spostaPost = (env, h, { id, g, o, con }, adesso = Date.now()) => modifica(env, h, adesso, async (c) => {
  const p = c.coda.find((x) => x.uuid === id), q = con ? c.coda.find((x) => x.uuid === con) : null;
  if (!p || (con && !q) || p === q) throw new ErroreMetricool(NON_IN_CODA);
  const da = quando(p), a = q ? quando(q) : `${g}T${o}`;
  if (da <= c.limite || (q && a <= c.limite)) throw new ErroreMetricool('Il post sta per uscire e non si può più spostare.');
  if (!q) {
    if (!/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d$/.test(a) || Number.isNaN(Date.parse(a + ':00Z')) || new Date(a + ':00Z').toISOString().slice(0, 16) !== a) throw new ErroreMetricool('Il giorno o l’ora non sono validi.');
    if (a <= c.limite) throw new ErroreMetricool('Quel posto è già passato.');
    if (c.coda.some((x) => x !== p && quando(x).slice(0, 10) === g && posto(quando(x).slice(11)) === posto(o))) throw new ErroreMetricool('Quel posto nel frattempo è stato occupato: il calendario è stato aggiornato.');
  }
  const attese = new Map([[p.uuid, [p, a]], ...(q ? [[q.uuid, [q, da]]] : [])]);
  let guasto = null;
  try {
    await cambiaData(c.chiama, p, a);
    if (q) await cambiaData(c.chiama, q, da);
  } catch (e) { guasto = e; }
  await c.rileggi();
  const fatto = ([u, [prima, data]]) => {
    const ora = c.coda.find((x) => x.uuid === u);
    return ora && quando(ora) === data && ora.text === prima.text && stesse(ora, prima);
  };
  if ([...attese].every(fatto)) return;
  // scambio rimasto a metà: il primo post torna dov'era
  const primo = c.coda.find((x) => x.uuid === p.uuid);
  if (q && primo && quando(primo) === a && quando(c.coda.find((x) => x.uuid === q.uuid) || q) === a) {
    await cambiaData(c.chiama, primo, da);
    await c.rileggi();
  }
  throw guasto || new ErroreMetricool('Metricool non ha confermato lo spostamento: controlla il calendario qui sotto prima di riprovare.');
});

// «Pubblica ora» { id }: Metricool non ha un comando apposta, quindi il post passa a fra due minuti e lo pubblica lui.
export const pubblicaPost = (env, h, { id }, adesso = Date.now()) => modifica(env, h, adesso, async (c) => {
  const p = c.coda.find((x) => x.uuid === id);
  if (!p) throw new ErroreMetricool(NON_IN_CODA);
  if (quando(p) <= c.limite) throw new ErroreMetricool('Il post sta già per uscire.');
  if (!p.autoPublish) throw new ErroreMetricool('Su Metricool questo post non è impostato per uscire da solo.');
  const a = oraItaliana(adesso + FRA * 60000);
  let guasto = null;
  try { await cambiaData(c.chiama, p, a); } catch (e) { guasto = e; }
  await c.rileggi();
  const ora = c.coda.find((x) => x.uuid === id);
  // sparito dalla coda senza errori = Metricool lo ha già pubblicato
  if (ora ? quando(ora) !== a : guasto) throw guasto || new ErroreMetricool('Metricool non ha confermato la pubblicazione: controlla il calendario qui sotto prima di riprovare.');
});

// Caption { id, testo, prima }: `prima` è quella che Carmine aveva davanti. L'inizio serve al sito per riconoscere il
// post e aprire il suo PDF, quindi se cambia si registra quello nuovo, che deve essere diverso dagli altri.
const inizioDi = (testo) => piano(testo).slice(0, 120).trim();
export const cambiaCaption = (env, h, { id, testo, prima }, adesso = Date.now()) => modifica(env, h, adesso, async (c) => {
  const p = c.coda.find((x) => x.uuid === id), nuovo = String(testo || '').replace(/\r\n?/g, '\n').trim();
  if (!p) throw new ErroreMetricool(NON_IN_CODA);
  if (quando(p) <= c.limite) throw new ErroreMetricool('Il post sta per uscire e la caption non si può più cambiare.');
  if (prima !== null && p.text !== prima) throw new ErroreMetricool('Nel frattempo la caption è cambiata su Metricool: chiudi e riapri il post per vedere quella nuova.');
  if (!nuovo) throw new ErroreMetricool('La caption è vuota.');
  if ([...nuovo].length > CAPTION_MAX) throw new ErroreMetricool(`La caption supera i ${CAPTION_MAX} caratteri di Instagram.`);
  if ((nuovo.match(/#[\p{L}\p{N}_]+/gu) || []).length > 30) throw new ErroreMetricool('Instagram accetta al massimo 30 hashtag.');
  const stato = await h.archivio('/pdfpost-abbinati', {}), righe = postInAttesa(stato.date, undefined, stato.inizi);
  const slug = [...abbinaCoda(righe, c.coda, new Set((stato.abbinati || []).map((x) => x.slug)))].find(([, m]) => m === p)?.[0];
  const inizio = inizioDi(nuovo), uguale = (x) => x.startsWith(inizio) || inizio.startsWith(x);
  const altro = c.coda.find((x) => x !== p && uguale(inizioDi(x.text))) || righe.find((x) => x.slug !== slug && uguale(inizioDi(x.caption)));
  if (altro) throw new ErroreMetricool(`Comincia come la caption di «${(altro.titolo || String(altro.text).split('\n')[0]).slice(0, 60)}»: cambia le prime parole, servono al sito per collegare il PDF.`);
  let guasto = null;
  try { await cambiaTesto(c.chiama, p, nuovo); } catch (e) { guasto = e; }
  await c.rileggi();
  const ora = c.coda.find((x) => x.uuid === id);
  if (!ora || ora.text !== nuovo || quando(ora) !== quando(p) || !stesse(ora, p)) throw guasto || new ErroreMetricool('Metricool non ha confermato la caption nuova: chiudi e riapri il post per vedere quella salvata.');
  if (slug) {
    const riga = postInAttesa().find((x) => x.slug === slug).caption;
    await h.archivio('/pdfpost-inizio-salva', { slug, riga, inizio: piano(nuovo).startsWith(piano(riga)) ? '' : inizio });
  }
});

// Azioni della pagina: /admin/risposte?post=quadro|sposta|pubblica|caption (JSON), ?post=pdf&slug=… (il PDF di un post non ancora uscito), ?post=collega e il ritorno da Metricool (?code&state).
const paginetta = (testo) => new Response(`<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Metricool</title></head><body style="font:17px/1.5 system-ui,sans-serif;max-width:34rem;margin:12vh auto;padding:0 1rem">${testo}</body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });
const pulito = (x) => String(x ?? '').replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);

export async function azioniPost(req, env, h, sessione) {
  const url = new URL(req.url), azione = url.searchParams.get('post'), stato = url.searchParams.get('state');
  if (azione === null && !stato) return null;
  const json = (d, status = 200) => Response.json(d, { status, headers: { 'cache-control': 'private, no-store' } });
  if (['quadro', 'sposta', 'pubblica', 'caption'].includes(azione)) {
    if (!sessione) return json({ errore: 'Accedi alla dashboard.' }, 401);
    if (req.method !== 'POST' || req.headers.get('origin') !== url.origin) return json({ errore: 'Origine non valida.' }, 403);
    if (azione === 'quadro') return json(await quadroVivo(env, h));
    const c = (await req.json().catch(() => null)) || {};
    if (azione === 'pubblica') return json(await pubblicaPost(env, h, { id: String(c.id || '') }));
    if (azione === 'caption') return json(await cambiaCaption(env, h, { id: String(c.id || ''), testo: String(c.testo || ''), prima: typeof c.prima === 'string' ? c.prima : null }));
    return json(await spostaPost(env, h, { id: String(c.id || ''), g: String(c.g || ''), o: String(c.o || ''), con: c.con ? String(c.con) : null }));
  }
  if (!sessione) {
    // Il cookie della dashboard è SameSite=Strict: arrivando da Metricool non c'è. La pagina si riapre da sola dal sito e lo ritrova.
    if (stato && !url.searchParams.has('ripreso')) {
      url.searchParams.set('ripreso', '1');
      return paginetta(`<p>Torno alla dashboard…</p><p><a href="${pulito(url.pathname + url.search)}">Continua</a></p><script>location.replace(document.querySelector('a').href)</script>`);
    }
    return Response.redirect(url.origin + '/admin', 302);
  }
  if (azione === 'pdf') {
    // Dal sito il PDF di un post in attesa non si scarica: qui lo apre solo chi è nella dashboard.
    const slug = url.searchParams.get('slug') || '';
    const r = req.method === 'GET' && postEsiste(slug) ? await env.ASSETS.fetch(new Request(`${url.origin}/pdf/post/${slug}.pdf`)) : null;
    if (r?.status !== 200) return new Response('PDF non trovato.', { status: 404, headers: { 'cache-control': 'no-store' } });
    return new Response(r.body, { headers: { 'content-type': 'application/pdf', 'content-disposition': `inline; filename="${slug}.pdf"`, 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex' } });
  }
  const ritorno = url.origin + '/admin/risposte', fine = url.origin + '/admin/sito#post';
  try {
    if (azione === 'collega') return Response.redirect(await indirizzoCollegamento(env, h, ritorno), 302);
    if (stato) {
      if (!url.searchParams.get('code')) throw new ErroreMetricool('Il permesso non è stato dato.');
      await completaCollegamento(env, h, { codice: url.searchParams.get('code'), stato });
      return Response.redirect(fine, 302);
    }
  } catch (e) {
    return paginetta(`<h1 style="font-size:1.3rem">Metricool non è stato collegato</h1><p>${pulito(testoErrore(e))}</p><p><a href="/admin/risposte?post=collega">Riprova</a> · <a href="/admin/sito#post">Torna alla dashboard</a></p>`);
  }
  return json({ errore: 'Azione non valida.' }, 404);
}

// ---------- codice del browser (inserito nella pagina come sorgente) ----------
/* eslint-disable no-undef */
function cliente() {
  const $ = (q) => document.querySelector(q);
  const esc = (x) => String(x == null ? '' : x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let Q = JSON.parse($('#dati').textContent), aperto = false, preso = '', giorni = 14, lavora = true, avviso = null;
  const meta = (o) => (o && o < '17:00' ? 0 : 1);
  const piu = (g, n) => new Date(Date.parse(g + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
  const data = (g, o) => new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', ...o }).format(new Date(g + 'T12:00:00Z'));
  const esteso = (g) => data(g, { weekday: 'long', day: 'numeric', month: 'long' });
  const breve = (t) => (t.length > 46 ? t.slice(0, 44).trim() + '…' : t);
  const etichetta = { manca: 'Non trovato su Instagram', fuori: 'Non è su Metricool', uscito: 'Uscito' };
  const foto = (p) => (p.cop ? '<img src="' + esc(p.cop) + '" alt="" width="40" height="50" loading="lazy" draggable="false">' : '');

  function casella(g, i) {
    const o = Q.posti[i], oggi = Q.post.filter((p) => p.g === g && meta(p.o) === i), scelto = Q.post.find((p) => p.id && p.id === preso);
    if (!oggi.length) {
      const passato = g + 'T' + o <= Q.adesso;
      return '<div class="posto"><button type="button" class="cel vuota' + (scelto && !passato ? ' meta' : '') + '" data-g="' + g + '" data-o="' + o + '"' + (scelto && !passato && !lavora ? '' : ' disabled') + '><span>' + (passato ? '' : o + (scelto ? ' · metti qui' : '')) + '</span></button></div>';
    }
    return '<div class="posto">' + oggi.map((p) => {
      const mosso = p.id && p.id === preso, cl = 'cel' + (mosso ? ' preso' : scelto && p.mobile ? ' meta' : '') + (p.stato === 'in coda' ? '' : ' ' + p.stato);
      return '<button type="button" class="' + cl + '"' + (lavora ? ' disabled' : (p.mobile ? ' draggable="true"' : '') + (scelto ? ' aria-pressed="' + mosso + '"' : ' aria-haspopup="dialog"')) + ' data-n="' + Q.post.indexOf(p) + '"' + ' data-id="' + esc(p.id || '') + '" title="' + esc(p.titolo) + '">' + foto(p) +
        '<span><b>' + esc(p.o || 'Ora non indicata') + '</b> ' + esc(breve(p.titolo)) + (etichetta[p.stato] ? '<em>' + etichetta[p.stato] + '</em>' : '') + '</span></button>';
    }).join('') + '</div>';
  }
  const riquadro = () => (avviso ? '<div class="avviso' + (avviso.male ? ' male' : '') + '" role="status"><span>' + esc(avviso.testo) + '</span>' + (avviso.indietro ? '<button type="button" data-indietro' + (lavora ? ' disabled' : '') + '>Annulla</button>' : '') + '</div>' : '');

  function disegna() {
    const oggi = Q.adesso.slice(0, 10), scelto = Q.post.find((p) => p.id && p.id === preso);
    const ultimo = Q.post.reduce((m, p) => (p.g > m ? p.g : m), oggi);
    let n = giorni; while (piu(oggi, n - 1) < ultimo && n < 92) n += 7;
    $('#stato').innerHTML = !Q.collegato
      ? '<div class="collega"><p><b>Per spostare i post serve il collegamento con Metricool.</b> Si fa una volta sola: si apre Metricool, accedi e dai il permesso.</p><a class="tasto" target="_top" href="/admin/risposte?post=collega">Collega Metricool</a>' + (Q.errore ? '<p class="nota">' + esc(Q.errore) + '</p>' : '') + '</div>'
      : Q.errore ? '<div class="avviso male" role="status"><span>' + esc(Q.errore) + '</span><button type="button" data-rileggi>Riprova</button></div>'
      : '<p class="nota" role="status">' + (scelto ? 'Tocca il posto nuovo per «' + esc(breve(scelto.titolo)) + '», oppure un altro post per scambiarli.' : lavora ? 'Leggo la coda di Metricool…' : 'Tocca un post per controllarlo, cambiare caption o data, o pubblicarlo subito. Al computer puoi anche trascinarlo in un altro posto.') + '</p>';
    let html = avviso && !avviso.g ? riquadro() : '';
    for (let k = 0; k < n; k++) {
      const g = piu(oggi, k);
      html += '<div class="g' + (k === 0 ? ' oggi' : '') + '"><p class="di"><b>' + (k === 0 ? 'oggi' : data(g, { weekday: 'short' })) + '</b>' + data(g, { day: 'numeric', month: 'short' }) + '</p>' + casella(g, 0) + casella(g, 1) + '</div>' + (avviso && avviso.g === g ? riquadro() : '');
    }
    $('#calendario').innerHTML = html;
    $('#calendario').setAttribute('aria-busy', lavora);
    $('#altri').hidden = n >= 90;
    const indietro = Q.post.filter((p) => p.g < oggi || p.stato === 'uscito').reverse();
    $('#usciti').innerHTML = indietro.length ? '<h2>Appena usciti</h2><ul>' + indietro.map((p) => '<li>' + foto(p) + '<div><p class="quando">' + esteso(p.g) + (p.o ? ' · ' + esc(p.o) : '') + '</p><h3>' + esc(p.titolo) + '</h3><p class="nota">' + esc(p.nota) + '</p><p><span class="et ' + p.stato + '">' + (etichetta[p.stato] || 'In attesa') + '</span>' + (p.link ? ' <a href="' + esc(p.link) + '" target="_blank" rel="noopener">Apri il post</a>' : '') + '</p></div></li>').join('') + '</ul>' : '';
  }
  async function chiedi(azione, corpo) {
    const r = await fetch('/admin/risposte?post=' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo || {}) });
    if (r.status === 401) { window.top.location.href = '/admin'; throw new Error('accesso'); }
    return r.json();
  }
  async function rileggi() {
    lavora = true; disegna();
    try { Q = await chiedi('quadro'); } catch { Q.errore = 'Il sito non risponde. Controlla la connessione e riprova.'; }
    lavora = false; disegna();
  }
  async function muovi(mossa, annullo) {
    const p = Q.post.find((x) => x.id === mossa.id), q = mossa.con && Q.post.find((x) => x.id === mossa.con);
    if (!p || lavora || (mossa.con && !q)) return;
    const prima = { g: p.g, o: p.o }, arrivo = q ? { g: q.g, o: q.o } : { g: mossa.g, o: mossa.o };
    preso = ''; lavora = true;
    avviso = { g: arrivo.g, testo: q ? 'Scambio i due post su Metricool…' : 'Sposto il post su Metricool…' };
    disegna();
    try {
      const r = await chiedi('sposta', mossa);
      if (r.quadro) Q = r.quadro;
      avviso = !r.ok ? { g: arrivo.g, male: true, testo: r.errore || 'Spostamento non riuscito.' }
        : { g: arrivo.g, testo: q ? 'Scambiati «' + breve(p.titolo) + '» e «' + breve(q.titolo) + '».' : '«' + breve(p.titolo) + '» esce ' + esteso(arrivo.g) + ' alle ' + arrivo.o + '.', indietro: annullo ? null : q ? mossa : { id: mossa.id, ...prima } };
    } catch {
      avviso = { g: arrivo.g, male: true, testo: 'Il sito non ha risposto: ricarico il calendario per vedere dov’è il post.' };
      lavora = false; return rileggi();
    }
    lavora = false; disegna();
  }
  function lascia(id, cella) {
    if (!cella || lavora) return;
    const d = cella.dataset;
    if (d.id) { const q = Q.post.find((x) => x.id === d.id); if (d.id !== id && q && q.mobile) return muovi({ id, con: d.id }); }
    else if (d.g && d.g + 'T' + d.o > Q.adesso) return muovi({ id, g: d.g, o: d.o });
    preso = ''; disegna();
  }
  const cella = (p) => document.querySelector('.cel[data-n="' + Q.post.indexOf(p) + '"]');
  function prendi(p) { preso = p.id; avviso = null; disegna(); const f = cella(p); if (f) f.focus({ preventScroll: true }); }

  async function pubblica(p) {
    const oggi = Q.adesso.slice(0, 10);
    preso = ''; lavora = true; avviso = { g: oggi, testo: 'Mando «' + breve(p.titolo) + '» in pubblicazione…' };
    disegna();
    try {
      const r = await chiedi('pubblica', { id: p.id });
      if (r.quadro) Q = r.quadro;
      avviso = r.ok ? { g: oggi, testo: '«' + breve(p.titolo) + '» sta uscendo: fra qualche minuto è su Instagram.' } : { g: oggi, male: true, testo: r.errore || 'Pubblicazione non riuscita.' };
      if (r.ok) setTimeout(() => { if (!lavora && !preso && !aperto) { avviso = null; rileggi(); } }, 240000);
    } catch {
      avviso = { g: oggi, male: true, testo: 'Il sito non ha risposto: ricarico il calendario. Controlla Instagram prima di riprovare.' };
      lavora = false; return rileggi();
    }
    lavora = false; disegna();
  }

  // Il post da controllare: slide, PDF e caption. Il riquadro sta nella finestra della dashboard, non nella cornice, che è
  // alta quanto tutto il calendario; lo shadow DOM tiene separati gli stili.
  function apri(p) {
    const D = window.top.document, ospite = D.createElement('div'), radice = ospite.attachShadow({ mode: 'open' }), n = p.slide.length;
    // il PDF si sfoglia nel riquadro solo dove il browser lo sa fare (non al telefono): altrove si apre in una scheda
    const pdf = p.slug ? '/admin/risposte?post=pdf&slug=' + esc(p.slug) : '', dentro = pdf && navigator.pdfViewerEnabled && window.top.innerWidth > 680;
    const nomePdf = 'PDF completo' + (p.pagine ? ' · ' + p.pagine + ' pagine' : '');
    radice.innerHTML = '<style>' + $('#stile-post').content.textContent + '</style><dialog aria-labelledby="t"><header><div><p class="quando">' + esc(esteso(p.g)) + (p.o ? ' · ' + esc(p.o) : '') + '</p><h2 id="t" tabindex="-1">' + esc(p.titolo) + '</h2></div><button type="button" class="chiudi" aria-label="Chiudi">×</button></header>' +
      '<div class="corpo"><div class="vetrina"><div class="linguette"><button type="button" data-vista="slide" aria-pressed="true">Slide · ' + n + '</button>' +
      (dentro ? '<button type="button" data-vista="pdf" aria-pressed="false">' + nomePdf + '</button>' : pdf ? '<a target="_blank" rel="noopener" href="' + pdf + '">' + nomePdf + ' ↗</a>' : '<span class="nota">Senza PDF sul sito</span>') + '</div>' +
      '<div class="v-slide"><div class="slide" tabindex="0" aria-label="Slide del carosello">' + p.slide.map((u, i) => '<a href="' + esc(u) + '" target="_blank" rel="noopener" title="Apri la slide a piena grandezza"><img src="' + esc(u) + '" alt="Slide ' + (i + 1) + '"' + (i > 1 ? ' loading="lazy"' : '') + '></a>').join('') + '</div>' +
      '<div class="passi"><button type="button" data-passo="-1" aria-label="Slide precedente">‹</button><span aria-live="polite"></span><button type="button" data-passo="1" aria-label="Slide successiva">›</button></div></div>' +
      (dentro ? '<div class="v-pdf" hidden><p><a target="_blank" rel="noopener" href="' + pdf + '">Apri a tutta pagina</a></p></div>' : '') + '</div>' +
      '<div class="testi"></div></div><footer></footer></dialog>';
    D.body.append(ospite); aperto = true;
    const d = radice.querySelector('dialog'), s = radice.querySelector('.slide'), conta = radice.querySelector('.passi span'), passi = [...radice.querySelectorAll('[data-passo]')], testi = radice.querySelector('.testi'), piede = radice.querySelector('footer');
    let k = 0, poi = null, salvando = false;
    const segna = () => { k = Math.max(0, Math.min(n - 1, Math.round(s.scrollLeft / (s.clientWidth || 1)))); conta.textContent = n ? (k + 1) + ' di ' + n : 'Nessuna slide'; passi[0].disabled = k <= 0; passi[1].disabled = k >= n - 1; };
    const vai = (v) => s.scrollTo({ left: Math.max(0, Math.min(n - 1, k + v)) * s.clientWidth, behavior: 'smooth' });

    // caption: si legge, oppure si modifica sul posto
    const campo = () => radice.querySelector('textarea'), cambiata = () => { const c = campo(); return Boolean(c) && c.value.trim() !== p.testo.trim(); };
    function leggi(nota) {
      testi.innerHTML = '<div class="capo"><h3>Caption</h3>' + (p.mobile && p.testo ? '<button type="button" class="link" data-modifica>Modifica</button>' : '') + '</div>' + (nota ? '<p class="fatto" role="status">' + esc(nota) + '</p>' : '') +
        '<p class="caption">' + esc(p.testo || (p.inizio ? p.inizio + '…' : 'Senza caption')) + '</p>' + (p.testo || !p.inizio ? '' : '<p class="nota">Il testo intero si legge quando Metricool risponde.</p>');
    }
    function scrivi() {
      testi.innerHTML = '<div class="capo"><h3><label for="c">Caption</label></h3><span class="nota" id="n"></span></div><textarea id="c" aria-describedby="n"></textarea><p class="male" role="alert"></p><div class="salva"><button type="button" class="tasto" data-annulla>Annulla</button><button type="button" class="tasto pieno" data-salva>Salva</button></div>';
      const c = campo();
      c.value = p.testo; misura(); c.focus({ preventScroll: true }); c.setSelectionRange(0, 0);
    }
    function misura() {
      const t = campo().value.trim(), l = [...t].length, h = (t.match(/#[\p{L}\p{N}_]+/gu) || []).length, x = radice.querySelector('#n');
      x.textContent = l + ' di 2200 caratteri · ' + h + ' hashtag' + (h > 5 ? ' (più di 5)' : '');
      x.classList.toggle('troppo', l > 2200 || h > 5);
      radice.querySelector('[data-salva]').disabled = salvando || !t || l > 2200 || !cambiata();
    }
    async function salva() {
      const c = campo(), male = radice.querySelector('.male'), b = radice.querySelector('[data-salva]');
      salvando = true; c.readOnly = true; b.textContent = 'Salvo su Metricool…'; male.textContent = ''; misura();
      let r = null;
      try { r = await chiedi('caption', { id: p.id, testo: c.value, prima: p.testo }); } catch { /* sotto */ }
      salvando = false;
      if (r && r.quadro) { Q = r.quadro; disegna(); }
      if (r && r.ok) { p = Q.post.find((x) => x.id === p.id) || p; return leggi('Caption salvata.'); }
      c.readOnly = false; b.textContent = 'Salva'; misura();
      male.textContent = (r && r.errore) || 'Il sito non ha risposto. Il testo è ancora qui: riprova fra poco.';
    }
    const fermo = () => { if (!salvando && !cambiata()) return false; const m = radice.querySelector('.male'); if (m && !salvando) m.textContent = 'La caption è cambiata: premi Salva o Annulla.'; return true; };

    function tasti() {
      piede.innerHTML = (p.link ? '<a class="tasto" target="_blank" rel="noopener" href="' + esc(p.link) + '">Apri il post</a>' : '') + (p.mobile ? '<button type="button" class="tasto" data-pubblica>Pubblica ora</button><button type="button" class="tasto pieno" data-sposta>Cambia data</button>' : '');
      piede.hidden = !piede.innerHTML;
    }
    function conferma() {
      const altri = Q.post.filter((x) => x !== p && x.id !== p.id && x.g === Q.adesso.slice(0, 10) && x.stato === 'in coda');
      piede.innerHTML = '<p><b>Lo pubblico adesso su Instagram?</b> Esce entro qualche minuto, al posto di ' + esc(esteso(p.g)) + ' alle ' + esc(p.o) + '.' + (altri.length ? ' Oggi resta in programma anche «' + esc(breve(altri[0].titolo)) + '» alle ' + esc(altri[0].o) + '.' : '') + '</p><button type="button" class="tasto" data-indietro>Annulla</button><button type="button" class="tasto pieno" data-si>Sì, pubblica ora</button>';
      piede.querySelector('[data-indietro]').focus();
    }
    function vista(v) {
      const w = radice.querySelector('.v-pdf');
      if (v === 'pdf' && !w.querySelector('iframe')) { const f = D.createElement('iframe'); f.title = 'PDF completo'; f.src = '/admin/risposte?post=pdf&slug=' + encodeURIComponent(p.slug) + '#navpanes=0&view=FitH'; w.prepend(f); }
      w.hidden = v !== 'pdf'; radice.querySelector('.v-slide').hidden = v === 'pdf';
      for (const b of radice.querySelectorAll('[data-vista]')) b.setAttribute('aria-pressed', b.dataset.vista === v);
    }

    s.addEventListener('scroll', segna, { passive: true });
    for (const i of radice.querySelectorAll('img')) i.addEventListener('error', () => { i.parentNode.classList.add('rotta'); i.remove(); });
    d.addEventListener('input', misura);
    d.addEventListener('keydown', (e) => { const v = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (v && !e.target.closest('textarea')) { e.preventDefault(); vai(v); } });
    d.addEventListener('cancel', (e) => { if (fermo()) e.preventDefault(); });
    d.addEventListener('click', (e) => {
      const b = e.target.closest('button'), x = b ? b.dataset : {};
      if (e.target === d || (b && b.classList.contains('chiudi'))) { if (!fermo()) d.close(); }
      else if (x.passo) vai(Number(x.passo));
      else if (x.vista) { if (radice.querySelector('.v-pdf')) vista(x.vista); }
      else if ('modifica' in x) scrivi();
      else if ('annulla' in x) { if (!salvando) leggi(); }
      else if ('salva' in x) salva();
      else if ('indietro' in x) { tasti(); piede.querySelector('[data-pubblica]').focus(); }
      else if ('pubblica' in x) { if (!fermo()) conferma(); }
      else if ('sposta' in x || 'si' in x) { if (!fermo()) { poi = 'si' in x ? pubblica : prendi; d.close(); } }
    });
    d.addEventListener('close', () => { ospite.remove(); aperto = false; if (poi) poi(p); else { const f = cella(p); if (f) f.focus({ preventScroll: true }); } });
    leggi(); tasti(); d.showModal(); radice.querySelector('h2').focus(); segna();
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    if (b.id === 'altri') { giorni += 28; disegna(); }
    else if ('rileggi' in b.dataset) rileggi();
    else if ('indietro' in b.dataset) muovi(avviso.indietro, true);
    else if (b.classList.contains('cel')) {
      if (preso) lascia(preso, b);
      else if (b.dataset.n) apri(Q.post[b.dataset.n]);
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && preso) { preso = ''; disegna(); } });
  document.addEventListener('dragstart', (e) => { const c = e.target.closest && e.target.closest('.cel[data-id]'); if (c) e.dataTransfer.setData('text/plain', c.dataset.id); });
  document.addEventListener('dragover', (e) => { if (e.target.closest('.posto')) e.preventDefault(); });
  document.addEventListener('drop', (e) => { const s = e.target.closest('.posto'); if (!s) return; e.preventDefault(); lascia(e.dataTransfer.getData('text/plain'), e.target.closest('.cel') || s.querySelector('.cel')); });
  if (Q.collegato) rileggi(); else { lavora = false; disegna(); }
}

// ---------- pagina ----------
export async function provaInstagram(env, h, adesso = Date.now()) {
  let esito = 'Non configurato: manca la chiave (COMPOSIO_API_KEY) nelle impostazioni di Cloudflare';
  if (instagramConfigurato(env)) {
    try {
      const io = await chiamaInstagram(env, '/me', { fields: 'username' });
      esito = `Funziona, profilo @${String(io.username || '').replace(/[^\w.]/g, '')}`;
    } catch (e) { esito = `La chiave c’è ma Instagram non risponde: ${pulito(e.message)}`; }
  }
  const n = await h.archivio('/pdfpost-numeri', {}), collegato = await metricoolCollegato(h);
  const dati = await quadro(env, h, { adesso, collegato });
  const stato = { 0: 'Spento (i PDF si scaricano con il solo account)', gm: 'Attivo solo per gli account GM (prova)', 1: 'Attivo per tutti' }[interruttore(env)] || interruttore(env);
  return new Response(`<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Post in attesa</title><style>
:root{--ink:#1f2b2a;--nota:#5d6967;--riga:#e6e1d6;--fondo:#f4f2ec;--card:#fff;--acc:#2f6f68;--su:#fff;--et:#e3efec;--ok:#2e7d4f;--no:#a3341f;--not:#fbe9e4;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--ink:#e6ebe8;--nota:#a3aeab;--riga:#2b3533;--fondo:#111615;--card:#192120;--acc:#6fb8ad;--su:#10201e;--et:#1e3532;--ok:#6cc28f;--no:#e3826f;--not:#3a241f;color-scheme:dark}}
*{box-sizing:border-box;min-width:0}body{font:15px/1.5 'Source Sans 3',system-ui,sans-serif;color:var(--ink);background:var(--fondo);margin:0;padding:24px 16px}main{max-width:820px;margin:0 auto}
.dentro .solo-fuori{display:none}.dentro body{background:transparent;padding:3px 3px 4px;display:flow-root}.dentro main{margin:0}
a{color:var(--acc)}h1{font:600 1.55rem/1.2 Georgia,serif;margin:.4rem 0 1rem}h2{font-size:1rem;margin:1.6rem 0 .6rem}h3{font-size:1.02rem;line-height:1.3;margin:0}p{margin:0}.nota{color:var(--nota);font-size:.92rem}
button{font:inherit;color:inherit;cursor:pointer}button:disabled{cursor:default}:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.tasto,.avviso button,#altri{display:inline-block;border:1px solid var(--acc);border-radius:10px;background:transparent;color:var(--acc);font-weight:600;padding:.5rem 1rem;min-height:44px;text-decoration:none}.tasto{background:var(--acc);color:var(--su)}
.collega{background:var(--card);border:1px solid var(--riga);border-radius:14px;padding:1rem;display:grid;gap:.8rem;justify-items:start}
#calendario{display:grid;gap:7px;margin:1rem 0}#calendario[aria-busy=true]{opacity:.75}
.g{display:grid;grid-template-columns:62px 1fr 1fr;gap:7px}.di{align-self:center;line-height:1.25;color:var(--nota);font-size:.9rem}.di b{display:block;color:var(--ink);font-size:1rem}.oggi .di b{color:var(--acc)}
.posto{display:grid;gap:5px}.cel{width:100%;min-height:64px;text-align:left;display:flex;gap:9px;align-items:center;padding:6px 9px;line-height:1.25;font-size:.9rem;background:var(--card);border:1px solid var(--riga);border-radius:10px}.cel span{overflow-wrap:anywhere}
.cel em{display:block;font-style:normal;font-weight:600;color:var(--no)}.cel.uscito em{color:var(--ok)}.cel.vuota{border-style:dashed;background:transparent;color:var(--nota)}
.cel.meta{border-color:var(--acc);background:var(--et);color:var(--acc)}.cel.preso{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}
.avviso{background:var(--et);border-radius:10px;padding:.6rem .9rem;display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;justify-content:space-between}.avviso span{flex:1 1 12rem}.avviso.male{background:var(--not);color:var(--no)}.avviso.male button{border-color:currentColor;color:inherit}
img{border-radius:6px;border:1px solid var(--riga);object-fit:cover;flex:none}ul{list-style:none;margin:0;padding:0;display:grid;gap:.7rem}li{display:flex;gap:.9rem;background:var(--card);border:1px solid var(--riga);border-radius:14px;padding:.8rem}li>div{display:grid;gap:.25rem}.quando{color:var(--acc);font-weight:600}.quando:first-letter{text-transform:uppercase}
.et{display:inline-block;font-size:.82rem;font-weight:600;border-radius:999px;padding:.1rem .65rem;background:var(--et);color:var(--ok);margin-right:.4rem}.et.manca{background:var(--not);color:var(--no)}
details{margin-top:1.6rem}summary{cursor:pointer;color:var(--nota);font-weight:600}dl{display:grid;grid-template-columns:auto 1fr;gap:.3rem 1rem;margin:.6rem 0 0}dt{color:var(--nota)}dd{margin:0}
@media(max-width:560px){.g{grid-template-columns:46px 1fr 1fr;gap:5px}.cel{padding:6px;gap:6px;font-size:.84rem;align-items:flex-start}.cel img{width:28px;height:35px}.cel.vuota{align-items:center}}
</style><template id="stile-post">
:host{--ink:#1f2b2a;--nota:#5d6967;--riga:#e6e1d6;--fondo:#f4f2ec;--card:#fff;--acc:#2f6f68;--su:#fff;--no:#a3341f}
@media (prefers-color-scheme:dark){:host{--ink:#e6ebe8;--nota:#a3aeab;--riga:#2b3533;--fondo:#111615;--card:#192120;--acc:#6fb8ad;--su:#10201e;--no:#e3826f}}
*{box-sizing:border-box;min-width:0;margin:0}[hidden]{display:none!important}
dialog{margin:auto;padding:0;border:0;border-radius:16px;width:min(920px,calc(100vw - 24px));max-width:none;height:min(760px,calc(100dvh - 24px));max-height:none;background:var(--card);color:var(--ink);font:16px/1.5 'Source Sans 3',system-ui,sans-serif;overflow:hidden}
dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:rgba(15,25,23,.55)}
header{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;padding:14px 12px 12px 20px;border-bottom:1px solid var(--riga)}h2{font:600 1.2rem/1.3 Georgia,serif;outline:0}h3{font-size:.95rem;margin-bottom:.4rem}
.quando{color:var(--acc);font-weight:600;font-size:.95rem}.quando::first-letter{text-transform:uppercase}.nota{color:var(--nota);font-size:.92rem}
button{font:inherit;color:inherit;cursor:pointer}:focus-visible{outline:3px solid var(--acc);outline-offset:-3px}h2:focus-visible{outline:0}
.chiudi,.passi button{flex:none;width:44px;height:44px;border:0;border-radius:10px;background:transparent;font-size:1.7rem;line-height:1}.passi button{border:1px solid var(--riga)}.passi button:disabled{opacity:.35;cursor:default}
.corpo{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}.vetrina{display:flex;flex-direction:column;min-height:0;background:var(--fondo)}
.slide{flex:1;min-height:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.slide::-webkit-scrollbar{display:none}
.slide a{flex:0 0 100%;height:100%;scroll-snap-align:center;scroll-snap-stop:always;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;padding:14px;color:var(--nota)}.slide img{max-width:100%;max-height:100%;object-fit:contain;border-radius:6px;box-shadow:0 1px 6px rgba(0,0,0,.16)}.slide .rotta::before{content:'Slide non caricata'}
.passi{display:flex;align-items:center;justify-content:center;gap:16px;padding:0 0 12px}.passi span{min-width:5rem;text-align:center;font-variant-numeric:tabular-nums}
.v-slide,.v-pdf{flex:1;min-height:0;display:flex;flex-direction:column}.v-pdf iframe{flex:1;width:100%;border:0}.v-pdf p{text-align:center;padding:10px}.v-pdf a{color:var(--acc);font-weight:600}
.linguette{display:flex;flex-wrap:wrap;gap:4px 18px;padding:4px 16px 0;align-items:center}.linguette>*{min-height:44px;display:inline-flex;align-items:center;border:0;border-bottom:2px solid transparent;background:none;padding:0;color:var(--nota);font-weight:600;font-size:.95rem;text-decoration:none}.linguette a{color:var(--acc)}.linguette [aria-pressed=true]{color:var(--ink);border-color:var(--acc)}
.capo{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px}.capo h3{margin:0}.link{border:0;background:none;color:var(--acc);font-weight:600;min-height:44px;padding:0 4px;text-decoration:underline;text-underline-offset:3px}.fatto{color:var(--acc);font-weight:600;margin-bottom:.5rem}.male{color:var(--no);font-weight:600}.troppo{color:var(--no)}
textarea{flex:1;min-height:14rem;width:100%;font:inherit;color:inherit;background:var(--fondo);border:1px solid var(--riga);border-radius:10px;padding:10px 12px;resize:none}.salva{display:flex;gap:10px;justify-content:flex-end}.tasto:disabled{opacity:.45;cursor:default}
.testi{overflow-y:auto;padding:8px 20px 16px;display:flex;flex-direction:column;gap:2px}.testi:has(textarea){gap:10px}.caption{white-space:pre-wrap;overflow-wrap:anywhere}
footer p{flex:1 1 20rem}footer{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:flex-end;padding:12px 20px;border-top:1px solid var(--riga)}
.tasto{display:inline-flex;align-items:center;min-height:44px;padding:.5rem 1rem;border:1px solid var(--acc);border-radius:10px;background:transparent;color:var(--acc);font-weight:600;text-decoration:none}.pieno{background:var(--acc);color:var(--su)}
@media(max-width:680px){dialog{width:100vw;height:100dvh;border-radius:0}header{padding-left:16px}.corpo{display:block;overflow-y:auto}.v-slide{display:block}.slide{height:calc(125vw - 10px)}textarea{min-height:60vh;font-size:16px}footer p{flex-basis:100%}.slide a{padding:10px 12px}.testi{overflow:visible;padding:6px 16px 14px}footer{padding:10px 16px;justify-content:stretch}.tasto{flex:1;justify-content:center}}
</template><script>if(self!==top)document.documentElement.classList.add('dentro')</script></head><body><main>
<p class="solo-fuori"><a href="/admin/sito#post">← Dashboard</a></p><h1 class="solo-fuori">Post in attesa</h1>
<div id="stato"></div><div id="calendario"></div><button type="button" id="altri">Mostra altri giorni</button><div id="usciti"></div>
<details${instagramConfigurato(env) && esito.startsWith('Funziona') ? '' : ' open'}><summary>Collegamenti</summary><dl><dt>Instagram</dt><dd>${esito}</dd><dt>Metricool</dt><dd>${collegato ? 'Collegato · <a target="_top" href="/admin/risposte?post=collega">Ricollega</a>' : 'Non collegato'}</dd><dt>PDF dei post</dt><dd>${stato}</dd><dt>Profili collegati</dt><dd>${n.collegati}</dd><dt>Commenti registrati</dt><dd>${n.sbloccati}</dd></dl></details>
</main><script type="application/json" id="dati">${JSON.stringify(dati).replace(/</g, '\\u003c')}</script><script>var __name=(f)=>f;(${cliente.toString()})()</script></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}
