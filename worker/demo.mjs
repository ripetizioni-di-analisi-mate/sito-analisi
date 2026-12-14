// Demo di una materia (richiesta di Carmine del 14/12/2026: «invece di attivare una materia gliela facciamo provare per 24h»).
//  - La avvia solo Carmine, dalla scheda dello studente in dashboard (tasto «Demo di 24 ore»).
//  - Le 24 ore partono dal clic in dashboard (scelta di Carmine fra «dal mio clic» e «dal primo ingresso»).
//  - Durante la demo la materia è aperta per intero: il Worker la aggiunge alle materie della sessione.
//  - La demo NON è un acquisto: non è nella tabella `abilitazioni`, quindi sconti, pagamento, email e
//    PDF dei post continuano a trattare lo studente come uno che non ha comprato quella materia.
//  - Alla scadenza la materia torna in anteprima da sola (nessun cron: conta l'ora della richiesta) e,
//    al primo ingresso, lo studente vede una volta l'avviso «Prova terminata» con il tasto per sbloccarla.

export const DURATA_DEMO = 24 * 60 * 60 * 1000;
// Oltre questo tempo dalla scadenza l'avviso «Prova terminata» non ha più senso e non viene mostrato.
const AVVISO_VALIDO = 30 * 24 * 60 * 60 * 1000;

export function creaTabelleDemo(sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS demo (
    email TEXT NOT NULL, materia TEXT NOT NULL, creato TEXT NOT NULL, scade INTEGER NOT NULL,
    avvisato INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (email, materia));`);
}

// Demo di un account al momento della richiesta. `possedute` = materie che l'account ha già per altra via
// (acquisto, attivazione a mano, Premium): per quelle la demo non conta più.
//  → attive: [{ materia, scade }]   finite: [materia] scadute e non ancora segnalate allo studente
export function demoDi(o, email, possedute = [], ora = Date.now()) {
  const righe = o.righe('SELECT materia, scade, avvisato FROM demo WHERE email = ?', email);
  if (!righe.length) return { attive: [], finite: [] };
  const sue = new Set(possedute);
  const attive = [], finite = [];
  for (const r of righe) {
    if (sue.has(r.materia)) continue;
    if (r.scade > ora) attive.push({ materia: r.materia, scade: r.scade });
    else if (!r.avvisato && ora - r.scade < AVVISO_VALIDO) finite.push(r.materia);
  }
  return { attive, finite };
}

// Righe per la dashboard: le demo in corso e quelle scadute negli ultimi 90 giorni.
export const datiDemo = (o, ora = Date.now()) =>
  o.righe('SELECT email, materia, creato, scade FROM demo WHERE scade > ? ORDER BY creato DESC LIMIT 1000', ora - 90 * 86400 * 1000);

export function archivioDemo(o, p, c) {
  const ora = Date.now();
  switch (p) {
    case '/demo-avvia': {
      // { email, materie } → { ok, avviate: [materia], gia: [materia] }; `gia` = materie che lo studente ha già
      const u = o.riga('SELECT email, premium_manuale FROM utenti WHERE email = ? AND hash IS NOT NULL', c.email);
      if (!u) return { errore: 'La demo si può dare solo a chi ha già un account sul sito.' };
      if (u.premium_manuale) return { errore: 'Questo account ha il Premium: le materie sono già tutte aperte.' };
      const sue = new Set(o.materieDi(c.email));
      const avviate = [], gia = [];
      for (const m of c.materie || []) {
        if (sue.has(m)) { gia.push(m); continue; }
        o.sql.exec(`INSERT INTO demo (email, materia, creato, scade, avvisato) VALUES (?, ?, ?, ?, 0)
          ON CONFLICT(email, materia) DO UPDATE SET creato = excluded.creato, scade = excluded.scade, avvisato = 0`,
          c.email, m, new Date(ora).toISOString(), ora + DURATA_DEMO);
        avviate.push(m);
      }
      o.sql.exec('DELETE FROM demo WHERE scade < ?', ora - 180 * 86400 * 1000);
      o.copiaDati = null; // la dashboard deve vedere subito la demo
      if (!avviate.length) return { errore: 'Lo studente ha già queste materie nel suo account.' };
      return { ok: true, avviate, gia, scade: ora + DURATA_DEMO };
    }
    case '/demo-termina':
      // chiusura anticipata dalla dashboard: la materia torna in anteprima subito, senza avviso allo studente
      o.sql.exec('DELETE FROM demo WHERE email = ? AND materia = ?', c.email, c.materia);
      o.copiaDati = null;
      return { ok: true };
    case '/demo-avvisato':
      // lo studente ha visto (o chiuso) l'avviso «Prova terminata»: non compare più
      o.sql.exec('UPDATE demo SET avvisato = 1 WHERE email = ? AND materia = ? AND scade <= ?', c.email, c.materia, ora);
      return { ok: true };
  }
  return null;
}

// ---------- per le pagine ----------
// Materie che l'account possiede davvero: quelle della sessione meno quelle aperte solo in demo.
export function materieProprie(io) {
  if (!io?.demo?.length) return io?.materie || [];
  const prova = new Set(io.demo.map((d) => d.materia));
  return io.materie.filter((m) => !prova.has(m));
}

// Attributi scritti su <html> dal Worker: li legge lo script delle pagine (src/components/DemoMateria.astro).
//  data-demo        {"analisi-2": 1765832400000}                         materia → scadenza (ms)
//  data-demo-m      analisi-2 fisica-1                                   le stesse materie, per le regole CSS
//  data-demo-finite [{"s":"analisi-2","t":"Analisi matematica 2","b":"Analisi 2","p":55}] prove terminate da segnalare
export function attributiDemo(io, materie, prezzi) {
  const a = {};
  if (io?.demo?.length) {
    a['data-demo'] = JSON.stringify(Object.fromEntries(io.demo.map((d) => [d.materia, d.scade])));
    a['data-demo-m'] = io.demo.map((d) => d.materia).join(' ');
  }
  if (io?.demoFinite?.length) {
    const finite = io.demoFinite.map((s) => {
      const m = materie.find((x) => x.slug === s);
      return m ? { s, t: m.titolo, b: m.breve || m.titolo, p: prezzi[s] ?? null } : null;
    }).filter(Boolean);
    if (finite.length) a['data-demo-finite'] = JSON.stringify(finite);
  }
  return a;
}
