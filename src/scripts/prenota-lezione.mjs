import { erroreLezioneFr } from './testi-lezione-fr.mjs';
// Riquadro «Prenota una lezione» della pagina Account (22/12/2026, richiesta di Carmine): lo studente con un corso individuale
// sceglie da solo giorno e ora, senza pagare; disdice da qui fino all'inizio. Al computer la scelta è una tabella della settimana
// (richiesta di Carmine dello stesso giorno), al telefono giorni a pillole e ore del giorno scelto. Dati da /api/aula/orario (worker/aula-orario-api.mjs).
// In prova lo vedono solo gli account GM: per tutti gli altri l'API risponde «non attivo» e il riquadro resta nascosto.
// Proposta di spostamento (25/12/2026, richiesta di Carmine): quando Carmine sposta una lezione dal pannello, in cima al riquadro
// compare la proposta con «Conferma» e «Rifiuta» (/api/aula/orario/proposta). Se lo studente rifiuta, la lezione torna nell'ora di prima.
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const es = typeof document !== 'undefined' && document.documentElement?.lang === 'es';
const de = typeof document !== 'undefined' && document.documentElement?.lang === 'de', fr = typeof document !== 'undefined' && document.documentElement?.lang === 'fr';
const en = typeof document !== 'undefined' && document.documentElement?.lang === 'en';
const testo = (it, spagnolo, inglese, tedesco, francese) => fr ? francese : de ? tedesco : en ? inglese : es ? spagnolo : it;
const BREVI = fr ? ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."] : de ? ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'] : en ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : es ? ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] : ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
const GIORNI = fr ? ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"] : de ? ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'] : en ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : es ? ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'] : ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI = fr ? ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"] : de ? ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'] : en ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] : es ? ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'] : ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const festivitaFr = {
  Capodanno: 'Jour de l’an', Epifania: 'Épiphanie', Liberazione: 'Fête de la Libération', 'Festa del lavoro': 'Fête du Travail',
  'Festa della Repubblica': 'Fête de la République italienne', Ferragosto: 'Assomption', 'San Francesco': 'Saint François d’Assise',
  Ognissanti: 'Toussaint', Immacolata: 'Immaculée Conception', Natale: 'Noël', 'Santo Stefano': 'Saint-Étienne',
  Pasqua: 'Pâques', 'Lunedì dell’Angelo': 'Lundi de Pâques',
};
const festivitaDe = {
  Capodanno: 'Neujahr', Epifania: 'Heilige Drei Könige', Liberazione: 'Tag der Befreiung', 'Festa del lavoro': 'Tag der Arbeit',
  'Festa della Repubblica': 'Tag der Italienischen Republik', Ferragosto: 'Mariä Himmelfahrt', 'San Francesco': 'Franz von Assisi',
  Ognissanti: 'Allerheiligen', Immacolata: 'Mariä Empfängnis', Natale: 'Weihnachten', 'Santo Stefano': 'Zweiter Weihnachtstag',
  Pasqua: 'Ostern', 'Lunedì dell’Angelo': 'Ostermontag',
};
const erroriDe = {
  accesso: 'Melde dich erneut an.',
  'Scegli un’ora.': 'Wähle eine Uhrzeit aus.',
  'Quest’ora non è più libera. Scegline un’altra.': 'Der Termin ist nicht mehr frei. Wähle einen anderen Termin aus.',
  'Fino al primo pagamento puoi avere una sola lezione prenotata alla volta.': 'Bis zur ersten Zahlung kannst du jeweils nur einen Termin buchen.',
  'Quest’ora è già passata.': 'Der Termin ist bereits vorbei.',
  'Hai già molte lezioni prenotate: prima di prenotarne altre scrivi a Carmine.': 'Du hast schon mehrere Termine gebucht. Schreib Carmine, bevor du weitere buchst.',
  'La prenotazione delle lezioni non è attiva per il tuo account.': 'Dein Konto ist für Unterrichtsbuchungen nicht freigeschaltet.',
  'La proposta non c’è più.': 'Der vorgeschlagene Termin ist nicht mehr verfügbar.',
  'La lezione è già cominciata: non si può più disdire.': 'Der Unterricht hat bereits begonnen und kann nicht mehr storniert werden.',
  'Prenotazione non trovata.': 'Buchung nicht gefunden.',
};
const festivitaEn = {
  Capodanno: 'New Year’s Day', Epifania: 'Epiphany', Liberazione: 'Liberation Day', 'Festa del lavoro': 'Labour Day',
  'Festa della Repubblica': 'Italian Republic Day', Ferragosto: 'Assumption Day', 'San Francesco': 'St Francis',
  Ognissanti: 'All Saints’ Day', Immacolata: 'Immaculate Conception', Natale: 'Christmas Day', 'Santo Stefano': 'St Stephen’s Day',
  Pasqua: 'Easter', 'Lunedì dell’Angelo': 'Easter Monday',
};
const erroriEn = {
  accesso: 'Please sign in again.',
  'Scegli un’ora.': 'Choose a time.',
  'Quest’ora non è più libera. Scegline un’altra.': 'This time is no longer available. Choose another slot.',
  'Fino al primo pagamento puoi avere una sola lezione prenotata alla volta.': 'Until your first payment you may have only one booking at a time.',
  'Quest’ora è già passata.': 'That slot has already passed.',
  'Hai già molte lezioni prenotate: prima di prenotarne altre scrivi a Carmine.': 'You have several bookings already. Contact Carmine before booking more lessons.',
  'La prenotazione delle lezioni non è attiva per il tuo account.': 'Your account is not enabled for booking lessons.',
  'La proposta non c’è più.': 'The proposed change is no longer available.',
  'La lezione è già cominciata: non si può più disdire.': 'The lesson has already started and cannot be cancelled.',
  'Prenotazione non trovata.': 'Booking not found.',
};
const festivitaEs = {
  Capodanno: 'Año Nuevo', Epifania: 'Reyes', Liberazione: 'Día de la Liberación', 'Festa del lavoro': 'Día del Trabajo',
  'Festa della Repubblica': 'Día de la República Italiana', Ferragosto: 'Asunción', 'San Francesco': 'San Francisco',
  Ognissanti: 'Todos los Santos', Immacolata: 'Inmaculada', Natale: 'Navidad', 'Santo Stefano': 'San Esteban',
  Pasqua: 'Pascua', 'Lunedì dell’Angelo': 'Lunes de Pascua',
};
const erroriEs = {
  accesso: 'Vuelve a iniciar sesión.',
  'Scegli un’ora.': 'Elige una hora.',
  'Quest’ora non è più libera. Scegline un’altra.': 'Esta hora ya no está disponible. Elige otra.',
  'Fino al primo pagamento puoi avere una sola lezione prenotata alla volta.': 'Hasta el primer pago solo puedes tener una clase reservada a la vez.',
  'Quest’ora è già passata.': 'Esta hora ya ha pasado.',
  'Hai già molte lezioni prenotate: prima di prenotarne altre scrivi a Carmine.': 'Ya tienes muchas clases reservadas. Escribe a Carmine antes de reservar más.',
  'La prenotazione delle lezioni non è attiva per il tuo account.': 'Tu cuenta no tiene activa la reserva de clases.',
  'La proposta non c’è più.': 'La propuesta de cambio ya no está disponible.',
  'La lezione è già cominciata: non si può più disdire.': 'La clase ya ha empezado y no se puede cancelar.',
  'Prenotazione non trovata.': 'No se encontró la reserva.',
};
const giornoSett = (g) => new Date(g + 'T12:00:00Z').getUTCDay();
const giornoLungo = (g) => `${GIORNI[giornoSett(g)]} ${+g.slice(8)}${de ? '. ' : es ? ' de ' : ' '}${MESI[+g.slice(5, 7) - 1]}`;
const due = (n) => String(n).padStart(2, '0');
const fascia = (k) => `${k.slice(11)}:00-${due(+k.slice(11) + 1)}:00`;
const giornoPiu = (g, n) => new Date(Date.parse(g + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const lunediDi = (g) => giornoPiu(g, -((giornoSett(g) + 6) % 7));
const mese = (g) => MESI[+g.slice(5, 7) - 1];
// «22 – 27 dicembre», «28 dicembre – 2 gennaio»
const titoloSett = (a, b) => fr ? new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' }).formatRange(new Date(a + 'T12:00:00Z'), new Date(b + 'T12:00:00Z')) : de
  ? new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', timeZone: 'UTC' }).formatRange(new Date(a + 'T12:00:00Z'), new Date(b + 'T12:00:00Z'))
  : (a.slice(0, 7) === b.slice(0, 7) ? `${+a.slice(8)} – ${+b.slice(8)} ${mese(b)}` : `${+a.slice(8)} ${mese(a)} – ${+b.slice(8)} ${mese(b)}`);

async function chiama(percorso, corpo) {
  const r = await fetch(percorso, corpo ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) } : { headers: { accept: 'application/json' } });
  const d = await r.json().catch(() => ({}));
  if (fr && (!r.ok || d.errore)) d.errore = erroreLezioneFr(d.errore);
  if (de && (!r.ok || d.errore)) d.errore = erroriDe[d.errore] || 'Anfrage fehlgeschlagen. Bitte versuche es später erneut.';
  if (en && (!r.ok || d.errore)) d.errore = erroriEn[d.errore] || 'Unable to complete the request. Please try again shortly.';
  if (es && (!r.ok || d.errore)) d.errore = erroriEs[d.errore] || 'No se pudo completar la solicitud. Inténtalo de nuevo en unos minutos.';
  else if (!r.ok && !d.errore) d.errore = 'Il sito non risponde. Riprova tra poco.';
  return d;
}

