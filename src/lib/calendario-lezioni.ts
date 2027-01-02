// Calendario degli orari liberi per le lezioni individuali (pagine /prenota e /prenota/gestisci).
// Una settimana alla volta, dal lunedì al sabato, con i soli giorni prenotabili.
export type Orario = { inizio: number; giorno: string; ora: string };

const GIORNI = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
const GIORNI_LUNGHI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const MESI_BREVI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];

const tedesco = () => typeof document !== 'undefined' && document.documentElement.lang === 'de', francese = () => typeof document !== 'undefined' && document.documentElement.lang === 'fr';
const inglese = () => typeof document !== 'undefined' && document.documentElement.lang === 'en';
const GIORNI_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MESI_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const GIORNI_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MESI_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const data = (g: string) => new Date(g + 'T12:00:00Z');
const chiave = (d: Date) => d.toISOString().slice(0, 10);
const lunedi = (g: string) => { const d = data(g); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return chiave(d); };
const piu = (g: string, n: number) => { const d = data(g); d.setUTCDate(d.getUTCDate() + n); return chiave(d); };

export function descriviOrario(o: Orario, es = false) {
  const d = data(o.giorno);
  const [h] = o.ora.split(':').map(Number);
  if (francese()) {
    const giorno = d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    return `${giorno}, de ${o.ora} à ${String(h + 1).padStart(2, '0')}:00 (heure italienne)`;
  }
  if (tedesco()) {
    const giorno = d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    return `${giorno}, ${o.ora}–${String(h + 1).padStart(2, '0')}:00 Uhr (Ortszeit Italien)`;
  }
  if (inglese()) {
    const giorno = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    return `${giorno}, ${o.ora}–${String(h + 1).padStart(2, '0')}:00 (Italian time)`;
  }
  if (es) {
    const giorno = d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    return `${giorno}, de ${o.ora} a ${String(h + 1).padStart(2, '0')}:00 (hora de Italia)`;
  }
  return `${GIORNI_LUNGHI[d.getUTCDay()]} ${d.getUTCDate()} ${MESI[d.getUTCMonth()]}, ore ${o.ora}-${String(h + 1).padStart(2, '0')}:00`;
}
function etichettaSettimana(lun: string, es: boolean) {
  const a = data(lun), b = data(piu(lun, 5));
  if (inglese() || tedesco() || francese()) return new Intl.DateTimeFormat(francese() ? 'fr-FR' : tedesco() ? 'de-DE' : 'en-GB', {day: 'numeric', month: 'long', timeZone: 'UTC'}).formatRange(a, b);
  if (es) return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()}–${b.getUTCDate()} de ${MESI_ES[b.getUTCMonth()]}`
    : `${a.getUTCDate()} de ${MESI_ES[a.getUTCMonth()]} – ${b.getUTCDate()} de ${MESI_ES[b.getUTCMonth()]}`;
  return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()}-${b.getUTCDate()} ${MESI[b.getUTCMonth()]}`
    : `${a.getUTCDate()} ${MESI[a.getUTCMonth()]} - ${b.getUTCDate()} ${MESI[b.getUTCMonth()]}`;
}

