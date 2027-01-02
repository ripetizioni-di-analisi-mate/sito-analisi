// Avvisi di sorpasso: coda SQLite persistente, invio con alarm anche a sito chiuso.
// Ogni tentativo riusa lo stesso payload e la stessa chiave di idempotenza Resend.
import { LEGHE, LEGHE_EN, LEGHE_DE, LEGHE_FR, LEGHE_ES } from '../src/data/sfide.ts';
import { giornoRoma, settimanaDi } from './livelli.mjs';
import { fotografiaLega, inizioGiorno } from './sfide.mjs';
import { componiEmail } from './email.mjs';
import { registraInviiEmail } from './storico-email.mjs';
import { inOrario, leggiRegole, leggiTesti, paragrafi, prossimoOrario, riempi, testoOriginale } from './email-regole.mjs';

const SITO = 'https://ripetizionidianalisi.com';
const ATTESA = 5000; // raggruppa i premi assegnati nella stessa azione
const SCADENZA = 23 * 3600000; // dal primo tentativo, entro le 24 ore di idempotenza del fornitore

export function creaTabelleAvvisiLega(sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS leghe_avvisi (
    id TEXT PRIMARY KEY, email TEXT NOT NULL, settimana TEXT NOT NULL, lega INTEGER NOT NULL, gruppo INTEGER NOT NULL,
    da INTEGER NOT NULL, a INTEGER NOT NULL, creato INTEGER NOT NULL, prossimo INTEGER NOT NULL,
    stato TEXT NOT NULL DEFAULT 'attesa', tentativi INTEGER NOT NULL DEFAULT 0, iniziato INTEGER,
    payload TEXT, inviato INTEGER
  );
  CREATE UNIQUE INDEX IF NOT EXISTS leghe_avvisi_attesa ON leghe_avvisi (email, settimana) WHERE stato = 'attesa';
  CREATE INDEX IF NOT EXISTS leghe_avvisi_prossimo ON leghe_avvisi (stato, prossimo);`);
  // NULL eredita la precedente preferenza sulle email di studio; una scelta dalla lega è esplicita.
  try { sql.exec('ALTER TABLE utenti ADD COLUMN avvisi_lega INTEGER'); } catch { /* già presente */ }
}

// Acceso o in pausa, quanti avvisi al massimo e in quali ore: si sceglie dalla dashboard (worker/email-regole.mjs).
export const avvisiLegaAttivi = (ar) => ar.riga("SELECT valore FROM email_config WHERE chiave = 'lega'")?.valore !== '0';
// Avvisi già partiti negli ultimi «m» giorni, oggi compreso (di partenza uno ogni 7, scelta di Carmine del 26/11/2026).
function raggiuntoMassimo(ar, email, regole, escluso = '') {
  const dal = inizioGiorno(giornoRoma(inizioGiorno(giornoRoma()) + 12 * 3600000 - (regole.m - 1) * 86400000));
  return (ar.riga(`SELECT COUNT(*) AS n FROM leghe_avvisi WHERE email = ? AND id != ?
    AND stato IN ('invio', 'inviato') AND COALESCE(iniziato, creato) >= ?`, email, escluso, dal)?.n || 0) >= regole.n;
}
// Sceso di meno posizioni di quelle chieste: l'avviso resta in attesa e si riapre al prossimo sorpasso.
const RINVIO = 8 * 86400000;

export function accodaSorpassi(ar, email, prima, dopo) {
  if (!prima || !dopo || prima.settimana !== dopo.settimana || prima.lega !== dopo.lega || prima.gruppo !== dopo.gruppo) return;
  const primaIo = prima.membri.findIndex((m) => m.email === email);
  const dopoIo = dopo.membri.findIndex((m) => m.email === email);
  if (primaIo < 0 || dopoIo < 0 || dopoIo >= primaIo) return;
  if (!avvisiLegaAttivi(ar)) return;
  const posizioni = new Map(prima.membri.map((m, i) => [m.email, i + 1]));
  const ora = Date.now(), regole = leggiRegole(ar, 'lega');
  dopo.membri.forEach((m, i) => {
    const da = posizioni.get(m.email), a = i + 1;
    if (m.email === email || !da || a <= da) return;
    // gli account sospesi dalla dashboard non ricevono avvisi (worker/sospensione.mjs)
    const u = ar.riga('SELECT hash, CASE WHEN sospeso IS NULL THEN COALESCE(avvisi_lega, promemoria, 1) ELSE 0 END AS attivi FROM utenti WHERE email = ?', m.email);
    // Rispetta anche chi aveva già rinunciato alle email per tornare a studiare.
    if (!u?.hash || !u.attivi) return;
    if (raggiuntoMassimo(ar, m.email, regole)) return;
    const pendente = ar.riga("SELECT id, da, prossimo FROM leghe_avvisi WHERE email = ? AND settimana = ? AND stato = 'attesa'", m.email, prima.settimana);
    const basta = a - (pendente?.da ?? da) >= regole.posizioni, parte = basta ? prossimoOrario(regole, ora + ATTESA) : ora + RINVIO;
    if (pendente) ar.sql.exec('UPDATE leghe_avvisi SET a = ?, prossimo = ? WHERE id = ?', a, basta ? Math.min(pendente.prossimo, parte) : pendente.prossimo, pendente.id);
    else ar.sql.exec(`INSERT INTO leghe_avvisi (id, email, settimana, lega, gruppo, da, a, creato, prossimo)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, crypto.randomUUID(), m.email, prima.settimana, prima.lega, prima.gruppo, da, a, ora, parte);
    ar.avvisiLegaDaProgrammare = true;
  });
}