export async function riquadroPrenota(el) {
  let d = await chiama('/api/aula/orario');
  if (!d.attivo) return;
  // giorno = giorno aperto, scelta = ora da confermare, disdetta = prenotazione di cui si sta chiedendo conferma
  // sett = settimana mostrata nella tabella del computer (0 = quella in corso)
  // rifiuto = proposta di cui si sta chiedendo conferma del rifiuto (solo quando rifiutare annulla la lezione)
  const S = { giorno: '', scelta: '', corso: '', disdetta: '', avviso: '', errore: '', attesa: false, sett: null, rifiuto: '' };
  const quando = (k) => `${giornoLungo(k.slice(0, 10))}, ${fascia(k)}`;

  // Settimana mostrata, comune a computer e telefono (27/12/2026: l'orario arriva a un anno, perciò anche al telefono si va per settimane).
  function settimana(mie) {
    const oggi = (d.adesso || new Date().toISOString()).slice(0, 10), primo = lunediDi(oggi);
    const quante = Math.max(1, Number(d.regole?.settimane) || 1);
    const liberi = new Set(d.liberi), prenotate = new Map(mie.map((m) => [m.k, m]));
    // ore di prima delle lezioni spostate da Carmine: restano dello studente finché non risponde
    const diPrima = new Set(mie.filter((m) => m.prima && !m.annulla).map((m) => m.prima));
    const piene = [...liberi, ...prenotate.keys(), ...diPrima];
    if (S.sett == null) { // si apre sulla prima settimana in cui c'è qualcosa da vedere
      const i = Math.min(...piene.map((k) => Math.round((Date.parse(lunediDi(k.slice(0, 10))) - Date.parse(primo)) / (7 * 864e5))));
      S.sett = Number.isFinite(i) ? i : 0;
    }
    S.sett = Math.max(0, Math.min(quante - 1, S.sett));
    return { oggi, quante, liberi, prenotate, diPrima, piene, lun: giornoPiu(primo, 7 * S.sett) };
  }
  const barraSett = (a, b, quante) => `<div class="pl-sett"><button type="button" data-pl-sett="-1" aria-label="${testo('Settimana precedente', 'Semana anterior', "Previous week", "Vorherige Woche", "Semaine précédente")}"${S.sett <= 0 ? ' disabled' : ''}>‹</button>
        <b>${esc(titoloSett(a, b))}</b>
        <button type="button" data-pl-sett="1" aria-label="${testo('Settimana successiva', 'Semana siguiente', "Next week", "Nächste Woche", "Semaine suivante")}"${S.sett >= quante - 1 ? ' disabled' : ''}>›</button></div>`;
  // Al computer: tabella della settimana, giorni in colonna e ore in riga, come l'orario che vede Carmine nell'Aula.
  // Un'ora libera è un tasto; le ore prese da altri, tolte o passate restano caselle vuote.
  function tabella(mie, { oggi, quante, liberi, prenotate, diPrima, piene, lun }) {
    const sett = new Set([...(d.giorni?.length ? d.giorni : [1, 2, 3, 4, 5, 6]), ...piene.map((k) => giornoSett(k.slice(0, 10)))]);
    const giorni = [0, 1, 2, 3, 4, 5, 6].map((i) => giornoPiu(lun, i)).filter((g) => sett.has(giornoSett(g)));
    const ore = [...new Set([...(d.ore || []), ...piene.map((k) => +k.slice(11))])].sort((x, y) => x - y);
    const casella = (g, h) => {
      const k = `${g}T${due(h)}`, quando = `${giornoLungo(g)}, ${fascia(k)}`;
      if (prenotate.has(k)) return prenotate.get(k).prima ? `<td><span class="pl-t-prop" title="${esc(quando)}, ${testo('proposta da Carmine', 'propuesta de Carmine', "proposed by Carmine", "von Carmine vorgeschlagen", "proposée par Carmine")}">${testo('Proposta', 'Propuesta', "Proposed", "Vorgeschlagen", "Proposée")}</span></td>`
        : `<td><span class="pl-t-mia" title="${esc(quando)}">${testo('Prenotata', 'Reservada', "Booked", "Gebucht", "Réservée")}</span></td>`;
      if (diPrima.has(k)) return `<td><span class="pl-t-mia" title="${esc(quando)}">${testo('Prenotata', 'Reservada', "Booked", "Gebucht", "Réservée")}</span></td>`;
      if (liberi.has(k)) return `<td><button type="button" data-pl-ora="${k}" aria-pressed="${k === S.scelta}" aria-label="${esc(quando)}, ${testo('libera', 'libre', "available", "verfügbar", "disponible")}">${k === S.scelta ? testo('Scelta', 'Elegida', "Selected", "Ausgewählt", "Sélectionné") : testo('Libera', 'Libre', "Available", "Verfügbar", "Disponible")}</button></td>`;
      return '<td><span class="pl-t-no"></span></td>';
    };
    return `${barraSett(giorni[0] || lun, giorni.at(-1) || giornoPiu(lun, 6), quante)}
      <table class="pl-tab"><caption>${testo('Ore della settimana', 'Horario de la semana del', "Schedule for the week of", "Stundenplan für die Woche ab", "Horaires de la semaine du")} ${esc(titoloSett(giorni[0] || lun, giorni.at(-1) || giornoPiu(lun, 6)))}</caption>
        <thead><tr><td></td>${giorni.map((g) => `<th scope="col"${d.feste?.[g] ? ' class="festa"' : g === oggi ? ' class="oggi"' : ''}>${BREVI[giornoSett(g)]}<b>${+g.slice(8)}</b>${d.feste?.[g] ? `<small>${esc(fr ? festivitaFr[d.feste[g]] || d.feste[g] : de ? festivitaDe[d.feste[g]] || d.feste[g] : en ? festivitaEn[d.feste[g]] || d.feste[g] : es ? festivitaEs[d.feste[g]] || d.feste[g] : d.feste[g])}</small>` : ''}</th>`).join('')}</tr></thead>
        <tbody>${ore.map((h, i) => `<tr${i && h - ore[i - 1] > 1 ? ' class="stacco"' : ''}><th scope="row">${h}:00</th>${giorni.map((g) => casella(g, h)).join('')}</tr>`).join('')}</tbody></table>
      <p class="pl-legenda"><span class="l-lib">${testo('Libera', 'Libre', "Available", "Verfügbar", "Disponible")}</span><span class="l-mia">${testo('Prenotata da te', 'Reservada por ti', "Booked by you", "Von dir gebucht", "Réservée par toi")}</span>${mie.some((m) => m.prima) ? `<span class="l-prop">${testo('Proposta da Carmine', 'Propuesta de Carmine', "Proposed by Carmine", "Von Carmine vorgeschlagen", "Proposée par Carmine")}</span>` : ''}<span class="l-no">${testo('Non disponibile', 'No disponible', "Unavailable", "Nicht verfügbar", "Indisponible")}</span></p>`;
  }

  function disegna() {
    const mie = d.mie || [], st = settimana(mie), fineSett = giornoPiu(st.lun, 6);
    const giorni = [...new Set(d.liberi.map((k) => k.slice(0, 10)))].filter((g) => g >= st.lun && g <= fineSett); // della settimana mostrata
    if (!giorni.includes(S.giorno)) S.giorno = giorni[0] || '';
    const ore = d.liberi.filter((k) => k.startsWith(S.giorno));
    el.hidden = false;
    el.innerHTML = `<section class="cdv-riquadro pl">
      <div class="cdv-testa"><span class="cdv-su">${testo('Prenota una lezione', 'Reserva una clase', "Book a lesson", "Unterricht buchen", "Réserver un cours")}</span>${d.prova ? `<span class="cdv-stato giallo">${testo('In prova · account GM', 'En pruebas · cuenta GM', "Testing · GM account", "Test · GM-Konto", "En test · Compte GM")}</span>` : ''}</div>
      ${S.avviso ? `<p class="pl-ok" role="status">${esc(S.avviso)}</p>` : ''}
      ${mie.filter((m) => m.prima).map((m) => `<div class="pl-prop" role="group" aria-label="${testo('Proposta di spostamento', 'Propuesta de cambio de horario', "Proposed schedule change", "Vorschlag für eine Terminänderung", "Changement d’horaire proposé")}">
        <p class="pl-prop-t">${testo('Carmine propone di spostare la lezione', 'Carmine propone cambiar el horario de la clase', "Carmine suggests rescheduling your lesson", "Carmine möchte deinen Unterricht verschieben", "Carmine te propose de déplacer ta leçon")}${m.materia ? testo(' di ', ' de ', " of ", " vom ", " sur ") + esc(m.materia) : ''}</p>
        <div class="pl-prop-ore"><p><small>${testo('Ora di prima', 'Horario anterior', "Previous time", "Bisheriger Termin", "Ancien horaire")}</small><b>${esc(giornoLungo(m.prima.slice(0, 10)))}</b><span>${fascia(m.prima)}</span></p>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <p class="nuova"><small>${testo('Nuova ora', 'Nuevo horario', "New time", "Neuer Termin", "Nouvel horaire")}</small><b>${esc(giornoLungo(m.k.slice(0, 10)))}</b><span>${fascia(m.k)}</span></p></div>
        <p class="pl-prop-n">${m.annulla ? testo('L’ora di prima è già passata. Se rifiuti, la lezione viene annullata.', 'La hora original ya ha pasado. Si rechazas el cambio, se cancelará la clase.', "The original slot has passed. Declining the change will cancel the lesson.", "Der ursprüngliche Termin liegt in der Vergangenheit. Wenn du ablehnst, entfällt die Unterrichtsstunde.", "Le créneau initial est déjà passé. Si tu refuses le changement, la leçon sera annulée.") : testo('Se rifiuti, la lezione resta nell’ora di prima.', 'Si rechazas el cambio, se mantiene el horario anterior.', "If you decline, the original time will be kept.", "Wenn du ablehnst, bleibt der ursprüngliche Termin bestehen.", "Si tu refuses, l’horaire initial sera maintenu.")}</p>
        <div class="pl-prop-tasti"><button type="button" class="ok" data-pl-prop="${esc(m.id)}" data-si="1"${S.attesa ? ' disabled' : ''}>${testo('Conferma', 'Confirmar', "Confirm", "Bestätigen", "Confirmer")}</button>
          <button type="button" data-pl-prop="${esc(m.id)}" data-si="0"${S.rifiuto === m.id ? ' class="si"' : ''}${S.attesa ? ' disabled' : ''}>${S.rifiuto === m.id ? testo('Confermi il rifiuto?', '¿Confirmas que lo rechazas?', "Are you sure you want to decline?", "Wirklich ablehnen?", "Veux-tu vraiment refuser ?") : testo('Rifiuta', 'Rechazar', "Decline", "Ablehnen", "Refuser")}</button></div>
      </div>`).join('')}
      ${mie.length ? `<h3 class="cdv-sez">${testo('Lezioni prenotate', 'Clases reservadas', "Booked lessons", "Gebuchte Stunden", "Leçons réservées")} <span>${mie.length}</span></h3><ul class="pl-mie">${mie.map((m) => `<li><span><b>${esc(giornoLungo(m.k.slice(0, 10)))}</b>, ${fascia(m.k)}${m.materia ? ' · ' + esc(m.materia) : ''}${m.prima ? ` · <i class="pl-attesa">${testo('da confermare', 'por confirmar', "pending confirmation", "Bestätigung ausstehend", "en attente de confirmation")}</i>` : ''}</span>
        ${m.disdici ? `<button type="button" data-pl-disdici="${esc(m.id)}"${S.disdetta === m.id ? ' class="si"' : ''}>${S.disdetta === m.id ? testo('Confermi la disdetta?', '¿Cancelar la clase?', "Cancel the lesson?", "Unterrichtsstunde stornieren?", "Annuler la leçon ?") : testo('Disdici', 'Cancelar', "Cancel", "Stornieren", "Annuler")}</button>` : `<small>${testo('in corso', 'en curso', "in progress", "läuft gerade", "en cours")}</small>`}</li>`).join('')}</ul>` : ''}
      ${d.limite ? `<p class="cdv-nota">${testo('Fino al primo pagamento puoi avere una sola lezione prenotata alla volta. Per cambiare ora disdici quella che hai e prenotane un’altra. Un’ora prenotata e non disdetta conta come lezione svolta.', 'Hasta el primer pago solo puedes tener una clase reservada a la vez. Para cambiar la hora, cancela la que tienes y reserva otra. Si no cancelas la reserva, la clase cuenta como impartida.', "Until your first payment you may have only one booking at a time. To change it, cancel the existing booking and choose a new slot. If you don’t cancel, the lesson will count as taught.", "Bis zur ersten Zahlung kannst du jeweils nur einen Termin buchen. Um ihn zu ändern, storniere den bisherigen Termin und wähle einen neuen aus. Nicht stornierte Termine gelten als gehaltene Unterrichtsstunden.", "Jusqu’à ton premier paiement, tu ne peux avoir qu’une seule réservation à la fois. Pour modifier l’horaire, annule ta réservation et choisis un nouveau créneau. Sans annulation, la leçon sera comptabilisée comme effectuée.")}</p>` : `
      <h3 class="cdv-sez">${testo('Scegli giorno e ora', 'Elige el día y la hora', "Choose a date and time", "Termin auswählen", "Choisis une date et une heure")}</h3>
      <p class="pl-avviso" role="note"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3.5 2.6 20h18.8L12 3.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 10v4.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.1" fill="currentColor"/></svg><span>${testo('La prenotazione è senza pagamento. Se hai un imprevisto puoi disdire da qui fino all’inizio della lezione.', 'No tienes que pagar al reservar. Si te surge un imprevisto, puedes cancelar la reserva aquí antes de que empiece la clase.', "You don’t need to pay when booking. If something comes up, you can cancel here before the lesson starts.", "Bei der Buchung musst du nichts bezahlen. Wenn etwas dazwischenkommt, kannst du hier bis zum Unterrichtsbeginn stornieren.", "Tu n’as rien à payer au moment de la réservation. En cas d’empêchement, tu peux annuler ici avant le début de la leçon.")} <b>${testo('Un’ora prenotata e non disdetta conta come lezione svolta.', 'Si no cancelas la reserva, la clase cuenta como impartida.', "If you don’t cancel, the lesson will count as taught.", "Nicht stornierte Termine gelten als gehaltene Unterrichtsstunden.", "Sans annulation, la leçon sera comptabilisée comme effectuée.")}</b></span></p>
      ${d.liberi.length ? `<div class="pl-pc">${tabella(mie, st)}</div>
      <div class="pl-tel">${barraSett(st.lun, giornoPiu(st.lun, 5), st.quante)}${giorni.length ? `<div class="pl-giorni" role="group" aria-label="${testo('Giorno', 'Día', "Day", "Tag", "Jour")}">${giorni.map((g) => `<button type="button" data-pl-giorno="${g}" aria-pressed="${g === S.giorno}"><small>${BREVI[giornoSett(g)]}</small><b>${+g.slice(8)}</b><small>${MESI[+g.slice(5, 7) - 1].slice(0, 3)}</small></button>`).join('')}</div>
      <p class="pl-giorno-t">${testo('Ore libere di', 'Horas disponibles para el', "Available times for", "Freie Termine für", "Créneaux disponibles le")} ${esc(giornoLungo(S.giorno))}</p>
      <div class="pl-ore" role="group" aria-label="${testo('Ora', 'Hora', "Time", "Uhrzeit", "Heure")}">${ore.map((k) => `<button type="button" data-pl-ora="${k}" aria-pressed="${k === S.scelta}">${k.slice(11)}:00</button>`).join('')}</div>` : `<p class="cdv-nota">${testo('In questa settimana non ci sono ore libere.', 'No hay horas disponibles esta semana.', "No available times this week.", "Diese Woche gibt es keine freien Termine.", "Aucun créneau disponible cette semaine.")}</p>`}</div>`
    : `<p class="cdv-nota">${testo('In queste settimane non ci sono ore libere.', 'No hay horas disponibles estas semanas.', "No available times in these weeks.", "In diesen Wochen gibt es keine freien Termine.", "Aucun créneau disponible pendant ces semaines.")}</p>`}`}
      ${S.scelta ? `<div class="cdv-conferma"><p>${testo('Lezione di', 'Clase del', "Lesson on", "Unterricht am", "Leçon du")} <b>${esc(giornoLungo(S.scelta.slice(0, 10)))}, ${fascia(S.scelta)}</b>.</p>
        ${d.corsi.length > 1 ? `<p><label>${testo('Corso', 'Curso', "Course", "Kurs", "Cours")} <select data-pl-corso>${d.corsi.map((c) => `<option value="${esc(c.id)}"${c.id === S.corso ? ' selected' : ''}>${esc(c.materia || c.nome)}</option>`).join('')}</select></label></p>` : ''}
        <div><button type="button" class="ok" data-pl-conferma${S.attesa ? ' disabled' : ''}>${testo('Prenota', 'Reservar', "Book", "Buchen", "Réserver")}</button><button type="button" data-pl-annulla>${testo('Annulla', 'Cancelar', "Cancel", "Abbrechen", "Annuler")}</button></div></div>` : ''}
      ${S.errore ? `<p class="pl-err" role="alert">${esc(S.errore)}</p>` : ''}
    </section>`;
  }
  async function ricarica() {
    const n = await chiama('/api/aula/orario');
    if (n.attivo) d = n;
  }

  el.addEventListener('change', (e) => { if (e.target.matches('[data-pl-corso]')) S.corso = e.target.value; });
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b || S.attesa) return;
    if (b.dataset.plSett) { S.sett += Number(b.dataset.plSett); return disegna(); }
    if (b.dataset.plGiorno) { S.giorno = b.dataset.plGiorno; S.scelta = ''; S.errore = ''; return disegna(); }
    if (b.dataset.plOra) { S.scelta = b.dataset.plOra; S.errore = ''; S.avviso = ''; S.disdetta = ''; return disegna(); }
    if ('plAnnulla' in b.dataset) { S.scelta = ''; return disegna(); }
    if ('plConferma' in b.dataset) {
      S.attesa = true; disegna();
      const r = await chiama('/api/aula/orario/prenota', { k: S.scelta, corso: S.corso, ...(fr ? { lingua: 'fr' } : {}) });
      S.attesa = false;
      if (r.errore) S.errore = r.errore;
      else { S.avviso = `${testo('Lezione prenotata per', 'Clase reservada para el', "Lesson booked for", "Unterricht gebucht für", "Leçon réservée pour le")} ${giornoLungo(S.scelta.slice(0, 10))}, ${fascia(S.scelta)}.`; S.errore = ''; }
      S.scelta = '';
      await ricarica();
      return disegna();
    }
    if (b.dataset.plProp) { // risposta alla proposta di spostamento
      const id = b.dataset.plProp, accetta = b.dataset.si === '1', m = (d.mie || []).find((x) => x.id === id);
      if (!m) return;
      // rifiutare annulla la lezione solo se l'ora di prima è già passata: in quel caso il primo tocco chiede conferma
      if (!accetta && m.annulla && S.rifiuto !== id) { S.rifiuto = id; S.avviso = ''; return disegna(); }
      S.attesa = true; disegna();
      const r = await chiama('/api/aula/orario/proposta', { id, accetta });
      S.attesa = false; S.rifiuto = '';
      S.errore = r.errore || '';
      S.avviso = r.errore ? '' : r.esito === 'accettata' ? `${testo('Spostamento confermato: la lezione è', 'Cambio confirmado. La clase será el', "Change confirmed. The lesson will take place on", "Änderung bestätigt. Der Unterricht findet statt am", "Changement confirmé. La leçon aura lieu le")} ${quando(r.k)}.`
        : r.esito === 'annullata' ? testo('Proposta rifiutata: la lezione è annullata.', 'Has rechazado el cambio. La clase se ha cancelado.', "You declined the change. The lesson has been cancelled.", "Du hast die Änderung abgelehnt. Die Stunde wurde storniert.", "Tu as refusé le changement. La leçon a été annulée.") : `${testo('Proposta rifiutata: la lezione resta', 'Has rechazado el cambio. La clase se mantiene el', "You declined the change. The original booking remains on", "Du hast die Änderung abgelehnt. Es bleibt beim Termin am", "Tu as refusé le changement. La réservation initiale est maintenue pour le")} ${quando(r.k)}.`;
      await ricarica();
      return disegna();
    }
    if (b.dataset.plDisdici) {
      const id = b.dataset.plDisdici;
      if (S.disdetta !== id) { S.disdetta = id; S.avviso = ''; return disegna(); } // il primo tocco chiede conferma
      S.attesa = true;
      const r = await chiama('/api/aula/orario/disdici', { id });
      S.attesa = false; S.disdetta = '';
      S.errore = r.errore || '';
      S.avviso = r.errore ? '' : testo('Lezione disdetta: l’ora è di nuovo libera.', 'Clase cancelada. La hora vuelve a estar disponible.', "Lesson cancelled. This time is available again.", "Unterricht storniert. Der Termin ist wieder frei.", "Leçon annulée. Ce créneau est à nouveau disponible.");
      await ricarica();
      return disegna();
    }
  });
  disegna();
  if (location.hash === '#prenota-lezione') el.scrollIntoView();
}
