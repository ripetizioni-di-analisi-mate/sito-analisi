import { tr, lingua } from './testi.mjs';
// Percorso verso l'esame (anteprima, richieste di Carmine del 28-29/11/2026): una guida personale in una finestra.
//   Il tuo esame    corso di laurea · data e crediti · tipo di prova e obiettivo · argomenti del programma
//   Da dove parti   scuola, voto, diploma · prerequisiti · lezioni, tentativi, dove ci si blocca · capitoli
//   Il tuo tempo    giorni e ore di studio
//   La tua guida    ore che servono, punto di partenza, punto di arrivo, percorso a tappe con le date
//   Accesso         la materia completa
// La diagnosi è calcolata da diagnosi.mjs con regole dichiarate; i dati della materia vengono dal catalogo.
// Scelte di Carmine: domande specifiche allo studente al posto degli esercizi di prova, testi chiari, guida
// visibile senza clic, stima delle ore severa, nessuna garanzia di rimborso, prezzo che non dipende dalle risposte.
// Precisazioni (29/11/2026, versione essenziale scelta da Carmine dopo una prima troppo carica): chi sceglie
// «altro» scrive che cosa intende, nella schermata degli argomenti una voce del programma si cerca per nome
// (per esempio «de l'Hôpital») e, se non c'è, si aggiunge alla guida, e l'ultima schermata di domande ha una
// sola nota libera. Niente note in ogni schermata, niente elenchi di paragrafi sotto gli argomenti.
import {
  BLOCCHI,
  CFU_MASSIMI,
  CFU_MINIMI,
  CFU_POSSIBILI,
  LEZIONI,
  LIVELLI,
  MINUTI_POSSIBILI,
  PROVE,
  SCUOLE,
  SICUREZZA,
  SU_POCHI_ARGOMENTI,
  TENTATIVI,
  TIPI,
  VOTI,
  aggiungi,
  aggiustamenti,
  corsiDi,
  daIso,
  diagnosi,
  diplomaDi,
  giorniDiStudio,
  giorniFra,
  iso,
  mezzanotte,
  obiettiviDi,
  paroleDi,
  prerequisitiDi,
  prezzo,
  proveSuperiori,
  tipoDi,
  totali,
} from './diagnosi.mjs';

const GIORNI = [
  [1, tr("Lun")],
  [2, tr("Mar")],
  [3, tr("Mer")],
  [4, tr("Gio")],
  [5, tr("Ven")],
  [6, tr("Sab")],
  [0, tr("Dom")],
];
const NOMI_GIORNI = [tr("domenica"), tr("lunedì"), tr("martedì"), tr("mercoledì"), tr("giovedì"), tr("venerdì"), tr("sabato")];
const BASI = { solide: tr("Solide"), lacune: tr("Con lacune"), deboli: tr("Da ricostruire") };
const LIVELLO_PROVA = { alto: tr("alto"), medio: tr("medio"), base: tr("di base") };
// Ricerca di una voce del programma: senza accenti né apostrofi, parole generiche escluse, finale di parola
// libera così «integrali» trova «integrale».
const norma = (s) => String(s).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const GENERICHE = new Set((lingua === 'fr' ? "le la les un une des du de et ou pour avec par sur en dans au aux a d l theoreme theoremes formule formules regle regles critere criteres definition definitions methode methodes" : lingua === 'de' ? 'ein eine einer der die das des dem den von zu mit und oder fur im in am an auf bei aus zum zur durch satz satze formel formeln kriterium kriterien regel regeln definition definitionen methode methoden' : lingua === 'en' ? 'the of and for with from theorem theorems formula formulas rule rules criterion criteria definition definitions method methods' : lingua === 'es' ? 'de del los las una con por para en que teorema teoremas formula formulas regla reglas criterio criterios definicion definiciones metodo metodos' : 'di del dello della dei degli delle il lo la le gli un una uno ed con per in da su tra fra al allo alla ai alle nel nella che teorema teoremi formula formule regola regole criterio criteri definizione definizioni metodo metodi').split(' '));
const radice = (t) => (t.length >= 5 ? t.replace(lingua === 'it' ? /[aeio]$/ : /s$/, '') : t);

const html = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const euro = (cent) => (cent / 100).toLocaleString(tr("it-IT"), { style: 'currency', currency: 'EUR' });
const fmt = (opzioni) => new Intl.DateTimeFormat(tr("it-IT"), opzioni);
const dataBreve = (d) => fmt({ day: 'numeric', month: 'short' }).format(d).replace(/\./g, '');
const dataLunga = (d) => fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(d);
const dataMese = (d) => fmt({ day: 'numeric', month: 'long' }).format(d);
const plurale = (n, uno, molti) => `${n} ${n === 1 ? uno : molti}`;
const oreTonde = (minuti) => Math.max(1, Math.round(minuti / 60));
const ore = (minuti) => plurale(oreTonde(minuti), tr("ora"), tr("ore"));
const durataBreve = (m) => ({ 30: '30 min', 60: tr("1 ora"), 90: tr("1 ora e mezza") })[m] || `${m / 60} ${tr("ore")}`;
const durata = (m) => ({ 30: tr("30 minuti"), 60: tr("un’ora"), 90: tr("un’ora e mezza") })[m] || `${m / 60} ${tr("ore")}`;
const maiuscola = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const elenco = (v) => (v.length <= 1 ? v.join('') : `${v.slice(0, -1).join(', ')} ${/^e/i.test(v.at(-1)) ? tr("ed") : tr("e")} ${v.at(-1)}`);
const minuscola = (s) => lingua === 'de' ? s : s.charAt(0).toLowerCase() + s.slice(1);

const IC = {
  lucchetto:
    '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.6" fill="currentColor"/><path d="M5.3 7V5a2.7 2.7 0 0 1 5.4 0v2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  spunta:
    '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.2 8.4l3.1 3.1 6.5-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chiudi:
    '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
};

async function json(url) {
  const r = await fetch(url, { credentials: 'same-origin' });
  if (!r.ok) throw Object.assign(new Error(String(r.status)), { stato: r.status });
  return r.json();
}

