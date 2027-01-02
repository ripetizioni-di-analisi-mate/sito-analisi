import { aggiornaLingueServizio } from './lingua-servizi.mjs';
import { riepilogoMaterie, riepilogoVideo, videoSovrapposti, euro } from '../data/pacchetti.mjs';

import { NOMI_PACCHETTI_DE } from '../data/offerte-de.mjs';
import { NOMI_PACCHETTI_FR } from '../data/offerte-fr.mjs';
import { NOMI_PACCHETTI_EN } from '../data/offerte-en.mjs';
import { NOMI_PACCHETTI_ES } from '../data/offerte-es.mjs';

const es = document.documentElement.lang === 'es';
const de = document.documentElement.lang === 'de', fr = document.documentElement.lang === 'fr';
const en = document.documentElement.lang === 'en';
const pref = fr ? "/fr" : de ? "/de" : en ? "/en" : es ? '/es' : '';
const app = document.getElementById('pacchetti-app');
if (app) avvia();
async function avvia() {
  const materie = JSON.parse(app.dataset.materie);
  const video = JSON.parse(app.dataset.video);
  const caselle = [...app.querySelectorAll('input[name="materia"]')];
  const messaggio = document.getElementById('esito-pacchetto');
  const tabs = [...app.querySelectorAll('[data-tab]')];
  const bottoni = [...app.querySelectorAll('[data-compra]')];
  let io = null, attivo = false, caricando = true, selezioneVideo = null;
  const scrivi = (selettore, testo) => { app.querySelector(selettore).textContent = testo; };
  const avviso = (testo) => { messaggio.hidden = !testo; messaggio.textContent = testo; };
  const scorri = (el) => el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
  const scelte = () => caselle.filter((c) => c.checked && !c.disabled).map((c) => c.value);
  const riepilogo = (tipo) => {
    try { return tipo === 'materie' ? riepilogoMaterie(scelte(), materie) : riepilogoVideo(selezioneVideo, video); }
    catch { return null; }
  };
  const disponibile = (q) => q && attivo && (q.tipo === 'materie'
    ? q.chiavi.every((s) => !io?.materie.includes(s))
    : !videoSovrapposti(q.chiavi, io?.materie || [], video));
  function conservaScelta() {
    const selezione = new URLSearchParams();
    if (app.dataset.view === 'video') {
      selezione.set('tipo', 'video');
      if (selezioneVideo) selezione.set('pacchetto', selezioneVideo);
    } else if (scelte().length) {
      selezione.set('materie', scelte().join(','));
    }
    aggiornaLingueServizio('/pacchetti', selezione);
  }
  function aggiorna() {
    conservaScelta();
    const m = riepilogo('materie'), v = riepilogo('video');
    app.querySelector('#riepilogo-materie').hidden = !m;
    app.querySelector('#riepilogo-video').hidden = !v;
    app.querySelectorAll('[data-sconto]').forEach((el) => { el.classList.toggle('is-attiva', Boolean(m && Number(el.dataset.sconto) === m.percentuale)); });
    app.querySelectorAll('[data-scegli-materie], [data-scegli-video]').forEach((b) => {
      const elenco = b.dataset.scegliMaterie?.split(',');
      const selezionato = elenco ? Boolean(m && elenco.length === m.chiavi.length && elenco.every((s) => m.chiavi.includes(s))) : Boolean(v && b.dataset.scegliVideo === v.id);
      b.closest('.pacchetto').classList.toggle('is-selected', selezionato);
      b.setAttribute('aria-pressed', String(selezionato));
      const etichetta = b.querySelector('[data-etichetta-scelta]');
      const segno = b.querySelector('[data-segno-scelta]');
      if (b.dataset.bloccato !== '1' && etichetta && segno) {
        etichetta.textContent = selezionato ? (fr ? "Sélectionné" : de ? "Ausgewählt" : en ? "Selected" : es ? "Seleccionado" : "Selezionato") : (fr ? "Choisir" : de ? "Auswählen" : en ? "Choose" : es ? "Elegir" : "Scegli");
        segno.textContent = selezionato ? '✓' : '→';
      }
      b.setAttribute('aria-label', `${b.dataset.titolo}: ${etichetta?.textContent || b.textContent}`);
    });
    const compositore = app.querySelector('#componi');
    const rMaterie = app.querySelector('#riepilogo-materie');
    const rVideo = app.querySelector('#riepilogo-video');
    const percorsoMaterie = !compositore.open && m && app.querySelector('[data-scegli-materie][aria-pressed="true"]')?.closest('.pacchetto');
    const percorsoVideo = v && app.querySelector('[data-scegli-video][aria-pressed="true"]')?.closest('.pacchetto');
    if (percorsoMaterie) {
      if (rMaterie.parentElement !== percorsoMaterie) percorsoMaterie.append(rMaterie);
    } else if (rMaterie.previousElementSibling !== compositore) compositore.after(rMaterie);
    if (percorsoVideo && rVideo.parentElement !== percorsoVideo) percorsoVideo.append(rVideo);
    scrivi('[data-nomi-materie]', scelte().length ? scelte().map((s) => materie.find((m) => m.slug === s).titolo).join(' + ') : (fr ? "Choisis un pack ou les matières dont tu as besoin." : de ? "Wähle ein Paket oder die gewünschten Fächer aus." : en ? "Choose a bundle or the subjects you need." : es ? "Elige un paquete o las asignaturas que necesites." : "Scegli un pacchetto o le materie che ti servono."));
    scrivi('[data-totale-materie]', m ? euro(m.totale) : '—');
    scrivi('[data-risparmio-materie]', m ? fr ? `Tu économises ${euro(m.risparmio)} · Remise de ${m.percentuale} % incluse` : de ? `Du sparst ${euro(m.risparmio)} · ${m.percentuale} % Rabatt enthalten` : en ? `You save ${euro(m.risparmio)} · ${m.percentuale}% discount included` : es ? `Ahorras ${euro(m.risparmio)} · Descuento del ${m.percentuale} % incluido` : `Risparmi ${euro(m.risparmio)} · sconto del ${m.percentuale}% incluso` : '');
    scrivi('[data-titolo-video]', (fr ? NOMI_PACCHETTI_FR[v?.id] : de ? NOMI_PACCHETTI_DE[v?.id] : en ? NOMI_PACCHETTI_EN[v?.id] : es ? NOMI_PACCHETTI_ES[v?.id] : v?.titolo) || (fr ? "Ton pack de cours vidéo" : de ? "Dein Videokurspaket" : en ? "Your video course bundle" : es ? "Tu paquete de cursos en vídeo" : "Il tuo pacchetto video"));
    scrivi('[data-nomi-video]', v ? v.video.map((s) => video.find((v) => v.slug === s).breve).join(' + ') : (fr ? "Choisis le pack qui te convient." : de ? "Wähle das gewünschte Paket aus." : en ? "Choose the bundle you want." : es ? "Elige el paquete que te interesa." : "Scegli il pacchetto che ti interessa."));
    scrivi('[data-totale-video]', v ? euro(v.totale) : '—');
    scrivi('[data-risparmio-video]', v ? fr ? `Tu économises ${euro(v.risparmio)} · Supports de cours inclus` : de ? `Du sparst ${euro(v.risparmio)} · Lernmaterialien inklusive` : en ? `You save ${euro(v.risparmio)} · Study materials included` : es ? `Ahorras ${euro(v.risparmio)} · Material didáctico incluido` : `Risparmi ${euro(v.risparmio)} · materiale del sito incluso` : '');
    bottoni.forEach((b) => {
      const q = b.dataset.compra === 'materie' ? m : v;
      b.disabled = caricando || !disponibile(q);
      b.textContent = caricando ? (fr ? "Un instant…" : de ? "Bitte warten…" : en ? 'Please wait…' : 'Un momento…') : !q
        ? b.dataset.compra === 'materie' ? (fr ? "Choisis au moins deux matières" : de ? "Mindestens zwei Fächer auswählen" : en ? "Choose at least two subjects" : es ? "Elige al menos dos asignaturas" : "Scegli almeno due materie") : (fr ? "Choisir un pack" : de ? "Paket auswählen" : en ? "Choose a bundle" : es ? "Elige un paquete" : "Scegli un pacchetto")
        : !attivo ? (fr ? "Paiement indisponible" : de ? "Zahlung nicht verfügbar" : en ? "Payment unavailable" : es ? "Pago no disponible" : "Pagamento non disponibile") : !disponibile(q) ? (fr ? "Tu possèdes déjà ce pack ou il est indisponible" : de ? "Du hast dieses Paket schon gekauft oder es ist nicht verfügbar" : en ? "You already own this bundle or it is unavailable" : es ? "Ya tienes este paquete o no está disponible" : "Pacchetto già posseduto o non disponibile") : `${io ? (fr ? "Acheter" : de ? "Kaufen" : en ? "Buy" : es ? "Comprar" : "Acquista") : (fr ? "Se connecter et acheter" : de ? "Anmelden und kaufen" : en ? "Sign in and buy" : es ? "Inicia sesión y compra" : "Accedi e acquista")} · ${euro(q.totale)}`;
    });
  }
  function scheda(tipo) {
    app.dataset.view = tipo;
    conservaScelta();
    tabs.forEach((t) => { const attiva = t.dataset.tab === tipo; t.setAttribute('aria-selected', String(attiva)); t.tabIndex = attiva ? 0 : -1; });
    app.querySelector('#pannello-materie').hidden = tipo !== 'materie';
    app.querySelector('#pannello-video').hidden = tipo !== 'video';
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { scheda(t.dataset.tab); avviso(''); });
    t.addEventListener('keydown', (e) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault(); const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + 1) % tabs.length;
      tabs[n].click(); tabs[n].focus();
    });
  });
  const mostraRiepilogo = (tipo) => {
    const el = app.querySelector(`#riepilogo-${tipo}`);
    el.querySelector('h2').focus({ preventScroll: true });
    scorri(el);
  };
  app.querySelector('[data-apri-componi]')?.addEventListener('click', (e) => {
    e.preventDefault();
    const el = app.querySelector('#componi'); el.open = true;
    (el.querySelector('input:not(:disabled)') || el.querySelector('summary')).focus({ preventScroll: true });
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
  app.querySelectorAll('[data-scegli-materie]').forEach((b) => b.addEventListener('click', () => {
    const elenco = b.dataset.scegliMaterie.split(',');
    caselle.forEach((c) => { c.checked = !c.disabled && elenco.includes(c.value); });
    app.querySelector('#componi').open = false;
    avviso(''); aggiorna(); mostraRiepilogo('materie');
  }));
  app.querySelectorAll('[data-scegli-video]').forEach((b) => b.addEventListener('click', () => {
    selezioneVideo = b.dataset.scegliVideo; avviso(''); aggiorna(); mostraRiepilogo('video');
  }));
  caselle.forEach((c) => c.addEventListener('change', () => { avviso(''); aggiorna(); }));
  app.querySelector('#componi').addEventListener('toggle', aggiorna);

  const params = new URLSearchParams(location.search);
  if (params.get('tipo') === 'video') { scheda('video'); selezioneVideo = params.get('pacchetto'); }
  else { const elenco = (params.get('materie') || '').split(','); caselle.forEach((c) => { c.checked = elenco.includes(c.value); }); }

  bottoni.forEach((b) => b.addEventListener('click', () => {
    const tipo = b.dataset.compra, q = riepilogo(tipo);
    if (!disponibile(q)) return;
    const selezione = new URLSearchParams(tipo === 'materie'
      ? { tipo, materie: q.chiavi.join(',') } : { tipo, pacchetto: q.id });
    const acquisto = pref + '/acquisto?' + selezione;
    location.assign(io ? acquisto : pref + '/accedi?dopo=' + encodeURIComponent(acquisto));
  }));
  aggiorna();
  try {
    const [rIo, rConf] = await Promise.all([fetch('/api/io', { cache: 'no-store' }), fetch('/api/config', { cache: 'no-store' })]);
    if (!rIo.ok && rIo.status !== 401) throw new Error((fr ? "Nous n’avons pas pu vérifier ton compte. Recharge cette page." : de ? "Wir konnten dein Konto nicht prüfen. Lade die Seite neu." : en ? "We couldn’t verify your account. Reload this page." : es ? "No se ha podido verificar tu cuenta. Vuelve a cargar la página." : "Non riesco a verificare il tuo account. Ricarica la pagina."));
    if (!rConf.ok) throw new Error((fr ? "Nous n’avons pas pu charger les prix. Recharge cette page." : de ? "Wir konnten die Preise nicht laden. Lade die Seite neu." : en ? "We couldn’t load the prices. Reload this page." : es ? "No se han podido cargar los precios. Vuelve a cargar la página." : "Non riesco a caricare i prezzi. Ricarica la pagina."));
    io = rIo.ok ? await rIo.json() : null;
    attivo = Boolean((await rConf.json()).stripe);
    caselle.forEach((c) => {
      const tuo = io?.materie.includes(c.value), pronto = attivo;
      c.disabled = Boolean(tuo || !pronto);
      if (c.disabled) c.checked = false;
      if (tuo || !pronto) app.querySelector(`[data-stato-materia="${c.value}"]`).textContent = tuo ? (fr ? "Déjà dans ton compte" : de ? "Bereits in deinem Konto" : en ? "Already in your account" : es ? "Ya en tu cuenta" : "Già nel tuo account") : (fr ? "Bientôt disponible" : de ? "Demnächst verfügbar" : en ? "Coming soon" : es ? "Próximamente" : "In attivazione");
    });
    app.querySelectorAll('[data-scegli-materie]').forEach((b) => {
      const elenco = b.dataset.scegliMaterie.split(',');
      const tuo = elenco.some((s) => io?.materie.includes(s));
      const pronto = attivo;
      b.disabled = tuo || !pronto;
      b.dataset.bloccato = b.disabled ? '1' : '0';
      if (tuo || !pronto) b.textContent = tuo ? (fr ? "Comprend des cours que tu possèdes déjà" : de ? "Enthält Kurse, die du bereits gekauft hast" : en ? "Includes courses you already own" : es ? "Incluye cursos que ya tienes" : "Include corsi già tuoi") : (fr ? "Bientôt disponible" : de ? "Demnächst verfügbar" : en ? "Coming soon" : es ? "Próximamente" : "In attivazione");
    });
    app.querySelectorAll('[data-scegli-video]').forEach((b) => {
      const q = riepilogoVideo(b.dataset.scegliVideo, video);
      const tuo = videoSovrapposti(q.chiavi, io?.materie || [], video);
      const pronto = attivo;
      b.disabled = tuo || !pronto;
      b.dataset.bloccato = b.disabled ? '1' : '0';
      if (tuo || !pronto) b.textContent = tuo ? (fr ? "Comprend des cours que tu possèdes déjà" : de ? "Enthält Kurse, die du bereits gekauft hast" : en ? "Includes courses you already own" : es ? "Incluye cursos que ya tienes" : "Include corsi già tuoi") : (fr ? "Bientôt disponible" : de ? "Demnächst verfügbar" : en ? "Coming soon" : es ? "Próximamente" : "In attivazione");
    });
  } catch (e) { avviso(fr ? e.message?.startsWith("Nous n’avons pas pu") ? e.message : "Erreur de connexion. Recharge la page." : de ? (e.message?.startsWith('Wir konnten') ? e.message : 'Verbindungsfehler. Lade die Seite neu.') : en ? (e.message?.startsWith('We couldn’t') ? e.message : 'Connection error. Reload the page.') : es ? (e.message?.startsWith('No se ha') ? e.message : 'Error de conexión. Vuelve a cargar la página.') : e.message || 'Errore di connessione. Ricarica la pagina.'); }
  finally { caricando = false; aggiorna(); }
}