// Testi dei soli avvisi della lega. Le altre tipologie di email hanno un proprio elenco di lingue.
const ETICHETTE = {
  fr: { titolo: 'Ta position a changé', categoria: 'Ligue de la semaine', lega: (l) => `Ligue ${l}`, posto: (n) => String(n),
    passaggio: (da, a) => `Place n° ${da} → n° ${a}`, ora: (a) => `Place n° ${a}`, nota: 'Classement hebdomadaire',
    anteprima: 'Un autre élève t’a dépassé au classement de la semaine.', pulsante: ['Voir le classement', `${SITO}/fr/lega`],
    motivo: 'Tu reçois cet e-mail parce que tu participes à la ligue de la semaine.', disattiva: 'Désactiver les notifications de la ligue' },
  de: { titolo: 'Deine Platzierung hat sich geändert', categoria: 'Wochenliga', lega: (l) => `${l}-Liga`, posto: (n) => String(n),
    passaggio: (da, a) => `Platz ${da} → ${a}`, ora: (a) => `Platz ${a}`, nota: 'Wochenwertung',
    anteprima: 'Jemand hat dich in der Wochenwertung überholt.', pulsante: ['Rangliste ansehen', `${SITO}/de/lega`],
    motivo: 'Du erhältst diese E-Mail, weil du an der Wochenliga teilnimmst.', disattiva: 'Benachrichtigungen zur Liga deaktivieren' },
  it: { titolo: 'La tua posizione è cambiata', categoria: 'Lega della settimana', lega: (l) => `Lega ${l}`, posto: (n) => `${n}ª`,
    passaggio: (da, a) => `${da}ª → ${a}ª posizione`, ora: (a) => `${a}ª posizione`, nota: 'Classifica settimanale',
    anteprima: 'Un altro studente ti ha superato nella classifica settimanale.', pulsante: ['Vai alla classifica', `${SITO}/lega`],
    motivo: 'Ricevi questa email perché partecipi alla lega settimanale.', disattiva: 'Disattiva gli avvisi della lega' },
  en: { titolo: 'Your league position has changed', categoria: 'Weekly league', lega: (l) => `${l} league`, posto: (n) => String(n),
    passaggio: (da, a) => `#${da} → #${a}`, ora: (a) => `#${a}`, nota: 'Weekly standings',
    anteprima: `Another student moved ahead of you in this week's league.`, pulsante: ['View the standings', `${SITO}/en/lega`],
    motivo: 'You receive this email because you take part in the weekly league.', disattiva: 'Turn off league alerts' },
  es: { titolo: 'Tu posición en la liga ha cambiado', categoria: 'Liga semanal', lega: (l) => `Liga ${l}`, posto: (n) => String(n),
    passaggio: (da, a) => `${da}.º → ${a}.º`, ora: (a) => `${a}.º`, nota: 'Clasificación semanal',
    anteprima: 'Otro estudiante te ha adelantado en la clasificación semanal.', pulsante: ['Ver la clasificación', `${SITO}/es/lega`],
    motivo: 'Recibes este correo porque participas en la liga semanal.', disattiva: 'Desactivar los avisos de la liga' },
};

