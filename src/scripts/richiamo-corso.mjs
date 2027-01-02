// Richiamo al corso dal vivo nell'indice laterale e, al telefono, nella striscia sotto la testata (16/12/2026).
// Si chiede /api/aula/io solo a chi ha fatto l'accesso; la risposta resta nel browser per 3 minuti e, per chi non è
// iscritto a nessun corso, per 6 ore (così gli altri iscritti al sito non fanno una richiesta a ogni pagina).
import { leggi, visibili, riassunto } from './corso-dal-vivo.mjs';

const fr = typeof document !== 'undefined' && document.documentElement.lang === 'fr';
const pref = fr ? '/fr' : '';
const CHIAVE = 'rc-aula', NESSUNO = 'rc-aula-nessuno';
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function corsi() {
  const forza = location.pathname.startsWith(pref + '/corso-dal-vivo');
  try {
    if (!forza) {
      const no = Number(localStorage.getItem(NESSUNO) || 0);
      if (Date.now() - no < 6 * 3600e3) return [];
      const c = JSON.parse(sessionStorage.getItem(CHIAVE) || 'null');
      if (c && (c.pref || '') === pref && Date.now() - c.t < 180e3) return c.v;
    }
  } catch { /* archivio del browser non disponibile */ }
  const d = await leggi();
  if (d.errore) return [];
  const v = visibili(d).map((i) => ({ id: i.corso.id, nome: i.corso.nome, gruppo: i.corso.tipo === 'gruppo', attivo: i.stato === 'attivo', ...riassunto(i) }));
  try {
    if (v.length) { localStorage.removeItem(NESSUNO); sessionStorage.setItem(CHIAVE, JSON.stringify({ t: Date.now(), v, pref })); }
    else localStorage.setItem(NESSUNO, String(Date.now()));
  } catch { /* niente */ }
  return v;
}

const sotto = (c) => c.urgente || c.totale > 0 && !c.attivo
  ? `<b>${esc(c.testoTotale)} ${fr ? 'à régler' : 'da pagare'}</b> · ${fr ? 'vidéos et PDF' : 'video e PDF'}`
  : `${esc(c.etichetta)} · ${fr ? 'leçons, vidéos et PDF' : 'lezioni, video e PDF'}`;

export async function avviaRichiamo() {
  if (avviaRichiamo.fatto) return;
  avviaRichiamo.fatto = true;
  if (!document.documentElement.classList.contains('collegato')) return;
  const v = await corsi();
  if (!v.length) return;
  const pagina = (c) => pref + '/corso-dal-vivo?c=' + encodeURIComponent(c.id);
  document.querySelectorAll('[data-rc-indice]').forEach((box) => {
    box.innerHTML = `<span class="rc-su">${fr ? (v.length > 1 ? 'Tes cours en direct' : v[0].gruppo ? 'Ton cours en direct' : 'Tes cours avec Carmine') : v.length > 1 ? 'I tuoi corsi dal vivo' : v[0].gruppo ? 'Il tuo corso dal vivo' : 'Le tue lezioni con Carmine'}</span>`
      + v.map((c) => `<a class="rc-voce" href="${pagina(c)}"><span class="rc-dot ${esc(c.colore)}" aria-hidden="true"></span><span><span class="rc-nome">${esc(c.nome)}</span><span class="rc-sotto">${sotto(c)}</span></span></a>`).join('');
    box.hidden = false;
  });
  // Striscia del telefono: non nelle pagine del corso, dove il corso c'è già tutto.
  if (location.pathname.startsWith(pref + '/corso-dal-vivo') || location.pathname.startsWith(pref + '/account')) return;
  const c = v.find((x) => x.urgente) || v[0];
  document.querySelectorAll('[data-rc-striscia]').forEach((s) => {
    s.innerHTML = `<a class="rc-corpo" href="${pagina(c)}"><span class="rc-dot ${esc(c.colore)}" aria-hidden="true"></span><span class="rc-testi"><span class="rc-nome">${esc(c.nome)}</span><span class="rc-sotto">${sotto(c)}</span></span></a>`
      + (c.attivo ? `<a class="rc-entra" href="/aula/entra/${encodeURIComponent(c.id)}" target="_blank" rel="noopener">${fr ? 'Rejoindre le cours' : 'Entra in lezione'}</a>` : '');
    s.hidden = false;
  });
}
