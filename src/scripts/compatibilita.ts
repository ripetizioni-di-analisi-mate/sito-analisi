// «Compatibilità con il tuo esame» nel browser (componente CompatibilitaEsame.astro).
// Le foto si riducono qui (lato lungo 2200 px, JPEG); le pagine dei PDF si disegnano con pdf.js (caricato da jsDelivr
// solo quando serve) e partono come immagini, così il modello vede anche le formule. Poi il testo letto va al confronto.
// Per non far aspettare: foto e PDF si preparano appena scelti (mentre lo studente sceglie la materia), e il risultato
// del confronto arriva in streaming, una richiesta alla volta, con le percentuali alla fine.
import katex from 'katex';
import { analizzaDocumento } from '../../worker/programma.mjs';

const es = document.documentElement.lang === 'es';
const en = document.documentElement.lang === 'en';
const de = document.documentElement.lang === 'de', fr = document.documentElement.lang === 'fr';
const pref = fr ? "/fr" : de ? '/de' : en ? '/en' : es ? '/es' : '';
const ui = (it: string, castellano: string, inglese: string, tedesco: string, francese: string) => fr ? francese : de ? tedesco : en ? inglese : es ? castellano : it;
const MAX_LATO = 2200;
const MAX_DATI = 1400000; // caratteri del data URL di una pagina (il Worker accetta fino a 1,5 milioni)
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';

interface Richiesta {
  esercizio: string; parte: string | null; testo: string; tipo: 'esercizio' | 'teoria'; livello: 'stesso' | 'argomento' | 'nessuno';
  argomento: { slug: string; titolo: string } | null;
  scheda: { n: number; titolo: string; libera: boolean; link: string } | null;
  voce: { titolo: string; tipo: string; link: string } | null;
  riferimenti?: { titolo: string; link: string }[];
  teoriaLink: string | null; domandeLink: string | null;
  successo?: { risposte: number; corrette: number } | null;
  // La richiesta non è coperta dalla materia scelta, ma il contenuto è in un'altra materia del sito.
  altrove?: { materia: string; titolo: string; livello: 'stesso' | 'argomento'; cosa: string; link: string };
}
interface Esito {
  materia: string; titolo: string; compatibilita: number; conteggi: Record<'stesso' | 'argomento' | 'nessuno', number>;
  tipoDocumento?: 'esame' | 'programma';
  correzioneMateria?: { materiaScelta: string; titoloScelto: string; materia: string; titolo: string; fonte: string } | null;
  perPunti: boolean; richieste: Richiesta[]; collegato: boolean;
  quote?: { stesso: number; argomento: number };
  successo: { percentuale: number | null; risposte: number } | null;
  // Materie vicine in cui stanno le richieste scoperte, e copertura delle materie insieme.
  altre?: { materia: string; titolo: string; richieste: number }[];
  insieme?: number;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]!));
// Testo con formule tra $…$ o $$…$$: le formule si scrivono con KaTeX, il resto si protegge.
function conFormule(s: string): string {
  return s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map((p) => {
    const blocco = p.startsWith('$$') && p.endsWith('$$') && p.length > 4;
    const riga = !blocco && p.startsWith('$') && p.endsWith('$') && p.length > 2;
    if (!blocco && !riga) return esc(p);
    try { return katex.renderToString(p.slice(blocco ? 2 : 1, blocco ? -2 : -1), { throwOnError: false }); } catch { return esc(p); }
  }).join('');
}

// ---------- immagini dalle foto e dai PDF ----------
function suTela(sorgente: CanvasImageSource, w: number, h: number): string {
  const c = document.createElement('canvas');
  const g = c.getContext('2d')!;
  for (const lato of [MAX_LATO, 1800, 1400]) {
    const scala = Math.min(1, lato / Math.max(w, h));
    c.width = Math.max(1, Math.round(w * scala)); c.height = Math.max(1, Math.round(h * scala));
    g.fillStyle = 'white'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(sorgente, 0, 0, c.width, c.height);
    for (const qualita of [0.9, 0.82, 0.72]) {
      const dati = c.toDataURL('image/jpeg', qualita);
      if (dati.length <= MAX_DATI) return dati;
    }
  }
  throw new Error(ui("Una pagina è troppo grande per essere letta. Prova a caricarla come PDF o come foto ritagliata.", "Una página es demasiado grande. Prueba a subirla como PDF o como foto recortada.", "One page is too large to read. Try a PDF or a cropped photo.", "Eine Seite ist zu groß. Versuche es mit einer PDF-Datei oder einem zugeschnittenen Foto.", "Une page est trop grande pour être lue. Essaie un PDF ou une photo recadrée."));
}
async function daFoto(f: File): Promise<string> {
  const img = await createImageBitmap(f).catch(() => { throw new Error(ui(`Non riesco ad aprire «${f.name}». Usa una foto in JPG o PNG.`, `No se puede abrir «${f.name}». Utiliza una foto JPG o PNG.`, `Cannot open “${f.name}”. Try a JPG or PNG photo.`, `„${f.name}“ lässt sich nicht öffnen. Verwende ein JPG- oder PNG-Foto.`, `Impossible d’ouvrir « ${f.name} ». Essaie une photo au format JPG ou PNG.`)); });
  try { return suTela(img, img.width, img.height); } finally { img.close(); }
}
async function daPdf(f: File, quante: number): Promise<string[]> {
  const pdfjs = await import(/* @vite-ignore */ `${PDFJS}pdf.min.mjs`);
  pdfjs.GlobalWorkerOptions.workerSrc = `${PDFJS}pdf.worker.min.mjs`;
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
  try {
    if (doc.numPages > quante) throw new Error(ui(`«${f.name}» supera ${quante} pagine. Carica una sezione alla volta per confrontarla per intero.`, `«${f.name}» tiene más de ${quante} páginas. Sube una sección cada vez.`, `“${f.name}” has more than ${quante} pages. Upload one section at a time.`, `„${f.name}“ hat mehr als ${quante} Seiten. Lade die Abschnitte einzeln hoch.`, `« ${f.name} » contient plus de ${quante} pages. Envoie une section à la fois.`));
    const pagine: string[] = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const p = await doc.getPage(i);
      const base = p.getViewport({ scale: 1 });
      const viewport = p.getViewport({ scale: MAX_LATO / Math.max(base.width, base.height) });
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(viewport.width)); c.height = Math.max(1, Math.round(viewport.height));
      const g = c.getContext('2d')!;
      g.fillStyle = 'white'; g.fillRect(0, 0, c.width, c.height);
      await p.render({ canvasContext: g, viewport }).promise;
      pagine.push(suTela(c, c.width, c.height));
    }
    return pagine;
  } finally { await doc.destroy(); }
}