// r: { nome, lingua, lega, da, a }; senza «da» è il messaggio di «Manda ora», che dice solo la posizione di adesso.
// testi: quelli modificati dalla dashboard (worker/email-regole.mjs).
export function componiAvvisoLega(r, linkNo, testi = {}) {
  const l = r.lingua === 'fr' ? 'fr' : r.lingua === 'de' ? 'de' : r.lingua === 'es' ? 'es' : r.lingua === 'en' ? 'en' : 'it', E = ETICHETTE[l], sorpasso = r.da !== undefined;
  const nomeLega = { it: LEGHE, en: LEGHE_EN, fr: LEGHE_FR, de: LEGHE_DE, es: LEGHE_ES }[l][r.lega];
  const chiave = `${sorpasso ? 'lega' : 'lega-ora'}/${l}`, mio = testi[chiave];
  const { oggetto, testo } = mio || testoOriginale(chiave);
  const dati = { nome: r.nome?.trim(), lega: nomeLega, prima: sorpasso ? E.posto(r.da) : '', adesso: E.posto(r.a) };
  const righe = paragrafi(testo, dati), subject = riempi(oggetto, dati);
  return componiEmail({
    lingua: l, subject, anteprima: mio || !sorpasso ? righe[1] || righe[0] : E.anteprima,
    titolo: mio || !sorpasso ? subject : E.titolo, categoria: E.categoria,
    righe: righe.slice(0, 2),
    scheda: { etichetta: E.lega(nomeLega), valore: sorpasso ? E.passaggio(r.da, r.a) : E.ora(r.a), nota: E.nota },
    dopo: righe.slice(2),
    pulsante: E.pulsante, motivo: E.motivo, disattiva: [E.disattiva, linkNo],
  });
}

export async function programmaAvvisiLega(ar) {
  if (!ar.avvisiLegaDaProgrammare) return;
  ar.avvisiLegaDaProgrammare = false;
  const prossimo = ar.riga("SELECT MIN(prossimo) AS t FROM leghe_avvisi WHERE stato IN ('attesa', 'invio')")?.t;
  if (!prossimo) return;
  const t = Math.max(Date.now() + 1000, prossimo);
  try {
    const attuale = await ar.state.storage.getAlarm();
    if (attuale === null || attuale > t) await ar.state.storage.setAlarm(t);
  } catch (e) { ar.avvisiLegaDaProgrammare = true; throw e; }
}

