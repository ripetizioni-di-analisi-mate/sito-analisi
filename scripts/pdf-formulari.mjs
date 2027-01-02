// Genera il PDF dei formulari dalla pagina /formulari/<materia>/stampa del sito costruito in dist/.
// Uso: node scripts/pdf-formulari.mjs precorso analisi-1 analisi-2   (richiede dist/ costruita e python3 con playwright)
// Con la variabile LINGUA=en genera i PDF inglesi da /en/formulari/<materia>/stampa in public/pdf/formulari/en/.
// Con LINGUA=es usa /es/formulari/<materia>/stampa e salva in public/pdf/formulari/es/.
// Se Playwright non ha un suo Chromium, usa Chrome di sistema (variabile CHROME, predefinita /usr/bin/google-chrome).
import { execFileSync } from 'node:child_process';
const materie = process.argv.slice(2);

const py = `
import sys, os, http.server, threading, functools
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler, directory='dist')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8792),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
chrome=os.environ.get('CHROME','/usr/bin/google-chrome')
with sync_playwright() as p:
    try: b=p.chromium.launch()
    except Exception: b=p.chromium.launch(executable_path=chrome, args=['--no-sandbox'])
    pg=b.new_page()
    lingua = os.environ.get('LINGUA', 'it')
    pagina, di = {'it': ('pagina', 'di'), 'en': ('page', 'of'), 'es': ('página', 'de'), 'de': ('Seite', 'von'), 'fr': ('page', 'sur')}[lingua]
    prefisso = '' if lingua == 'it' else lingua + '/'
    cartella = 'public/pdf/formulari/' + prefisso
    os.makedirs(cartella, exist_ok=True)
    for m in sys.argv[1:]:
        risposta = pg.goto(f'http://127.0.0.1:8792/{prefisso}formulari/{m}/stampa.html')
        if not risposta.ok or not pg.locator('.stampa .blocco-formula').count() or pg.locator('.katex-error').count():
            raise ValueError(f'Pagina di stampa non valida: {m} ({lingua})')
        pg.emulate_media(media='print')
        if lingua in ('es', 'de', 'fr'):
            # Link pubblici e formule leggibili entro la larghezza utile del foglio A4.
            pg.add_style_tag(content='@media print { .stampa { max-width: 182mm; } .stampa h2, .stampa h2 + p { break-after: avoid; } }')
            pg.evaluate("""async () => {
                await document.fonts.ready;
                for (const a of document.querySelectorAll('.stampa a[href^="/"]')) {
                    a.href = new URL(a.getAttribute('href'), 'https://ripetizionidianalisi.com').href;
                }
                for (const eq of document.querySelectorAll('.stampa .katex-display')) {
                    const tex = eq.querySelector('.katex');
                    if (!tex || !eq.clientWidth) continue;
                    tex.style.width = 'max-content';
                    const ratio = (eq.clientWidth - 4) / tex.getBoundingClientRect().width;
                    tex.style.width = '';
                    if (ratio < 1) tex.style.fontSize = (parseFloat(getComputedStyle(tex).fontSize) * ratio) + 'px';
                    // Le tabelle di KaTeX conservano spazi fissi fra le colonne.
                    // Misura di nuovo la riga composta prima di accettare la pagina.
                    if (eq.scrollWidth > eq.clientWidth + 2 && tex.getBoundingClientRect().width) {
                        const correttivo = (eq.clientWidth - 8) / eq.scrollWidth;
                        tex.style.fontSize = (parseFloat(getComputedStyle(tex).fontSize) * correttivo) + 'px';
                    }
                    if (eq.scrollWidth > eq.clientWidth + 2) throw Error('Formula troppo larga: ' + eq.dataset.tex);
                }
            }""")
        else:
            pg.wait_for_timeout(800)
        titolo = pg.title().split(' · ')[0]
        pg.pdf(path=f'{cartella}/{m}.pdf', format='A4', margin={'top':'16mm','bottom':'16mm','left':'14mm','right':'14mm'}, print_background=True,
               display_header_footer=True, header_template='<span></span>',
               footer_template='<div style="font-size:9px;color:#5a6664;width:100%;text-align:center;font-family:sans-serif">'+titolo+' · ripetizionidianalisi.com · '+pagina+' <span class="pageNumber"></span> '+di+' <span class="totalPages"></span></div>')
        print('pdf', m)
    b.close()
srv.shutdown()
`;
execFileSync('python3', ['-c', py, ...materie], { stdio: 'inherit' });
