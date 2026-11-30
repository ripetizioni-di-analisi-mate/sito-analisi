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
  MODELLO,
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
  [1, 'Lun'],
  [2, 'Mar'],
  [3, 'Mer'],
  [4, 'Gio'],
  [5, 'Ven'],
  [6, 'Sab'],
  [0, 'Dom'],
];
const NOMI_GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const BASI = { solide: 'Solide', lacune: 'Con lacune', deboli: 'Da ricostruire' };
const LIVELLO_PROVA = { alto: 'alto', medio: 'medio', base: 'di base' };
// Ricerca di una voce del programma: senza accenti né apostrofi, parole generiche escluse, finale di parola
// libera così «integrali» trova «integrale».
const norma = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const GENERICHE = new Set('di del dello della dei degli delle il lo la le gli un una uno ed con per in da su tra fra al allo alla ai alle nel nella che teorema teoremi formula formule regola regole criterio criteri definizione definizioni metodo metodi'.split(' '));
const radice = (t) => (t.length >= 5 ? t.replace(/[aeio]$/, '') : t);

const html = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const euro = (cent) => (cent / 100).toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });
const fmt = (opzioni) => new Intl.DateTimeFormat('it-IT', opzioni);
const dataBreve = (d) => fmt({ day: 'numeric', month: 'short' }).format(d).replace(/\./g, '');
const dataLunga = (d) => fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(d);
const dataMese = (d) => fmt({ day: 'numeric', month: 'long' }).format(d);
const plurale = (n, uno, molti) => `${n} ${n === 1 ? uno : molti}`;
const oreTonde = (minuti) => Math.max(1, Math.round(minuti / 60));
const ore = (minuti) => plurale(oreTonde(minuti), 'ora', 'ore');
const durataBreve = (m) => ({ 30: '30 min', 60: '1 ora', 90: '1 ora e mezza' })[m] || `${m / 60} ore`;
const durata = (m) => ({ 30: '30 minuti', 60: 'un’ora', 90: 'un’ora e mezza' })[m] || `${m / 60} ore`;
const elenco = (v) => (v.length <= 1 ? v.join('') : `${v.slice(0, -1).join(', ')} ${/^e/i.test(v.at(-1)) ? 'ed' : 'e'} ${v.at(-1)}`);
const minuscola = (s) => s.charAt(0).toLowerCase() + s.slice(1);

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
  const SEZIONI = { corso: TIPI[tipo].sezione, data: TIPI[tipo].sezione, prova: TIPI[tipo].sezione, programma: TIPI[tipo].sezione, scuola: 'Da dove parti', basi: 'Da dove parti', studio: 'Da dove parti', capitoli: 'Da dove parti', tempo: 'Il tuo tempo', guida: 'La tua guida', accesso: 'Accesso completo' };
  const W = () => paroleDi(catalogo, p);
  const chiedeLezioni = conCrediti || tipo === 'verifica';
  const chiedeTentativi = conCrediti || tipo === 'test' || tipo === 'concorso';
  const tutti = catalogo.capitoli.map((c) => c.slug);
  const suPochi = () => tipo === 'verifica' && SU_POCHI_ARGOMENTI.includes(p.prova);
  const chiave = `percorso-esame:${materia}`;
  const archivioProva = opzioni.anteprima && opzioni.archivioProva;

  const salvato = (() => {
    try {
      return archivioProva ? archivioProva.leggi(catalogo) : JSON.parse(localStorage.getItem(chiave) || 'null');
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
      if (archivioProva) archivioProva.salva({ v: 3, p });
      else localStorage.setItem(chiave, JSON.stringify({ v: 3, p }));
    } catch {
      /* senza memoria la guida vale per questa visita */
    }
  };

  const dialogo = document.createElement('dialog');
  dialogo.className = 'pe';
  dialogo.setAttribute('aria-labelledby', 'pe-titolo');
  dialogo.innerHTML = `
    <header class="pe-testa">
      <div class="pe-avanzamento"><span class="pe-sezione"></span><span class="pe-passo"></span><i role="progressbar" aria-label="Avanzamento" aria-valuemin="0" aria-valuemax="100"></i></div>
      <button type="button" class="pe-chiudi" data-act="chiudi" aria-label="Chiudi">${IC.chiudi}</button>
    </header>
    <div class="pe-corpo" tabindex="-1"></div>
    <footer class="pe-piede">
      <button type="button" class="pe-indietro" data-act="indietro">Indietro</button>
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
      <h2 id="pe-titolo" tabindex="-1">Che corso di laurea frequenti?</h2>
      <p class="pe-sotto">Il livello della prova di ${html(catalogo.nome)} cambia da un corso all’altro.</p>
      ${lista('corso', corsiDi(catalogo), p.corso, { colonne: 2 })}
      ${altro('corsoAltro', 'Scrivi il tuo corso di laurea', 'Per esempio: Scienze geologiche')}`;
  }
  function vistaData() {
    const oggi = mezzanotte(adesso());
    const rapide =
      tipo === 'verifica'
        ? [[7, 'Tra una settimana'], [14, 'Tra 2 settimane'], [21, 'Tra 3 settimane'], [30, 'Tra un mese']]
        : [[14, 'Tra 2 settimane'], [30, 'Tra un mese'], [60, 'Tra 2 mesi'], [90, 'Tra 3 mesi']];
    return `
      <h2 id="pe-titolo" tabindex="-1">${tipo === 'precorso' ? 'Quando cominciano i corsi?' : `Quando hai ${W().il}?`}</h2>
      <div class="pe-data">
        <label class="pe-campo-data"><span>${conCrediti ? 'Data dell’appello' : 'Data'}</span>
          <input type="date" name="esame" min="${iso(aggiungi(oggi, 2))}" max="${iso(aggiungi(oggi, 365))}" value="${html(p.esame)}"></label>
        <div class="pe-rapide" role="group" aria-label="Scelte rapide">
          ${rapide.map(([n, t]) => `<button type="button" data-act="rapida" data-giorni="${n}">${t}</button>`).join('')}
        </div>
      </div>
      <label class="pe-senza"><input type="checkbox" name="senza" ${p.senzaData ? 'checked' : ''}> Non ho ancora una data</label>
      <div class="pe-esito-data" aria-live="polite">${esitoData()}</div>
      ${
        conCrediti
          ? `<fieldset class="pe-gruppo"><legend>Crediti dell’esame (CFU)</legend>
        ${scala('cfu', [...CFU_POSSIBILI.map((c) => [c, String(c)]), ['altro', 'Altro'], ['0', 'Non lo so']], p.cfuNonSo ? '0' : p.cfuAltro ? 'altro' : p.cfu || '')}
        <label class="pe-altro numero"><span>Quanti crediti vale il tuo esame?</span><input type="number" name="cfuScritto" min="${CFU_MINIMI}" max="${CFU_MASSIMI}" step="1" inputmode="numeric" value="${p.cfuAltro && p.cfu ? p.cfu : ''}"></label>
      </fieldset>`
          : ''
      }`;
  }
  function esitoData() {
    if (p.senzaData || !p.esame) return '';
    const n = giorniFra(mezzanotte(adesso()), daIso(p.esame));
    return `<p class="pe-conto"><b>${n}</b><span>${n === 1 ? 'giorno' : 'giorni'} ${W().al}<small>${html(dataLunga(daIso(p.esame)))}</small></span></p>`;
  }
  function vistaProva() {
    const voto = (domanda) => `<fieldset class="pe-gruppo"><legend>${domanda}</legend>${scala('obiettivo', obiettiviDi(catalogo).map(([v, t, , d]) => [v, `${t}, ${d}`]), p.obiettivo, 'alta')}</fieldset>`;
    if (tipo === 'verifica')
      return `
      <h2 id="pe-titolo" tabindex="-1">Che cosa devi preparare?</h2>
      ${lista('prova', proveSuperiori(catalogo).map(([v, t]) => [v, t]), p.prova, { colonne: 2 })}
      ${voto('A che voto punti?')}`;
    if (!conCrediti)
      return `
      <h2 id="pe-titolo" tabindex="-1">A che punteggio punti?</h2>
      ${scala('obiettivo', obiettiviDi(catalogo).map(([v, t, , d]) => [v, `${t}, ${d}`]), p.obiettivo, 'alta')}`;
    return `
      <h2 id="pe-titolo" tabindex="-1">Com’è fatta la prova?</h2>
      ${lista('prova', PROVE, p.prova, { colonne: 2 })}
      ${altro('provaAltro', 'Descrivi la tua prova', 'Per esempio: due prove parziali e un orale')}
      ${voto('A che voto punti?')}`;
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
      return `<p>«${html(testo)}» non compare fra i titoli di teoria ed esercizi di ${html(catalogo.nome)}.</p>
        ${giaAggiunto ? '' : `<button type="button" class="pe-link" data-act="aggiungi">${conCrediti ? 'Aggiungilo al mio programma' : 'Aggiungilo ai miei argomenti'}</button>`}`;
    }
    const riga = (r) => {
      const c = catalogo.capitoli[r.i];
      const dove = r.voce.capitolo ? '' : `: ${html(r.voce.t)}${r.voce.come ? ` (${html(r.voce.come)})` : r.voce.scheda ? ' (scheda svolta)' : ''}`;
      const fuori = !p.programma.includes(c.slug);
      return `<p><b>${r.i + 1}. ${html(c.titolo)}</b>${dove}${fuori ? ` <button type="button" class="pe-link" data-act="rimetti" data-slug="${c.slug}">${conCrediti ? 'Rimettilo nel programma' : 'Aggiungilo'}</button>` : ''}</p>`;
    };
    return `<p>«${html(testo)}» è ${trovati.length === 1 ? 'in questo argomento' : 'in questi argomenti'}.</p>${trovati.map(riga).join('')}`;
  }
  const listaAggiunti = () =>
    p.aggiunti.length
      ? `<span>Aggiunti da te</span>${p.aggiunti.map((a, k) => `<button type="button" data-act="togli" data-k="${k}" aria-label="Togli ${html(a)}">${html(a)}<i aria-hidden="true">×</i></button>`).join('')}`
      : '';
  // Nelle superiori, per una verifica o un'interrogazione, gli argomenti partono vuoti e lo studente sceglie i suoi.
  const elencoArgomenti = () => lista('programma', catalogo.capitoli.map((c) => [c.slug, c.titolo]), p.programma, { multipla: true, libera: suPochi(), colonne: 2, numerata: true });
  function vistaProgramma() {
    const titolo = conCrediti ? 'Quali argomenti sono nel tuo programma?' : suPochi() ? `Su quali argomenti è ${W().il}?` : 'Quali argomenti devi preparare?';
    const sotto = conCrediti ? 'Sono tutti selezionati. Togli quelli che il tuo docente non chiede all’esame.' : suPochi() ? 'Scegli gli argomenti che devi preparare.' : 'Sono tutti selezionati. Togli quelli che non ti servono.';
    return `
      <h2 id="pe-titolo" tabindex="-1">${titolo}</h2>
      <p class="pe-sotto">${sotto}</p>
      <div class="pe-argomenti">${elencoArgomenti()}</div>
      <p class="pe-conta" aria-live="polite">${contaProgramma()}</p>
      <label class="pe-cerca"><span>${conCrediti ? 'Non trovi una voce del tuo programma? Cercala' : 'Non trovi un argomento? Cercalo'}</span>
        <input type="search" name="cerca" maxlength="60" autocomplete="off" value="${html(ricerca)}" placeholder="Per esempio: ${html((catalogo.capitoli.flatMap((c) => c.voci || [])[0]?.t || catalogo.capitoli[0].titolo).toLowerCase())}"></label>
      <div class="pe-trova" aria-live="polite">${esitoRicerca()}</div>
      <div class="pe-aggiunti">${listaAggiunti()}</div>`;
  }
  const contaProgramma = () => `${plurale(p.programma.length, 'argomento', 'argomenti')} su ${catalogo.capitoli.length} ${conCrediti ? 'nel tuo programma' : 'da preparare'}.`;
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
      ${altro('scuolaAltro', 'Scrivi la tua scuola o il tuo diploma', 'Per esempio: liceo sportivo, diploma conseguito in Romania')}`;
    if (tipo === 'verifica')
      return `
      <h2 id="pe-titolo" tabindex="-1">Che scuola frequenti?</h2>
      ${elenco}
      <fieldset class="pe-gruppo"><legend>Voto di ${html(catalogo.disciplina || 'matematica')} nell’ultima pagella</legend>${scala('voto', VOTI, p.voto)}</fieldset>`;
    return `
      <h2 id="pe-titolo" tabindex="-1">${conCrediti ? 'Che scuola hai fatto?' : 'Che scuola hai fatto o stai finendo?'}</h2>
      ${elenco}
      <fieldset class="pe-gruppo"><legend>${conCrediti ? 'Voto di matematica all’ultimo anno' : 'Ultimo voto di matematica in pagella'}</legend>${scala('voto', VOTI, p.voto)}</fieldset>
      <fieldset class="pe-gruppo"><legend>${conCrediti ? 'Sei diplomato' : 'Il diploma'}</legend>${scala('diploma', diplomaDi(catalogo), p.diploma)}</fieldset>`;
  }
  function vistaBasi() {
    return `
      <h2 id="pe-titolo" tabindex="-1">Come ti trovi con le basi?</h2>
      <p class="pe-sotto">Sono gli strumenti che ${html(catalogo.nome)} dà per noti fin dalla prima lezione.</p>
      ${tabella('pre', prerequisitiDi(catalogo), SICUREZZA, p.prerequisiti)}`;
  }
  function vistaStudio() {
    const titolo = conCrediti ? `Com’è andata finora con ${html(catalogo.nome)}?` : tipo === 'verifica' ? 'Come va con questi argomenti?' : chiedeTentativi ? 'Com’è andata finora?' : 'Dove ti blocchi?';
    const lezioni = chiedeLezioni ? `<fieldset class="pe-gruppo"><legend>${conCrediti ? 'Lezioni del corso che hai seguito' : 'Lezioni in classe che hai seguito su questi argomenti'}</legend>${scala('lezioni', LEZIONI, p.lezioni)}</fieldset>` : '';
    const tentativi = chiedeTentativi ? `<fieldset class="pe-gruppo"><legend>${{ esame: 'L’esame', test: 'Il test', concorso: 'Il concorso' }[tipo]}</legend>${scala('tentativi', TENTATIVI, p.tentativi)}</fieldset>` : '';
    return `
      <h2 id="pe-titolo" tabindex="-1">${titolo}</h2>
      ${lezioni}${tentativi}
      <fieldset class="pe-gruppo"><legend>Dove ti blocchi <i>Anche più di una risposta</i></legend>${lista('blocco', BLOCCHI.map(([v, t]) => [v, t]), p.blocchi, { multipla: true, libera: true, colonne: 2 })}
        ${altro('bloccoAltro', 'Scrivi dove ti blocchi', 'Per esempio: capisco gli esercizi svolti, ma da solo non parto')}</fieldset>`;
  }
  const delProgramma = () => catalogo.capitoli.filter((c) => p.programma.includes(c.slug));
  function vistaCapitoli() {
    return `
      <h2 id="pe-titolo" tabindex="-1">A che punto sei, argomento per argomento?</h2>
      <p class="pe-sotto">Una risposta per riga. Chi non ha ancora cominciato lascia «${html(LIVELLI[0][1])}».</p>
      ${tabella('cap', delProgramma().map((c) => [c.slug, c.titolo, catalogo.capitoli.indexOf(c) + 1]), LIVELLI, p.capitoli, LIVELLI[0][0])}`;
  }

  /* ---------- Il tuo tempo ---------- */
  function vistaTempo() {
    return `
      <h2 id="pe-titolo" tabindex="-1">Quanto tempo hai per studiare?</h2>
      <fieldset class="pe-gruppo"><legend>Giorni della settimana</legend>
        <div class="pe-scala giorni" style="--n:7">${GIORNI.map(([g, n]) => `<label><input type="checkbox" name="giorno" value="${g}" ${p.giorni.includes(g) ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset class="pe-gruppo"><legend>Quanto studi ${html(catalogo.nome)} in un giorno</legend>
        ${scala('minuti', MINUTI_POSSIBILI.map((m) => [m, durataBreve(m)]), p.minuti)}
      </fieldset>
      <div class="pe-ritmo" aria-live="polite">${ritmo()}</div>
      <label class="pe-nota"><span>Vuoi aggiungere qualcosa sulla tua situazione? <i>Facoltativo</i></span>
        <textarea name="nota" rows="2" maxlength="240" placeholder="Per esempio: in settimana lavoro, oppure il docente non chiede le dimostrazioni.">${html(p.nota || '')}</textarea></label>`;
  }
  function ritmo() {
    const oggi = mezzanotte(adesso());
    const date = giorniDiStudio(oggi, p.esame ? daIso(p.esame) : null, p.giorni);
    if (!date.length) return `<p class="pe-ritmo-testo">Scegli almeno un giorno della settimana.</p>`;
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
      <p class="pe-ritmo-testo">${p.esame ? `Da domani ${W().al}` : 'Nelle prossime sei settimane'} hai <b>${plurale(date.length, 'giorno di studio', 'giorni di studio')}</b>, ${ore(date.length * p.minuti)} in tutto.</p>`;
  }

  /* ---------- La tua guida ---------- */
  function vistaGuida() {
    const x = dx();
    const P = x.parole;
    const servono = oreTonde(x.minutiNecessari),
      hai = oreTonde(x.minutiDisponibili);
    let titolo,
      frase,
      rimedio = '';
    if (!x.giorniDisponibili) {
      titolo = `Ti servono ${servono} ore di studio.`;
      frase = `Fra oggi e ${P.il} non cade nessuno dei giorni della settimana che hai scelto.`;
      rimedio = `<div class="pe-aggiusta"><button type="button" data-act="vai" data-fase="tempo">Cambia i giorni</button></div>`;
    } else if (!x.esame) {
      titolo = `Ti servono ${servono} ore di studio.`;
      frase = x.finisceIl ? `Studiando ${durata(p.minuti)} per ${plurale(p.giorni.length, 'giorno', 'giorni')} a settimana, il percorso finisce il ${html(dataMese(x.finisceIl))}.` : '';
    } else if (x.basta) {
      titolo = `Ti servono ${servono} ore di studio. Ne hai ${hai}: il tempo basta.`;
      frase = `Il percorso finisce il ${html(dataMese(x.fineStudio))}${x.giorniDiMargine ? `, con ${plurale(x.giorniDiMargine, 'giorno', 'giorni')} di studio di margine prima ${P.del}` : ''}.`;
    } else {
      const agg = aggiustamenti(catalogo, p, adesso());
      const anche = (nuovi) => (nuovi.length === 1 ? `${nuovi[0] === 0 ? 'la' : 'il'} ${NOMI_GIORNI[nuovi[0]]}` : elenco(nuovi.map((g) => NOMI_GIORNI[g])));
      const bottoni = agg
        .map((a) => {
          const dati = `${a.giorni ? ` data-giorni="${a.giorni.join(',')}"` : ''}${a.minuti ? ` data-minuti="${a.minuti}"` : ''}`;
          const testo = a.tipo === 'giorni' ? `Studia anche ${anche(a.nuovi)}` : a.tipo === 'minuti' ? `Studia ${durata(a.minuti)} al giorno` : `Studia ${durata(a.minuti)} al giorno, anche ${anche(a.nuovi)}`;
          return `<button type="button" data-act="aggiusta"${dati}>${testo}</button>`;
        })
        .join('');
      titolo = `Ti servono ${servono} ore di studio. Fino ${P.al} ne hai ${hai}.`;
      frase = `Con ${plurale(x.giorniDisponibili, 'giorno', 'giorni')} da ${durata(p.minuti)} copri il ${Math.floor(x.copertura * 100)}% del percorso.`;
      rimedio = bottoni
        ? `<div class="pe-aggiusta">${bottoni}</div>`
        : `<p class="pe-rimedio">Anche con ${durata(MINUTI_POSSIBILI.at(-1))} al giorno, tutti i giorni, il tempo non basta.</p>
           <div class="pe-aggiusta"><button type="button" data-act="vai" data-fase="data">${conCrediti ? 'Scegli un appello più lontano' : 'Cambia la data'}</button></div>`;
    }

    // Tre cifre: quanto serve, quanto c'è, quando finisce.
    const fine = x.fineStudio || x.finisceIl;
    const cifre = `
      <div class="pe-cifre">
        <p><b>${servono}</b><span>ore di studio che servono</span></p>
        ${x.esame && x.giorniDisponibili ? `<p class="${x.basta ? 'ok' : 'no'}"><b>${hai}</b><span>ore che hai fino ${P.al}</span></p>` : ''}
        ${fine ? `<p><b>${html(dataBreve(fine))}</b><span>${x.basta || !x.esame ? 'fine del percorso' : 'fine del percorso a questo ritmo'}</span></p>` : ''}
      </div>`;

    const argomenti = [x.daStudiare ? `${x.daStudiare} da studiare` : '', x.daConsolidare ? `${x.daConsolidare} da consolidare` : '', x.daRipassare ? `${x.daRipassare} in ripasso` : ''].filter(Boolean).join(', ');
    const lezioni = { tutte: 'Tutte le lezioni seguite', molte: 'Più della metà delle lezioni seguite', poche: 'Meno della metà delle lezioni seguite', no: 'Nessuna lezione seguita' }[p.lezioni] || '';
    const tentativi = { prima: 'primo tentativo', una: 'già provato una volta', piu: 'già provato più volte' }[p.tentativi] || '';
    const diploma = p.diploma === 'scuola' ? 'ancora a scuola' : x.diploma ? `diploma ${minuscola(x.diploma)}` : '';
    const disciplina = catalogo.disciplina || 'matematica';
    const partenza = [
      [
        'Basi',
        `<b>${BASI[x.basi]}</b><small>${html(
          (tipo === 'verifica' ? [x.scuola, x.voto ? `${x.voto} in ${disciplina} nell’ultima pagella` : ''] : [x.scuola, x.voto ? `${x.voto} in matematica` : '', diploma]).filter(Boolean).join(', '),
        )}</small>`,
      ],
      prerequisitiDi(catalogo).length ? ['Prerequisiti', x.prerequisitiDaRipassare.length ? `Da ripassare<small>${html(x.prerequisitiDaRipassare.map(minuscola).join(', '))}</small>` : 'Tutti sicuri'] : null,
      ['Argomenti', argomenti],
      chiedeLezioni ? ['Finora', `${lezioni}${chiedeTentativi && tentativi ? `<small>${tentativi}</small>` : ''}`] : chiedeTentativi ? ['Finora', tentativi.charAt(0).toUpperCase() + tentativi.slice(1)] : null,
    ].filter(Boolean);
    const quando = x.esame ? html(dataMese(x.esame)) : 'senza una data';
    const traguardo = { verifica: x.prova, test: catalogo.nome, concorso: 'Concorso', precorso: 'Inizio dei corsi' }[tipo];
    const righeArgomenti = [
      'Argomenti',
      `${x.capitoliEsclusi ? `${x.capitoliNelProgramma} su ${catalogo.capitoli.length}` : `${[1, 8, 11].includes(x.capitoliNelProgramma) ? 'Tutti gli' : 'Tutti i'} ${x.capitoliNelProgramma}${conCrediti ? ' del programma' : ''}`}${
        x.capitoliEsclusi && conCrediti ? `<small>${plurale(x.capitoliEsclusi, 'argomento escluso', 'argomenti esclusi')} dal tuo programma</small>` : ''
      }${x.aggiunti.length ? `<small>Aggiunti da te: ${html(x.aggiunti.join(', '))}. Non compaiono fra i titoli di ${html(catalogo.nome)}: nel conto delle ore non ci sono.</small>` : ''}`,
    ];
    const arrivo = conCrediti
      ? [
          ['Esame', `${html(x.corso)}<small>${x.cfu} CFU${x.cfuDichiarati ? '' : ' (valore usato quando i crediti non sono indicati)'}${x.esame ? `, ${html(dataMese(x.esame))}` : ''}</small>`],
          ['Prova', `${html(x.prova)}<small>livello ${LIVELLO_PROVA[x.livelloProva]}</small>`],
          ['Obiettivo', `${html(x.obiettivo)}<small>${html(x.obiettivoVoto)}</small>`],
          righeArgomenti,
        ]
      : [['Traguardo', `${html(traguardo)}<small>${quando}</small>`], tipo === 'precorso' ? null : ['Obiettivo', `${html(x.obiettivo)}<small>${html(x.obiettivoVoto)}</small>`], righeArgomenti].filter(Boolean);
    const nota = String(p.nota || '').trim();
    const precisazioni = nota ? `<section class="pe-precisazioni"><h3>Hai aggiunto</h3><p>«${html(nota)}»</p></section>` : '';
    const scheda = (titoloScheda, righe) => `<section><h3>${titoloScheda}</h3><dl>${righe.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`;

    const NOMI_FASE = { basi: 'Prima di cominciare', programma: conCrediti ? 'Il programma' : 'Gli argomenti', esame: `Prima ${P.del}` };
    let faseCorrente = '';
    const righe = x.tappe
      .map((t, i) => {
        const quando = !t.inizio
          ? x.esame
            ? `oltre ${P.il}`
            : 'oltre sei settimane'
          : iso(t.inizio) === iso(t.fine)
            ? html(dataBreve(t.inizio))
            : `${html(dataBreve(t.inizio))} – ${html(dataBreve(t.fine))}`;
        const cosa =
          t.tipo === 'prerequisiti'
            ? `${html(t.argomenti.map((a, k) => (k ? minuscola(a) : a)).join(', '))}.`
            : t.tipo === 'simulazioni'
              ? tipo === 'concorso' || tipo === 'precorso'
                ? 'Prove complete a tempo.'
                : `Prove complete a tempo, come ${TIPI[tipo].parole.al}.`
              : t.livello === 'so'
                ? 'Domande a tempo per tenerlo allenato.'
                : t.livello === 'errori'
                  ? 'Schede svolte ed esercizi da fare sui passaggi che sbagli.'
                  : `Teoria, ${t.schede} schede svolte, ${t.dafare} esercizi da fare.`;
        const riservato = t.tipo === 'simulazioni' ? `riservate a chi ha ${html(catalogo.nome)}` : t.riservate && t.livello !== 'so' ? `${plurale(t.riservate, 'scheda riservata', 'schede riservate')} su ${t.schede}` : '';
        const stato = t.tipo === 'capitolo' ? `${t.stato}<span>hai indicato «${html(t.dichiarato)}»</span>` : t.stato;
        const testa = t.fase !== faseCorrente ? `<li class="pe-fase">${NOMI_FASE[t.fase]}</li>` : '';
        faseCorrente = t.fase;
        return `${testa}<li class="pe-tappa ${t.tipo} ${t.livello || ''}${t.inizio ? '' : ' fuori'}${t.inizio && !t.completa ? ' parziale' : ''}">
          <time>${quando}</time>
          <span class="pe-tappa-n">${i + 1}</span>
          <div>
            <p class="pe-tappa-nome">${html(t.nome)}</p>
            <p class="pe-tappa-stato">${stato}</p>
            <p class="pe-tappa-cosa">${cosa}${riservato ? ` <span class="pe-tappa-chiusa">${IC.lucchetto}${riservato}</span>` : ''}</p>
          </div>
          <b class="pe-tappa-ore">${ore(t.minuti)}</b></li>`;
      })
      .join('');

    // Le difficoltà indicate e ciò che la guida mette al centro per ciascuna; quella scritta a mano si riporta.
    const virgolette = (v) => elenco(v.map((t) => `«${html(minuscola(t))}»`));
    const insiste = [
      x.blocchi.length ? `Ti blocchi su ${virgolette(x.blocchi.map((b) => b.testo))}: in ogni tappa la guida mette al centro ${html(elenco(x.blocchi.map((b) => b.insiste)))}.` : '',
      x.bloccoScritto ? `${x.blocchi.length ? 'Hai scritto anche' : 'Hai scritto che ti blocchi qui'}: «${html(x.bloccoScritto)}».` : '',
    ]
      .filter(Boolean)
      .map((t) => `<p class="pe-insiste">${t}</p>`)
      .join('');

    return `
      <h2 id="pe-titolo" tabindex="-1">${titolo}</h2>
      ${frase ? `<p class="pe-sotto pe-esito-frase">${frase}</p>` : ''}
      ${rimedio}
      ${cifre}
      <div class="pe-due">${scheda('Punto di partenza', partenza)}${scheda('Punto di arrivo', arrivo)}</div>
      ${precisazioni}
      <section class="pe-percorso">
        <h3>Il percorso in ${x.tappe.length} tappe</h3>
        ${insiste}
        <ol class="pe-tappe-lista">${righe}</ol>
      </section>
      <p class="pe-stima">${
        conCrediti
          ? `Stima costruita sulle ${MODELLO.oreCfu} ore di impegno per credito previste per gli esami universitari, corretta con le tue risposte.`
          : 'Stima costruita sul materiale di ogni argomento (teoria, esercizi svolti, esercizi da fare), corretta con le tue risposte.'
      }</p>`;
  }

  /* ---------- Accesso completo ---------- */
  function vistaAccesso() {
    const x = dx();
    const sc = scontoAttuale();
    const pr = prezzo(catalogo, { primoAcquisto, offerta: sc });
    const comprende = [
      `la teoria di ${tot.capitoli} capitoli`,
      `${tot.schede} schede svolte`,
      tot.dafare ? `${tot.dafare} esercizi da fare` : '',
      tot.domande ? `${tot.domande} domande a tempo` : '',
      tot.domande ? { esame: 'la simulazione d’esame', verifica: 'la simulazione di verifica' }[tipo] || 'le simulazioni a tempo' : '',
      catalogo.studioGuidato ? 'lo Studio guidato' : '',
    ].filter(Boolean);
    const titolo = sc ? `${html(catalogo.nome)} completa, con il ${sc.percentuale}% di sconto` : `${html(catalogo.nome)} completa`;
    const n = x.primaRiservata ? x.tappe.indexOf(x.primaRiservata) + 1 : 0;
    const nellaGuida = x.schedeRiservate ? `La tua guida usa ${plurale(x.schedeRiservate, 'scheda riservata', 'schede riservate')}, a partire dalla tappa ${n}: ${html(x.primaRiservata.nome)}.` : '';
    return `
      <h2 id="pe-titolo" tabindex="-1">${titolo}</h2>
      ${nellaGuida ? `<p class="pe-sotto">${nellaGuida}</p>` : ''}
      <div class="pe-cassa">
        ${sc ? `<div class="pe-biglietto"><p><b>−${sc.percentuale}%</b></p><p class="pe-scade">Scade tra <b data-conto></b></p></div>` : ''}
        <dl>
          <div><dt>${html(catalogo.titolo)}</dt><dd>${euro(pr.pieno)}</dd></div>
          ${pr.perc ? `<div><dt>${pr.daOfferta ? 'Offerta riservata' : 'Sconto primo acquisto'} (${pr.perc}%)</dt><dd>−${euro(pr.sconto)}</dd></div>` : ''}
          <div class="tot"><dt>Totale</dt><dd>${euro(pr.totale)}</dd></div>
        </dl>
        <p class="pe-cassa-nota">Pagamento unico, accesso senza scadenza.</p>
      </div>
      <p class="pe-comprende">Comprende ${elenco(comprende)}.</p>
      <p class="pe-confronto">Una lezione individuale di ${catalogo.lezioneMinuti === 60 || !catalogo.lezioneMinuti ? 'un’ora' : `${catalogo.lezioneMinuti} minuti`} costa ${euro(catalogo.lezione * 100)}.</p>`;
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
  function disegna() {
    const i = FASI.indexOf(fase);
    sezione.textContent = fase !== 'guida' ? SEZIONI[fase] : conCrediti ? `La tua guida per l’esame di ${catalogo.nome}` : `La tua guida · ${catalogo.nome}`;
    passo.textContent = i < DOMANDE ? `${i + 1} di ${DOMANDE}` : '';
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
    let testo = 'Continua',
      nota = '';
    if (fase === 'tempo') testo = 'Prepara la mia guida';
    if (fase === 'guida') testo = possiede ? 'Chiudi' : `Vedi ${catalogo.nome} completa`;
    if (fase === 'accesso') {
      testo = `Sblocca ${catalogo.nome} · ${euro(prezzo(catalogo, { primoAcquisto, offerta: scontoAttuale() }).totale)}`;
      nota = '<button type="button" class="pe-link pe-resta" data-act="chiudi">Continuo con le schede gratuite</button>';
    }
    avanti.textContent = testo;
    avanti.disabled = completa[fase] ? !completa[fase]() : false;
    notaPiede.innerHTML = nota;
  }
  function vai(nuova) {
    fase = nuova;
    if (nuova === 'guida') {
      p.fatto = true;
      salva();
      aggiornaAvvio();
    }
    disegna();
    if (nuova === 'guida' || nuova === 'accesso') misura(nuova);
  }
  // Conteggio anonimo dei passaggi, per sapere dove gli studenti si fermano (/api/evento, come il resto del sito).
  function misura(tappa) {
    if (inProva) return;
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
    if (a === 'indietro') return vai(FASI[FASI.indexOf(fase) - 1]);
    if (a !== 'avanti') return;
    if (fase === 'guida') return possiede ? dialogo.close() : vai('accesso');
    if (fase === 'accesso') {
      misura('acquisto');
      const indirizzo = `/acquisto?${new URLSearchParams({ tipo: 'materia', slug: materia })}`;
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
      etichetta.textContent = conCrediti ? `Una guida personale per l’esame di ${catalogo.nome}: ore di studio e tappe sul tuo programma` : `Una guida personale per ${tipo === 'test' || tipo === 'precorso' ? 'il ' : ''}${catalogo.nome}: ore di studio e tappe sui tuoi argomenti`;
      apri.textContent = 'Prepara la guida';
      return;
    }
    const x = dx();
    const prima = x.tappe.find((t) => t.inizio);
    etichetta.innerHTML = prima ? `La tua guida: ${ore(x.minutiNecessari)} in ${x.tappe.length} tappe. Si parte da <b>${html(prima.nome)}</b>.` : 'La tua guida';
    apri.textContent = 'Apri la guida';
  }
  aggiornaAvvio();
  avvio.hidden = false;
  function apriDialogo() {
    if (dialogo.open || document.querySelector(archivioProva ? 'dialog:modal' : 'dialog[open]')) return;
    ritiraInvito?.();
    fase = p.fatto ? 'guida' : FASI[0];
    dialogo.showModal();
    disegna();
    misura('aperto');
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
      carta.setAttribute('aria-label', `Guida per ${catalogo.nome}`);
      const fino = TIPI[tipo].parole.al;
      const domanda = {
        esame: catalogo.corsi?.length ? 'Hai un esame del semestre filtro?' : `Hai l’esame di ${html(catalogo.nome)}?`,
        verifica: `Hai una verifica di ${html(catalogo.disciplina || 'matematica')}?`,
        test: `Stai preparando il ${html(catalogo.nome)}?`,
        concorso: 'Stai preparando un concorso?',
        precorso: 'Stai per cominciare l’università?',
      }[tipo];
      carta.innerHTML = `
        <p class="pe-invito-titolo">${domanda}</p>
        <p class="pe-invito-testo">${
          alLucchetto
            ? `Prima di decidere, guarda quante ore di studio ti servono e quali tappe ti portano ${fino}.`
            : `Ti preparo una guida personale: le ore di studio che ti servono e le tappe fino ${fino}.`
        }</p>
        <div><button type="button" class="pe-invito-si">Prepara la guida</button><button type="button" class="pe-invito-no">Non ora</button></div>`;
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
