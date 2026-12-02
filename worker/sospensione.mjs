// Sospensione di un account dalla dashboard (02/12/2026, richiesta di Carmine: «un'opzione per bannare l'account di qualcuno»).
// Scelte di Carmine: sospensione semplice (lo studente viene scollegato e non entra più, Carmine può riattivarlo;
// acquisti, materie sbloccate e progressi restano salvati) e messaggio chiaro a chi prova a entrare.
//
// Come regge il blocco:
//  - alla sospensione la `versione` dell'utente aumenta e i dispositivi vengono tolti: le sessioni aperte,
//    le schermate di gestione dei dispositivi e i link per reimpostare la password smettono di valere;
//  - finché `utenti.sospeso` è valorizzato, il Worker rifiuta l'accesso con la password, la registrazione
//    di un dispositivo e la verifica della sessione (worker/index.mjs: `/utente`, `/dispositivo-registra`, `/sessione`).

const LINGUE = ['it', 'en', 'fr', 'es', 'de'];
const TESTI = {
  it: { errore: 'Questo account è stato sospeso. Per informazioni scrivi a Carmine.', etichetta: 'Contatti' },
  en: { errore: 'This account has been suspended. For information, write to Carmine.', etichetta: 'Contact' },
  fr: { errore: 'Ce compte a été suspendu. Pour en savoir plus, écris à Carmine.', etichetta: 'Contact' },
  es: { errore: 'Esta cuenta ha sido suspendida. Para más información, escribe a Carmine.', etichetta: 'Contacto' },
  de: { errore: 'Dieses Konto wurde gesperrt. Für weitere Informationen schreib an Carmine.', etichetta: 'Kontakt' },
};

// Corpo della risposta per chi prova a entrare con un account sospeso: frase, segnale `sospeso` e link ai Contatti.
export function messaggioSospeso(lingua) {
  const l = LINGUE.includes(lingua) ? lingua : 'it';
  return { errore: TESTI[l].errore, sospeso: true, contatti: (l === 'it' ? '' : '/' + l) + '/contatti', etichetta: TESTI[l].etichetta };
}

export function creaColonneSospensione(sql) {
  // data della sospensione (testo ISO) e motivo scritto da Carmine, facoltativo: lo vede solo lui in dashboard
  try { sql.exec('ALTER TABLE utenti ADD COLUMN sospeso TEXT'); } catch { /* già presente */ }
  try { sql.exec('ALTER TABLE utenti ADD COLUMN sospeso_motivo TEXT'); } catch { /* già presente */ }
}

export const pulisciMotivo = (m) => (typeof m === 'string'
  ? m.replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200) || null
  : null);

// c = { email, attivo: true per sospendere / false per riattivare, motivo? }
export function sospendiAccount(ar, c, ora = new Date().toISOString()) {
  if (typeof c?.attivo !== 'boolean' || typeof c.email !== 'string') return { errore: 'Comando non valido.' };
  const u = ar.riga('SELECT sospeso FROM utenti WHERE email = ? AND hash IS NOT NULL', c.email);
  if (!u) return { errore: 'Account studente non trovato.' };
  if (c.attivo) {
    if (u.sospeso) ar.sql.exec('UPDATE utenti SET sospeso_motivo = COALESCE(?, sospeso_motivo) WHERE email = ?', pulisciMotivo(c.motivo), c.email);
    else ar.sql.exec('UPDATE utenti SET sospeso = ?, sospeso_motivo = ?, versione = versione + 1 WHERE email = ?', ora, pulisciMotivo(c.motivo), c.email);
    ar.sql.exec('DELETE FROM dispositivi WHERE email = ?', c.email);
    ar.sql.exec('DELETE FROM gestioni_dispositivi WHERE email = ?', c.email);
    ar.sql.exec('DELETE FROM promemoria_coda WHERE email = ?', c.email);
  } else {
    ar.sql.exec('UPDATE utenti SET sospeso = NULL, sospeso_motivo = NULL WHERE email = ?', c.email);
  }
  ar.copiaDati = null; // la dashboard deve vedere subito il cambiamento
  const r = ar.riga('SELECT sospeso, sospeso_motivo FROM utenti WHERE email = ?', c.email);
  return { ok: true, sospeso: r.sospeso || null, motivo: r.sospeso_motivo || null };
}
