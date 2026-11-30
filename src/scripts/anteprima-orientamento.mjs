import { aggiungi, daIso, giorniFra, iso, mezzanotte, prerequisitiDi } from './percorso-esame/diagnosi.mjs';

const prefisso = 'orientamento:prova-stili:';
const normalizza = testo => testo.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
const meseItaliano = new Intl.DateTimeFormat('it-IT', { month: 'long', year: 'numeric' });
const dataItaliana = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });

function risposteSalvate(materia) {
  try {
    const dato = JSON.parse(localStorage.getItem(prefisso + materia) || 'null');
    return dato?.v === 3 && dato.p ? dato : null;
  } catch { return null; }
}

function profiloEsempio(catalogo) {
  const programma = ['limiti', 'derivate', 'integrali'].filter(slug => catalogo.capitoli.some(c => c.slug === slug));
  return {
    fatto: true, corso: 'ingegneria', esame: iso(aggiungi(new Date(), 56)), cfu: 6,
    prova: 'scritto', obiettivo: 'buono', scuola: 'scientifico', voto: '7', diploma: 'ora',
    lezioni: 'molte', tentativi: 'prima', blocchi: ['impostare'], giorni: [1, 2, 4, 6], minuti: 180,
    programma, capitoli: Object.fromEntries(programma.map((slug, i) => [slug, i === 0 ? 'errori' : 'lezione'])),
    prerequisiti: Object.fromEntries(prerequisitiDi(catalogo).map(([slug], i) => [slug, i === 0 ? 'incerto' : 'sicuro'])),
  };
}

function attivaCalendario(pannello) {
  if (!pannello) return null;
  const oggi = mezzanotte(new Date());
  const prima = aggiungi(oggi, 2);
  const ultima = aggiungi(oggi, 365);
  const selettore = pannello.querySelector('select');
  const griglia = pannello.querySelector('.oa-giorni');
  const nota = pannello.querySelector('[data-data-nota]');
  const cancella = pannello.querySelector('[data-cancella-data]');
  let scelta = null;
  for (let mese = new Date(prima.getFullYear(), prima.getMonth(), 1); mese <= ultima; mese.setMonth(mese.getMonth() + 1)) {
    const nome = meseItaliano.format(mese);
    selettore.add(new Option(nome[0].toUpperCase() + nome.slice(1), iso(mese)));
  }
  function disegnaMese() {
    const inizio = daIso(selettore.value);
    const anno = inizio.getFullYear(), mese = inizio.getMonth();
    const numeroGiorni = new Date(anno, mese + 1, 0).getDate();
    const giorni = document.createDocumentFragment();
    for (let n = 1; n <= numeroGiorni; n++) {
      const data = new Date(anno, mese, n);
      const valore = iso(data);
      const tasto = document.createElement('button');
      tasto.type = 'button';
      tasto.dataset.giorno = valore;
      tasto.textContent = String(n);
      tasto.setAttribute('aria-label', dataItaliana.format(data));
      tasto.setAttribute('aria-pressed', String(scelta === valore));
      tasto.disabled = data < prima || data > ultima;
      if (n === 1) tasto.style.gridColumnStart = String((data.getDay() + 6) % 7 + 1);
      giorni.append(tasto);
    }
    griglia.replaceChildren(giorni);
  }
  function seleziona(valore) {
    scelta = valore;
    if (valore && selettore.value.slice(0, 7) !== valore.slice(0, 7)) {
      selettore.value = valore.slice(0, 7) + '-01';
      disegnaMese();
    }
    griglia.querySelectorAll('button').forEach(t => t.setAttribute('aria-pressed', String(t.dataset.giorno === valore)));
    cancella.hidden = !valore;
    nota.textContent = valore ? `${dataItaliana.format(daIso(valore))} · Mancano ${giorniFra(oggi, daIso(valore))} giorni.` : 'Puoi indicare la data anche più avanti.';
  }
  selettore.addEventListener('change', disegnaMese);
  griglia.addEventListener('click', e => {
    const tasto = e.target.closest('[data-giorno]');
    if (tasto && !tasto.disabled) seleziona(tasto.dataset.giorno);
  });
  cancella.addEventListener('click', () => { seleziona(''); selettore.focus(); });
  disegnaMese();
  return { data: () => scelta, seleziona };
}

function preparaAspetto(dialogo, stile, nome, esempio) {
  dialogo.classList.add('oa-dialogo', `oa-dia-${stile}`);
  const margine = document.createElement('aside');
  margine.className = 'oa-margine';
  const etichetta = document.createElement('p');
  etichetta.textContent = esempio ? 'Piano di esempio' : 'La tua guida personale';
  const materia = document.createElement('strong');
  materia.textContent = nome;
  margine.append(etichetta, materia);
  const passi = [
    ['La prova', ['corso', 'data', 'prova', 'programma']],
    ['Le tue basi', ['scuola', 'basi', 'studio', 'capitoli']],
    ['Il tuo tempo', ['tempo']],
    ['Il piano di studio', ['guida', 'accesso']],
  ];
  const elenco = document.createElement('ol');
  elenco.setAttribute('aria-label', 'Fasi della guida');
  for (const [titolo] of passi) {
    const voce = document.createElement('li');
    voce.textContent = titolo;
    elenco.append(voce);
  }
  margine.append(elenco);
  dialogo.prepend(margine);
  const aggiorna = () => {
    const fase = dialogo.dataset.fase;
    [...elenco.children].forEach((voce, i) => {
      if (passi[i][1].includes(fase)) voce.setAttribute('aria-current', 'step');
      else voce.removeAttribute('aria-current');
    });
    if (fase === 'accesso') dialogo.querySelector('.pe-avanti').textContent = 'Concludi l’anteprima';
  };
  const osservatore = new MutationObserver(aggiorna);
  osservatore.observe(dialogo, { attributes: true, attributeFilter: ['data-fase'] });
  dialogo.addEventListener('close', () => osservatore.disconnect(), { once: true });
}

