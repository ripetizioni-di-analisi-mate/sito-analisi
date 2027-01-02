// Acquisti una tantum. Il browser sceglie i prodotti; listino, sconti e accessi sono decisi dal server.
import { riepilogoMaterie, riepilogoVideo, videoPosseduti, videoSovrapposti } from '../src/data/pacchetti.mjs';
import { materieProprie } from './demo.mjs';
import { MATERIE_EN } from '../src/data/materie-en.ts';
import { NOMI_PACCHETTI_EN, NOMI_VIDEO_EN } from '../src/data/offerte-en.mjs';
import { MATERIE_FR } from '../src/data/materie-fr.ts';
import { NOMI_PACCHETTI_FR, NOMI_VIDEO_FR } from '../src/data/offerte-fr.mjs';
import { MATERIE_DE } from '../src/data/materie-de.ts';
import { NOMI_PACCHETTI_DE, NOMI_VIDEO_DE } from '../src/data/offerte-de.mjs';
import { MATERIE_ES } from '../src/data/materie-es.ts';
import { NOMI_PACCHETTI_ES, NOMI_VIDEO_ES } from '../src/data/offerte-es.mjs';
import { VIDEOCORSI } from '../src/data/videocorsi.ts';
import { VERSIONE_CONDIZIONI } from '../src/data/consenso-digitale.mjs';
import { allegatoContrattoDigitale } from './contratto-digitale.mjs';
import { leggiFatturazione } from './fatturazione.mjs';
import { creaFatturaFic, personaFic } from './fatture.mjs';
import { stripe } from './prenotazioni.mjs';
import { normalizzaCodice, PREFISSO_CODICE } from './codici-promo.mjs';
import { componiEmail, inviaEmailResend, SITO_EMAIL } from './email.mjs';
import { avvisaCarmine, dataItaliana, euro as euroAvviso, linkDashboard } from './avvisi-carmine.mjs';
import { usaProduct } from '../src/data/stem-usa/pricing.ts';
import { courseUrl } from '../src/data/stem-usa/catalog.mjs';
import { CHIAVE_ACQUISTO_REGALO, creaRegalo, fraseConsegna, inviaRegaliProgrammati, leggiRegalo, mostraCodiceRegalo } from './regali.mjs';
import { CHIAVE_TUTTI_I_POST, PAGINA_POST, POST_GRATIS_PER_TUTTI, PREZZO_TUTTI_I_POST, TITOLO_TUTTI_I_POST } from '../src/data/post-instagram.ts';

const DURATA = 31 * 60;
const risposta = (d, status = 200) => Response.json(d, { status, headers: { 'cache-control': 'private, no-store' } });
const errore = (msg, status) => risposta({ errore: msg }, status);
const lista = (s) => [...new Set(s)];
const parse = (r) => r && { ...r, ordine: JSON.parse(r.ordine) };
const sovrapposti = (a, b) => a.some((k) => b.includes(k));
const formatoEuro = (n, en, es = false, de = false, fr = false) =>
  new Intl.NumberFormat(fr ? 'fr-FR' : de ? 'de-DE' : es ? 'es-ES' : en ? 'en-IE' : 'it-IT', { style: 'currency', currency: 'EUR' }).format(n / 100);

// La lingua del contratto accettato resta in ordine.lingua. Le fatture e le notifiche
// amministrative conservano i titoli del listino anche per gli acquisti in spagnolo e in tedesco.
const linguaCliente = (q) => q.linguaInterfaccia === 'fr' ? 'fr' : q.linguaInterfaccia === 'de' ? 'de' : q.linguaInterfaccia === 'es' ? 'es' : q.lingua;
const prefissoCliente = (q) => linguaCliente(q) === 'fr' ? '/fr' : linguaCliente(q) === 'de' ? '/de' : linguaCliente(q) === 'es' ? '/es' : q.lingua === 'en' ? '/en' : '';
function descrizioneCliente(q) {
  if (linguaCliente(q) === 'fr' && !q.regalo && Array.isArray(q.chiavi)) {
    const prodotti = q.chiavi.map((chiave, i) => {
      const nome = NOMI_VIDEO_FR[chiave.replace(/^video-/, '')];
      if (chiave.startsWith('video-') && nome) return `Cours vidéo « ${nome} » (en italien)`;
      return MATERIE_FR[chiave]?.[0] || q.prodotti[i];
    });
    const titolo = q.tipo === 'materie' ? `${prodotti.length} matières`
      : q.tipo === 'video' ? `Pack de cours vidéo « ${NOMI_PACCHETTI_FR[q.selezione.pacchetto] || q.titolo} » (en italien)`
      : prodotti[0] || q.titolo;
    return { titolo, prodotti };
  }
  if (linguaCliente(q) === 'de' && !q.regalo && Array.isArray(q.chiavi)) {
    const prodotti = q.chiavi.map((chiave, i) => {
      const nome = NOMI_VIDEO_DE[chiave.replace(/^video-/, '')];
      if (chiave.startsWith('video-') && nome) return `Videokurs ${nome} (auf Italienisch)`;
      return MATERIE_DE[chiave]?.[0] || q.prodotti[i];
    });
    const titolo = q.tipo === 'materie' ? `${prodotti.length} Fächer`
      : q.tipo === 'video' ? `Videokurspaket ${NOMI_PACCHETTI_DE[q.selezione.pacchetto] || q.titolo} (auf Italienisch)`
      : prodotti[0] || q.titolo;
    return { titolo, prodotti };
  }
  if (linguaCliente(q) === 'en' && !q.regalo && Array.isArray(q.chiavi)) {
    const prodotti = q.chiavi.map((chiave, i) => {
      const nome = NOMI_VIDEO_EN[chiave.replace(/^video-/, '')];
      if (chiave.startsWith('video-') && nome) return `${nome} video course (in Italian)`;
      return MATERIE_EN[chiave]?.titolo || q.prodotti[i];
    });
    const titolo = q.tipo === 'materie' ? `${prodotti.length} subjects`
      : q.tipo === 'video' ? `${NOMI_PACCHETTI_EN[q.selezione.pacchetto] || q.titolo} video course bundle (in Italian)`
      : prodotti[0] || q.titolo;
    return { titolo, prodotti };
  }
  if (linguaCliente(q) !== 'es') return { titolo: q.titolo, prodotti: q.prodotti };
  const video = q.tipo === 'video' || q.tipo === 'videocorso';
  const prodotti = q.chiavi.map((chiave, i) => {
    if (!video) return MATERIE_ES[chiave]?.[0] || q.prodotti[i];
    const nome = NOMI_VIDEO_ES[chiave.replace(/^video-/, '')];
    return nome ? `Videocurso de ${nome} (en italiano)` : q.prodotti[i];
  });
  const titolo = q.tipo === 'materie' ? `${prodotti.length} asignaturas`
    : q.tipo === 'video' ? `Paquete de videocursos de ${NOMI_PACCHETTI_ES[q.selezione.pacchetto] || q.titolo} (en italiano)`
    : prodotti[0] || q.titolo;
  return { titolo, prodotti };
}