// Testo scritto dentro un PDF (non le sue pagine come immagini). Serve per i programmi dei corsi: sono fatti
// di parole, il testo del PDF è esatto e non ha il limite di pagine delle foto. I compiti restano immagini,
// perché le formule nel testo di un PDF arrivano spezzate.
async function testoDaPdf(f: File): Promise<string> {
  const pdfjs = await import(/* @vite-ignore */ `${PDFJS}pdf.min.mjs`);
  pdfjs.GlobalWorkerOptions.workerSrc = `${PDFJS}pdf.worker.min.mjs`;
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
  try {
    if (doc.numPages > 40) return '';
    const pagine: string[] = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const contenuto = await (await doc.getPage(i)).getTextContent();
      let riga = '', ultimaY: number | null = null;
      const righe: string[] = [];
      for (const pezzo of contenuto.items as { str?: string; hasEOL?: boolean; transform?: number[]; height?: number }[]) {
        if (typeof pezzo.str !== 'string') continue;
        const y = pezzo.transform?.[5] ?? null;
        // Uno stacco verticale più alto di una riga separa due capoversi.
        if (!riga && ultimaY !== null && y !== null && Math.abs(ultimaY - y) > 1.9 * (pezzo.height || 10)) righe.push('');
        riga += pezzo.str;
        if (pezzo.hasEOL) { righe.push(riga); riga = ''; ultimaY = y; }
      }
      if (riga) righe.push(riga);
      pagine.push(righe.join('\n'));
    }
    return pagine.join('\n\n').replace(/[ \t]+/g, ' ').trim();
  } finally { await doc.destroy(); }
}
// Il testo di un PDF si usa al posto delle immagini quando è il programma di un corso.
function programmaLeggibile(testo: string): boolean {
  if (testo.length < 300) return false;
  const a = analizzaDocumento(testo);
  return a.tipo === 'programma' && a.voci.length >= 8;
}