export function avviaAnteprima(pagina) {
  const stile = pagina.dataset.anteprimaOrientamento;
  const campo = pagina.querySelector('input[type="search"]');
  const filtri = [...pagina.querySelectorAll('[data-area]')];
  const materie = [...pagina.querySelectorAll('[data-catalogo]')];
  const gruppi = [...pagina.querySelectorAll('[data-gruppo]')];
  const vuoto = pagina.querySelector('.oa-vuoto');
  const messaggio = pagina.querySelector('.oa-messaggio');
  const calendario = attivaCalendario(pagina.querySelector('.oa-calendario'));
  let area = '';
  let caricamento = false;
  let durataMessaggio;
  function avvisa(testo) {
    clearTimeout(durataMessaggio);
    messaggio.textContent = testo;
    messaggio.hidden = false;
    durataMessaggio = setTimeout(() => { messaggio.hidden = true; }, 6500);
  }
  function filtra() {
    const parole = normalizza(campo.value).split(/\s+/).filter(Boolean);
    let totale = 0;
    for (const gruppo of gruppi) {
      let presenti = 0;
      for (const tasto of gruppo.querySelectorAll('[data-catalogo]')) {
        const testo = normalizza(`${tasto.dataset.nome} ${tasto.dataset.breve} ${tasto.dataset.scegli} ${gruppo.dataset.gruppo}`);
        const mostra = (!area || area === gruppo.dataset.gruppo) && parole.every(p => testo.includes(p));
        tasto.closest('li').hidden = !mostra;
        if (mostra) presenti++;
      }
      gruppo.hidden = presenti === 0;
      totale += presenti;
    }
    filtri.forEach(t => t.setAttribute('aria-pressed', String(t.dataset.area === area)));
    vuoto.hidden = totale > 0;
    pagina.querySelector('[data-conteggio]').textContent = totale === 1 ? 'Una materia disponibile.' : `${totale} materie disponibili.`;
  }
  function aggiornaStati() {
    materie.forEach(t => { t.querySelector('.oa-pronta').hidden = !risposteSalvate(t.dataset.scegli)?.p?.fatto; });
  }
  filtri.forEach(t => t.addEventListener('click', () => { area = t.dataset.area; filtra(); }));
  campo.addEventListener('input', filtra);
  pagina.querySelector('[data-ripristina]').addEventListener('click', () => { area = ''; campo.value = ''; filtra(); campo.focus(); });
  pagina.querySelector('.oa-primario').addEventListener('click', () => pagina.querySelector('#oa-materie').focus({ preventScroll: true }));

  async function apriGuida(tasto, materia, esempio) {
    const voce = materie.find(t => t.dataset.scegli === materia);
    if (!voce || caricamento || document.querySelector('dialog:modal')) return;
    caricamento = true;
    tasto.setAttribute('aria-busy', 'true');
    messaggio.hidden = true;
    const avvio = document.createElement('div');
    avvio.dataset.materia = materia;
    avvio.dataset.catalogo = voce.dataset.catalogo;
    avvio.innerHTML = '<span data-pe-testo></span><button type="button" data-pe-apri></button>';
    const data = calendario?.data();
    const archivioProva = {
      leggi(catalogo) {
        if (esempio) return { v: 3, p: profiloEsempio(catalogo) };
        const salvato = risposteSalvate(materia);
        if (data == null) return salvato;
        return { v: 3, p: { ...salvato?.p, esame: data, senzaData: false } };
      },
      salva(dato) {
        if (esempio) return;
        if (calendario && (calendario.data() || '') !== dato.p.esame) calendario.seleziona(dato.p.esame);
        localStorage.setItem(prefisso + materia, JSON.stringify(dato));
      },
    };
    try {
      const { attivaPercorso } = await import('./percorso-esame/percorso.mjs');
      const guida = await attivaPercorso(avvio, {
        anteprima: true, archivioProva,
        vaiA() {
          guida.dialogo.close();
          avvisa('Anteprima conclusa.');
        },
      });
      preparaAspetto(guida.dialogo, stile, voce.dataset.nome, esempio);
      guida.dialogo.addEventListener('close', () => {
        guida.dialogo.remove();
        aggiornaStati();
        tasto.focus({ preventScroll: true });
      }, { once: true });
      guida.apri();
    } catch {
      avvisa('Non è stato possibile aprire la guida. Seleziona di nuovo la materia per riprovare.');
    } finally {
      caricamento = false;
      tasto.removeAttribute('aria-busy');
    }
  }
  pagina.addEventListener('click', e => {
    const tasto = e.target.closest('[data-scegli], [data-esempio]');
    if (tasto) void apriGuida(tasto, tasto.dataset.scegli || tasto.dataset.esempio, Boolean(tasto.dataset.esempio));
  });
  filtra();
  aggiornaStati();
  const scelta = new URLSearchParams(location.search);
  if (scelta.get('piano') === 'esempio') pagina.querySelector('[data-esempio]')?.click();
  else materie.find(t => t.dataset.scegli === scelta.get('materia'))?.click();
}