export function creaTabelleStripeDigitale(sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS ordini_stripe (
    id TEXT PRIMARY KEY, email TEXT NOT NULL, creato TEXT NOT NULL, stato TEXT NOT NULL DEFAULT 'in_attesa',
    in_centesimi INTEGER NOT NULL, ordine TEXT NOT NULL, fatturazione TEXT, sessione TEXT UNIQUE,
    pagamento TEXT UNIQUE, pagato TEXT, consenso TEXT NOT NULL, recesso TEXT, conferma TEXT, tentativo TEXT);
    CREATE INDEX IF NOT EXISTS ordini_stripe_email ON ordini_stripe(email, stato);
    CREATE INDEX IF NOT EXISTS ordini_stripe_recupero ON ordini_stripe(stato,tentativo,creato);`);
  // Fattura su Fatture in Cloud (dal 16/12/2026): numero del documento, stato, tentativi e inizio del lavoro in corso.
  for (const col of ['fattura TEXT', 'fattura_stato TEXT', 'fattura_tentativi INTEGER', 'fattura_presa INTEGER'])
    try { sql.exec('ALTER TABLE ordini_stripe ADD COLUMN ' + col); } catch { /* colonna già presente */ }
}

export function archivioStripeDigitale(o, p, c) {
  const adesso = new Date().toISOString();
  const carica = (id) => parse(o.riga('SELECT * FROM ordini_stripe WHERE id = ?', id));
  switch (p) {
    case '/dig-apri': {
      const posseduti = o.materieDi(c.email);
      const video = c.ordine.tipo === 'video' || c.ordine.tipo === 'videocorso';
      // Un regalo (worker/regali.mjs) non entra nell'account di chi paga: si compra anche avendo già quel materiale.
      if (!c.ordine.regalo && (video ? videoSovrapposti(c.ordine.chiavi, posseduti, VIDEOCORSI) : sovrapposti(c.ordine.chiavi, posseduti)))
        return { posseduto: true };
      // «Tutti i PDF dei post»: chi nel frattempo ha sbloccato una materia li scarica già tutti
      if (c.ordine.tipo === 'post' && posseduti.length) return { posseduto: true };
      const idSconto = c.ordine.sconto?.id;
      if (c.ordine.sconto?.tipo === 'promozione' && !o.riga(
        "SELECT 1 FROM promozioni_email WHERE id=? AND email=? AND materia IN (?,'*') AND percentuale=? AND scade>? AND usato IS NULL",
        idSconto, c.email, c.ordine.chiavi[0], c.ordine.percentuale, Date.now(),
      )) return { scontoUsato: true };
      // codice promozionale disattivato o scaduto mentre lo studente compilava i dati
      if (c.ordine.sconto?.tipo === 'codice' && !o.riga(
        'SELECT 1 FROM codici_promo WHERE codice=? AND attivo=1 AND (scade IS NULL OR scade>?)',
        idSconto.slice(PREFISSO_CODICE.length), Date.now(),
      )) return { scontoUsato: true };
      const usato =
        idSconto &&
        o.riga(
          `SELECT 1 FROM ordini_stripe WHERE email=? AND stato='pagato' AND json_extract(ordine,'$.sconto.id')=?
          UNION ALL SELECT 1 FROM sconti_invito WHERE email=? AND id=? AND usato IS NOT NULL
          UNION ALL SELECT 1 FROM benvenuto WHERE email=? AND sconto_id=? AND usato IS NOT NULL
          UNION ALL SELECT 1 FROM email_automatiche WHERE email=? AND sconto=? AND acquisto IS NOT NULL LIMIT 1`,
          c.email,
          idSconto,
          c.email,
          idSconto,
          c.email,
          idSconto,
          c.email,
          idSconto,
        );
      if (usato) return { scontoUsato: true };
      const pendenti = o.righe(
        "SELECT * FROM ordini_stripe WHERE email=? AND stato='in_attesa' ORDER BY creato DESC",
        c.email,
      );
      const anagrafica = JSON.stringify(c.fatturazione);
      for (const r of pendenti) {
        const q = JSON.parse(r.ordine);
        if (sovrapposti(q.risorse, c.ordine.risorse) || (q.sconto?.id && q.sconto.id === c.ordine.sconto?.id)) {
          return { pendente: r.id, uguale: r.fatturazione === anagrafica && r.ordine === JSON.stringify(c.ordine) };
        }
      }
      if (
        pendenti.length >= 5 ||
        o.riga(
          'SELECT count(*) AS n FROM ordini_stripe WHERE email=? AND creato>?',
          c.email,
          new Date(Date.now() - 3600000).toISOString(),
        ).n >= 20
      )
        return { limite: true };
      o.sql.exec(
        'INSERT INTO ordini_stripe (id,email,creato,in_centesimi,ordine,fatturazione,consenso) VALUES (?,?,?,?,?,?,?)',
        c.id,
        c.email,
        adesso,
        c.ordine.totale,
        JSON.stringify(c.ordine),
        anagrafica,
        adesso,
      );
      return { id: c.id };
    }
    case '/dig-leggi':
      return { r: carica(c.id) };
    // Fatture degli acquisti: si prende un ordine alla volta (niente doppioni se il webhook arriva due volte).
    case '/dig-fattura-prendi': {
      const ora = Date.now();
      const r = o.riga(`SELECT id FROM ordini_stripe WHERE id=? AND stato='pagato' AND fattura IS NULL
        AND COALESCE(fattura_tentativi,0)<5 AND (fattura_presa IS NULL OR fattura_presa<?)`, c.id, ora - 600000);
      if (!r) return { ok: false };
      o.sql.exec('UPDATE ordini_stripe SET fattura_presa=? WHERE id=?', ora, c.id);
      return { ok: true };
    }
    case '/dig-fattura': {
      if (c.fattura) o.sql.exec('UPDATE ordini_stripe SET fattura=?,fattura_stato=?,fattura_presa=NULL WHERE id=?', c.fattura, c.stato, c.id);
      else o.sql.exec('UPDATE ordini_stripe SET fattura_stato=?,fattura_tentativi=COALESCE(fattura_tentativi,0)+1,fattura_presa=NULL WHERE id=?', c.stato, c.id);
      return { ok: true };
    }
    case '/dig-da-fatturare':
      return { righe: o.righe(`SELECT * FROM ordini_stripe WHERE stato='pagato' AND fattura IS NULL AND pagato>=?
        AND id NOT IN (SELECT value FROM json_each(?))
        AND COALESCE(fattura_tentativi,0)<5 ORDER BY pagato LIMIT 6`, c.dal, JSON.stringify(c.esclusi || [])).map(parse) };
    case '/dig-fatture-arretrate': {
      const righe = o.righe(`SELECT * FROM ordini_stripe WHERE stato='pagato' AND fattura IS NULL AND pagato>=? AND pagato<?
        AND id NOT IN (SELECT value FROM json_each(?)) AND COALESCE(fattura_tentativi,0)<5 ORDER BY pagato`,
      c.dal, c.al, JSON.stringify(c.esclusi || []));
      return { n: righe.length, righe: righe.slice(0, c.max || 0).map(parse) };
    }
    case '/dig-sessione': {
      o.sql.exec('UPDATE ordini_stripe SET sessione=COALESCE(sessione,?) WHERE id=?', c.sessione, c.id);
      return { ok: true };
    }
    case '/dig-fallito':
    case '/dig-scaduto': {
      o.sql.exec(
        "UPDATE ordini_stripe SET stato=?,fatturazione=NULL WHERE id=? AND stato='in_attesa'",
        p === '/dig-fallito' ? 'fallito' : 'scaduto',
        c.id,
      );
      return { ok: true };
    }
    case '/dig-conferma': {
      o.sql.exec('UPDATE ordini_stripe SET conferma=? WHERE id=?', adesso, c.id);
      return { ok: true };
    }
    case '/dig-da-sessione':
      return { r: parse(o.riga('SELECT * FROM ordini_stripe WHERE sessione=? AND email=?', c.sessione, c.email)) };
    case '/dig-da-recuperare': {
      const soglia = new Date(Date.now() - 3600000).toISOString();
      const rs = o.righe(
        `SELECT * FROM ordini_stripe WHERE (stato='in_attesa' OR (stato='pagato' AND conferma IS NULL))
        AND creato<=? AND (tentativo IS NULL OR tentativo<?) ORDER BY COALESCE(tentativo,creato),creato LIMIT 12`,
        soglia,
        soglia,
      );
      for (const r of rs) o.sql.exec('UPDATE ordini_stripe SET tentativo=? WHERE id=?', adesso, r.id);
      return { righe: rs.map(parse) };
    }
    case '/dig-pagato':
      return o.state.storage.transactionSync(() => {
        const r = carica(c.id),
          s = c.sessione;
        if (
          !r ||
          !sessioneCoerente(s, r) ||
          s.payment_status !== 'paid' ||
          s.status !== 'complete' ||
          typeof s.payment_intent !== 'string' ||
          !s.payment_intent.startsWith('pi_')
        )
          return { ok: false };
        if (r.stato === 'pagato') return { ok: r.pagamento === s.payment_intent, r };
        if (r.stato !== 'in_attesa' || !r.fatturazione) return { ok: false };
        const q = r.ordine;
        q.preesistenti = o.materieDi(r.email).filter((k) => q.abilitazioni.includes(k));
        let residuo = r.in_centesimi;
        const base = q.importi.reduce((a, b) => a + b, 0);
        for (const [i, k] of q.chiavi.entries()) {
          const importo = i === q.chiavi.length - 1 ? residuo : Math.floor((r.in_centesimi * q.importi[i]) / base);
          residuo -= importo;
          o.sql.exec(
            'INSERT INTO acquisti(email,materia,importo,valuta,transazione,creato) VALUES (?,?,?,?,?,?)',
            r.email,
            // regalo: la vendita si registra a parte, così non conta come «prima materia» di chi paga
            q.regalo ? CHIAVE_ACQUISTO_REGALO + k : k,
            importo / 100,
            'EUR',
            q.chiavi.length === 1 ? s.payment_intent : s.payment_intent + ':' + k,
            adesso,
          );
        }
        // Regalo: nessun materiale a chi paga (q.abilitazioni è vuoto); nasce il codice per chi lo riceve.
        if (q.regalo) q.regalo.codice = creaRegalo(o, r, q, adesso);
        for (const k of q.abilitazioni)
          o.sql.exec(
            'INSERT OR IGNORE INTO abilitazioni(email,materia,origine,creato) VALUES (?,?,?,?)',
            r.email,
            k,
            'stripe:' + r.id,
            adesso,
          );
        if (q.sconto?.id) {
          if (q.sconto.tipo === 'promozione') o.sql.exec(
            "UPDATE promozioni_email SET usato=? WHERE id=? AND email=? AND materia IN (?,'*') AND usato IS NULL",
            s.payment_intent, q.sconto.id, r.email, q.chiavi[0],
          );
          o.sql.exec(
            'UPDATE sconti_invito SET usato=? WHERE email=? AND id=? AND usato IS NULL',
            s.payment_intent,
            r.email,
            q.sconto.id,
          );
          o.sql.exec(
            'UPDATE benvenuto SET usato=? WHERE email=? AND sconto_id=? AND usato IS NULL',
            s.payment_intent,
            r.email,
            q.sconto.id,
          );
          o.sql.exec(
            'UPDATE email_automatiche SET acquisto=? WHERE email=? AND sconto=? AND acquisto IS NULL',
            s.payment_intent,
            r.email,
            q.sconto.id,
          );
        }
        o.sql.exec(
          "UPDATE ordini_stripe SET stato='pagato',sessione=?,pagamento=?,pagato=?,ordine=? WHERE id=?",
          s.id,
          s.payment_intent,
          adesso,
          JSON.stringify(q),
          r.id,
        );
        o.copiaDati = null;
        return { ok: true, r: carica(r.id) };
      });
    default:
      return null;
  }
}
function sessioneCoerente(s, r) {
  return (
    s?.metadata?.ordine_digitale === r.id &&
    s.client_reference_id === r.id &&
    s.mode === 'payment' &&
    s.currency === 'eur' &&
    s.amount_total === r.in_centesimi &&
    typeof s.id === 'string' &&
    (!r.sessione || r.sessione === s.id)
  );
}

export async function preventivoDigitale(c, io, h) {
  const tipo = c.tipo;
  const en = c.lingua === 'en';
  // Regalo (worker/regali.mjs): stesso listino, il materiale va a chi riceve il codice.
  const regalo = Boolean(c.regalo);
  if (regalo && (en || tipo === 'post')) throw new Error('Questo prodotto non si può regalare.');
  const materiaDigitale = (slug) => h.MATERIE.find((m) => m.slug === slug) || usaProduct(slug);
  let q;
  if (tipo === 'materie') q = riepilogoMaterie(c.materie, h.MATERIE);
  else if (tipo === 'video') q = riepilogoVideo(c.pacchetto, h.VIDEOCORSI);
  else if (tipo === 'materia' || tipo === 'videocorso') {
    const v =
      tipo === 'materia'
        ? materiaDigitale(c.slug)
        : h.VIDEOCORSI.find((x) => x.slug === c.slug);
    if (!v || (tipo === 'materia' && !v.attiva) || !(v.prezzo > 0)) throw new Error('Prodotto non acquistabile.');
    const prezzo = Math.round(v.prezzo * 100);
    q = {
      tipo,
      titolo: v.titolo,
      chiavi: [tipo === 'materia' ? v.slug : 'video-' + v.slug],
      importi: [prezzo],
      totale: prezzo,
    };
  } else if (tipo === 'post') {
    // «Tutti i PDF dei post di Instagram»: in vendita solo l'08/12/2026; la sera stessa Carmine ha reso tutti i PDF
    // gratuiti con un account, quindi non si vende più (l'abilitazione di chi l'avesse comprato resta valida).
    if (POST_GRATIS_PER_TUTTI) throw new Error('Tutti i PDF dei post si scaricano gratis con un account.');
    if (en) throw new Error('Prodotto non acquistabile.');
    if (io.materie.length) throw new Error('Con il tuo account scarichi già tutti i PDF dei post.');
    const prezzo = Math.round(PREZZO_TUTTI_I_POST * 100);
    q = { tipo, titolo: TITOLO_TUTTI_I_POST, chiavi: [CHIAVE_TUTTI_I_POST], importi: [prezzo], totale: prezzo };
  } else throw new Error('Scegli un prodotto.');
  const video = tipo === 'video' || tipo === 'videocorso';
  if (!regalo && (video ? videoSovrapposti(q.chiavi, io.materie, h.VIDEOCORSI) : sovrapposti(q.chiavi, io.materie)))
    throw new Error('Hai già accesso a questo materiale. Controlla il tuo account prima di acquistare.');
  // Sconti nell'ordine in cui si applicano, ciascuno sul prezzo già ridotto dal precedente (righe del riepilogo).
  //  - materia singola: uno sconto solo (offerta via email, invito, oppure 10% del primo acquisto);
  //  - pacchetto di materie: solo lo sconto del pacchetto. Gli sconti NON si sommano (scelta di Carmine del
  //    21/11/2026): il 10% del primo acquisto vale soltanto per una materia comprata da sola.
  //  - offerta di 24 ore ai nuovi iscritti (26/11/2026): vale su tutto l'acquisto, anche su più materie insieme;
  //    non si somma allo sconto del pacchetto, si applica sul prezzo pieno solo se è più alta.
  //  - regalo: solo lo sconto del pacchetto e i codici promozionali. Il 10% del primo acquisto, l'invito e le offerte
  //    personali restano a chi compra per sé.
  let sconto = tipo === 'materia' && !regalo ? await h.sconto(io, c.slug) : null;
  const sconti = [];
  let totale = q.totale;
  let offerta = null;
  if (tipo === 'materie' && h.offertaAcquisto && !regalo) {
    const p = await h.offertaAcquisto(io);
    if (p?.id && p.percentuale > (q.percentuale || 0)) offerta = p;
  }
  if (offerta) {
    totale = Math.round((q.separato * (100 - offerta.percentuale)) / 100);
    sconti.push({ tipo: offerta.tipo, percentuale: offerta.percentuale, importo: q.separato - totale });
    sconto = offerta;
  } else if (tipo === 'materie' && q.percentuale > 0)
    sconti.push({ tipo: 'pacchetto', percentuale: q.percentuale, importo: q.separato - q.totale });
  if (offerta) { /* sconto già applicato */ } else if (sconto?.percentuale > 0) {
    const ridotto = Math.round((totale * (100 - sconto.percentuale)) / 100);
    sconti.push({ tipo: sconto.tipo, percentuale: sconto.percentuale, importo: totale - ridotto });
    totale = ridotto;
  } else sconto = null;
  let percentuale = offerta ? offerta.percentuale : tipo === 'materie' ? q.percentuale || 0 : sconto?.percentuale || 0;
  let listino = tipo === 'materie' ? q.separato : q.totale;
  // Codice promozionale creato da Carmine (worker/codici-promo.mjs, 09/12/2026): si applica sul prezzo pieno e
  // prende il posto degli altri sconti solo se fa pagare meno; altrimenti resta lo sconto già presente.
  let codice = null;
  if (c.codice && tipo !== 'post' && h.codicePromo) {
    const v = await h.codicePromo(io, c.codice);
    if (v?.errore || !(v?.percentuale > 0)) codice = { codice: normalizzaCodice(c.codice), stato: v?.errore || 'inesistente' };
    else {
      const pieno = q.separato ?? q.totale;
      const ridotto = Math.round((pieno * (100 - v.percentuale)) / 100);
      if (ridotto < totale) {
        totale = ridotto;
        listino = pieno;
        percentuale = v.percentuale;
        sconti.length = 0;
        sconti.push({ tipo: 'codice', percentuale: v.percentuale, importo: pieno - ridotto, codice: v.codice });
        sconto = { id: PREFISSO_CODICE + v.codice, tipo: 'codice' };
        codice = { codice: v.codice, stato: 'applicato', percentuale: v.percentuale };
      } else codice = { codice: v.codice, stato: 'inferiore', percentuale: v.percentuale };
    }
  }
  const abilitazioni = h.conMaterieDeiVideo(q.chiavi);
  const selezione = { tipo };
  if (tipo === 'materie') selezione.materie = q.chiavi.join(',');
  else if (tipo === 'video') selezione.pacchetto = c.pacchetto;
  else if (tipo !== 'post') selezione.slug = c.slug;
  if (regalo) selezione.regalo = '1';
  const risorse = lista([...abilitazioni, ...(video ? videoPosseduti(q.chiavi, h.VIDEOCORSI) : [])]);
  const prodotti = tipo === 'post' ? [q.titolo] : q.chiavi.map(
    (k) => (video ? h.VIDEOCORSI.find((v) => 'video-' + v.slug === k) : materiaDigitale(k)).titolo,
  );
  return {
    tipo,
    // regalo di più materie: nel biglietto e nelle email il titolo sono i nomi, non «N materie a scelta»
    titolo: regalo && tipo === 'materie'
      ? (prodotti.length <= 3 ? prodotti.slice(0, -1).join(', ') + ' e ' + prodotti.at(-1) : prodotti.length + ' materie')
      : en && tipo === 'materie' ? q.chiavi.length + ' subjects' : q.titolo,
    prodotti,
    chiavi: q.chiavi,
    importi: q.importi,
    totale,
    percentuale,
    listino,
    sconti,
    sconto: sconto?.id ? { id: sconto.id, tipo: sconto.tipo } : null,
    // In un regalo l'ordine non concede nulla a chi paga: l'elenco di ciò che si regala sta in `regalo.abilitazioni`.
    abilitazioni: regalo ? [] : abilitazioni,
    risorse: regalo ? risorse.map((k) => 'regalo:' + k) : risorse,
    ...(regalo ? { regalo: { abilitazioni } } : {}),
    lingua: en ? 'en' : 'it',
    ...((c.lingua === 'fr' || c.lingua === 'de' || c.lingua === 'es') && !regalo ? { linguaInterfaccia: c.lingua } : {}),
    selezione,
    codice,
  };
}

async function apriStripe(env, r, origine) {
  const q = r.ordine,
    pref = prefissoCliente(q);
  const ritorno = origine + pref + '/acquisto',
    params = new URLSearchParams(q.selezione);
  params.set('annullato', r.id);
  return stripe(
    env,
    'POST',
    '/checkout/sessions',
    {
      mode: 'payment',
      locale: linguaCliente(q),
      client_reference_id: r.id,
      customer_email: r.email,
      expires_at: Math.ceil(Date.parse(r.creato) / 1000) + DURATA,
      metadata: { ordine_digitale: r.id },
      payment_intent_data: { receipt_email: r.email, metadata: { ordine_digitale: r.id } },
      line_items: {
        0: { quantity: 1, price_data: { currency: 'eur', unit_amount: r.in_centesimi, product_data: { name: (q.regalo ? 'Regalo · ' : '') + descrizioneCliente(q).titolo } } },
      },
      cancel_url: ritorno + '?' + params,
      success_url: ritorno + '?session_id={CHECKOUT_SESSION_ID}',
    },
    'digitale-' + r.id,
  );
}

async function confermaOrdine(env, h, r) {
  if (r.conferma) return true;
  const q = r.ordine,
    en = q.lingua === 'en',
    es = linguaCliente(q) === 'es',
    fr = linguaCliente(q) === 'fr',
    de = linguaCliente(q) === 'de',
    pref = en ? '/en' : '';
  const { titolo, prodotti } = descrizioneCliente(q);
  const paginaLegale = (path) => SITO_EMAIL + pref + path + (fr || de || es ? '?lingua=it' : '');
  if (q.regalo) return confermaRegalo(env, h, r);
  if (q.tipo === 'materia' || q.tipo === 'materie')
    await h.dopoAcquistoMateria(env, h.aDO, SITO_EMAIL, { email: r.email, transazione: r.pagamento, sconto: q.sconto?.id });
  await avvisoAcquisto(env, r);
  const messaggio = componiEmail({
    lingua: linguaCliente(q),
    subject: (fr ? 'Confirmation d’achat · ' : de ? 'Kaufbestätigung · ' : es ? 'Confirmación de compra · ' : en ? 'Purchase confirmation · ' : 'Conferma di acquisto · ') + titolo,
    categoria: fr ? 'Achat numérique' : de ? 'Digitaler Kauf' : es ? 'Compra digital' : en ? 'Digital purchase' : 'Acquisto digitale',
    titolo: fr ? 'Ton paiement est confirmé' : de ? 'Deine Zahlung ist bestätigt' : es ? 'Tu pago está confirmado' : en ? 'Your payment is confirmed' : 'Il tuo pagamento è confermato',
    righe: [
      fr ? 'Tu as acheté des ressources pédagogiques numériques auprès de Carmine Tornincasa. Ton achat est désormais accessible depuis ton compte.' : de ? 'Du hast digitale Lernmaterialien bei Carmine Tornincasa gekauft. Dein Kauf ist jetzt in deinem Konto verfügbar.' : es ? 'Has comprado material de estudio digital de Carmine Tornincasa. Ya está disponible en tu cuenta.' : en
        ? 'You purchased digital study content from Carmine Tornincasa. Your order is available in your account.'
        : 'Hai acquistato da Carmine Tornincasa del materiale digitale di studio. Trovi il tuo acquisto nel tuo account.',
      (fr ? 'Numéro de commande : ' : de ? 'Bestellnummer: ' : es ? 'Número de pedido: ' : en ? 'Order number: ' : 'Numero d’ordine: ') + r.id,
      (fr ? 'Date d’achat : ' : de ? 'Kaufdatum: ' : es ? 'Fecha de compra: ' : en ? 'Purchase date: ' : 'Data dell’acquisto: ') +
        new Date(r.pagato).toLocaleString(fr ? 'fr-FR' : de ? 'de-DE' : es ? 'es-ES' : en ? 'en-GB' : 'it-IT', { timeZone: 'Europe/Rome', timeZoneName: 'short' }),
      (fr ? 'Produits inclus : ' : de ? 'Enthaltene Produkte: ' : es ? 'Productos incluidos: ' : en ? 'Included products: ' : 'Prodotti inclusi: ') + prodotti.join(', '),
    ],
    scheda: { etichetta: titolo, valore: formatoEuro(r.in_centesimi, en, es, de, fr) },
    // Gli ordini fino al 22 novembre 2026 riportano la rinuncia al recesso accettata al pagamento.
    // Quelli successivi non la chiedono: l'email ricorda i 14 giorni per recedere.
    dopo: [
      ...(q.consensoFornitura
        ? [
            fr ? 'Avant le paiement, tu as accepté les conditions de vente et confirmé la déclaration suivante. Tes droits légaux en cas de défaut de conformité des contenus restent inchangés.' : de ? 'Vor der Zahlung hast du die Verkaufsbedingungen akzeptiert und die folgende Erklärung bestätigt. Deine gesetzlichen Rechte bei mangelhaften Inhalten bleiben bestehen.' : es ? 'Antes de pagar aceptaste las condiciones de venta y confirmaste la declaración que figura a continuación. Conservas tus derechos en caso de que el contenido sea defectuoso.' : en
              ? 'Before payment you accepted the terms of sale and made the following declaration. Your statutory rights for defective content still apply.'
              : 'Prima del pagamento hai accettato le condizioni di vendita e confermato la dichiarazione riportata qui sotto. Restano validi i diritti per i contenuti difettosi.',
            q.consensoFornitura,
          ]
        : [
            fr ? 'Avant le paiement, tu as accepté les conditions de vente. Tu peux te rétracter sans donner de motif dans les 14 jours suivant la date d’achat, en utilisant le lien ci-dessous. Tes droits légaux en cas de défaut de conformité des contenus restent inchangés.' : de ? 'Vor der Zahlung hast du die Verkaufsbedingungen akzeptiert. Du kannst den Vertrag innerhalb von 14 Tagen ab dem Kaufdatum ohne Angabe von Gründen widerrufen. Den Widerruf kannst du über die unten verlinkte Seite erklären. Deine gesetzlichen Rechte bei mangelhaften Inhalten bleiben bestehen.' : es ? 'Antes de pagar aceptaste las condiciones de venta. Dispones de 14 días desde la fecha de compra para desistir del contrato sin indicar el motivo. Puedes enviar la declaración de desistimiento desde la página enlazada a continuación. Conservas tus derechos en caso de que el contenido sea defectuoso.' : en
              ? 'Before payment you accepted the terms of sale. You have 14 days from the purchase date to withdraw from the contract without giving a reason. You can submit your withdrawal from the page linked below. Your statutory rights for defective content still apply.'
              : 'Prima del pagamento hai accettato le condizioni di vendita. Hai 14 giorni dalla data dell’acquisto per recedere dal contratto senza indicare il motivo. La dichiarazione di recesso si invia dalla pagina indicata qui sotto. Restano validi i diritti per i contenuti difettosi.',
          ]),
      (fr ? 'Version des conditions de vente (en italien) : ' : de ? 'Fassung der Verkaufsbedingungen (auf Italienisch): ' : es ? 'Versión de las condiciones de venta (en italiano): ' : en ? 'Terms version: ' : 'Versione dei termini: ') + q.versioneCondizioni,
      paginaLegale('/termini'),
      paginaLegale('/rimborsi'),
      paginaLegale('/recesso'),
      ...(fr ? ['Traduction française', SITO_EMAIL + '/fr/termini', SITO_EMAIL + '/fr/rimborsi', SITO_EMAIL + '/fr/recesso'] : []),
      ...(de ? ['Deutsche Übersetzung', SITO_EMAIL + '/de/termini', SITO_EMAIL + '/de/rimborsi', SITO_EMAIL + '/de/recesso'] : []),
      ...(es ? ['Traducción al español', SITO_EMAIL + '/es/termini', SITO_EMAIL + '/es/rimborsi', SITO_EMAIL + '/es/recesso'] : []),
      'Carmine Tornincasa · P. IVA 04779350612 · carminetornincasa98@gmail.com',
    ],
    pulsante: q.tipo === 'post'
      ? [fr ? 'Télécharger les PDF des publications' : 'Scarica i PDF dei post', SITO_EMAIL + PAGINA_POST]
      : [fr ? 'Accéder à mon compte' : de ? 'Zum Konto' : es ? 'Abrir mi cuenta' : en ? 'Open your account' : 'Apri il tuo account', SITO_EMAIL + prefissoCliente(q) + '/account'],
  });
  messaggio.attachments = [allegatoContrattoDigitale(q.lingua, q.versioneCondizioni)];
  const esito = await inviaEmailResend(env, r.email, messaggio, 'conferma-digitale-' + r.id, 'acquisto-digitale');
  if (esito.ok) await h.aDO(env, '/dig-conferma', { id: r.id });
  return esito.ok;
}

// Regalo pagato: email a chi ha pagato con il codice e il biglietto; se ha scelto l'email dal sito, parte anche quella
// per chi riceve il regalo (subito, oppure al controllo orario del giorno scelto).
async function confermaRegalo(env, h, r) {
  const q = r.ordine, g = q.regalo;
  await avvisoAcquisto(env, r);
  const messaggio = componiEmail({
    lingua: 'it',
    subject: 'Il tuo regalo è pronto · ' + q.titolo,
    categoria: 'Regalo',
    titolo: 'Il tuo regalo è pronto',
    righe: [
      `Hai acquistato da Carmine Tornincasa un regalo${g.a ? ' per ' + g.a : ''}: ${q.prodotti.join(', ')}.`,
      fraseConsegna(g),
      'Chi riceve il regalo lo apre con il codice, dal suo account. Il materiale entra nel suo account e non nel tuo.',
      'Numero d’ordine: ' + r.id,
      'Data dell’acquisto: ' + new Date(r.pagato).toLocaleString('it-IT', { timeZone: 'Europe/Rome', timeZoneName: 'short' }),
    ],
    scheda: { etichetta: 'Codice del regalo', valore: mostraCodiceRegalo(g.codice), nota: q.titolo + ' · ' + formatoEuro(r.in_centesimi, false) },
    dopo: [
      'Prima del pagamento hai accettato le condizioni di vendita. Hai 14 giorni dalla data dell’acquisto per recedere dal contratto senza indicare il motivo. La dichiarazione di recesso si invia dalla pagina indicata qui sotto. Con il rimborso il regalo viene annullato.',
      'Versione dei termini: ' + q.versioneCondizioni,
      SITO_EMAIL + '/termini',
      SITO_EMAIL + '/rimborsi',
      SITO_EMAIL + '/recesso',
      'Carmine Tornincasa · P. IVA 04779350612 · carminetornincasa98@gmail.com',
    ],
    pulsante: ['Apri il biglietto del regalo', SITO_EMAIL + '/regalo/biglietto?c=' + g.codice],
  });
  messaggio.attachments = [allegatoContrattoDigitale('it', q.versioneCondizioni)];
  const esito = await inviaEmailResend(env, r.email, messaggio, 'conferma-digitale-' + r.id, 'acquisto-digitale');
  if (esito.ok) await h.aDO(env, '/dig-conferma', { id: r.id });
  await inviaRegaliProgrammati(env, h.aDO).catch(() => {});
  return esito.ok;
}

// Email a Carmine con chi ha comprato, che cosa e quanto ha pagato (solo nome ed email, niente dati di fatturazione)
async function avvisoAcquisto(env, r) {
  const q = r.ordine;
  let nome = '';
  try {
    const f = JSON.parse(r.fatturazione || 'null');
    nome = [f?.nome, f?.cognome].filter(Boolean).join(' ');
  } catch { /* dati assenti */ }
  const importo = r.in_centesimi / 100;
  await avvisaCarmine(env, {
    chiave: 'digitale-' + r.id,
    oggetto: `${q.regalo ? 'Nuovo regalo' : 'Nuovo acquisto'}: ${q.titolo} · ${euroAvviso(importo)}`,
    titolo: q.regalo ? 'Nuovo regalo acquistato sul sito' : 'Nuovo acquisto sul sito',
    righe: [
      `${q.regalo ? 'Chi regala' : 'Studente'}: ${nome ? nome + ' (' + r.email + ')' : r.email}`,
      ...(q.regalo ? [`Regalo${q.regalo.a ? ' per ' + q.regalo.a : ''}. ${q.regalo.consegna === 'email' ? 'Consegna per email dal sito.' : 'Consegna a mano.'}`] : []),
      `Prodotti: ${q.prodotti.join(', ')}`,
      `Data: ${dataItaliana(r.pagato || Date.now())}`,
      ...(q.sconto?.id ? ['Prezzo con sconto applicato.'] : []),
      `Numero d’ordine: ${r.id}`,
    ],
    prodotto: q.titolo,
    importo,
    link: q.regalo ? linkDashboard('/admin/regali') : linkDashboard(),
  });
}

// Fattura dell'acquisto su Fatture in Cloud (16/12/2026, richiesta di Carmine). I dati sono quelli inseriti nella pagina
// di acquisto. Accesa con FATTURE_DIGITALI = "1" e solo per gli ordini pagati da FATTURE_DIGITALI_DAL in poi.
// L'invio allo SdI e la copia per email seguono AULA_FIC_INVIO (worker/fatture.mjs). Gli errori non fermano l'acquisto:
// il controllo orario (recuperaOrdiniDigitali) riprova fino a 5 volte.
const fattureDigitali = (env) => env.FATTURE_DIGITALI === '1' && Boolean(env.FATTURE_DIGITALI_DAL);
// Ordini senza fattura per scelta di Carmine (acquisti di prova): id separati da virgole in FATTURE_DIGITALI_ESCLUSI.
const ordiniEsclusi = (env) => String(env.FATTURE_DIGITALI_ESCLUSI || '').split(',').map((x) => x.trim()).filter(Boolean);
// Ordini arretrati (31/12/2026): Fatture in Cloud rifiuta (409) una data precedente a quella dell'ultima fattura della stessa
// numerazione. Due modi, scelti da Carmine nella pagina Vendite digitali: 'serie' = data del pagamento e numerazione a parte;
// 'oggi' = numerazione di sempre, data di oggi e giorno del pagamento scritto nella voce.
export const SERIE_ARRETRATE = '/S';
const giornoItaliano = (t) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);
export async function fatturaOrdine(env, h, r, modo = '') {
  if (!fattureDigitali(env) || !r || r.stato !== 'pagato' || r.fattura || !r.pagato || r.pagato < (modo ? env.FATTURE_ARRETRATE_DAL : env.FATTURE_DIGITALI_DAL)) return { ok: false };
  if (ordiniEsclusi(env).includes(r.id)) return { ok: false, escluso: true };
  if (!(await h.aDO(env, '/dig-fattura-prendi', { id: r.id })).ok) return { ok: false, gia: true };
  try {
    const f = JSON.parse(r.fatturazione || 'null');
    if (!f) throw new Error('Mancano i dati di fatturazione');
    const q = r.ordine;
    const pagatoIl = giornoItaliano(Date.parse(r.pagato)), data = modo === 'oggi' ? giornoItaliano(Date.now()) : pagatoIl;
    const voce = `${q.tipo === 'video' || q.tipo === 'videocorso' ? 'Videocorso' : 'Materiale digitale di studio'}: ${q.titolo}${q.regalo ? ' (regalo)' : ''}`.slice(0, 210) + (modo === 'oggi' ? `, pagato il ${pagatoIl.split('-').reverse().join('/')}` : '');
    const destinatario = r.email;
    const { doc, stato } = await creaFatturaFic(env, h.aDO, {
      persona: personaFic(f, { email: destinatario }), data, importo: r.in_centesimi / 100, voce, metodo: 'carta', email: destinatario, pagatoIl,
      ...(modo === 'serie' ? { numerazione: SERIE_ARRETRATE } : {}),
    });
    await h.aDO(env, '/dig-fattura', { id: r.id, fattura: String(doc.id), stato });
    return { ok: true, stato };
  } catch (e) {
    const msg = String(e?.message || e).slice(0, 240);
    console.log('fattura acquisto', r.id, msg);
    await h.aDO(env, '/dig-fattura', { id: r.id, stato: 'errore: ' + msg });
    return { ok: false, errore: msg };
  }
}

// Fatture arretrate, dal tasto della pagina Vendite digitali (31/12/2026, richiesta di Carmine: «falle ora»).
// Il controllo orario non le tocca. Al primo errore ci si ferma; ogni ordine si prova una volta sola per clic.
const arretrate = (env) => ({ dal: env.FATTURE_ARRETRATE_DAL, al: env.FATTURE_DIGITALI_DAL, esclusi: ordiniEsclusi(env) });
const arretrateAccese = (env) => fattureDigitali(env) && Boolean(env.FATTURE_ARRETRATE_DAL);
export async function contaFattureArretrate(env, h) {
  if (!arretrateAccese(env)) return 0;
  return (await h.aDO(env, '/dig-fatture-arretrate', arretrate(env)))?.n || 0;
}
export async function emettiFattureArretrate(env, h, modo, max = 12) {
  const esito = { fatte: 0, errori: 0 };
  if (!arretrateAccese(env) || !['serie', 'oggi'].includes(modo)) return esito;
  const { righe } = await h.aDO(env, '/dig-fatture-arretrate', { ...arretrate(env), max });
  for (const r of righe) {
    const x = await fatturaOrdine(env, h, r, modo).catch(() => ({ ok: false, errore: 'interrotta' }));
    if (x.ok) esito.fatte++; else if (!x.gia) { esito.errori++; break; }
  }
  return esito;
}

export async function eventoDigitale(env, h, ev) {
  const s = ev.data?.object,
    id = s?.metadata?.ordine_digitale;
  if (!id || !ev.type.startsWith('checkout.session.')) return null;
  if (ev.type === 'checkout.session.expired' || ev.type === 'checkout.session.async_payment_failed') {
    const { r } = await h.aDO(env, '/dig-leggi', { id });
    if (r && sessioneCoerente(s, r)) {
      if (ev.type === 'checkout.session.expired' && s.status === 'expired') await h.aDO(env, '/dig-scaduto', { id });
      if (ev.type === 'checkout.session.async_payment_failed' && s.status === 'complete' && s.payment_status === 'unpaid')
        await h.aDO(env, '/dig-fallito', { id });
    }
  } else if (
    ['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(ev.type) &&
    s.payment_status === 'paid'
  ) {
    const esito = await h.aDO(env, '/dig-pagato', { id, sessione: s });
    if (!esito?.ok) return errore('Ordine non coerente.', 400);
    if (!(await confermaOrdine(env, h, esito.r))) return errore('Conferma in attesa.', 503);
    await fatturaOrdine(env, h, (await h.aDO(env, '/dig-leggi', { id })).r);
  }
  return risposta({ ok: true });
}

async function riconcilia(env, h, r) {
  if (r.stato !== 'in_attesa' || !r.sessione) return r;
  const s = await stripe(env, 'GET', '/checkout/sessions/' + encodeURIComponent(r.sessione) + '?expand[]=payment_intent');
  if (!sessioneCoerente(s, r)) throw new Error('Sessione non coerente.');
  if (s.status === 'open') return { ...r, url: s.url };
  const pagamento = s.payment_intent;
  if (pagamento && typeof pagamento === 'object') s.payment_intent = pagamento.id;
  let tipo;
  if (s.status === 'expired') tipo = 'checkout.session.expired';
  else if (s.status === 'complete' && s.payment_status === 'paid') tipo = 'checkout.session.completed';
  else if (s.status === 'complete' && s.payment_status === 'unpaid') {
    if (['requires_payment_method', 'canceled'].includes(pagamento?.status)) tipo = 'checkout.session.async_payment_failed';
    else return { ...r, stato: 'in_elaborazione' };
  }
  if (!tipo) throw new Error('Stato del pagamento non riconosciuto.');
  await eventoDigitale(env, h, { type: tipo, data: { object: s } });
  return (await h.aDO(env, '/dig-leggi', { id: r.id })).r;
}

// Chiude un ordine rimasto aperto e non pagato. Restituisce lo stato finale dell'ordine
// ('scaduto', 'fallito', 'pagato', 'in_elaborazione') oppure 'in_attesa' se non si può chiudere.
async function chiudiPendente(env, h, r) {
  if (r.stato !== 'in_attesa') return r.stato;
  if (!r.sessione) {
    // Ordine senza sessione Stripe (apertura interrotta): dopo due minuti non può più essere pagato.
    if (Date.now() - Date.parse(r.creato) < 120000) return 'in_attesa';
    await h.aDO(env, '/dig-scaduto', { id: r.id });
    return 'scaduto';
  }
  try {
    const s = await stripe(env, 'POST', '/checkout/sessions/' + encodeURIComponent(r.sessione) + '/expire');
    if (sessioneCoerente(s, r) && s.status === 'expired') {
      await h.aDO(env, '/dig-scaduto', { id: r.id });
      return 'scaduto';
    }
  } catch { /* sessione già chiusa o pagata: si controlla sotto */ }
  try {
    return (await riconcilia(env, h, r)).stato;
  } catch {
    return 'in_attesa';
  }
}

export async function recuperaOrdiniDigitali(env, h) {
  const { righe } = await h.aDO(env, '/dig-da-recuperare');
  for (const r of righe) {
    try {
      if (r.stato === 'pagato') await confermaOrdine(env, h, r);
      else if (r.sessione) await riconcilia(env, h, r);
      else if (Date.now() - Date.parse(r.creato) > 86400000) await h.aDO(env, '/dig-scaduto', { id: r.id });
    } catch {
      console.error('ordine digitale: riconciliazione rinviata');
    }
  }
  // regali da consegnare per email nel giorno scelto da chi li ha pagati
  await inviaRegaliProgrammati(env, h.aDO).catch(() => console.error('regali: invio rinviato'));
  if (fattureDigitali(env)) {
    const { righe: daFatturare } = await h.aDO(env, '/dig-da-fatturare', { dal: env.FATTURE_DIGITALI_DAL, esclusi: ordiniEsclusi(env) });
    for (const r of daFatturare) await fatturaOrdine(env, h, r).catch(() => {});
  }
}

const erroriEN = {
  'Controlla i dati di fatturazione inseriti.': 'Check your billing details.',
  'Seleziona il Paese di residenza dell’intestatario.': 'Select the country of residence of the person being billed.',
  'Completa nome, cognome, indirizzo e comune di residenza dell’intestatario.': 'Enter the first name, surname, address and town of the person being billed.',
  'Il CAP italiano deve avere cinque cifre.': 'Italian postcodes must have five digits.',
  'Inserisci la sigla della provincia (due lettere).': 'Enter the two-letter province code.',
  'Controlla il codice fiscale dell’intestatario della fattura.': 'Check the Italian tax code of the person being billed.',
  'Ricarica la pagina per leggere le condizioni di vendita aggiornate.': 'Reload the page to read the updated terms of sale.',
  'Accetta le condizioni di vendita per continuare.': 'Accept the terms of sale to continue.',
  'Il prezzo è cambiato. Aggiorna il riepilogo prima di pagare.': 'The price has changed. Refresh your order summary before paying.',
  'Hai già acquistato questo materiale.': 'You have already purchased these materials.',
  'Hai già accesso a questo materiale. Controlla il tuo account prima di acquistare.': 'You already have access to these materials. Check your account before purchasing.',
  'Il tuo account è cambiato. Aggiorna il riepilogo prima di pagare.': 'Your account has changed. Refresh the summary before paying.',
  'Pagamento già aperto o limite di tentativi raggiunto. Riprova più tardi.': 'Checkout is already open or the attempt limit has been reached. Try again later.',
  'Hai già un pagamento aperto per questo acquisto o sconto. Puoi annullarlo prima di riprovare.': 'You already have a pending payment for this purchase or discount. You can cancel it before trying again.',
  'Verifica lo stato del pagamento prima di riprovare.': 'Check the payment status before trying again.',
  'Pagamento temporaneamente non disponibile.': 'Payments are temporarily unavailable.',
  'Non è stato possibile aprire il pagamento. Riprova tra poco.': 'Unable to open checkout. Please try again shortly.',
  'Ordine non trovato.': 'Order not found.',
  'Sessione non valida.': 'Invalid session.',
  'Verifica del pagamento in corso. Riprova.': 'Payment verification in progress. Try again.',
  'Sessione in preparazione. Riprova tra due minuti.': 'Preparing checkout. Please try again in two minutes.',
  'Verifica il tuo ordine.': 'Check your order.',
  'Verifica il tuo ordine prima di riprovare.': 'Check your order before trying again.',
  'Tutti i PDF dei post si scaricano gratis con un account.': 'All Instagram post PDFs are free to download with an account.',
  'Richiesta non consentita.': 'Request not allowed.',
  'Accedi al tuo account per continuare.': 'Sign in to your account to continue.',
  'Metodo non consentito.': 'Method not allowed.',
  'Formato non valido.': 'Invalid format.',
  'Richiesta non valida.': 'Invalid request.',
  'Richiesta troppo grande.': 'Request too large.',
  'Pagina non trovata.': 'Page not found.',
  'Prodotto non acquistabile.': 'This product is unavailable.',
  'Questo prodotto non si può regalare.': 'This product cannot be given as a gift.',
  'Con il tuo account scarichi già tutti i PDF dei post.': 'Your account already has access to all post PDFs.',
  'Scegli un prodotto.': 'Choose a product.',
  'Scegli almeno due materie diverse.': 'Choose at least two different subjects.',
  'Una delle materie scelte non è acquistabile.': 'One of the selected subjects is not available for purchase.',
  'Scegli un pacchetto di videocorsi.': 'Choose a video course bundle.',
  'Pacchetto non disponibile.': 'This bundle is unavailable.',
  'Il prezzo del pacchetto deve essere aggiornato.': 'The bundle price needs to be updated.',
};
const erroriFR = {
  'Controlla i dati di fatturazione inseriti.': 'Vérifie les informations de facturation.',
  'Seleziona il Paese di residenza dell’intestatario.': 'Sélectionne le pays de résidence de la personne à qui la facture est adressée.',
  'Completa nome, cognome, indirizzo e comune di residenza dell’intestatario.': 'Indique le prénom, le nom, l’adresse et la commune de résidence de la personne à qui la facture est adressée.',
  'Il CAP italiano deve avere cinque cifre.': 'Un code postal italien doit comporter cinq chiffres.',
  'Inserisci la sigla della provincia (due lettere).': 'Indique le code de la province (deux lettres).',
  'Controlla il codice fiscale dell’intestatario della fattura.': 'Vérifie le code fiscal de la personne à qui la facture est adressée.',
  'Ricarica la pagina per leggere le condizioni di vendita aggiornate.': 'Recharge la page pour lire les conditions de vente mises à jour.',
  'Accetta le condizioni di vendita per continuare.': 'Accepte les conditions de vente pour continuer.',
  'Il prezzo è cambiato. Aggiorna il riepilogo prima di pagare.': 'Le prix a changé. Actualise le récapitulatif avant de payer.',
  'Hai già acquistato questo materiale.': 'Tu as déjà acheté ces ressources.',
  'Hai già accesso a questo materiale. Controlla il tuo account prima di acquistare.': 'Tu as déjà accès à ces ressources. Vérifie ton compte avant de les acheter.',
  'Il tuo account è cambiato. Aggiorna il riepilogo prima di pagare.': 'Ton compte a été modifié. Actualise le récapitulatif avant de payer.',
  'Pagamento già aperto o limite di tentativi raggiunto. Riprova più tardi.': 'Un paiement est déjà en cours ou tu as atteint la limite de tentatives. Réessaie plus tard.',
  'Hai già un pagamento aperto per questo acquisto o sconto. Puoi annullarlo prima di riprovare.': 'Un paiement est déjà en cours pour cet achat ou cette réduction. Tu peux l’annuler avant de réessayer.',
  'Verifica lo stato del pagamento prima di riprovare.': 'Vérifie l’état du paiement avant de réessayer.',
  'Pagamento temporaneamente non disponibile.': 'Le paiement est temporairement indisponible.',
  'Non è stato possibile aprire il pagamento. Riprova tra poco.': 'Impossible d’ouvrir la page de paiement. Réessaie dans quelques instants.',
  'Ordine non trovato.': 'Commande introuvable.',
  'Sessione non valida.': 'Session non valide.',
  'Verifica del pagamento in corso. Riprova.': 'Vérification du paiement en cours. Réessaie.',
  'Sessione in preparazione. Riprova tra due minuti.': 'La page de paiement est en cours de préparation. Réessaie dans deux minutes.',
  'Verifica il tuo ordine.': 'Vérifie ta commande.',
  'Verifica il tuo ordine prima di riprovare.': 'Vérifie ta commande avant de réessayer.',
  'Tutti i PDF dei post si scaricano gratis con un account.': 'Avec un compte, tu peux télécharger gratuitement tous les PDF des publications.',
  'Richiesta non consentita.': 'Requête non autorisée.',
  'Accedi al tuo account per continuare.': 'Connecte-toi à ton compte pour continuer.',
  'Metodo non consentito.': 'Méthode non autorisée.',
  'Formato non valido.': 'Format non valide.',
  'Richiesta non valida.': 'Requête non valide.',
  'Richiesta troppo grande.': 'Requête trop volumineuse.',
  'Pagina non trovata.': 'Page introuvable.',
  'Prodotto non acquistabile.': 'Ce produit n’est pas en vente.',
  'Questo prodotto non si può regalare.': 'Ce produit ne peut pas être offert.',
  'Con il tuo account scarichi già tutti i PDF dei post.': 'Ton compte te permet déjà de télécharger tous les PDF des publications.',
  'Scegli un prodotto.': 'Choisis un produit.',
  'Scegli almeno due materie diverse.': 'Choisis au moins deux matières différentes.',
  'Una delle materie scelte non è acquistabile.': 'L’une des matières sélectionnées n’est pas en vente.',
  'Scegli un pacchetto di videocorsi.': 'Choisis un pack de cours vidéo.',
  'Pacchetto non disponibile.': 'Ce pack est indisponible.',
  'Il prezzo del pacchetto deve essere aggiornato.': 'Le prix du pack doit être actualisé.',
};
const erroriDE = {
  'Controlla i dati di fatturazione inseriti.': 'Überprüfe deine Rechnungsdaten.',
  'Seleziona il Paese di residenza dell’intestatario.': 'Wähle das Wohnsitzland des Rechnungsempfängers aus.',
  'Completa nome, cognome, indirizzo e comune di residenza dell’intestatario.': 'Gib Vorname, Nachname, Anschrift und Wohnort des Rechnungsempfängers ein.',
  'Il CAP italiano deve avere cinque cifre.': 'Italienische Postleitzahlen müssen fünf Ziffern haben.',
  'Inserisci la sigla della provincia (due lettere).': 'Gib das zweistellige Provinzkürzel ein.',
  'Controlla il codice fiscale dell’intestatario della fattura.': 'Überprüfe die italienische Steuernummer des Rechnungsempfängers.',
  'Ricarica la pagina per leggere le condizioni di vendita aggiornate.': 'Lade die Seite neu, um die aktualisierten Verkaufsbedingungen zu lesen.',
  'Accetta le condizioni di vendita per continuare.': 'Akzeptiere die Verkaufsbedingungen, um fortzufahren.',
  'Il prezzo è cambiato. Aggiorna il riepilogo prima di pagare.': 'Der Preis hat sich geändert. Aktualisiere die Bestellübersicht vor dem Bezahlen.',
  'Hai già acquistato questo materiale.': 'Du hast dieses Material bereits gekauft.',
  'Hai già accesso a questo materiale. Controlla il tuo account prima di acquistare.': 'Du hast bereits Zugriff auf dieses Material. Überprüfe vor dem Kauf dein Konto.',
  'Il tuo account è cambiato. Aggiorna il riepilogo prima di pagare.': 'Dein Konto hat sich geändert. Aktualisiere die Bestellübersicht vor dem Bezahlen.',
  'Pagamento già aperto o limite di tentativi raggiunto. Riprova più tardi.': 'Eine Zahlung ist noch offen oder die Höchstzahl der Versuche ist erreicht. Bitte versuche es später erneut.',
  'Hai già un pagamento aperto per questo acquisto o sconto. Puoi annullarlo prima di riprovare.': 'Für diesen Kauf oder Rabatt ist bereits eine Zahlung offen. Du kannst sie abbrechen, bevor du es erneut versuchst.',
  'Verifica lo stato del pagamento prima di riprovare.': 'Prüfe den Zahlungsstatus, bevor du es erneut versuchst.',
  'Pagamento temporaneamente non disponibile.': 'Die Zahlung ist vorübergehend nicht verfügbar.',
  'Non è stato possibile aprire il pagamento. Riprova tra poco.': 'Die Bezahlseite konnte nicht geöffnet werden. Bitte versuche es später erneut.',
  'Ordine non trovato.': 'Bestellung nicht gefunden.',
  'Sessione non valida.': 'Ungültige Sitzung.',
  'Verifica del pagamento in corso. Riprova.': 'Die Zahlung wird geprüft. Versuche es erneut.',
  'Sessione in preparazione. Riprova tra due minuti.': 'Die Bezahlseite wird vorbereitet. Versuche es in zwei Minuten erneut.',
  'Verifica il tuo ordine.': 'Überprüfe deine Bestellung.',
  'Verifica il tuo ordine prima di riprovare.': 'Überprüfe deine Bestellung, bevor du es erneut versuchst.',
  'Tutti i PDF dei post si scaricano gratis con un account.': 'Mit einem Konto kannst du alle PDFs der Beiträge kostenlos herunterladen.',
  'Richiesta non consentita.': 'Anfrage nicht erlaubt.',
  'Accedi al tuo account per continuare.': 'Melde dich an, um fortzufahren.',
  'Metodo non consentito.': 'Methode nicht erlaubt.',
  'Formato non valido.': 'Ungültiges Format.',
  'Richiesta non valida.': 'Ungültige Anfrage.',
  'Richiesta troppo grande.': 'Anfrage zu groß.',
  'Pagina non trovata.': 'Seite nicht gefunden.',
  'Prodotto non acquistabile.': 'Dieses Produkt ist nicht erhältlich.',
  'Questo prodotto non si può regalare.': 'Dieses Produkt kannst du nicht verschenken.',
  'Con il tuo account scarichi già tutti i PDF dei post.': 'Mit deinem Konto kannst du bereits alle PDFs der Beiträge herunterladen.',
  'Scegli un prodotto.': 'Wähle ein Produkt aus.',
  'Scegli almeno due materie diverse.': 'Wähle mindestens zwei verschiedene Fächer aus.',
  'Una delle materie scelte non è acquistabile.': 'Eines der ausgewählten Fächer ist nicht erhältlich.',
  'Scegli un pacchetto di videocorsi.': 'Wähle ein Videokurspaket aus.',
  'Pacchetto non disponibile.': 'Paket nicht verfügbar.',
  'Il prezzo del pacchetto deve essere aggiornato.': 'Der Paketpreis muss aktualisiert werden.',
};
const erroriES = {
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
  'Richiesta non consentita.': 'Solicitud no permitida.',
  'Accedi al tuo account per continuare.': 'Inicia sesión en tu cuenta para continuar.',
  'Metodo non consentito.': 'Método no permitido.',
  'Formato non valido.': 'Formato no válido.',
  'Richiesta non valida.': 'Solicitud no válida.',
  'Richiesta troppo grande.': 'La solicitud es demasiado grande.',
  'Pagina non trovata.': 'Página no encontrada.',
  'Prodotto non acquistabile.': 'Este producto no está a la venta.',
  'Questo prodotto non si può regalare.': 'Este producto no se puede regalar.',
  'Con il tuo account scarichi già tutti i PDF dei post.': 'Ya puedes descargar todos los PDF de las publicaciones con tu cuenta.',
  'Scegli un prodotto.': 'Elige un producto.',
  'Scegli almeno due materie diverse.': 'Elige al menos dos asignaturas distintas.',
  'Una delle materie scelte non è acquistabile.': 'Una de las asignaturas elegidas no está a la venta.',
  'Scegli un pacchetto di videocorsi.': 'Elige un paquete de videocursos.',
  'Pacchetto non disponibile.': 'Este paquete no está disponible.',
  'Il prezzo del pacchetto deve essere aggiornato.': 'Hay que actualizar el precio del paquete.',
};

export async function gestisciAcquisti(req, env, p, h) {
  const url = new URL(req.url),
    origine = url.origin;
  let fr = url.searchParams.get('lingua') === 'fr';
  let de = url.searchParams.get('lingua') === 'de';
  let en = url.searchParams.get('lingua') === 'en';
  let es = url.searchParams.get('lingua') === 'es';
  const messaggio = (s) => fr ? (erroriFR[s] || 'Cette commande est indisponible. Vérifie ta sélection et réessaie.') : de ? (erroriDE[s] || 'Diese Bestellung ist nicht verfügbar. Überprüfe deine Auswahl und versuche es erneut.') : en ? (erroriEN[s] || 'This order is unavailable. Check your selection and try again.') : es ? (erroriES[s] || 'Este pedido no está disponible. Revisa tu selección e inténtalo de nuevo.') : s;
  const errore = (s, stato) => risposta({ errore: messaggio(s) }, stato);
  if (
    req.method !== 'GET' &&
    (req.method !== 'POST' || req.headers.get('origin') !== origine || req.headers.get('sec-fetch-site') === 'cross-site')
  )
    return errore('Richiesta non consentita.', 403);
  if (env.VENDITA === '0' || !env.STRIPE_SECRET_KEY || !env.STRIPE_WEBHOOK_SECRET)
    return errore('Pagamento temporaneamente non disponibile.', 503);
  const collegato = await h.utenteCollegato(env, req);
  if (!collegato) return errore('Accedi al tuo account per continuare.', 401);
  // Una materia aperta solo in demo (worker/demo.mjs) si può comprare: per gli acquisti contano le materie possedute.
  const io = { ...collegato, materie: materieProprie(collegato) };
  if (p === '/api/acquisti/stato' && req.method === 'GET') {
    const sessione = url.searchParams.get('session_id') || '';
    if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessione)) return errore('Sessione non valida.', 400);
    const { r } = await h.aDO(env, '/dig-da-sessione', { sessione, email: io.email });
    if (!r) return errore('Ordine non trovato.', 404);
    let ordine;
    try {
      ordine = await riconcilia(env, h, r);
    } catch {
      return errore('Verifica del pagamento in corso. Riprova.', 503);
    }
    const pref = prefissoCliente(ordine.ordine);
    const corsoUsa = ordine.ordine.selezione.tipo === 'materia' && usaProduct(ordine.ordine.selezione.slug);
    return risposta({
      stato: ordine.stato,
      titolo: descrizioneCliente(ordine.ordine).titolo,
      totale: ordine.in_centesimi,
      regalo: Boolean(ordine.ordine.regalo),
      destinazione: ordine.ordine.regalo?.codice ? '/regalo/biglietto?c=' + ordine.ordine.regalo.codice
        : corsoUsa ? courseUrl(corsoUsa.slug) : ordine.ordine.tipo === 'post' ? PAGINA_POST : pref + '/account',
      riprova: ordine.stato === 'fallito' ? pref + '/acquisto?' + new URLSearchParams(ordine.ordine.selezione) : undefined,
    });
  }
  if (req.method !== 'POST') return errore('Metodo non consentito.', 405);
  if (!req.headers.get('content-type')?.includes('application/json')) return errore('Formato non valido.', 415);
  const lettore = req.body?.getReader();
  if (!lettore) return errore('Richiesta non valida.', 400);
  let testo = '',
    size = 0;
  const decoder = new TextDecoder();
  for (;;) {
    const { value, done } = await lettore.read();
    if (done) break;
    size += value.byteLength;
    if (size > 8192) {
      await lettore.cancel();
      return errore('Richiesta troppo grande.', 413);
    }
    testo += decoder.decode(value, { stream: true });
  }
  let c;
  try {
    c = JSON.parse(testo + decoder.decode());
  } catch {
    return errore('Richiesta non valida.', 400);
  }
  if (!c || typeof c !== 'object' || Array.isArray(c)) return errore('Richiesta non valida.', 400);
  if (c.lingua === 'fr') fr = true;
  if (c.lingua === 'de') de = true;
  if (c.lingua === 'es') es = true;
  if (c.lingua === 'en') en = true;
  if (p === '/api/acquisti/annulla') {
    const { r } = await h.aDO(env, '/dig-leggi', { id: typeof c.id === 'string' ? c.id : '' });
    if (!r || r.email !== io.email) return errore('Ordine non trovato.', 404);
    if (r.stato !== 'in_attesa') return risposta({ stato: r.stato });
    if (!r.sessione) {
      const st = await chiudiPendente(env, h, r);
      if (st === 'scaduto') return risposta({ stato: 'scaduto' });
      return errore('Sessione in preparazione. Riprova tra due minuti.', 409);
    }
    try {
      const s = await stripe(env, 'POST', '/checkout/sessions/' + r.sessione + '/expire');
      if (!sessioneCoerente(s, r) || s.status !== 'expired') return errore('Verifica il tuo ordine.', 409);
      await h.aDO(env, '/dig-scaduto', { id: r.id });
      return risposta({ stato: 'scaduto' });
    } catch {
      try {
        const ordine = await riconcilia(env, h, r);
        if (ordine.stato !== 'in_attesa') return risposta({ stato: ordine.stato, sessione: r.sessione });
      } catch { /* La sessione resta riservata se Stripe non risponde. */ }
      return errore('Verifica il tuo ordine prima di riprovare.', 409);
    }
  }
  if (p !== '/api/acquisti/preventivo' && p !== '/api/acquisti/checkout') return errore('Pagina non trovata.', 404);
  let q;
  try {
    q = await preventivoDigitale(c, io, h);
  } catch (e) {
    return errore(e.message, 400);
  }
  if (p.endsWith('/preventivo'))
    return risposta({ ...descrizioneCliente(q), totale: q.totale, percentuale: q.percentuale, chiavi: q.chiavi, listino: q.listino, sconti: q.sconti, codice: q.codice,
      regalo: Boolean(q.regalo) });
  if (q.regalo) {
    const g = leggiRegalo(c.regalo);
    if (g.errore) return errore(g.errore, 400);
    q.regalo = { ...g.dati, abilitazioni: q.regalo.abilitazioni };
  }
  const anagrafica = leggiFatturazione(c.fatturazione);
  if (anagrafica.errore) return errore(anagrafica.errore, 400);
  if (c.versioneCondizioni !== VERSIONE_CONDIZIONI)
    return errore('Ricarica la pagina per leggere le condizioni di vendita aggiornate.', 409);
  if (c.condizioni !== true) return errore('Accetta le condizioni di vendita per continuare.', 400);
  if (c.totaleAtteso !== q.totale) return errore('Il prezzo è cambiato. Aggiorna il riepilogo prima di pagare.', 409);
  q.versioneCondizioni = VERSIONE_CONDIZIONI;
  const id = crypto.randomUUID();
  const args = { id, email: io.email, ordine: q, fatturazione: anagrafica.dati };
  try {
    let apertura = await h.aDO(env, '/dig-apri', args);
    if (apertura.pendente) {
      const { r } = await h.aDO(env, '/dig-leggi', { id: apertura.pendente });
      const precedente = await riconcilia(env, h, r);
      if (precedente.stato === 'pagato') return q.regalo ? risposta({ sessione: r.sessione }) : errore('Hai già acquistato questo materiale.', 409);
      if (precedente.stato === 'in_elaborazione') return risposta({ sessione: r.sessione });
      let chiuso = precedente.stato === 'scaduto' || precedente.stato === 'fallito';
      const stessoAcquisto =
        JSON.stringify([...(precedente.ordine?.risorse || [])].sort()) === JSON.stringify([...(q.risorse || [])].sort());
      if (!chiuso && !apertura.uguale && stessoAcquisto) {
        // Dati o prezzo cambiati: si chiude da solo il pagamento vecchio non completato e si apre il nuovo.
        const st = await chiudiPendente(env, h, precedente);
        if (st === 'pagato') return errore('Hai già acquistato questo materiale.', 409);
        if (st === 'in_elaborazione') return risposta({ sessione: r.sessione });
        chiuso = st === 'scaduto' || st === 'fallito';
      }
      if (chiuso) {
        apertura = await h.aDO(env, '/dig-apri', args);
        if (apertura.pendente) return errore('Verifica lo stato del pagamento prima di riprovare.', 409);
      } else if (!apertura.uguale)
        return risposta(
          {
            errore: messaggio('Hai già un pagamento aperto per questo acquisto o sconto. Puoi annullarlo prima di riprovare.'),
            pendente: r.id,
          },
          409,
        );
      else if (precedente.url) return risposta({ url: precedente.url });
      else if (r.sessione) return errore('Verifica lo stato del pagamento prima di riprovare.', 409);
      else apertura = { id: r.id };
    }
    if (apertura.posseduto || apertura.scontoUsato)
      return errore('Il tuo account è cambiato. Aggiorna il riepilogo prima di pagare.', 409);
    if (!apertura.id) return errore('Pagamento già aperto o limite di tentativi raggiunto. Riprova più tardi.', 429);
    const { r } = await h.aDO(env, '/dig-leggi', { id: apertura.id });
    let s;
    try {
      s = await apriStripe(env, r, origine);
    } catch (e) {
      if ([400, 401, 403, 404].includes(e.status)) await h.aDO(env, '/dig-scaduto', { id: r.id });
      throw e;
    }
    if (!s.id || !s.url) throw new Error('sessione mancante');
    await h.aDO(env, '/dig-sessione', { id: r.id, sessione: s.id });
    return risposta({ url: s.url });
  } catch {
    return errore('Non è stato possibile aprire il pagamento. Riprova tra poco.', 502);
  }
}