// Un invio per alarm: evita raffiche al servizio email. Gli altri seguono a un secondo di distanza.
export async function inviaAvvisoLega(ar, env, firmaToken) {
  const ora = Date.now();
  ar.sql.exec("DELETE FROM leghe_avvisi WHERE creato < ? AND stato IN ('inviato', 'annullato', 'errore')", ora - 30 * 86400000);
  ar.sql.exec("UPDATE leghe_avvisi SET stato = 'annullato' WHERE stato IN ('attesa', 'invio') AND (settimana != ? OR iniziato < ?)", settimanaDi()[0], ora - SCADENZA);
  const r = ar.riga("SELECT * FROM leghe_avvisi WHERE stato IN ('attesa', 'invio') AND prossimo <= ? ORDER BY prossimo, creato LIMIT 1", ora);
  if (!r) return;
  const u = ar.riga('SELECT nome, lingua, hash, CASE WHEN sospeso IS NULL THEN COALESCE(avvisi_lega, promemoria, 1) ELSE 0 END AS attivi FROM utenti WHERE email = ?', r.email);
  const cl = fotografiaLega(ar, r.email);
  const pos = cl?.membri.findIndex((m) => m.email === r.email) + 1;
  const regole = leggiRegole(ar, 'lega');
  const giaInviato = r.stato === 'attesa' && (!avvisiLegaAttivi(ar) || raggiuntoMassimo(ar, r.email, regole, r.id));
  if (giaInviato || !u?.hash || !u.attivi || !cl || cl.lega !== r.lega || cl.gruppo !== r.gruppo || (r.stato === 'attesa' && (!pos || pos <= r.da))) {
    ar.sql.exec("UPDATE leghe_avvisi SET stato = 'annullato' WHERE id = ?", r.id);
    return;
  }
  if (!env.RESEND_API_KEY) {
    ar.sql.exec('UPDATE leghe_avvisi SET prossimo = ? WHERE id = ?', ora + 3600000, r.id);
    console.log('avvisi lega: chiave email assente');
    return;
  }
  if (r.stato === 'attesa' && pos - r.da < regole.posizioni) {
    ar.sql.exec('UPDATE leghe_avvisi SET prossimo = ? WHERE id = ?', ora + RINVIO, r.id);
    return;
  }
  // Giorno o ora spenti: l'avviso aspetta la prossima ora utile.
  if (r.stato === 'attesa' && !inOrario(regole, ora)) {
    ar.sql.exec('UPDATE leghe_avvisi SET prossimo = ? WHERE id = ?', prossimoOrario(regole, ora), r.id);
    return;
  }
  // Congela i dati PRIMA dell'I/O: altri sorpassi accodano un avviso distinto.
  if (r.stato === 'attesa') ar.sql.exec("UPDATE leghe_avvisi SET stato = 'invio', a = ?, iniziato = ? WHERE id = ?", pos, ora, r.id);
  ar.sql.exec('UPDATE leghe_avvisi SET tentativi = tentativi + 1, prossimo = ? WHERE id = ?', ora + Math.min(3600000, 60000 * 2 ** Math.min(r.tentativi, 6)), r.id);
  let payload = r.payload;
  if (!payload) {
    const token = await firmaToken(env, { scopo: 'avvisi-lega', r: r.email, l: u.lingua });
    const linkNo = `${SITO}/lega/avvisi/disattiva?t=${encodeURIComponent(token)}`;
    payload = JSON.stringify({
      from: env.MITTENTE || 'Ripetizioni di Analisi <account@ripetizionidianalisi.com>', to: [r.email],
      ...componiAvvisoLega({ ...r, ...u, a: r.stato === 'attesa' ? pos : r.a }, linkNo, leggiTesti(ar)),
      headers: { 'List-Unsubscribe': `<${linkNo}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    });
    ar.sql.exec('UPDATE leghe_avvisi SET payload = ? WHERE id = ?', payload, r.id);
  }
  // La preferenza può essere cambiata durante la firma del link.
  if (!ar.riga("SELECT 1 AS x FROM leghe_avvisi WHERE id = ? AND stato = 'invio'", r.id)) return;
  try {
    const risposta = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json', 'Idempotency-Key': `lega-sorpasso/${r.id}` },
      body: payload, signal: AbortSignal.timeout(15000),
    });
    if (risposta.ok) {
      const inviato = Date.now();
      ar.sql.exec("UPDATE leghe_avvisi SET stato = 'inviato', inviato = ? WHERE id = ?", inviato, r.id);
      registraInviiEmail(ar.sql, [{ id: `lega-sorpasso/${r.id}`, tipo: 'lega', email: r.email, oggetto: JSON.parse(payload).subject, inviato }]);
    }
    else {
      // Errori permanenti non bloccano gli altri studenti; 409, 429 e 5xx si ritentano.
      if (risposta.status >= 400 && risposta.status < 500 && ![409, 429].includes(risposta.status)) ar.sql.exec("UPDATE leghe_avvisi SET stato = 'errore' WHERE id = ?", r.id);
      console.log('avvisi lega: servizio email', risposta.status);
    }
    await risposta.body?.cancel();
  } catch { console.log('avvisi lega: invio da ritentare'); }
}

export function paginaAvvisiDisattivati(ok, fatto, lingua) {
  const fr = lingua === 'fr', de = lingua === 'de', es = lingua === 'es', en = lingua === 'en', titolo = fr ? 'Notifications de la ligue' : de ? 'Benachrichtigungen zur Liga' : en ? 'League notifications' : es ? 'Avisos de la liga' : 'Avvisi della lega';
  return `<!doctype html><html lang="${fr ? 'fr' : de ? 'de' : en ? 'en' : es ? 'es' : 'it'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${titolo}</title></head><body style="max-width:32rem;margin:12vh auto;padding:20px;font:18px/1.6 Georgia,serif;color:#22302f;background:#faf8f2">
<h1>${titolo}</h1>${fr ? (!ok
  ? '<p>Ce lien n’est pas valide.</p>'
  : fatto
    ? '<p>Tu ne recevras plus d’e-mail si tu perds des places au classement. Tu peux réactiver les notifications sur la page de la ligue.</p>'
    : '<p>Souhaites-tu ne plus recevoir d’e-mail si tu perds des places au classement ?</p><form method="post"><button type="submit">Désactiver les notifications</button></form>')
: de ? (!ok
  ? '<p>Dieser Link ist ungültig.</p>'
  : fatto
    ? '<p>Du erhältst keine E-Mails mehr, wenn du in der Rangliste zurückfällst. Auf der Ligaseite kannst du die Benachrichtigungen wieder aktivieren.</p>'
    : '<p>Möchtest du die E-Mails deaktivieren, die du bei einem Rückfall in der Rangliste erhältst?</p><form method="post"><button type="submit">Benachrichtigungen deaktivieren</button></form>')
: en ? (!ok
  ? '<p>This link is invalid.</p>'
  : fatto
    ? '<p>You will no longer receive emails when you drop in the standings. You can turn them back on from the league page.</p>'
    : '<p>Stop receiving emails when you drop in the standings?</p><form method="post"><button type="submit">Turn off notifications</button></form>')
: es ? (!ok
  ? '<p>Este enlace no es válido.</p>'
  : fatto
    ? '<p>Ya no recibirás correos cuando bajes en la clasificación. Puedes reactivarlos en la página de la liga.</p>'
    : '<p>¿Quieres dejar de recibir correos cuando bajes en la clasificación?</p><form method="post"><button type="submit">Desactivar los avisos</button></form>')
: !ok ? '<p>Il link non è valido.</p>' : fatto ? '<p>Gli avvisi email sui sorpassi sono disattivati. Puoi riattivarli dalla pagina della lega.</p>' : '<p>Vuoi disattivare le email che ti avvisano quando scendi in classifica?</p><form method="post"><button type="submit">Disattiva gli avvisi</button></form>'}<p><a href="${fr ? '/fr/lega' : de ? '/de/lega' : en ? '/en/lega' : es ? '/es/lega' : '/lega'}">${fr ? 'Voir la ligue' : de ? 'Liga ansehen' : en ? 'View the league' : es ? 'Ver la liga' : 'Apri la lega'}</a></p></body></html>`;
}