// iniziale = inizio di un orario da mostrare già scelto (arrivo dal riquadro delle lezioni in home): se è ancora libero
// il calendario si apre sulla sua settimana.
export function calendario(radice: HTMLElement, orari: Orario[], quandoScelto: (o: Orario) => void, es = false, iniziale: number | null = null) {
  const en = inglese(), de = tedesco(), fr = francese();
  const perGiorno = new Map<string, Orario[]>();
  for (const o of orari) perGiorno.set(o.giorno, [...(perGiorno.get(o.giorno) ?? []), o]);
  const settimane = [...new Set(orari.map((o) => lunedi(o.giorno)))].sort();
  let indice = 0;
  let scelto: number | null = null;
  const voluto = iniziale == null ? undefined : orari.find((o) => o.inizio === iniziale);
  if (voluto) { scelto = voluto.inizio; indice = Math.max(0, settimane.indexOf(lunedi(voluto.giorno))); }

  const disegna = () => {
    radice.innerHTML = '';
    if (!settimane.length) {
      radice.innerHTML = fr ? "<p class=\"cal-vuoto\">Aucun créneau disponible dans les prochaines semaines.</p>" : de ? '<p class="cal-vuoto">In den kommenden Wochen gibt es keine freien Termine.</p>' : en ? '<p class="cal-vuoto">No available times in the coming weeks.</p>' : es ? '<p class="cal-vuoto">No hay horarios disponibles para las próximas semanas.</p>'
        : '<p class="cal-vuoto">In questo momento non ci sono orari liberi nelle prossime settimane.</p>';
      return;
    }
    const lun = settimane[indice];
    const testa = document.createElement('div');
    testa.className = 'cal-testa';
    testa.innerHTML = `<button type="button" class="cal-freccia" data-dir="-1" aria-label="${fr ? "Semaine précédente" : de ? 'Vorherige Woche' : en ? 'Previous week' : es ? 'Semana anterior' : 'Settimana precedente'}" ${indice === 0 ? 'disabled' : ''}>‹</button>
      <span class="cal-settimana">${etichettaSettimana(lun, es)}</span>
      <button type="button" class="cal-freccia" data-dir="1" aria-label="${fr ? "Semaine suivante" : de ? 'Nächste Woche' : en ? 'Next week' : es ? 'Semana siguiente' : 'Settimana successiva'}" ${indice === settimane.length - 1 ? 'disabled' : ''}>›</button>`;
    radice.append(testa);
    const elenco = document.createElement('div');
    elenco.className = 'cal-giorni';
    for (let i = 0; i < 6; i++) {
      const g = piu(lun, i);
      const liberi = perGiorno.get(g);
      if (!liberi) continue;
      const d = data(g);
      const riga = document.createElement('div');
      riga.className = 'cal-giorno';
      riga.innerHTML = fr ? `<span class="cal-data"><b>${d.toLocaleDateString('fr-FR', { weekday: 'short', timeZone: 'UTC' })}</b> ${d.toLocaleDateString('fr-FR', {day: 'numeric', month: 'short', timeZone: 'UTC'})}</span>` : de ? `<span class="cal-data"><b>${d.toLocaleDateString('de-DE', { weekday: 'short', timeZone: 'UTC' })}</b> ${d.toLocaleDateString('de-DE', {day: 'numeric', month: 'short', timeZone: 'UTC'})}</span>` : `<span class="cal-data"><b>${(en ? GIORNI_EN : es ? GIORNI_ES : GIORNI)[d.getUTCDay()]}</b> ${d.getUTCDate()} ${en ? MESI_EN[d.getUTCMonth()].slice(0, 3) : es ? MESI_ES[d.getUTCMonth()].slice(0, 3) : MESI_BREVI[d.getUTCMonth()]}</span>`;
      const ore = document.createElement('span');
      ore.className = 'cal-ore';
      for (const o of liberi) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cal-ora';
        b.textContent = o.ora;
        b.setAttribute('aria-pressed', String(o.inizio === scelto));
        b.setAttribute('aria-label', descriviOrario(o, es));
        b.addEventListener('click', () => { scelto = o.inizio; disegna(); quandoScelto(o); });
        ore.append(b);
      }
      riga.append(ore);
      elenco.append(riga);
    }
    radice.append(elenco);
    testa.querySelectorAll<HTMLButtonElement>('.cal-freccia').forEach((b) => b.addEventListener('click', () => {
      indice = Math.min(settimane.length - 1, Math.max(0, indice + Number(b.dataset.dir)));
      disegna();
    }));
  };
  disegna();
  if (voluto) quandoScelto(voluto);
  return { azzera() { scelto = null; disegna(); } };
}