// ---------- pagina ----------
export function avviaCompatibilita() {
  const box = document.getElementById('compat');
  const form = document.getElementById('compat-modulo') as HTMLFormElement | null;
  if (!box || !form) return;
  const titulos: Record<string, string> = JSON.parse(box.dataset.titulos || '{}');
  const nombre = (m: string, it: string) => de || es || en || fr ? titulos[m] || it : it;
  const enlace = (url: string) => esc(pref && /^\/[a-z0-9-]+\//.test(url) ? pref + url : url);
  const tema = (url: string, it: string, etiqueta: string) => {
    if (!de && !es && !en && !fr) return conFormule(it);
    const clave = url.split('/').slice(1, 3).join('/');
    const titulo = titulos[clave];
    return esc(titulo ? etiqueta + ' · ' + titulo : etiqueta);
  };
  const prezzi: Record<string, number> = JSON.parse(box.dataset.prezzi || '{}');
  const MAX_PAGINE = Number(box.dataset.maxPagine) || 4;
  const SOGLIA = Number(box.dataset.soglia) || 80;
  const PESO_PARZIALE = Number(box.dataset.pesoParziale) || 0.9;
  let idCompito = ''; // compito archiviato dalla lettura delle foto: il confronto aggiorna lo stesso
  const stato = document.getElementById('compat-stato')!;
  const esitoBox = document.getElementById('compat-esito')!;
  const invia = document.getElementById('compat-invia') as HTMLButtonElement;
  const attesa = document.getElementById('compat-attesa')!;
  const fase = document.getElementById('compat-fase')!;
  const notaAttesa = document.getElementById('compat-attesa-nota')!;
  const titoloAttesa = document.getElementById('compat-attesa-titolo')!;
  const percentualeAttesa = document.getElementById('compat-percentuale')!;
  const etichettaPercentuale = document.getElementById('compat-percentuale-etichetta')!;
  const barraAttesa = document.getElementById('compat-loading')!;
  const riempimentoAttesa = barraAttesa.querySelector<HTMLElement>('span')!;
  const passaggi = Array.from(attesa.querySelectorAll<HTMLElement>('[data-fase]'));
  const scorri = (el: HTMLElement) => el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  let inAttesa = false;
  let timerAttesa: ReturnType<typeof setTimeout> | undefined;
  let timerAvanzamento: ReturnType<typeof setInterval> | undefined;
  let avanzamento = 0;
  let limiteStima = 44;
  let completata = false;
  // Il servizio non comunica il numero totale di richieste: la stima segue le fasi reali
  // e avanza dolcemente nell'attesa. Solo un risultato reso correttamente vale il 100%.
  const aggiornaAvanzamento = (valore: number, finale = false) => {
    avanzamento = Math.max(avanzamento, Math.min(finale ? 100 : 95, valore));
    const percentuale = Math.floor(avanzamento);
    percentualeAttesa.textContent = `${percentuale}%`;
    riempimentoAttesa.style.width = `${percentuale}%`;
    barraAttesa.setAttribute('aria-valuenow', String(percentuale));
    barraAttesa.setAttribute('aria-valuetext', finale ? ui("Verifica completata: 100%", "Análisis completado al 100 %", "Analysis 100% complete", "Analyse zu 100 % abgeschlossen", "Analyse terminée à 100 %") : ui(`${percentuale}% stimato`, `${percentuale} % estimado`, `${percentuale}% estimated`, `Etwa ${percentuale} %`, `Environ ${percentuale} %`));
  };
  const aggiornaFase = (nome: 'lettura' | 'confronto' | 'risultato', messaggio: string) => {
    fase.textContent = messaggio;
    if (nome === 'confronto') { limiteStima = 95; aggiornaAvanzamento(50); }
    const indice = passaggi.findIndex((p) => p.dataset.fase === nome);
    passaggi.forEach((p, i) => {
      p.classList.toggle('completato', i < indice);
      if (i === indice) p.setAttribute('aria-current', 'step');
      else p.removeAttribute('aria-current');
    });
  };
  const completaAttesa = () => {
    clearInterval(timerAvanzamento);
    clearTimeout(timerAttesa);
    completata = true;
    // evento secondario per Google Ads (src/data/misurazione.ts)
    try { (window as any).misura?.('compatibilita'); } catch {}
    attesa.dataset.stato = 'completato';
    titoloAttesa.textContent = ui("Verifica completata", "Análisis completado", "Analysis complete", "Analyse abgeschlossen", "Analyse terminée");
    etichettaPercentuale.textContent = ui("completato", "completado", "complete", "abgeschlossen", "terminé");
    aggiornaFase('risultato', ui("Il risultato è pronto qui sotto.", "El resultado aparece a continuación.", "Your result is below.", "Dein Ergebnis steht unten.", "Ton résultat s’affiche ci-dessous."));
    aggiornaAvanzamento(100, true);
  };
  const elencoFile = document.getElementById('compat-file')!;
  const inputFile = form.querySelector<HTMLInputElement>('input[name=file]')!;
  const area = form.querySelector<HTMLTextAreaElement>('textarea[name=testo]')!;
  const zona = form.querySelector<HTMLElement>('.compat-carica')!;
  let files: File[] = [];
  let sostituisciFile = false;
  // Pagine già pronte per ogni file, preparate appena il file viene scelto.
  const pronte = new Map<File, Promise<string[]>>();
  const prepara = (f: File) => {
    if (!pronte.has(f)) {
      const p = f.type === 'application/pdf' ? daPdf(f, MAX_PAGINE) : daFoto(f).then((x) => [x]);
      p.catch(() => {}); // l'errore si mostra al momento dell'invio
      pronte.set(f, p);
    }
    return pronte.get(f)!;
  };

  // Materia dall'indirizzo (?materia=analisi-1): ci si arriva dalla pagina Sblocca.
  const dallaPagina = new URLSearchParams(location.search).get('materia');
  if (dallaPagina) {
    const r = form.querySelector<HTMLInputElement>(`input[name=materia][value="${CSS.escape(dallaPagina)}"]`);
    if (r) r.checked = true;
  }
  const materiaScelta = () => form.querySelector<HTMLInputElement>('input[name=materia]:checked')?.value || '';

  const mostraFile = () => {
    elencoFile.innerHTML = files.map((f, i) => `<li>${esc(f.name)} <button type="button" data-togli="${i}" aria-label="${ui(`Togli `, `Quitar `, "Remove ", "Entfernen – ", "Retirer ")}${esc(f.name)}">×</button></li>`).join('');
    zona.classList.toggle('con-file', files.length > 0);
    document.getElementById('compat-carica-titolo')!.textContent = files.length ? `${files.length} ${files.length === 1 ? ui("file pronto", "archivo listo", "file ready", "Datei bereit", "fichier prêt") : ui("file pronti", "archivos listos", "files ready", "Dateien bereit", "fichiers prêts")}` : ui("Carica il compito o il programma del corso", "Sube el examen o el programa de la asignatura", "Upload your exam paper or course syllabus", "Klausur oder Lehrplan hochladen", "Importe ton sujet d’examen ou le programme du cours");
    document.getElementById('compat-carica-dettaglio')!.textContent = files.length ? ui("Puoi aggiungere altre pagine o togliere i file qui sotto", "Puedes añadir otras páginas o quitar archivos de la lista", "You can add more pages or remove files from the list", "Du kannst weitere Seiten hinzufügen oder Dateien aus der Liste entfernen.", "Tu peux ajouter des pages ou retirer des fichiers de la liste") : ui("Trascina qui i file oppure scegli dal dispositivo", "Arrastra los archivos aquí o elígelos en tu dispositivo", "Drop files here or choose them from your device", "Ziehe die Dateien hierher oder wähle sie auf deinem Gerät aus.", "Dépose tes fichiers ici ou choisis-les sur ton appareil");
  };
  const aggiungi = (nuovi: FileList | File[], sostituisci = false) => {
    if (inAttesa || !nuovi.length) return;
    if ((sostituisci ? 0 : files.length) + nuovi.length > MAX_PAGINE) { stato.textContent = ui(`Puoi aggiungere al massimo ${MAX_PAGINE} file. Carica una sezione alla volta.`, `Puedes añadir un máximo de ${MAX_PAGINE} archivos. Sube una sección cada vez.`, `You can add up to ${MAX_PAGINE} files. Upload one section at a time.`, `Du kannst bis zu ${MAX_PAGINE} Dateien hinzufügen. Lade die Abschnitte einzeln hoch.`, `Tu peux ajouter jusqu’à ${MAX_PAGINE} fichiers. Envoie une section à la fois.`); return; }
    const elenco = Array.from(nuovi);
    const nonValido = elenco.find((f) => !(f.type.startsWith('image/') || f.type === 'application/pdf'));
    if (nonValido) { stato.textContent = ui(`«${nonValido.name}» non è una foto né un PDF.`, `«${nonValido.name}» no es una foto ni un PDF.`, `“${nonValido.name}” is neither a photo nor a PDF.`, `„${nonValido.name}“ ist weder ein Foto noch eine PDF-Datei.`, `« ${nonValido.name} » n’est ni une photo ni un PDF.`); return; }
    if (sostituisci) {
      files = [];
      area.value = '';
      pronte.clear();
      esitoBox.hidden = true;
      attesa.hidden = true;
      completata = false;
    }
    files.push(...elenco);
    elenco.forEach(prepara);
    stato.textContent = '';
    mostraFile();
  };
  inputFile.addEventListener('change', () => {
    aggiungi(inputFile.files || [], sostituisciFile);
    sostituisciFile = false;
    inputFile.value = '';
  });
  inputFile.addEventListener('cancel', () => { sostituisciFile = false; });
  elencoFile.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-togli]');
    if (b) { const [file] = files.splice(Number(b.dataset.togli), 1); pronte.delete(file); mostraFile(); }
  });
  zona.addEventListener('dragover', (e) => { e.preventDefault(); zona.classList.add('sopra'); });
  zona.addEventListener('dragleave', () => zona.classList.remove('sopra'));
  zona.addEventListener('drop', (e) => { e.preventDefault(); zona.classList.remove('sopra'); if (e.dataTransfer?.files) aggiungi(e.dataTransfer.files); });

  const riquadroVerifica = (documento: string, errore = '') => `
    <div class="compat-verifica">
      <strong>${errore ? ui("Riprova la lettura", "Vuelve a escanear el documento", "Scan the document again", "Dokument erneut scannen", "Numériser à nouveau le document") : ui("Stima da ricontrollare", "Revisa la estimación", "Check this estimate", "Schätzung überprüfen", "Vérifier cette estimation")}</strong>
      ${errore ? `<p>${esc(errore)}</p>` : ''}
      <p>${ui(`La verifica automatica può leggere solo in parte alcune pagine o formule. Ricarica ${documento} con foto più nitide o un PDF, oppure mandamelo su WhatsApp: lo esamino io personalmente.`, `Puede que algunas páginas o fórmulas no se hayan leído por completo. Vuelve a subir ${documento} en fotos más nítidas o en PDF. También puedes enviárselo a Carmine por WhatsApp para que lo revise.`, `Some pages or formulas may be incomplete. Upload ${documento} again as clearer photos or a PDF. You can also send it to Carmine on WhatsApp for review.`, `Einige Seiten oder Formeln könnten unvollständig sein. Lade ${documento} als schärferes Foto oder PDF erneut hoch. Du kannst es auch über WhatsApp an Carmine zur Prüfung senden.`, `Certaines pages ou formules peuvent être incomplètes. Renvoie ${documento} sous forme de photos plus nettes ou de PDF. Tu peux aussi demander à Carmine de vérifier le document sur WhatsApp.`)}</p>
      <div class="compat-verifica-azioni">
        <button type="button" class="bottone-secondario" data-compat-ricarica>${ui(`Carica di nuovo`, `Volver a subir`, "Upload again", "Erneut hochladen", "Renvoyer le document")}</button>
        <a href="https://wa.me/393885680393?text=${encodeURIComponent(ui(`Ciao Carmine, ti mando ${documento} per la verifica personale della compatibilità con il sito.`, `Hola, Carmine. Te envío ${documento} para que compruebes si coincide con el contenido del sitio.`, `Hi Carmine, could you check how much of ${documento} the site covers?`, `Hallo Carmine, kannst du bitte prüfen, wie weit die Lernmaterialien ${documento} abdecken?`, `Bonjour Carmine, pourrais-tu vérifier dans quelle mesure le site couvre ${documento} ?`))}" target="_blank" rel="noopener">${ui(`Mandalo a Carmine su WhatsApp`, `Enviar a Carmine por WhatsApp`, "Send to Carmine on WhatsApp", "Über WhatsApp an Carmine senden", "Envoyer à Carmine sur WhatsApp")}</a>
      </div>
    </div>`;
  esitoBox.addEventListener('click', (e) => {
    if (inAttesa || !(e.target as HTMLElement).closest('[data-compat-ricarica]')) return;
    sostituisciFile = true;
    scorri(zona);
    inputFile.click();
  });
  const erroreVerifica = (messaggio: string, verificaPersonale = false) => {
    if (de || es || en || fr) {
      const traducciones: [RegExp, string, string, string, string][] = [
        [/senza account/i, 'Has alcanzado el límite diario sin iniciar sesión. Una cuenta gratuita te permite hacer más comparaciones.', "You have reached the daily limit for visitors. A free account gives you more checks.", "Du hast das Tageslimit für Gäste erreicht. Mit einem kostenlosen Konto kannst du mehr Vergleiche durchführen.", 'Tu as atteint la limite quotidienne sans compte. Avec un compte gratuit, tu pourras faire plus de comparaisons.'],
        [/limite|numero di controlli/i, 'Se ha alcanzado el límite de hoy. Vuelve a intentarlo mañana.', "You have reached the daily limit. Try again tomorrow.", "Das Tageslimit ist erreicht. Versuch es morgen erneut.", 'Tu as atteint la limite du jour. Réessaie demain.'],
        [/troppo breve/i, 'El texto es demasiado breve. Escribe o pega los ejercicios o los temas del programa.', "The text is too short. Type or paste your exercises or syllabus topics.", "Der Text ist zu kurz. Gib die Aufgaben oder die Themen des Lehrplans ein.", 'Le texte est trop court. Saisis ou colle tes exercices ou les thèmes de ton programme.'],
        [/non sembra un compito/i, 'El texto no parece un examen o programa universitario. Para las oposiciones y pruebas de acceso, consulta los simulacros.', "This doesn’t look like a university exam or syllabus. For entrance tests and public service exams, see the practice tests.", "Das Dokument scheint keine Hochschulklausur und kein Lehrplan zu sein. Für Aufnahmetests und Auswahlverfahren gibt es Prüfungssimulationen.", 'Ce document ne semble pas être un sujet d’examen ou un programme universitaire. Pour les tests d’admission et les concours, consulte les examens blancs.'],
        [/troppo lungo|caratteri|troppo grande|al massimo/i, 'El documento excede el límite. Sube una sección cada vez.', "The document exceeds the limit. Upload one section at a time.", "Das Dokument ist zu lang. Lade die Abschnitte einzeln hoch.", 'Le document est trop long. Envoie une partie à la fois.'],
        [/foto|pagin|leggere|format/i, 'No se ha podido leer el documento completo. Usa fotos nítidas, un PDF o pega el texto.', "We couldn’t read the entire document. Use clear photos, a PDF or paste the text.", "Das Dokument ließ sich nicht vollständig lesen. Verwende scharfe Fotos oder eine PDF-Datei oder füge den Text ein.", 'Nous n’avons pas pu lire l’intégralité du document. Utilise des photos nettes ou un PDF, ou colle le texte.'],
        [/non è ancora disponibile/i, 'La comparación aún no está disponible para esta asignatura.', "Coverage checks are unavailable for this subject.", "Für dieses Fach ist der Vergleich noch nicht verfügbar.", 'Cette comparaison n’est pas encore disponible pour cette matière.'],
        [/non ho riconosciuto/i, 'No se han detectado ejercicios ni temas. Revisa el texto y vuelve a intentarlo.', "We couldn’t identify any exercises or topics. Check the text and try again.", "Wir konnten keine Aufgaben oder Themen erkennen. Prüfe den Text und versuch es erneut.", 'Nous n’avons reconnu aucun exercice ni aucun thème. Vérifie le texte et réessaie.'],
        [/non è stato conteggiato/i, 'No se ha podido completar la comparación. Este intento no cuenta para tu límite diario.', "We couldn’t finish the comparison. This attempt doesn’t count towards your daily limit.", "Wir konnten den Vergleich nicht abschließen. Dieser Versuch zählt nicht für dein Tageslimit.", 'Nous n’avons pas pu terminer la comparaison. Cette tentative ne compte pas dans ta limite quotidienne.'],
      ];
      messaggio = traducciones.find(([re]) => re.test(messaggio))?.[fr ? 4 : de ? 3 : en ? 2 : 1] || (fr ? "Nous n’avons pas pu terminer la comparaison. Réessaie dans un instant." : de ? 'Wir konnten den Vergleich nicht abschließen. Versuch es gleich noch einmal.' : en ? 'We couldn’t finish the comparison. Please try again shortly.' : 'No se ha podido completar la comparación. Vuelve a intentarlo en unos instantes.');
    }
    return Object.assign(new Error(messaggio), { verificaPersonale });
  };
  const mostraErrore = (err: unknown) => {
    const errore = err as Error & { verificaPersonale?: boolean };
    stato.textContent = errore.verificaPersonale ? '' : fr && !/^(?:Tu |Le |La |Les |L’|Un |Une |Impossible |«|Nous |Ce |Cette |Ces |Envoie |Sélectionne |Ajoute |Choisis |Vérifie |Utilise )/.test(errore.message)
      ? 'Impossible de traiter le document. Vérifie le fichier et ta connexion.' : de && !/^(?:Eine |„|Du |Das |Der |Wir |Für |Wähle |Lade |Diese )/.test(errore.message)
      ? 'Das Dokument konnte nicht verarbeitet werden. Prüfe die Datei und deine Verbindung.' : en && !/^(?:One |Cannot |“|You |The |This |We |These |Upload )/.test(errore.message)
      ? 'Couldn’t process your document. Check the file and your connection.' : es && !/^(?:No |El |Los |Una |«|Has |Se |La |Sube )/.test(errore.message)
      ? 'No se ha podido procesar el documento. Comprueba el archivo y la conexión.' : errore.message;
    esitoBox.hidden = !errore.verificaPersonale;
    if (errore.verificaPersonale) { esitoBox.innerHTML = riquadroVerifica(ui("il documento", "el documento", "the document", "das Dokument", "le document"), errore.message); scorri(esitoBox); }
  };

  const chiama = async (percorso: string, dati: unknown) => {
    const r = await fetch(percorso, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(dati) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw erroreVerifica(d.errore || 'Il controllo non è riuscito. Riprova tra qualche istante.', d.verificaPersonale);
    return d;
  };
  const occupato = (si: boolean) => {
    inAttesa = si;
    invia.disabled = si;
    invia.textContent = si ? ui("Verifica in corso…", "Comparando…", "Checking…", "Wird geprüft …", "Vérification…") : ui("Controlla la compatibilità", "Comparar con el material", "Check coverage", "Abdeckung prüfen", "Vérifier les notions couvertes");
    invia.setAttribute('aria-busy', String(si));
    form.setAttribute('aria-busy', String(si));
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLButtonElement>('input, textarea, [data-togli]').forEach((el) => { el.disabled = si; });
    attesa.hidden = !si && !completata;
    clearTimeout(timerAttesa);
    clearInterval(timerAvanzamento);
    if (si) {
      completata = false;
      avanzamento = 0;
      limiteStima = 44;
      attesa.dataset.stato = 'in-corso';
      titoloAttesa.textContent = ui("Verifica compatibilità in corso", "Comparación en curso", "Checking coverage", "Abdeckung wird geprüft", "Vérification des notions couvertes");
      etichettaPercentuale.textContent = ui("stimato", "estimado", "estimated", "geschätzt", "estimation");
      riempimentoAttesa.style.transition = 'none';
      aggiornaAvanzamento(3);
      // Una nuova verifica riparte subito: non animare all'indietro dal 100% precedente.
      void riempimentoAttesa.offsetWidth;
      riempimentoAttesa.style.removeProperty('transition');
      timerAvanzamento = setInterval(() => {
        aggiornaAvanzamento(avanzamento + (limiteStima - avanzamento) * 0.025);
      }, 700);
      stato.textContent = '';
      esitoBox.hidden = true;
      aggiornaFase('lettura', ui("Preparazione del documento…", "Preparando el documento…", "Preparing the document…", "Dokument wird vorbereitet …", "Préparation du document…"));
      notaAttesa.textContent = ui("Può richiedere qualche istante. Attendi qui: il risultato apparirà automaticamente.", "El proceso puede tardar un momento. El resultado aparecerá automáticamente en esta página.", "This may take a moment. The result will appear here automatically.", "Das kann einen Moment dauern. Das Ergebnis erscheint hier automatisch.", "Cette opération peut prendre un moment. Le résultat s’affichera ici automatiquement.");
      timerAttesa = setTimeout(() => {
        notaAttesa.textContent = ui("La verifica sta continuando e può richiedere ancora un po’ di tempo. Mantieni aperta questa pagina.", "El análisis sigue en curso y puede tardar un poco más. Mantén abierta esta página.", "We’re still working on your document. Please keep this page open.", "Wir bearbeiten dein Dokument noch. Bitte lass diese Seite geöffnet.", "L’analyse de ton document continue. Garde cette page ouverte.");
      }, 20000);
      scorri(attesa);
    }
  };

  // Il confronto risponde in streaming (una riga JSON per evento): {"r": richiesta} appena il modello la scrive,
  // poi {"fine": esito} con le percentuali. Le richieste si mostrano subito, il riquadro completo alla fine.
  const confronta = async (materia: string, testo: string) => {
    let materiaConfronto = materia;
    let tipoDocumento: 'esame' | 'programma' = 'esame';
    esitoBox.hidden = true;
    esitoBox.innerHTML = '';
    aggiornaFase('confronto', ui("Riconosco il documento e confronto i contenuti con il materiale della materia…", "Identificando el documento y comparándolo con el material…", "Identifying your document and comparing it with the course materials…", "Wir bestimmen die Art des Dokuments und vergleichen es mit den Kursmaterialien …", "Identification du document et comparaison avec les supports de cours…"));
    const r = await fetch('/api/compatibilita/confronta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ materia, testo, id: idCompito || undefined }) });
    if (!r.ok || !/ndjson/.test(r.headers.get('content-type') || '')) {
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw erroreVerifica(d.errore || 'Il controllo non è riuscito. Riprova tra qualche istante.', d.verificaPersonale);
      if (d.id) idCompito = d.id;
      stato.textContent = '';
      mostra(d as Esito, testo);
      completaAttesa();
      scorri(esitoBox);
      return;
    }
    const arrivate: Richiesta[] = [];
    let esito: (Esito & { id?: string }) | null = null;
    const evento = (riga: string) => {
      if (!riga.trim()) return;
      const d = JSON.parse(riga);
      if (d.errore) throw erroreVerifica(d.errore, d.verificaPersonale);
      if (d.materiaCorretta) {
        materiaConfronto = d.materiaCorretta.materia;
        aggiornaFase('confronto', ui(`Materia riconosciuta: ${d.materiaCorretta.titolo}. Confronto il documento con il materiale corretto…`, `Asignatura identificada: ${nombre(materiaConfronto, d.materiaCorretta.titolo)}. Comparando el material…`, `Subject identified as ${nombre(materiaConfronto, d.materiaCorretta.titolo)}. Comparing materials…`, `Erkanntes Fach – ${nombre(materiaConfronto, d.materiaCorretta.titolo)}. Die Materialien werden verglichen …`, `Matière identifiée : ${nombre(materiaConfronto, d.materiaCorretta.titolo)}. Comparaison des supports…`));
        return;
      }
      if (d.tipoDocumento) {
        tipoDocumento = d.tipoDocumento === 'programma' ? 'programma' : 'esame';
        aggiornaFase('confronto', tipoDocumento === 'programma' ? ui("Programma riconosciuto. Confronto gli argomenti con il materiale…", "Programa identificado. Comparando los temas…", "Syllabus identified. Comparing topics…", "Lehrplan erkannt. Themen werden verglichen …", "Programme identifié. Comparaison des thèmes…") : ui("Compito riconosciuto. Confronto le richieste con il materiale…", "Examen identificado. Comparando los ejercicios…", "Exam paper identified. Comparing exercises…", "Klausur erkannt. Aufgaben werden verglichen …", "Sujet d’examen identifié. Comparaison des exercices…"));
        return;
      }
      if (d.fase === 'altre-materie') { aggiornaFase('confronto', ui("Cerco gli argomenti scoperti nelle altre materie del sito…", "Buscando los temas pendientes en otras asignaturas…", "Checking other subjects for the remaining topics…", "Wir suchen die übrigen Themen in anderen Fächern …", "Recherche des thèmes restants dans les autres matières…")); return; }
      if (d.fase === 'ricontrollo') { aggiornaFase('confronto', ui("Ricontrollo gli argomenti rimasti senza un riferimento…", "Revisando los temas sin referencias…", "Reviewing topics without references…", "Themen ohne Verweise werden geprüft …", "Vérification des thèmes sans référence…")); return; }
      if (d.ricomincia) {
        arrivate.length = 0;
        esitoBox.innerHTML = '';
        esitoBox.hidden = true;
        aggiornaFase('confronto', ui("Completo il confronto con una seconda analisi…", "Comprobando el resultado con un segundo análisis…", "Running a second check…", "Zweiter Prüfdurchgang läuft …", "Deuxième vérification en cours…"));
        return;
      }
      if (d.fine) { esito = d.fine; return; }
      if (d.r) {
        arrivate.push(d.r);
        inCorso(materiaConfronto, arrivate, tipoDocumento);
        aggiornaAvanzamento(Math.min(90, 60 + arrivate.length * 3));
        aggiornaFase('confronto', `${arrivate.length} ${tipoDocumento === 'programma' ? (arrivate.length === 1 ? ui("argomento analizzato", "tema analizado", "topic analysed", "Thema ausgewertet", "thème analysé") : ui("argomenti analizzati", "temas analizados", "topics analysed", "Themen ausgewertet", "thèmes analysés")) : (arrivate.length === 1 ? ui("richiesta analizzata", "pregunta analizada", "question analysed", "Aufgabe ausgewertet", "question analysée") : ui("richieste analizzate", "preguntas analizadas", "questions analysed", "Aufgaben ausgewertet", "questions analysées"))}. ${ui(`Il confronto continua…`, `La comparación continúa…`, "Continuing the comparison…", "Vergleich läuft weiter …", "La comparaison continue…")}`);
      }
    };
    const lettore = r.body!.pipeThrough(new TextDecoderStream()).getReader();
    let resto = '';
    try {
      for (;;) {
        const { done, value } = await lettore.read();
        if (done) break;
        resto += value;
        const righe = resto.split('\n');
        resto = righe.pop()!;
        righe.forEach(evento);
      }
      evento(resto);
    } finally { await lettore.cancel().catch(() => {}); lettore.releaseLock(); }
    const finale = esito as (Esito & { id?: string }) | null;
    if (!finale) throw erroreVerifica('Il confronto si è interrotto. Il risultato è incompleto.', true);
    if (finale.id) idCompito = finale.id;
    stato.textContent = '';
    mostra(finale, testo);
    completaAttesa();
    scorri(esitoBox);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (inAttesa) return;
    const materia = materiaScelta();
    if (!materia) { stato.textContent = ui("Scegli la materia.", "Elige la asignatura.", "Choose a subject.", "Wähle ein Fach aus.", "Choisis une matière."); return; }
    if (!area.value.trim() && !files.length) { stato.textContent = ui("Carica il compito, il programma o incolla il testo.", "Sube el examen o el programa, o pega el texto.", "Upload your exam paper or syllabus, or paste the text.", "Lade die Klausur oder den Lehrplan hoch oder füge den Text ein.", "Envoie ton sujet d’examen ou ton programme, ou colle le texte."); return; }
    occupato(true);
    try {
      let testo = area.value.trim();
      idCompito = '';
      if (!testo && files.length && files.every((f) => f.type === 'application/pdf')) {
        aggiornaFase('lettura', ui("Lettura del testo del PDF…", "Leyendo el texto del PDF…", "Reading the PDF text…", "PDF-Text wird gelesen …", "Lecture du texte du PDF…"));
        const testi = await Promise.all(files.map((f) => testoDaPdf(f).catch(() => '')));
        if (testi.every(programmaLeggibile)) { testo = testi.join('\n\n').slice(0, area.maxLength); aggiornaAvanzamento(44); }
      }
      if (!testo) {
        if (!files.length) throw new Error(ui("Carica il compito, il programma o incolla il testo.", "Sube el examen o el programa, o pega el texto.", "Upload your exam paper or syllabus, or paste the text.", "Lade die Klausur oder den Lehrplan hoch oder füge den Text ein.", "Envoie ton sujet d’examen ou ton programme, ou colle le texte."));
        aggiornaFase('lettura', ui("Preparazione delle foto o delle pagine del PDF…", "Preparando las fotos o las páginas del PDF…", "Preparing photos or PDF pages…", "Fotos oder PDF-Seiten werden vorbereitet …", "Préparation des photos ou des pages du PDF…"));
        const pagine = (await Promise.all(files.map(prepara))).flat();
        if (pagine.length > MAX_PAGINE) throw new Error(ui(`I file superano ${MAX_PAGINE} pagine complessive. Carica una sezione alla volta per confrontarla per intero.`, `Los archivos suman más de ${MAX_PAGINE} páginas. Sube una sección cada vez.`, `These files contain more than ${MAX_PAGINE} pages. Upload one section at a time.`, `Diese Dateien enthalten mehr als ${MAX_PAGINE} Seiten. Lade die Abschnitte einzeln hoch.`, `Ces fichiers contiennent plus de ${MAX_PAGINE} pages. Envoie une section à la fois.`));
        aggiornaAvanzamento(18);
        aggiornaFase('lettura', ui("Lettura degli esercizi o degli argomenti del programma…", "Leyendo los ejercicios o los temas del programa…", "Reading exercises or syllabus topics…", "Aufgaben oder Themen des Lehrplans werden gelesen …", "Lecture des exercices ou des thèmes du programme…"));
        const letto = await chiama('/api/compatibilita/leggi', { materia, pagine });
        testo = letto.testo; idCompito = letto.id || '';
        aggiornaAvanzamento(44);
      }
      await confronta(materia, testo);
    } catch (err) {
      mostraErrore(err);
    } finally { occupato(false); }
  });

  // ---------- risultato ----------
  const possiede = (m: string) => (document.documentElement.dataset.materie || '').split(/\s+/).includes(m);
  const ETICHETTE = { stesso: ui("Coperto", "Cubierto", "Covered", "Abgedeckt", "Couvert"), argomento: ui("In parte", "Parcialmente", "Partly covered", "Teilweise abgedeckt", "Partiellement couvert"), nessuno: ui("Non coperto", "Sin cubrir", "Missing", "Fehlt", "Absent") };
  const rigaHtml = (materia: string, r: Richiesta) => {
    const link: string[] = [];
    if (r.livello === 'nessuno' && r.altrove) {
      return `<li><span class="compat-n">${esc(r.esercizio)}${r.parte ? esc(r.parte) : ''}</span><div class="compat-r">
        <div class="testo-richiesta">${conFormule(r.testo)}</div>
        <p class="compat-link"><span class="compat-et altrove">${ui(`In ${esc(r.altrove.titolo)}`, `En ${esc(nombre(r.altrove.materia, r.altrove.titolo))}`, `In ${esc(nombre(r.altrove.materia, r.altrove.titolo))}`, `Im Fach ${esc(nombre(r.altrove.materia, r.altrove.titolo))}`, `Dans ${esc(nombre(r.altrove.materia, r.altrove.titolo))}`)}</span><a href="${enlace(r.altrove.link)}">${tema(r.altrove.link, r.altrove.cosa, fr ? "Voir le thème" : de ? "Zum Thema" : en ? "View topic" : "Ver el tema")}</a></p></div></li>`;
    }
    if (r.scheda) link.push(`<a href="${enlace(r.scheda.link)}">${tema(r.scheda.link, r.scheda.titolo, (fr ? "Exercice corrigé " : de ? "Gelöste Aufgabe " : en ? "Worked exercise " : "Ejercicio resuelto ") + r.scheda.n)}</a>${r.scheda.libera && !possiede(materia) ? ui(" (gratuita)", " (gratis)", " (free)", " (kostenlos)", " (gratuit)") : ''}`);
    else if (r.riferimenti?.length) link.push(...r.riferimenti.map((v) => `<a href="${enlace(v.link)}">${tema(v.link, v.titolo, fr ? "Théorie" : de ? "Theorie" : en ? "Theory" : "Teoría")}</a>`));
    else if (r.voce) link.push(`<a href="${enlace(r.voce.link)}">${tema(r.voce.link, r.voce.titolo, fr ? "Théorie" : de ? "Theorie" : en ? "Theory" : "Teoría")}</a>`);
    else if (r.argomento && r.teoriaLink) link.push(`<a href="${enlace(r.teoriaLink)}">${tema(r.teoriaLink, r.argomento.titolo, fr ? "Théorie" : de ? "Theorie" : en ? "Theory" : "Teoría")}</a>`);
    if (r.domandeLink) link.push(`<a href="${enlace(r.domandeLink)}">${ui(`Domande a tempo`, `Preguntas cronometradas`, "Timed questions", "Quiz auf Zeit", "Questions chronométrées")}</a>${r.successo ? ` ${r.successo.corrette}/${r.successo.risposte}` : ''}`);
    return `<li><span class="compat-n">${esc(r.esercizio)}${r.parte ? esc(r.parte) : ''}</span><div class="compat-r">
        <div class="testo-richiesta">${conFormule(r.testo)}</div>
        <p class="compat-link"><span class="compat-et ${r.livello}">${ETICHETTE[r.livello]}</span>${link.join(' · ')}</p></div></li>`;
  };
  // Mentre il confronto è in corso: le richieste già abbinate, senza percentuali.
  function inCorso(materia: string, richieste: Richiesta[], tipoDocumento: 'esame' | 'programma') {
    if (richieste.length === 1) esitoBox.innerHTML = `
      <div class="compat-sintesi"><p class="compat-righe-sintesi"></p></div>
      <ol class="compat-richieste"></ol>`;
    esitoBox.querySelector('.compat-righe-sintesi')!.textContent = `${ui(`Confronto in corso · `, `Comparación en curso · `, "Checking coverage · ", "Abdeckung wird geprüft · ", "Vérification de la couverture · ")}${richieste.length} ${tipoDocumento === 'programma' ? (richieste.length === 1 ? ui("argomento analizzato", "tema analizado", "topic analysed", "Thema ausgewertet", "thème analysé") : ui("argomenti analizzati", "temas analizados", "topics analysed", "Themen ausgewertet", "thèmes analysés")) : (richieste.length === 1 ? ui("richiesta analizzata", "pregunta analizada", "question analysed", "Aufgabe ausgewertet", "question analysée") : ui("richieste analizzate", "preguntas analizadas", "questions analysed", "Aufgaben ausgewertet", "questions analysées"))}`;
    esitoBox.querySelector('.compat-richieste')!.insertAdjacentHTML('beforeend', rigaHtml(materia, richieste[richieste.length - 1]));
    esitoBox.hidden = false;
  }
  function mostra(e: Esito, testo: string) {
    const programma = e.tipoDocumento === 'programma';
    const documento = programma ? ui('programma', 'programa', "syllabus", "Lehrplan", "programme") : ui('compito', 'examen', "exam paper", "Klausur", "sujet d’examen");
    const selezione = Array.from(form!.querySelectorAll<HTMLInputElement>('input[name="materia"]')).find((input) => input.value === e.materia);
    if (selezione) selezione.checked = true;
    const correzione = e.correzioneMateria;
    const notaMateria = correzione
      ? `<p class="compat-nota-materia">${fr ? `Tu as choisi « ${esc(nombre(correzione.materiaScelta, correzione.titoloScelto))} ». <strong>Nous avons comparé ton document au cours « ${esc(nombre(correzione.materia, correzione.titolo))} »</strong>, car c’est la matière que nous avons reconnue dans le texte.` : de ? `Du hast ${esc(nombre(correzione.materiaScelta, correzione.titoloScelto))} ausgewählt. <strong>Wir haben das Dokument mit ${esc(nombre(correzione.materia, correzione.titolo))} verglichen</strong>, weil wir dieses Fach im Text erkannt haben.` : en ? `You selected ${esc(nombre(correzione.materiaScelta, correzione.titoloScelto))}. <strong>We compared your ${documento} with ${esc(nombre(correzione.materia, correzione.titolo))}</strong>, the subject identified in the text.` : es ? `Habías elegido ${esc(nombre(correzione.materiaScelta, correzione.titoloScelto))}. <strong>Se ha comparado el ${documento} con ${esc(nombre(correzione.materia, correzione.titolo))}</strong>, la asignatura identificada en el texto.` : `Avevi selezionato ${esc(correzione.titoloScelto)}. <strong>Il ${documento} è stato valutato secondo ${esc(correzione.titolo)}</strong>, riconosciuta dal testo.`}</p>`
      : '';
    const tot = Math.max(e.richieste.length, 1);
    const quota = (k: 'stesso' | 'argomento') => e.quote?.[k] ?? (100 * e.conteggi[k] * (k === 'stesso' ? 1 : PESO_PARZIALE)) / tot;
    const successo = e.collegato && e.successo?.percentuale != null
      ? `<p class="compat-righe-sintesi">${ui("Successo nelle domande a tempo sugli stessi argomenti: ", "Aciertos en preguntas cronometradas sobre los mismos temas: ", "Accuracy on timed questions about these topics: ", "Richtige Antworten im Quiz zu diesen Themen – ", "Taux de réussite aux questions chronométrées sur ces thèmes : ")}<b>${e.successo.percentuale}%</b></p>`
      : !e.collegato ? `<p class="compat-righe-sintesi">${fr ? 'Connecte-toi pour voir ton taux de réussite aux questions chronométrées sur ces thèmes.' : de ? 'Melde dich an, um zu sehen, wie viele Quizfragen du zu diesen Themen richtig beantwortet hast.' : en ? `Sign in to see how you did on timed questions about the topics in your ${documento}.` : es ? `Si inicias sesión, también podrás ver tu porcentaje de aciertos en las preguntas cronometradas sobre los temas del ${documento}.` : `Con l’account vedi anche il successo nelle domande a tempo sugli argomenti del ${documento}.`}</p>` : '';
    const daComprare = !possiede(e.materia) && prezzi[e.materia];
    // Alternativa C scelta da Carmine il 18/11: se una parte del documento sta in altre materie del sito, due barre
    // mostrano la copertura della materia scelta e quella delle materie insieme.
    const altre = e.altre || [];
    const altrove = altre.reduce((t, a) => t + a.richieste, 0);
    const dueMaterie = altre.length > 0 && e.insieme != null && altrove >= 2 && e.insieme - e.compatibilita >= 5;
    const insieme = e.insieme ?? e.compatibilita;
    const riquadroMaterie = dueMaterie ? `
        <div class="compat-due">
          <p class="cd-titolo"><strong>${fr ? 'Ton document couvre des thèmes de plusieurs matières.' : de ? 'Dein Dokument umfasst Themen aus mehreren Kursen.' : en ? `Your ${documento} covers topics from several subjects on the site` : es ? `Tu ${documento} incluye temas de varias asignaturas del sitio` : `Il tuo ${documento} comprende ${altre.length === 1 ? 'due' : 'più'} materie del sito`}</strong></p>
          <div class="cd-barre">
            <div class="cd-riga"><span>${esc(nombre(e.materia, e.titolo))}</span><i><b style="width:${e.compatibilita}%"></b></i><em>${e.compatibilita}%</em></div>
            <div class="cd-riga forte"><span>${esc([nombre(e.materia, e.titolo), ...altre.map((a) => nombre(a.materia, a.titolo))].join(' + '))}</span><i><b style="width:${insieme}%"></b></i><em>${insieme}%</em></div>
          </div>
          <p class="cd-azioni">${altre.map((a, k) => `<a ${k ? '' : 'class="cd-tasto" '}href="${pref}/${esc(a.materia)}">${ui("Vedi ", "Ver ", "View ", "Ansehen – ", "Voir ")}${esc(nombre(a.materia, a.titolo))}</a>`).join('')}${altre.every((a) => possiede(a.materia)) && possiede(e.materia) ? '' : ui('<a href="/pacchetti">Pacchetti e sconti →</a>', '<a href="/es/pacchetti">Paquetes y descuentos →</a>', "<a href=\"/en/pacchetti\">Bundles and discounts →</a>", '<a href="/de/pacchetti">Pakete und Rabatte →</a>', "<a href=\"/fr/pacchetti\">Packs et réductions →</a>")}</p>
        </div>` : '';
    // Una stima bassa spiegata dalle altre materie non è una lettura incerta: il riquadro «Stima da ricontrollare»
    // resta solo se anche le materie insieme stanno sotto la soglia.
    const ricontrolla = e.compatibilita <= SOGLIA;
    const mostraVerifica = ricontrolla && !(dueMaterie && insieme > SOGLIA);
    const consigliato = daComprare && !ricontrolla && e.conteggi.stesso > 0;
    const acquisto = consigliato
      ? `<div class="compat-consigliato">
          <p class="cc-etichetta"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9.5" fill="currentColor"/><path d="M6 10.4l2.7 2.6L14 7.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${ui("Acquisto consigliato", "Compra recomendada", "Recommended purchase", "Kaufempfehlung", "Achat recommandé")}</p>
          <p class="cc-titolo">${ui("Copertura stimata del tuo ", "Cobertura estimada de tu ", "Estimated coverage of your ", "Geschätzte Abdeckung · ", "Couverture estimée de ton ")}${documento} ${fr ? "avec" : de ? 'mit' : en ? 'with' : 'con'} ${esc(nombre(e.materia, e.titolo))}: ${e.compatibilita}%.</p>
          <a class="bottone-primario" href="${pref}/${esc(e.materia)}/sblocca">${ui("Sblocca ", "Desbloquear ", "Unlock ", "Freischalten – ", "Débloquer ")}${esc(nombre(e.materia, e.titolo))} · ${prezzi[e.materia]} €</a></div>`
      : daComprare ? `<p class="compat-acquisto"><a href="${pref}/${esc(e.materia)}/sblocca">${ui("Sblocca ", "Desbloquear ", "Unlock ", "Freischalten – ", "Débloquer ")}${esc(nombre(e.materia, e.titolo))} · ${prezzi[e.materia]} €</a></p>` : '';
    const voci = e.richieste.map((r) => rigaHtml(e.materia, r)).join('');
    esitoBox.innerHTML = `
      <div class="compat-sintesi">
        ${notaMateria}
        <p class="compat-righe-sintesi"><b>${programma ? ui("Programma del corso riconosciuto", "Programa de la asignatura identificado", "Course syllabus identified", "Lehrplan erkannt", "Programme du cours identifié") : ui("Compito d’esame riconosciuto", "Examen identificado", "Exam paper identified", "Klausur erkannt", "Sujet d’examen identifié")}</b></p>
        <p class="compat-titolo-esito"><strong>${e.compatibilita}%</strong><span>${ui("di copertura stimata con ", "de cobertura estimada con ", "estimated coverage with ", "geschätzte Abdeckung mit ", "de couverture estimée avec ")}${esc(nombre(e.materia, e.titolo))}</span></p>
        <div class="compat-barra" aria-hidden="true"><i class="b-stesso" style="width:${quota('stesso')}%"></i><i class="b-argomento" style="width:${quota('argomento')}%"></i></div>
        <p class="compat-righe-sintesi">${fr ? `Couverts : ${e.conteggi.stesso} · Partiellement couverts : ${e.conteggi.argomento} · Absents : ${e.conteggi.nessuno}` : de ? `Abgedeckt ${e.conteggi.stesso} · Teilweise abgedeckt ${e.conteggi.argomento} · Fehlend ${e.conteggi.nessuno}` : en ? `Covered: ${e.conteggi.stesso} · Partly covered: ${e.conteggi.argomento} · Missing: ${e.conteggi.nessuno}` : es ? `Cobertura completa: ${e.conteggi.stesso} · Parcial: ${e.conteggi.argomento} · Sin cubrir: ${e.conteggi.nessuno}` : `${programma ? `${e.conteggi.stesso} argomenti coperti · ${e.conteggi.argomento} in parte · ${e.conteggi.nessuno} non coperti` : `${e.conteggi.stesso} richieste coperte · ${e.conteggi.argomento} in parte · ${e.conteggi.nessuno} non coperte`}`}</p>
        ${riquadroMaterie}
        ${mostraVerifica ? riquadroVerifica(`${fr ? 'le' : de ? (programma ? 'den' : 'die') : en ? 'the' : es ? 'el' : 'il'} ${documento}`) : ''}
        ${successo}${acquisto}
      </div>
      <ol class="compat-richieste">${voci}</ol>
      <details class="compat-dettagli">
        <summary>${ui("Come si calcola", "Cómo se calcula", "How we calculate coverage", "Wie wir die Abdeckung berechnen", "Comment calculons-nous la couverture ?")}</summary>
        <p>${fr ? `Chaque élément compte en totalité si nos supports expliquent le thème ou la méthode demandée. Il compte pour ${Math.round(PESO_PARZIALE * 100)} % si nous traitons le thème mais qu’il manque une étape ou une démonstration, et pour zéro si le thème est absent. ${e.perPunti ? 'Nous utilisons le barème indiqué et répartissons les points entre les sous-questions si nécessaire.' : 'Tous les éléments ont le même poids.'} Chaque ligne indique les références correspondantes.${dueMaterie ? ' La seconde barre inclut les autres matières indiquées selon les mêmes règles.' : ''}` : de ? `Jeder Punkt zählt voll, wenn die Materialien das verlangte Thema oder Verfahren erklären. Fehlt ein Schritt oder ein Beweis, zählt der Punkt zu ${Math.round(PESO_PARZIALE * 100)} %. Fehlt das Thema ganz, zählt er nicht. ${e.perPunti ? 'Wir berücksichtigen die angegebene Punktzahl und teilen sie bei Bedarf auf die Teilaufgaben auf.' : 'Alle Punkte sind gleich gewichtet.'} Jede Zeile enthält passende Verweise.${dueMaterie ? ' Der zweite Balken bezieht nach denselben Regeln die weiteren aufgeführten Fächer ein.' : ''}` : en ? `Each item counts in full when our materials explain the requested topic or method. It counts for ${Math.round(PESO_PARZIALE * 100)}% when we cover the topic but a step or proof is missing, and zero when the topic is missing. ${e.perPunti ? 'We use the marks shown, dividing them between subquestions where necessary.' : 'All items have equal weight.'} Each row lists its references.${dueMaterie ? ' The second bar also includes the other subjects listed, using the same rules.' : ''}` : es ? `Cada apartado cuenta por completo cuando el sitio explica el contenido o el método necesario. Cuenta un ${Math.round(PESO_PARZIALE * 100)} % si se trata el tema pero falta algún paso o la demostración pedida, y cero si falta el tema. ${e.perPunti ? 'Se usan las puntuaciones indicadas y se reparten entre los subapartados cuando es necesario.' : 'Todos los apartados tienen el mismo peso.'} Cada fila incluye sus referencias.${dueMaterie ? ' La segunda barra incluye también los contenidos de las otras asignaturas indicadas, con las mismas reglas.' : ''}` : `Ogni ${programma ? 'voce' : 'richiesta'} vale per intero quando il sito spiega il contenuto o il metodo necessario. Vale il ${Math.round(PESO_PARZIALE * 100)}% se il corso tratta l’argomento ma manca un passaggio o la dimostrazione richiesta, e zero se manca anche l’argomento. ${e.perPunti ? 'Si usano i punteggi indicati e si ripartisce il totale tra i sottopunti quando necessario.' : 'Le voci hanno tutte lo stesso peso.'} I riferimenti sono indicati in ogni riga.${dueMaterie ? ' La seconda barra conta anche le voci coperte dalle altre materie indicate, con le stesse regole.' : ''}`}</p>
      </details>
      <details class="compat-dettagli">
        <summary>${ui("Correggi il testo letto", "Corrige el texto detectado", "Correct the extracted text", "Erkannten Text korrigieren", "Corriger le texte extrait")}</summary>
        <textarea rows="6" maxlength="${area.maxLength}" id="compat-letto"></textarea>
        <button type="button" class="bottone-secondario" id="compat-ricalcola">${ui("Ricalcola", "Volver a calcular", "Recalculate", "Neu berechnen", "Recalculer")}</button>
      </details>`;
    esitoBox.hidden = false;
    const letto = document.getElementById('compat-letto') as HTMLTextAreaElement;
    letto.value = testo;
    document.getElementById('compat-ricalcola')!.addEventListener('click', async (ev) => {
      const b = ev.currentTarget as HTMLButtonElement;
      if (inAttesa) return;
      occupato(true);
      b.disabled = true;
      try { await confronta(e.materia, letto.value.trim()); } catch (err) { mostraErrore(err); }
      finally { b.disabled = false; occupato(false); }
    });
  }
}