export async function attivaPercorso(avvio, opzioni = {}) {
  if (avvio.dataset.pronto) return;
  avvio.dataset.pronto = '1';
  const materia = avvio.dataset.materia;
  const adesso = () => (opzioni.adesso ? new Date(opzioni.adesso) : new Date());
  const [catalogo, io, offertaServer] = await Promise.all([
    json(avvio.dataset.catalogo),
    json('/api/io').catch(() => null),
    json('/api/offerta-24h').catch(() => null),
  ]);
  // Offerta a tempo dell'account (quella delle email di 24 ore), se è attiva. Il prezzo non dipende dalle risposte.
  const offerta = offertaServer?.percentuale && offertaServer.scade > Date.now() ? offertaServer : null;
  const scontoAttuale = () => (offerta && offerta.scade > Date.now() ? offerta : null);
  // In prova (anteprima con il parametro, oppure account GM) la guida si vede come la vede uno studente
  // senza acquisti, anche se l'account ha già la materia, e non manda conteggi.
  const inProva = Boolean(opzioni.anteprima || opzioni.gm);
  const possiede = !inProva && Boolean(io?.materie?.includes(materia));
  const primoAcquisto = inProva || !io?.materie?.length;
  const tot = totali(catalogo);
  // Tipo di guida (esame, verifica, test, concorso, precorso): decide schermate, parole e conto delle ore.
  const tipo = tipoDi(catalogo);
  const conCrediti = tipo === 'esame';
  const FASI = [...TIPI[tipo].fasi, 'guida', 'accesso'];
  const DOMANDE = TIPI[tipo].fasi.length; // numero di schermate con domande
  const SEZIONI = { corso: TIPI[tipo].sezione, data: TIPI[tipo].sezione, prova: TIPI[tipo].sezione, programma: TIPI[tipo].sezione, scuola: tr("Da dove parti"), basi: tr("Da dove parti"), studio: tr("Da dove parti"), capitoli: tr("Da dove parti"), tempo: tr("Il tuo tempo"), guida: tr("La tua guida"), accesso: tr("Accesso completo") };
  const W = () => paroleDi(catalogo, p);
  const chiedeLezioni = conCrediti || tipo === 'verifica';
  const chiedeTentativi = conCrediti || tipo === 'test' || tipo === 'concorso';
  const tutti = catalogo.capitoli.map((c) => c.slug);
  const suPochi = () => tipo === 'verifica' && SU_POCHI_ARGOMENTI.includes(p.prova);
  const chiave = `percorso-esame:${materia}`;

  const salvato = (() => {
    try {
      return JSON.parse(localStorage.getItem(chiave) || 'null');
    } catch {
      return null;
    }
  })();
  const p = {
    corso: '',
    esame: '',
    senzaData: false,
    cfu: 0,
    cfuNonSo: false,
    prova: '',
    obiettivo: '',
    programma: catalogo.capitoli.map((c) => c.slug),
    scuola: '',
    voto: '',
    diploma: '',
    prerequisiti: {},
    lezioni: '',
    tentativi: '',
    blocchi: [],
    capitoli: {},
    giorni: [1, 2, 3, 4, 5],
    minuti: 120,
    // Precisazioni: testo di chi sceglie «altro», crediti scritti a mano, voci aggiunte al programma, una nota.
    corsoAltro: '',
    provaAltro: '',
    scuolaAltro: '',
    bloccoAltro: '',
    cfuAltro: false,
    aggiunti: [],
    nota: '',
    fatto: false,
    ...(salvato && salvato.v === 3 ? salvato.p : {}),
  };
  if (!MINUTI_POSSIBILI.includes(p.minuti)) p.minuti = 120;
  // Scelte di una versione di prova (argomenti presi in parte, una nota per schermata): non si usano più.
  delete p.parti;
  delete p.note;
  // Una guida salvata quando la difficoltà era una sola.
  if (p.blocco) p.blocchi = [p.blocco];
  delete p.blocco;
  // Una guida salvata con l'esame già passato riparte dall'inizio.
  if (p.esame && giorniFra(mezzanotte(adesso()), daIso(p.esame)) < 2) Object.assign(p, { esame: '', fatto: false });
  const salva = () => {
    try {
      localStorage.setItem(chiave, JSON.stringify({ v: 3, p }));
    } catch {
      /* senza memoria la guida vale per questa visita */
    }
  };

  const dialogo = document.createElement('dialog');
  dialogo.className = 'pe';
  dialogo.setAttribute('aria-labelledby', 'pe-titolo');
  dialogo.innerHTML = `
    <header class="pe-testa">
      <div class="pe-avanzamento"><span class="pe-sezione"></span><span class="pe-passo"></span><i role="progressbar" aria-label="${tr("Avanzamento")}" aria-valuemin="0" aria-valuemax="100"></i></div>
      <button type="button" class="pe-chiudi" data-act="chiudi" aria-label="${tr("Chiudi")}">${IC.chiudi}</button>
    </header>
    <div class="pe-corpo" tabindex="-1"></div>
    <footer class="pe-piede">
      <button type="button" class="pe-indietro" data-act="indietro">${tr("Indietro")}</button>
      <span class="pe-nota-piede"></span>
      <button type="button" class="pe-avanti" data-act="avanti"></button>
    </footer>`;
  document.body.append(dialogo);
  const corpo = dialogo.querySelector('.pe-corpo');
  const avanti = dialogo.querySelector('.pe-avanti');
  const indietro = dialogo.querySelector('.pe-indietro');
  const notaPiede = dialogo.querySelector('.pe-nota-piede');
  const sezione = dialogo.querySelector('.pe-sezione');
  const passo = dialogo.querySelector('.pe-passo');
  const barra = dialogo.querySelector('.pe-avanzamento i');

  let fase = p.fatto ? 'guida' : FASI[0];
  const dx = () => diagnosi(catalogo, p, adesso());

  /* ---------- Componenti delle scelte ---------- */
  // Elenco di voci: una riga per voce, con l'eventuale descrizione e il segno di scelta a destra.
  // Con `multipla` le voci sono caselle: di norma partono tutte scelte e chi ne toglie una la vede barrata
  // (argomenti del programma); con `libera` partono vuote e se ne scelgono quante si vuole (difficoltà).
  const lista = (nome, voci, scelto, { multipla = false, libera = false, colonne = 1, numerata = false } = {}) =>
    `<div class="pe-lista${colonne > 1 ? ' due' : ''}${libera ? ' libera' : ''}">${voci
      .map(([valore, testo, , descrizione], i) => {
        const attivo = multipla ? scelto.includes(valore) : scelto === valore;
        return `<label class="pe-riga"><input type="${multipla ? 'checkbox' : 'radio'}" name="${nome}" value="${html(valore)}" ${attivo ? 'checked' : ''}>
          ${numerata ? `<b class="pe-riga-n">${i + 1}</b>` : ''}<span class="pe-riga-testo">${html(testo)}${descrizione && !multipla ? `<small>${html(descrizione)}</small>` : ''}</span><i class="pe-segno">${IC.spunta}</i></label>`;
      })
      .join('')}</div>`;
  // Scala a caselle affiancate: una sola risposta su una riga.
  const scala = (nome, voci, scelto, classe = '') =>
    `<div class="pe-scala ${classe}" style="--n:${voci.length}">${voci
      .map(([valore, testo]) => `<label><input type="radio" name="${nome}" value="${html(valore)}" ${String(scelto) === String(valore) ? 'checked' : ''}><span>${html(testo)}</span></label>`)
      .join('')}</div>`;
  // Tabella: una riga per argomento, una scala di risposte accanto.
  const tabella = (prefisso, righe, voci, valori, predefinito = '') =>
    `<div class="pe-tabella" style="--n:${voci.length}">
      <div class="pe-tabella-testa" aria-hidden="true"><span></span><div>${voci.map((v) => `<span>${html(v[1])}</span>`).join('')}</div></div>
      ${righe
        .map(([k, nome, n, nota]) => `<div class="pe-tabella-riga" role="group" aria-label="${html(nome)}"><p>${n ? `<b>${n}</b>` : ''}<span>${html(nome)}${nota ? `<em>${html(nota)}</em>` : ''}</span></p>${scala(`${prefisso}:${k}`, voci, valori[k] || predefinito, 'stretta')}</div>`)
        .join('')}
    </div>`;

  // Casella che compare sotto un elenco quando si sceglie «altro»: lo studente scrive che cosa intende.
  const altro = (nome, etichetta, esempio) =>
    `<label class="pe-altro"><span>${etichetta}</span><input type="text" name="${nome}" maxlength="80" autocomplete="off" value="${html(p[nome] || '')}" placeholder="${html(esempio)}"></label>`;
  const scrittoBene = (t) => String(t || '').trim().length >= 2;

  /* ---------- Il tuo esame ---------- */
  function vistaCorso() {
    return `
      <h2 id="pe-titolo" tabindex="-1">${tr("Che corso di laurea frequenti?")}</h2>
      <p class="pe-sotto">${tr("Il livello della prova di")} ${html(catalogo.nome)} ${tr("cambia da un corso all’altro.")}</p>
      ${lista('corso', corsiDi(catalogo), p.corso, { colonne: 2 })}
      ${altro('corsoAltro', tr("Scrivi il tuo corso di laurea"), tr("Per esempio: Scienze geologiche"))}`;
  }
  function vistaData() {
    const oggi = mezzanotte(adesso());
    const rapide =
      tipo === 'verifica'
        ? [[7, tr("Tra una settimana")], [14, tr("Tra 2 settimane")], [21, tr("Tra 3 settimane")], [30, tr("Tra un mese")]]
        : [[14, tr("Tra 2 settimane")], [30, tr("Tra un mese")], [60, tr("Tra 2 mesi")], [90, tr("Tra 3 mesi")]];
    return `
      <h2 id="pe-titolo" tabindex="-1">${tipo === 'precorso' ? tr("Quando cominciano i corsi?") : `${tr("Quando hai")} ${W().il}?`}</h2>
      <div class="pe-data">
        <label class="pe-campo-data"><span>${conCrediti ? tr("Data dell’appello") : tr("Data")}</span>
          <input type="date" name="esame" min="${iso(aggiungi(oggi, 2))}" max="${iso(aggiungi(oggi, 365))}" value="${html(p.esame)}"></label>
        <div class="pe-rapide" role="group" aria-label="${tr("Scelte rapide")}">
          ${rapide.map(([n, t]) => `<button type="button" data-act="rapida" data-giorni="${n}">${t}</button>`).join('')}
        </div>
      </div>
      <label class="pe-senza"><input type="checkbox" name="senza" ${p.senzaData ? 'checked' : ''}> ${tr("Non ho ancora una data")}</label>
      <div class="pe-esito-data" aria-live="polite">${esitoData()}</div>
      ${
        conCrediti
          ? `<fieldset class="pe-gruppo"><legend>${tr("Crediti dell’esame (CFU)")}</legend>
        ${scala('cfu', [...CFU_POSSIBILI.map((c) => [c, String(c)]), ['altro', tr("Altro")], ['0', tr("Non lo so")]], p.cfuNonSo ? '0' : p.cfuAltro ? 'altro' : p.cfu || '')}
        <label class="pe-altro numero"><span>${tr("Quanti crediti vale il tuo esame?")}</span><input type="number" name="cfuScritto" min="${CFU_MINIMI}" max="${CFU_MASSIMI}" step="1" inputmode="numeric" value="${p.cfuAltro && p.cfu ? p.cfu : ''}"></label>
      </fieldset>`
          : ''
      }`;
  }
  function esitoData() {
    if (p.senzaData || !p.esame) return '';
    const n = giorniFra(mezzanotte(adesso()), daIso(p.esame));
    return `<p class="pe-conto"><b>${n}</b><span>${n === 1 ? tr("giorno") : tr("giorni")} ${W().al}<small>${html(dataLunga(daIso(p.esame)))}</small></span></p>`;
  }
  function vistaProva() {
    const voto = (domanda) => `<fieldset class="pe-gruppo"><legend>${domanda}</legend>${scala('obiettivo', obiettiviDi(catalogo).map(([v, t, , d]) => [v, `${t}, ${d}`]), p.obiettivo, 'alta')}</fieldset>`;
    if (tipo === 'verifica')
      return `
      <h2 id="pe-titolo" tabindex="-1">${tr("Che cosa devi preparare?")}</h2>
      ${lista('prova', proveSuperiori(catalogo).map(([v, t]) => [v, t]), p.prova, { colonne: 2 })}
      ${voto(tr("A che voto punti?"))}`;
    if (!conCrediti)
      return `
      <h2 id="pe-titolo" tabindex="-1">${tr("A che punteggio punti?")}</h2>
      ${scala('obiettivo', obiettiviDi(catalogo).map(([v, t, , d]) => [v, `${t}, ${d}`]), p.obiettivo, 'alta')}`;
    return `
      <h2 id="pe-titolo" tabindex="-1">${tr("Com’è fatta la prova?")}</h2>
      ${lista('prova', PROVE, p.prova, { colonne: 2 })}
      ${altro('provaAltro', tr("Descrivi la tua prova"), tr("Per esempio: due prove parziali e un orale"))}
      ${voto(tr("A che voto punti?"))}`;
  }
  // Indice per la ricerca: titoli dei capitoli, paragrafi e voci della teoria (con i nomi alternativi), schede.
  const INDICE = catalogo.capitoli
    .flatMap((c, i) => [
      { i, t: c.titolo, capitolo: true },
      ...(c.teoria || []).map((t) => ({ i, t })),
      ...(c.voci || []).flatMap((v) => [{ i, t: v.t }, ...(v.a || []).map((a) => ({ i, t: v.t, come: a }))]),
      ...c.schede.map((sc) => ({ i, t: sc.t, scheda: true })),
    ])
    .map((v) => ({ ...v, parole: norma(v.come || v.t).split(' ') }));
  // Capitoli in cui compare la voce cercata, dal più pertinente; null se il testo è troppo corto per cercare.
  function cerca(testo) {
    const tutte = norma(testo).split(' ').filter((t) => t.length >= 3);
    const chiavi = tutte.filter((t) => !GENERICHE.has(t)).length ? tutte.filter((t) => !GENERICHE.has(t)) : tutte;
    if (!chiavi.length) return null;
    const radici = chiavi.map(radice);
    const frase = chiavi.join(' ');
    const intera = norma(testo);
    const perCapitolo = new Map();
    for (const v of INDICE) {
      if (!radici.every((r) => v.parole.some((w) => w.startsWith(r)))) continue;
      const scritta = v.parole.join(' ');
      // Tre gradi di precisione: la voce contiene il testo così com'è, le sue parole chiave di seguito, o solo le parole.
      const grado = scritta.includes(intera) ? 2 : scritta.includes(frase) ? 1 : 0;
      // Fra le voci di un capitolo si mostra la più precisa: prima la teoria, poi il titolo più corto.
      const punti = grado * 100 + (v.scheda || v.capitolo ? 0 : 10) - Math.min(9, v.parole.length);
      const finora = perCapitolo.get(v.i);
      if (!finora || punti > finora.punti) perCapitolo.set(v.i, { i: v.i, voce: v, grado, punti, quante: (finora?.quante || 0) + 1 });
      else finora.quante++;
    }
    const tutti = [...perCapitolo.values()];
    // Se in qualche capitolo c'è la voce scritta per intero, gli altri capitoli (che ne hanno solo una parola) si tacciono.
    const migliore = Math.max(0, ...tutti.map((r) => r.grado));
    return tutti
      .filter((r) => migliore < 2 || r.grado === 2)
      .sort((a, b) => b.punti - a.punti || b.quante - a.quante || a.i - b.i)
      .slice(0, 3);
  }
  let ricerca = '';
  function esitoRicerca() {
    const testo = ricerca.trim();
    const trovati = testo ? cerca(testo) : null;
    if (!trovati) return '';
    if (!trovati.length) {
      const giaAggiunto = p.aggiunti.some((a) => norma(a) === norma(testo));
      return `<p>«${html(testo)}${tr("» non compare fra i titoli di teoria ed esercizi di")} ${html(catalogo.nome)}.</p>
        ${giaAggiunto ? '' : `<button type="button" class="pe-link" data-act="aggiungi">${conCrediti ? tr("Aggiungilo al mio programma") : tr("Aggiungilo ai miei argomenti")}</button>`}`;
    }
    const riga = (r) => {
      const c = catalogo.capitoli[r.i];
      const dove = r.voce.capitolo ? '' : `: ${html(r.voce.t)}${r.voce.come ? ` (${html(r.voce.come)})` : r.voce.scheda ? ` ${tr("(scheda svolta)")}` : ''}`;
      const fuori = !p.programma.includes(c.slug);
      return `<p><b>${r.i + 1}. ${html(c.titolo)}</b>${dove}${fuori ? ` <button type="button" class="pe-link" data-act="rimetti" data-slug="${c.slug}">${conCrediti ? tr("Rimettilo nel programma") : tr("Aggiungilo")}</button>` : ''}</p>`;
    };
    return `<p>«${html(testo)}${tr("» è")} ${trovati.length === 1 ? tr("in questo argomento") : tr("in questi argomenti")}.</p>${trovati.map(riga).join('')}`;
  }
  const listaAggiunti = () =>
    p.aggiunti.length
      ? `<span>${tr("Aggiunti da te")}</span>${p.aggiunti.map((a, k) => `<button type="button" data-act="togli" data-k="${k}" aria-label="${tr("Togli")} ${html(a)}">${html(a)}<i aria-hidden="true">×</i></button>`).join('')}`
      : '';
  // Nelle superiori, per una verifica o un'interrogazione, gli argomenti partono vuoti e lo studente sceglie i suoi.
  const elencoArgomenti = () => lista('programma', catalogo.capitoli.map((c) => [c.slug, c.titolo]), p.programma, { multipla: true, libera: suPochi(), colonne: 2, numerata: true });
  function vistaProgramma() {
    const titolo = conCrediti ? tr("Quali argomenti sono nel tuo programma?") : suPochi() ? `${tr("Su quali argomenti è")} ${W().il}?` : tr("Quali argomenti devi preparare?");
    const sotto = conCrediti ? tr("Sono tutti selezionati. Togli quelli che il tuo docente non chiede all’esame.") : suPochi() ? tr("Scegli gli argomenti che devi preparare.") : tr("Sono tutti selezionati. Togli quelli che non ti servono.");
    return `
      <h2 id="pe-titolo" tabindex="-1">${titolo}</h2>
      <p class="pe-sotto">${sotto}</p>
      <div class="pe-argomenti">${elencoArgomenti()}</div>
      <p class="pe-conta" aria-live="polite">${contaProgramma()}</p>
      <label class="pe-cerca"><span>${conCrediti ? tr("Non trovi una voce del tuo programma? Cercala") : tr("Non trovi un argomento? Cercalo")}</span>
        <input type="search" name="cerca" maxlength="60" autocomplete="off" value="${html(ricerca)}" placeholder="${tr("Per esempio:")} ${html(minuscola(catalogo.capitoli.flatMap((c) => c.voci || [])[0]?.t || catalogo.capitoli[0].titolo))}"></label>
      <div class="pe-trova" aria-live="polite">${esitoRicerca()}</div>
      <div class="pe-aggiunti">${listaAggiunti()}</div>`;
  }
  const contaProgramma = () => `${plurale(p.programma.length, tr("argomento"), tr("argomenti"))} ${tr("su")} ${catalogo.capitoli.length} ${conCrediti ? tr("nel tuo programma") : tr("da preparare")}.`;
  // Dopo una scelta nella schermata del programma si ridisegnano solo elenco, esito della ricerca e conteggio.
  function aggiornaProgramma() {
    const metti = (selettore, contenuto) => {
      const nodo = corpo.querySelector(selettore);
      if (nodo) nodo.innerHTML = contenuto;
    };
    metti('.pe-argomenti', elencoArgomenti());
    metti('.pe-trova', esitoRicerca());
    metti('.pe-aggiunti', listaAggiunti());
    metti('.pe-conta', contaProgramma());
  }

  /* ---------- Da dove parti ---------- */
  function vistaScuola() {
    const elenco = `${lista('scuola', SCUOLE, p.scuola, { colonne: 2 })}
      ${altro('scuolaAltro', tr("Scrivi la tua scuola o il tuo diploma"), tr("Per esempio: liceo sportivo, diploma conseguito in Romania"))}`;
    if (tipo === 'verifica')
      return `
      <h2 id="pe-titolo" tabindex="-1">${tr("Che scuola frequenti?")}</h2>
      ${elenco}
      <fieldset class="pe-gruppo"><legend>${tr("Voto di")} ${html(tr(catalogo.disciplina || 'matematica'))} ${tr("nell’ultima pagella")}</legend>${scala('voto', VOTI, p.voto)}</fieldset>`;
    return `
      <h2 id="pe-titolo" tabindex="-1">${conCrediti ? tr("Che scuola hai fatto?") : tr("Che scuola hai fatto o stai finendo?")}</h2>
      ${elenco}
      <fieldset class="pe-gruppo"><legend>${conCrediti ? tr("Voto di matematica all’ultimo anno") : tr("Ultimo voto di matematica in pagella")}</legend>${scala('voto', VOTI, p.voto)}</fieldset>
      <fieldset class="pe-gruppo"><legend>${conCrediti ? tr("Sei diplomato") : tr("Il diploma")}</legend>${scala('diploma', diplomaDi(catalogo), p.diploma)}</fieldset>`;
  }
  function vistaBasi() {
    return `
      <h2 id="pe-titolo" tabindex="-1">${tr("Come ti trovi con le basi?")}</h2>
      <p class="pe-sotto">${tr("Sono gli strumenti che")} ${html(catalogo.nome)} ${tr("dà per noti fin dalla prima lezione.")}</p>
      ${tabella('pre', prerequisitiDi(catalogo), SICUREZZA, p.prerequisiti)}`;
  }
  function vistaStudio() {
    const titolo = conCrediti ? `${tr("Com’è andata finora con")} ${html(catalogo.nome)}?` : tipo === 'verifica' ? tr("Come va con questi argomenti?") : chiedeTentativi ? tr("Com’è andata finora?") : tr("Dove ti blocchi?");
    const lezioni = chiedeLezioni ? `<fieldset class="pe-gruppo"><legend>${conCrediti ? tr("Lezioni del corso che hai seguito") : tr("Lezioni in classe che hai seguito su questi argomenti")}</legend>${scala('lezioni', LEZIONI, p.lezioni)}</fieldset>` : '';
    const tentativi = chiedeTentativi ? `<fieldset class="pe-gruppo"><legend>${{ esame: tr("L’esame"), test: tr("Il test"), concorso: tr("Il concorso") }[tipo]}</legend>${scala('tentativi', TENTATIVI, p.tentativi)}</fieldset>` : '';
    return `
      <h2 id="pe-titolo" tabindex="-1">${titolo}</h2>
      ${lezioni}${tentativi}
      <fieldset class="pe-gruppo"><legend>${tr("Dove ti blocchi")} <i>${tr("Anche più di una risposta")}</i></legend>${lista('blocco', BLOCCHI.map(([v, t]) => [v, t]), p.blocchi, { multipla: true, libera: true, colonne: 2 })}
        ${altro('bloccoAltro', tr("Scrivi dove ti blocchi"), tr("Per esempio: capisco gli esercizi svolti, ma da solo non parto"))}</fieldset>`;
  }
  const delProgramma = () => catalogo.capitoli.filter((c) => p.programma.includes(c.slug));
  function vistaCapitoli() {
    return `
      <h2 id="pe-titolo" tabindex="-1">${tr("A che punto sei, argomento per argomento?")}</h2>
      <p class="pe-sotto">${tr("Una risposta per riga. Chi non ha ancora cominciato lascia «")}${html(LIVELLI[0][1])}».</p>
      ${tabella('cap', delProgramma().map((c) => [c.slug, c.titolo, catalogo.capitoli.indexOf(c) + 1]), LIVELLI, p.capitoli, LIVELLI[0][0])}`;
  }

  /* ---------- Il tuo tempo ---------- */
  function vistaTempo() {
    return `
      <h2 id="pe-titolo" tabindex="-1">${tr("Quanto tempo hai per studiare?")}</h2>
      <fieldset class="pe-gruppo"><legend>${tr("Giorni della settimana")}</legend>
        <div class="pe-scala giorni" style="--n:7">${GIORNI.map(([g, n]) => `<label><input type="checkbox" name="giorno" value="${g}" ${p.giorni.includes(g) ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset class="pe-gruppo"><legend>${tr("Quanto studi")} ${html(catalogo.nome)} ${tr("in un giorno")}</legend>
        ${scala('minuti', MINUTI_POSSIBILI.map((m) => [m, durataBreve(m)]), p.minuti)}
      </fieldset>
      <div class="pe-ritmo" aria-live="polite">${ritmo()}</div>
      <label class="pe-nota"><span>${tr("Vuoi aggiungere qualcosa sulla tua situazione?")} <i>${tr("Facoltativo")}</i></span>
        <textarea name="nota" rows="2" maxlength="240" placeholder="${tr("Per esempio: in settimana lavoro, oppure il docente non chiede le dimostrazioni.")}">${html(p.nota || '')}</textarea></label>`;
  }
  function ritmo() {
    const oggi = mezzanotte(adesso());
    const date = giorniDiStudio(oggi, p.esame ? daIso(p.esame) : null, p.giorni);
    if (!date.length) return `<p class="pe-ritmo-testo">${tr("Scegli almeno un giorno della settimana.")}</p>`;
    const inizio = aggiungi(oggi, -((oggi.getDay() + 6) % 7));
    const fine = p.esame ? daIso(p.esame) : aggiungi(oggi, 6 * 7);
    const chiavi = new Set(date.map(iso));
    let caselle = '';
    for (let d = inizio; d <= fine; d = aggiungi(d, 1)) {
      const k = iso(d);
      caselle += `<i class="${k === p.esame ? 'esame' : chiavi.has(k) ? 'studio' : d <= oggi ? 'passato' : ''}"></i>`;
    }
    return `
      <div class="pe-calendario" aria-hidden="true">${caselle}</div>
      <p class="pe-ritmo-testo">${p.esame ? `${tr("Da domani")} ${W().al}` : tr("Nelle prossime sei settimane")} ${tr("hai")} <b>${plurale(date.length, tr("giorno di studio"), tr("giorni di studio"))}</b>, ${ore(date.length * p.minuti)} ${tr("in tutto.")}</p>`;
  }

  /* ---------- La tua guida ---------- */
  // Il risultato dell'analisi (scelte di Carmine del 30/11/2026): le tre cifre, dove sei oggi, dove devi arrivare,
  // il percorso con le ore. Nessun accenno all'acquisto e nessun lucchetto: il prezzo compare solo dopo «Sì, lo voglio».
  const simbolo = (d) => `<svg class="pg-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const G = {
    calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    partenza: '<circle cx="12" cy="10" r="3"/><path d="M12 21c-5-5-7-8-7-11a7 7 0 0 1 14 0c0 3-2 6-7 11Z"/>',
    bandiera: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    basi: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    ripasso: '<path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.7L4 15.5M4 20v-4.5h4.5"/>',
    libro: '<path d="M12 5v15M3 4h4a6 6 0 0 1 5 2 6 6 0 0 1 5-2h4v14h-4a6 6 0 0 0-5 2 6 6 0 0 0-5-2H3Z"/>',
    lezioni: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7"/>',
    tentativi: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    prova: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    salita: '<path d="m3 20 6-11 4 6 2-3 6 8Z"/>',
    bersaglio: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    scheda: '<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="m9 13 2 2 4-4"/>',
    matita: '<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/>',
    cronometro: '<circle cx="12" cy="14" r="7"/><path d="M12 14V10M10 3h4M12 3v4"/>',
    centro: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z"/>',
    strada: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>',
  };
  function vistaGuida() {
    const x = dx();
    const P = x.parole;
    const servono = oreTonde(x.minutiNecessari),
      hai = oreTonde(x.minutiDisponibili);
    let titolo,
      rimedi = [];
    // Rimedi che riportano a una domanda già fatta: da lì «Aggiorna la guida» torna a questa schermata.
    const torna = (ic, faseDi, testo) => `<button type="button" data-act="rimedio" data-fase="${faseDi}">${simbolo(G[ic])}${testo}</button>`;
    const altraData = torna('bandiera', 'data', conCrediti ? tr("Un appello più lontano") : tr("Un’altra data"));
    if (!x.giorniDisponibili) {
      titolo = `${tr("Ti servono")} ${servono} ${tr("ore di studio.")}`;
      rimedi = [torna('calendario', 'tempo', tr("Altri giorni della settimana")), x.esame ? altraData : ''];
    } else if (!x.esame) {
      titolo = `${tr("Ti servono")} ${servono} ${tr("ore di studio.")}`;
    } else if (x.basta) {
      titolo = `${tr("Ti servono")} ${servono} ${tr("ore di studio. Ne hai")} ${hai}${tr(": il tempo basta.")}`;
    } else {
      const anche = (nuovi) => (nuovi.length === 1 ? `${nuovi[0] === 0 ? tr("la") : tr("il")} ${NOMI_GIORNI[nuovi[0]]}` : elenco(nuovi.map((g) => NOMI_GIORNI[g])));
      // Sul ritmo: più ore, più giorni, una via di mezzo. Si applicano subito e la guida si ricalcola.
      const ritmi = aggiustamenti(catalogo, p, adesso()).map((a) => {
        const dati = `${a.giorni ? ` data-giorni="${a.giorni.join(',')}"` : ''}${a.minuti ? ` data-minuti="${a.minuti}"` : ''}`;
        const testo = maiuscola(a.tipo === 'giorni' ? `${tr("anche")} ${anche(a.nuovi)}` : a.tipo === 'minuti' ? `${durata(a.minuti)} ${tr("al giorno")}` : `${durata(a.minuti)} ${tr("al giorno, anche")} ${anche(a.nuovi)}`);
        return `<button type="button" data-act="aggiusta"${dati}>${simbolo(G[a.tipo === 'giorni' ? 'calendario' : 'cronometro'])}${testo}</button>`;
      });
      titolo = `${tr("Ti servono")} ${servono} ${tr("ore di studio. Fino")} ${P.al}${tr(" ne hai ")}${hai}.`;
      rimedi = [...ritmi, altraData, delProgramma().length > 1 ? torna('libro', 'programma', tr("Meno argomenti")) : ''];
    }
    rimedi = rimedi.filter(Boolean);
    const tasti = rimedi.length ? `<div class="pg-rimedi"><p>${rimedi.length > 1 ? tr("Come rimediare: scegli un modo") : tr("Come rimediare")}</p><div class="pe-aggiusta">${rimedi.join('')}</div></div>` : '';

    // Tre cifre: quanto serve, quanto c'è, quando finisce. Sotto, il ritmo scelto in una riga.
    const fine = x.fineStudio || x.finisceIl;
    const cifre = `
      <div class="pe-cifre">
        <p><b>${servono}</b><span>${tr("ore di studio che servono")}</span></p>
        ${x.esame && x.giorniDisponibili ? `<p class="${x.basta ? 'ok' : 'no'}"><b>${hai}</b><span>${tr("ore che hai fino")} ${P.al}</span></p>` : ''}
        ${fine ? `<p><b>${html(dataBreve(fine))}</b><span>${x.basta || !x.esame ? tr("fine del percorso") : tr("fine del percorso a questo ritmo")}</span></p>` : ''}
      </div>`;
    const ritmo = !x.giorniDisponibili
      ? `${tr("Fra oggi e")} ${lingua === 'de' ? P.al : P.il}${lingua === 'fr' ? '' : ' '}${tr("non cade nessuno dei giorni della settimana che hai scelto.")}`
      : `${simbolo(G.calendario)}${x.esame ? `${plurale(x.giorniDisponibili, tr("giorno"), tr("giorni"))} × ${durataBreve(p.minuti)}` : `${plurale(p.giorni.length, tr("giorno"), tr("giorni"))} ${tr("a settimana ×")} ${durataBreve(p.minuti)}`}${
          x.basta && x.giorniDiMargine ? ` · ${plurale(x.giorniDiMargine, tr("giorno"), tr("giorni"))} ${tr("di margine")}` : ''
        }`;

    // Dove sei oggi: scale con la casella dello studente accesa, conteggi scritti con la barra che si riempie.
    const pezzo = (ic, testo) => `<li>${simbolo(G[ic])}<span>${testo}</span></li>`;
    const gradini = (ic, etichetta, voci, qui) => `<li class="pg-quanto"><p>${simbolo(G[ic])}<span>${etichetta}</span></p><span class="pg-scala">${voci.map((v, k) => `<i${k === qui ? ' class="qui"' : ''}>${v}</i>`).join('')}</span></li>`;
    const quanto = (ic, etichetta, n, su, extra = '') =>
      `<li class="pg-quanto"><p>${simbolo(G[ic])}<span>${etichetta}</span><b>${n} ${tr("su")} ${su}</b></p><span class="pg-carica" aria-hidden="true"><i style="width:${(100 * n) / Math.max(1, su)}%"></i>${extra}</span></li>`;
    const nPre = prerequisitiDi(catalogo).length,
      nRip = x.prerequisitiDaRipassare.length;
    const nArg = x.daStudiare + x.daConsolidare + x.daRipassare;
    const tentativo = { prima: tr("1º tentativo"), una: tr("2º tentativo"), piu: tr("3º tentativo o più") }[p.tentativi];
    const oggi = [
      gradini('basi', tr("Basi"), [tr("da ricostruire"), tr("con lacune"), tr("solide")], { deboli: 0, lacune: 1, solide: 2 }[x.basi]),
      nPre ? quanto('ripasso', tr("Prerequisiti sicuri"), nPre - nRip, nPre) : '',
      nArg ? quanto('libro', tr("Argomenti che sai già"), x.daRipassare, nArg, x.daConsolidare ? `<i class="meta" style="width:${(100 * x.daConsolidare) / nArg}%"></i>` : '') : '',
      nArg && x.daConsolidare ? `<li class="pg-nota-quanto">${tr("più")} ${x.daConsolidare} ${tr("da consolidare")}</li>` : '',
      chiedeLezioni && p.lezioni ? gradini('lezioni', tr("Lezioni seguite"), [tr("nessuna"), tr("meno di metà"), tr("più di metà"), tr("tutte")], { no: 0, poche: 1, molte: 2, tutte: 3 }[p.lezioni]) : '',
      chiedeTentativi && tentativo ? pezzo('tentativi', tentativo) : '',
    ].join('');

    // Dove devi arrivare: data, prova, livello, obiettivo, programma.
    const nomeProva = P.il.replace(/^(l’|il |la |lo |le |the |el |die |den )/, '').replace(/^./, (c) => c.toUpperCase());
    const meta = [
      pezzo('calendario', x.esame ? `${nomeProva} ${tr("il")} ${html(dataMese(x.esame))}` : tr("Senza una data")),
      conCrediti ? pezzo('prova', html(x.prova)) : '',
      conCrediti ? pezzo('salita', `${tr("Prova di livello")} ${LIVELLO_PROVA[x.livelloProva]}`) : '',
      tipo === 'precorso' ? '' : pezzo('bersaglio', `${tr("Obiettivo:")} ${html(minuscola(x.obiettivo))}${x.obiettivoVoto ? `, ${html(minuscola(x.obiettivoVoto))}` : ''}`),
      pezzo('libro', `${plurale(x.capitoliNelProgramma, tr("argomento"), tr("argomenti"))} ${tr("in programma")}${x.capitoliEsclusi ? ` ${tr("su")} ${catalogo.capitoli.length}` : ''}${conCrediti ? ` · ${x.cfu} CFU${x.cfuDichiarati ? '' : ` ${tr("(non indicati da te)")}`}` : ''}`),
    ].join('');
    const aggiunti = x.aggiunti.length ? `<p class="pg-avviso">${tr("Aggiunti da te:")} ${html(x.aggiunti.join(', '))}${tr(". Non compaiono fra i titoli di")} ${html(catalogo.nome)}${tr(", quindi nel conto delle ore non ci sono.")}</p>` : '';
    const nota = String(p.nota || '').trim();
    const precisazioni = nota ? `<section class="pe-precisazioni"><h3>${tr("Hai aggiunto")}</h3><p>«${html(nota)}»</p></section>` : '';

    // Il percorso: una strada da oggi alla prova. Su ogni tappa i simboli con il numero da raggiungere e le ore.
    const freccia = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const meta1 = (ic, n, cosa) => `<span class="pg-meta" title="${cosa}">${simbolo(G[ic])}<b>${n}</b><span class="pe-solo-lettori"> ${cosa}</span></span>`;
    const mete = (t) => {
      if (t.tipo === 'prerequisiti') return `<details class="pg-elenco"><summary>${plurale(t.argomenti.length, tr("argomento"), tr("argomenti"))}${freccia}</summary><span>${html(t.argomenti.map((a, k) => (k ? minuscola(a) : a)).join(', '))}</span></details>`;
      if (t.tipo === 'simulazioni') return `<span class="pg-meta">${simbolo(G.cronometro)}${tr("prove a tempo")}</span>`;
      if (t.livello === 'so') return t.domande ? meta1('cronometro', t.domande, tr("domande a tempo")) : '';
      const paragrafi = catalogo.capitoli.find((c) => c.slug === t.slug)?.teoria?.length || 0;
      return `${t.livello === 'errori' || !paragrafi ? '' : meta1('libro', paragrafi, tr("paragrafi di teoria"))}${meta1('scheda', t.schede, tr("schede svolte"))}${t.dafare ? meta1('matita', t.dafare, tr("esercizi da fare")) : ''}`;
    };
    const conDomande = x.tappe.some((t) => t.livello === 'so' && t.domande);
    const piuLunga = Math.max(...x.tappe.map((t) => t.minuti));
    let segnato = false;
    const nodoProva = (dopo) => `<li class="pg-nodo ${dopo ? 'no' : 'ok'}"><span class="pg-n">${simbolo(G.bandiera)}</span><p><b>${nomeProva}</b>${x.esame ? ` · ${html(dataMese(x.esame))}` : ''}${dopo ? `<small>${tr("le tappe sotto restano fuori")}</small>` : ''}</p></li>`;
    const strada = x.tappe
      .map((t, i) => {
        const date = !t.inizio ? '' : iso(t.inizio) === iso(t.fine) ? html(dataBreve(t.inizio)) : `${html(dataBreve(t.inizio))} – ${html(dataBreve(t.fine))}`;
        const limite = x.esame && !t.inizio && !segnato ? nodoProva(true) : '';
        if (limite) segnato = true;
        return `${limite}<li class="pg-tappa ${t.tipo}${t.inizio ? '' : ' fuori'}">
          <span class="pg-n">${i + 1}</span>
          <div>
            <p class="pg-nome">${html(t.nome)}</p>
            <p class="pg-sotto">${mete(t)}</p>
            <span class="pg-peso" style="--q:${(t.minuti / piuLunga).toFixed(3)}" aria-hidden="true"><i></i></span>
          </div>
          <p class="pg-dx"><b>${ore(t.minuti)}</b>${date ? `<time>${date}</time>` : ''}</p></li>`;
      })
      .join('');
    const arrivo = segnato ? '' : x.esame ? nodoProva(false) : `<li class="pg-nodo ok"><span class="pg-n">${simbolo(G.bandiera)}</span><p><b>${tr("Fine del percorso")}</b>${fine ? ` · ${html(dataMese(fine))}` : ''}</p></li>`;
    // Le difficoltà indicate: che cosa la guida mette al centro; quella scritta a mano si riporta.
    const centro = [x.blocchi.length ? `${tr("Al centro:")} ${html(elenco(x.blocchi.map((b) => b.insiste)))}` : '', x.bloccoScritto ? `«${html(x.bloccoScritto)}»` : '']
      .filter(Boolean)
      .map((t) => `<p class="pg-centro">${simbolo(G.centro)}${t}</p>`)
      .join('');

    return `
      <h2 id="pe-titolo" tabindex="-1">${titolo}</h2>
      ${cifre}
      <div class="pg-ritmo"><p>${ritmo}</p></div>
      ${tasti}
      <div class="pg-ponte">
        <section><h3>${simbolo(G.partenza)}${tr("Dove sei oggi")}</h3><ul>${oggi}</ul></section>
        <span class="pg-arco" aria-hidden="true"><svg viewBox="0 0 40 16" width="40" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h34M30 2l6 6-6 6"/></svg></span>
        <section><h3>${simbolo(G.bandiera)}${tr("Dove devi arrivare")}</h3><ul>${meta}</ul></section>
      </div>
      ${aggiunti}${precisazioni}
      <section class="pg-percorso">
        <h3>${simbolo(G.strada)}${tr("Il tuo percorso")}<small>${x.tappe.length} ${tr("tappe ·")} ${plurale(servono, tr("ora"), tr("ore"))}</small></h3>
        ${centro}
        <p class="pg-legenda"><span>${simbolo(G.libro)}${tr("paragrafi di teoria")}</span><span>${simbolo(G.scheda)}${tr("schede svolte")}</span><span>${simbolo(G.matita)}${tr("esercizi da fare")}</span>${conDomande ? `<span>${simbolo(G.cronometro)}${tr("domande a tempo")}</span>` : ''}</p>
        <ol class="pg-strada">
          <li class="pg-nodo via"><span class="pg-n">${simbolo(G.partenza)}</span><p><b>${tr("Oggi")}</b></p></li>
          ${strada}${arrivo}
        </ol>
      </section>
      ${possiede ? '' : `<p class="pg-vuoi">${tr("Vuoi seguire questo percorso?")}</p>`}`;
  }

  /* ---------- Accesso completo ---------- */
  function vistaAccesso() {
    const x = dx();
    const sc = scontoAttuale();
    const pr = prezzo(catalogo, { primoAcquisto, offerta: sc });
    const comprende = [
      `${tr("la teoria di")} ${tot.capitoli} ${tr("capitoli")}`,
      `${tot.schede} ${tr("schede svolte")}`,
      tot.dafare ? `${tot.dafare} ${tr("esercizi da fare")}` : '',
      tot.domande ? `${tot.domande} ${tr("domande a tempo")}` : '',
      tot.domande ? { esame: tr("la simulazione d’esame"), verifica: tr("la simulazione di verifica") }[tipo] || tr("le simulazioni a tempo") : '',
      catalogo.studioGuidato ? tr("lo Studio guidato") : '',
    ].filter(Boolean);
    const titolo = `${tr("Il percorso si segue con")} ${html(catalogo.nome)}${tr(" completa")}${sc ? `${tr(", con il")} ${sc.percentuale}${tr("% di sconto")}` : ''}`;
    return `
      <h2 id="pe-titolo" tabindex="-1">${titolo}</h2>
      <p class="pe-sotto">${plurale(x.tappe.length, tr("tappa"), tr("tappe"))}, ${plurale(oreTonde(x.minutiNecessari), tr("ora"), tr("ore"))} ${tr("di studio: teoria, schede svolte ed esercizi di ogni argomento.")}</p>
      <div class="pe-cassa">
        ${sc ? `<div class="pe-biglietto"><p><b>−${sc.percentuale}%</b></p><p class="pe-scade">${tr("Scade tra")} <b data-conto></b></p></div>` : ''}
        <dl>
          <div><dt>${html(catalogo.titolo)}</dt><dd>${euro(pr.pieno)}</dd></div>
          ${pr.perc ? `<div><dt>${pr.daOfferta ? tr("Offerta riservata") : tr("Sconto primo acquisto")} (${pr.perc}%)</dt><dd>−${euro(pr.sconto)}</dd></div>` : ''}
          <div class="tot"><dt>${tr("Totale")}</dt><dd>${euro(pr.totale)}</dd></div>
        </dl>
        <p class="pe-cassa-nota">${tr("Pagamento unico, accesso senza scadenza.")}</p>
      </div>
      <p class="pe-comprende">${tr("Comprende")} ${elenco(comprende)}.</p>
      <p class="pe-confronto">${tr("Una lezione individuale di")}${lingua === 'fr' && (catalogo.lezioneMinuti === 60 || !catalogo.lezioneMinuti) ? ' d’' : lingua === 'fr' ? ' de ' : ' '}${catalogo.lezioneMinuti === 60 || !catalogo.lezioneMinuti ? tr("un’ora") : `${catalogo.lezioneMinuti} ${tr("minuti")}`} ${tr("costa")} ${euro(catalogo.lezione * 100)}.</p>`;
  }

  /* ---------- Disegno e passaggi ---------- */
  const viste = { corso: vistaCorso, data: vistaData, prova: vistaProva, programma: vistaProgramma, scuola: vistaScuola, basi: vistaBasi, studio: vistaStudio, capitoli: vistaCapitoli, tempo: vistaTempo, guida: vistaGuida, accesso: vistaAccesso };
  const completa = {
    // Chi sceglie «altro» scrive che cosa intende prima di continuare.
    corso: () => Boolean(p.corso) && (p.corso !== 'altro' || scrittoBene(p.corsoAltro)),
    data: () => (Boolean(p.esame) || p.senzaData) && (!conCrediti || p.cfuNonSo || (p.cfu >= CFU_MINIMI && p.cfu <= CFU_MASSIMI)),
    prova: () => Boolean(p.obiettivo) && (tipo === 'verifica' ? Boolean(p.prova) : !conCrediti || (Boolean(p.prova) && (p.prova !== 'altra' || scrittoBene(p.provaAltro)))),
    programma: () => delProgramma().length > 0,
    scuola: () => Boolean(p.scuola && p.voto && (tipo === 'verifica' || p.diploma)) && (p.scuola !== 'altro' || scrittoBene(p.scuolaAltro)),
    basi: () => prerequisitiDi(catalogo).every(([k]) => p.prerequisiti[k]),
    studio: () => (!chiedeLezioni || Boolean(p.lezioni)) && (!chiedeTentativi || Boolean(p.tentativi)) && p.blocchi.length > 0 && (!p.blocchi.includes('altro') || scrittoBene(p.bloccoAltro)),
    capitoli: () => true,
    tempo: () => p.giorni.length > 0,
  };
  let contoAllaRovescia = 0;
  // Vero quando una domanda è stata riaperta da un rimedio della guida: avanti e indietro riportano alla guida.
  let daRimedio = false;
  function disegna() {
    const i = FASI.indexOf(fase);
    sezione.textContent = fase !== 'guida' ? SEZIONI[fase] : conCrediti ? `${tr("La tua guida per l’esame di")} ${catalogo.nome}` : `${tr("La tua guida ·")} ${catalogo.nome}`;
    passo.textContent = i < DOMANDE ? `${i + 1} ${tr("di")} ${DOMANDE}` : '';
    const q = Math.min(1, (i + 1) / DOMANDE);
    barra.style.setProperty('--q', q);
    barra.setAttribute('aria-valuenow', Math.round(q * 100));
    dialogo.dataset.fase = fase;
    corpo.innerHTML = viste[fase]();
    corpo.scrollTop = 0;
    indietro.hidden = i === 0;
    aggiornaPiede();
    clearInterval(contoAllaRovescia);
    const orologio = corpo.querySelector('[data-conto]');
    const sc = scontoAttuale();
    if (orologio && sc) {
      const batti = () => {
        const sec = Math.max(0, Math.floor((sc.scade - Date.now()) / 1000));
        orologio.textContent = [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60].map((n) => String(n).padStart(2, '0')).join(':');
      };
      batti();
      contoAllaRovescia = setInterval(batti, 1000);
    }
    if (dialogo.open) corpo.querySelector('h2')?.focus({ preventScroll: true });
  }
  function aggiornaPiede() {
    let testo = tr("Continua"),
      nota = '';
    if (fase === 'tempo') testo = tr("Prepara la mia guida");
    if (daRimedio && fase !== 'guida' && fase !== 'accesso') testo = tr("Aggiorna la guida");
    if (fase === 'guida') testo = possiede ? tr("Chiudi") : tr("Sì, lo voglio");
    if (fase === 'accesso') {
      testo = `${tr("Sblocca")} ${catalogo.nome} · ${euro(prezzo(catalogo, { primoAcquisto, offerta: scontoAttuale() }).totale)}`;
      nota = `<button type="button" class="pe-link pe-resta" data-act="chiudi">${tr("Continuo con le schede gratuite")}</button>`;
    }
    avanti.textContent = testo;
    avanti.disabled = completa[fase] ? !completa[fase]() : false;
    notaPiede.innerHTML = nota;
  }
  // Schermate già contate in questa pagina: tornando indietro non si contano due volte.
  const contate = new Set();
  function vai(nuova) {
    fase = nuova;
    if (nuova === 'guida') {
      p.fatto = true;
      salva();
      aggiornaAvvio();
    }
    disegna();
    if (!contate.has(nuova)) {
      contate.add(nuova);
      misura(nuova === 'guida' || nuova === 'accesso' ? nuova : `f-${nuova}`);
    }
  }
  // Conteggio anonimo dei passaggi, per sapere dove gli studenti si fermano (/api/evento, come il resto del sito).
  function misura(tappa) {
    // In prova non si conta; neppure quando il ruolo GM arriva dopo l'apertura (la classe la mette Base.astro).
    if (inProva || document.documentElement.classList.contains('gm-anteprima') || document.documentElement.classList.contains('conto-gm')) return;
    try {
      navigator.sendBeacon?.('/api/evento', new Blob([JSON.stringify({ e: `pe-${tappa}`, m: materia })], { type: 'application/json' }));
    } catch {
      /* la misura non deve mai fermare il percorso */
    }
  }

  dialogo.addEventListener('change', (e) => {
    const { name, value, checked } = e.target;
    if (name === 'esame') {
      const oggi = mezzanotte(adesso());
      const valida = value && giorniFra(oggi, daIso(value)) >= 2 && giorniFra(oggi, daIso(value)) <= 365;
      p.esame = valida ? value : '';
      if (valida) p.senzaData = false;
      const senza = corpo.querySelector('[name="senza"]');
      if (senza) senza.checked = p.senzaData;
      corpo.querySelector('.pe-esito-data').innerHTML = esitoData();
    }
    if (name === 'senza') {
      p.senzaData = checked;
      if (checked) {
        p.esame = '';
        corpo.querySelector('[name="esame"]').value = '';
      }
      corpo.querySelector('.pe-esito-data').innerHTML = esitoData();
    }
    if (name === 'cfu') {
      p.cfuNonSo = value === '0';
      p.cfuAltro = value === 'altro';
      p.cfu = p.cfuAltro ? crediti(corpo.querySelector('[name="cfuScritto"]')?.value) : Number(value);
    }
    if (['corso', 'prova', 'obiettivo', 'scuola', 'voto', 'diploma', 'lezioni', 'tentativi'].includes(name)) p[name] = value;
    if (name === 'blocco') {
      const scelti = new Set(checked ? [...p.blocchi, value] : p.blocchi.filter((b) => b !== value));
      p.blocchi = BLOCCHI.map((b) => b[0]).filter((b) => scelti.has(b));
    }
    // Scelto «altro», il cursore va nella casella in cui scrivere che cosa si intende.
    if (e.target.checked && (value === 'altro' || value === 'altra')) corpo.querySelector(`[name="${name}Altro"], [name="${name}Scritto"]`)?.focus();
    // Superiori: scelta una verifica o un'interrogazione gli argomenti partono vuoti, altrimenti tutti scelti
    // (finché lo studente non li ha toccati).
    if (name === 'prova' && tipo === 'verifica' && !p.programmaScelto) p.programma = SU_POCHI_ARGOMENTI.includes(value) ? [] : tutti;
    if (name === 'programma') {
      p.programmaScelto = true;
      const scelti = new Set(checked ? [...p.programma, value] : p.programma.filter((s) => s !== value));
      p.programma = catalogo.capitoli.map((c) => c.slug).filter((s) => scelti.has(s));
      aggiornaProgramma();
      corpo.querySelector(`[name="programma"][value="${value}"]`)?.focus({ preventScroll: true });
    }
    if (name.startsWith('pre:')) p.prerequisiti = { ...p.prerequisiti, [name.slice(4)]: value };
    if (name.startsWith('cap:')) p.capitoli = { ...p.capitoli, [name.slice(4)]: value };
    if (name === 'giorno') {
      const g = Number(value);
      p.giorni = checked ? [...new Set([...p.giorni, g])].sort((a, b) => a - b) : p.giorni.filter((x) => x !== g);
      corpo.querySelector('.pe-ritmo').innerHTML = ritmo();
    }
    if (name === 'minuti') {
      p.minuti = Number(value);
      corpo.querySelector('.pe-ritmo').innerHTML = ritmo();
    }
    salva();
    aggiornaPiede();
  });

  // Caselle di testo: si salvano a ogni battuta, senza ridisegnare la schermata.
  const crediti = (testo) => {
    const n = Math.round(Number(testo));
    return n >= CFU_MINIMI && n <= CFU_MASSIMI ? n : 0;
  };
  dialogo.addEventListener('input', (e) => {
    const { name, value } = e.target;
    if (name === 'cerca') {
      ricerca = value;
      corpo.querySelector('.pe-trova').innerHTML = esitoRicerca();
      return;
    }
    if (name === 'nota') p.nota = value.slice(0, 240);
    else if (['corsoAltro', 'provaAltro', 'scuolaAltro', 'bloccoAltro'].includes(name)) p[name] = value.slice(0, 80);
    else if (name === 'cfuScritto') p.cfu = p.cfuAltro ? crediti(value) : p.cfu;
    else return;
    salva();
    aggiornaPiede();
  });

  dialogo.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const a = b.dataset.act;
    if (a === 'chiudi') return dialogo.close();
    if (a === 'rapida') {
      p.esame = iso(aggiungi(mezzanotte(adesso()), Number(b.dataset.giorni)));
      p.senzaData = false;
      salva();
      return disegna();
    }
    if (a === 'vai') return vai(b.dataset.fase);
    if (a === 'rimedio') {
      daRimedio = true;
      return vai(b.dataset.fase);
    }
    if (a === 'rimetti') {
      p.programmaScelto = true;
      const scelti = new Set([...p.programma, b.dataset.slug]);
      p.programma = catalogo.capitoli.map((c) => c.slug).filter((s) => scelti.has(s));
      salva();
      aggiornaProgramma();
      return aggiornaPiede();
    }
    if (a === 'aggiungi' || a === 'togli') {
      if (a === 'aggiungi' && ricerca.trim()) {
        p.aggiunti = [...p.aggiunti, ricerca.trim().slice(0, 60)].slice(-8);
        ricerca = '';
        corpo.querySelector('[name="cerca"]').value = '';
      }
      if (a === 'togli') p.aggiunti = p.aggiunti.filter((_, k) => k !== Number(b.dataset.k));
      salva();
      return aggiornaProgramma();
    }
    if (a === 'aggiusta') {
      if (b.dataset.giorni) p.giorni = b.dataset.giorni.split(',').map(Number);
      if (b.dataset.minuti) p.minuti = Number(b.dataset.minuti);
      salva();
      aggiornaAvvio();
      return disegna();
    }
    if (daRimedio && (a === 'indietro' || a === 'avanti') && fase !== 'guida' && fase !== 'accesso') {
      daRimedio = false;
      return vai('guida');
    }
    if (a === 'indietro') return vai(FASI[FASI.indexOf(fase) - 1]);
    if (a !== 'avanti') return;
    if (fase === 'guida') return possiede ? dialogo.close() : vai('accesso');
    if (fase === 'accesso') {
      misura('acquisto');
      const indirizzo = `${lingua === 'it' ? '' : '/' + lingua}/acquisto?${new URLSearchParams({ tipo: 'materia', slug: materia })}`;
      return opzioni.vaiA ? opzioni.vaiA(indirizzo) : location.assign(indirizzo);
    }
    return vai(FASI[FASI.indexOf(fase) + 1]);
  });
  dialogo.addEventListener('close', () => {
    clearInterval(contoAllaRovescia);
    const url = new URL(location.href);
    if (url.searchParams.has('anteprima-esame')) {
      url.searchParams.delete('anteprima-esame');
      history.replaceState(history.state, '', url);
    }
  });

  /* ---------- Riga nella pagina ---------- */
  const etichetta = avvio.querySelector('[data-pe-testo]');
  const apri = avvio.querySelector('[data-pe-apri]');
  function aggiornaAvvio() {
    if (!p.fatto) {
      etichetta.textContent = conCrediti ? `${tr("Una guida personale per l’esame di")} ${catalogo.nome}${tr(": ore di studio e tappe sul tuo programma")}` : `${tr("Una guida personale per")} ${tipo === 'test' || tipo === 'precorso' ? tr("il ") : ''}${catalogo.nome}${tr(": ore di studio e tappe sui tuoi argomenti")}`;
      apri.textContent = tr("Prepara la guida");
      return;
    }
    const x = dx();
    const prima = x.tappe.find((t) => t.inizio);
    etichetta.innerHTML = prima ? `${tr("La tua guida:")} ${ore(x.minutiNecessari)} ${tr("in")} ${x.tappe.length} ${tr("tappe. Si parte da")} <b>${html(prima.nome)}</b>.` : tr("La tua guida");
    apri.textContent = tr("Apri la guida");
  }
  aggiornaAvvio();
  avvio.hidden = false;
  function apriDialogo() {
    if (dialogo.open || document.querySelector('dialog[open]')) return;
    ritiraInvito?.();
    fase = p.fatto ? 'guida' : FASI[0];
    daRimedio = false;
    dialogo.showModal();
    disegna();
    // «aperto» vale anche per la schermata da cui si parte, che quindi non si conta a parte.
    contate.add(fase);
    misura('aperto');
    if (opzioni.origine === 'orientamento') misura('da-orientamento');
  }
  apri.addEventListener('click', apriDialogo);

  /* ---------- Invito discreto ---------- */
  // Apertura «A», scelta da Carmine il 29/11/2026 fra tre proposte: la guida non si apre da sola. Compare un
  // cartoncino in basso con due tasti, e la finestra si apre solo se lo studente lo chiede.
  //   A chi     iscritti senza nessuna materia acquistata e senza una guida già fatta
  //   Quando    alla terza pagina della materia nella visita o dopo quattro minuti, in un momento di pausa
  //             (arrivo su una pagina, fine della scheda); subito davanti a una scheda riservata
  //   Mai       con una finestra aperta, in modalità Concentrazione, mentre si scrive, con l'avviso dei cookie
  //   Quante    dopo «Non ora» tace sette giorni; dopo due rifiuti non torna da solo (resta la riga nella pagina)
  // In anteprima compare dopo pochi secondi a ogni caricamento, senza ricordare i rifiuti. Per i GM valgono
  // le regole vere (pagine, minuti, silenzio dopo «Non ora»), anche se l'account ha già la materia.
  let ritiraInvito = null;
  function avviaInvito() {
    const regole = { pagine: 3, secondi: 240, silenzioGiorni: 7, rifiutiMassimi: 2, attesa: 1500, subito: 0, ...opzioni.invito };
    const destinatario = inProva || (io && !io.materie?.length);
    if (!destinatario || p.fatto) return;
    const leggi = (magazzino, k) => {
      try {
        return JSON.parse(magazzino.getItem(k) || 'null') || {};
      } catch {
        return {};
      }
    };
    const scrivi = (magazzino, k, v) => {
      try {
        magazzino.setItem(k, JSON.stringify(v));
      } catch {
        /* senza memoria l'invito vale per questa pagina */
      }
    };
    const chiaveInvito = 'percorso-esame:invito';
    const stato = opzioni.anteprima ? {} : leggi(localStorage, chiaveInvito);
    if (stato.aperto || (stato.rifiuti || 0) >= regole.rifiutiMassimi || (stato.fino || 0) > Date.now()) return;
    const ricorda = (modifica) => {
      Object.assign(stato, modifica);
      if (!opzioni.anteprima) scrivi(localStorage, chiaveInvito, stato);
    };

    // Interesse: pagine della materia viste in questa visita e secondi passati sulle sue pagine.
    const chiaveVisita = `percorso-esame:visita:${materia}`;
    const visita = leggi(sessionStorage, chiaveVisita);
    visita.pagine = [...new Set([...(visita.pagine || []), location.pathname])];
    visita.secondi = visita.secondi || 0;
    scrivi(sessionStorage, chiaveVisita, visita);
    const alLucchetto = Boolean(document.querySelector('.svolgimento-riservato'));
    const interessato = () => alLucchetto || visita.pagine.length >= regole.pagine || visita.secondi >= regole.secondi;
    // Pausa: l'interesse c'era già all'arrivo sulla pagina, oppure lo studente è arrivato in fondo alla scheda.
    let pausa = false;
    let carta = null;
    let fatto = false;
    const occupato = () =>
      document.hidden ||
      Boolean(document.querySelector('dialog[open]')) ||
      document.documentElement.matches('.studio-concentrato, .con-consenso') ||
      /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
    const prova = () => {
      if (!fatto && pausa && interessato() && !occupato()) mostra();
    };

    const fine = document.createElement('div');
    (avvio.closest('main, article') || avvio.parentElement).append(fine);
    const vista = new IntersectionObserver((voci) => {
      if (!voci.some((v) => v.isIntersecting)) return;
      pausa = true;
      prova();
    });
    vista.observe(fine);
    if (regole.subito || interessato()) {
      setTimeout(() => {
        pausa = true;
        if (regole.subito) visita.secondi = Math.max(visita.secondi, regole.secondi);
        prova();
      }, regole.subito || regole.attesa);
    }
    const orologio = setInterval(() => {
      if (document.hidden) return;
      visita.secondi++;
      if (visita.secondi % 5 === 0) scrivi(sessionStorage, chiaveVisita, visita);
      prova();
    }, 1000);
    const smetti = () => {
      fatto = true;
      clearInterval(orologio);
      vista.disconnect();
      fine.remove();
    };

    function mostra() {
      smetti();
      carta = document.createElement('aside');
      carta.className = 'pe-invito';
      carta.setAttribute('aria-label', `${tr("Guida per")} ${catalogo.nome}`);
      const fino = TIPI[tipo].parole.al;
      const domanda = {
        esame: catalogo.corsi?.length ? tr("Hai un esame del semestre filtro?") : `${tr("Hai l’esame di")} ${html(catalogo.nome)}?`,
        verifica: `${tr("Hai una verifica di")} ${html(tr(catalogo.disciplina || 'matematica'))}?`,
        test: `${tr("Stai preparando il")} ${html(catalogo.nome)}?`,
        concorso: tr("Stai preparando un concorso?"),
        precorso: tr("Stai per cominciare l’università?"),
      }[tipo];
      carta.innerHTML = `
        <p class="pe-invito-titolo">${domanda}</p>
        <p class="pe-invito-testo">${
          alLucchetto
            ? `${tr("Prima di decidere, guarda quante ore di studio ti servono e quali tappe ti portano")} ${fino}.`
            : `${tr("Ti preparo una guida personale: le ore di studio che ti servono e le tappe fino")} ${fino}.`
        }</p>
        <div><button type="button" class="pe-invito-si">${tr("Prepara la guida")}</button><button type="button" class="pe-invito-no">${tr("Non ora")}</button></div>`;
      document.body.append(carta);
      misura('invito');
      carta.querySelector('.pe-invito-si').addEventListener('click', () => {
        misura('invito-si');
        apriDialogo();
      });
      carta.querySelector('.pe-invito-no').addEventListener('click', () => {
        misura('invito-no');
        ricorda({ rifiuti: (stato.rifiuti || 0) + 1, fino: Date.now() + regole.silenzioGiorni * 86400000 });
        togli(true);
      });
    }
    function togli(conDissolvenza) {
      const c = carta;
      carta = null;
      if (!c) return;
      if (!conDissolvenza) return c.remove();
      c.classList.add('via');
      setTimeout(() => c.remove(), 260);
    }
    // Aperta la guida (dall'invito o dalla riga nella pagina), l'invito ha finito il suo compito.
    ritiraInvito = () => {
      if (!fatto) smetti();
      ricorda({ aperto: true });
      togli(false);
    };
  }
  if (opzioni.apriSubito) apriDialogo();
  else if (opzioni.invito) avviaInvito();
  return { apri: apriDialogo, dialogo };
}
