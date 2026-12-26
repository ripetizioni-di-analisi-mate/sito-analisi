# Scrive i dati dell'eserciziario per il sito: src/data/eserciziario/analisi-1/limiti.json
import sys, json, re, warnings
warnings.filterwarnings('ignore')
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import sympy as sp
import importlib
B = importlib.import_module(sys.argv[1] if len(sys.argv) > 1 else 'banca_limiti')
import os

RIS = {  # risultati non razionali: scrittura da manuale
 'oo': r'+\infty', '-oo': r'-\infty', 'E': 'e', 'E**2': 'e^{2}', 'E**3': 'e^{3}', '1/E': r'\frac{1}{e}', 'sqrt(E)': r'\sqrt{e}',
 'E**(-6)': 'e^{-6}', 'E**(-3)': 'e^{-3}', 'E**(-2)': 'e^{-2}', 'log(2)': r'\ln 2', 'log(3)-log(2)': r'\ln \frac{3}{2}',
 'sqrt(3)/6': r'\frac{\sqrt{3}}{6}', 'sqrt(2)/2': r'\frac{\sqrt{2}}{2}', '-pi/2': r'-\frac{\pi}{2}', '-pi': r'-\pi',
}
CHIAVE = {'log(3)-log(2)': r'\ln 3 - \ln 2'}  # forma letta dal correttore
def ris_tex(r):
    if r in RIS: return RIS[r]
    try: q = sp.Rational(r)
    except Exception:
        # risultati non razionali fuori dall'elenco: scrittura di sympy (da rileggere nella pagina)
        return sp.latex(sp.sympify(r)).replace('\\log', '\\ln')
    if q.q == 1: return str(q.p)
    return ('-' if q < 0 else '') + r'\frac{%d}{%d}' % (abs(q.p), q.q)

PUNTI = {'+oo': r'+\infty', '-oo': r'-\infty', 'pi': r'\pi', 'pi/2': r'\frac{\pi}{2}'}
def punto_tex(p):
    lato = ''
    if p not in PUNTI and p[-1] in '+-' and len(p) > 1: lato, p = '^{%s}' % p[-1], p[:-1]
    return PUNTI.get(p, p) + lato

NE = ['esiste finito', r'vale $+\infty$', r'vale $-\infty$', 'non esiste']
NOTE_NE = {
 r'\frac{|x|}{x}': r'\text{Il limite non esiste: il limite destro vale } 1 \text{ e il limite sinistro vale } -1',
 r'\sin \frac{1}{x}': r'\text{Il limite non esiste}',
}
X = sp.symbols('x', real=True)
PUNTI_SITO = [-2.31, -1.73, -1.17, -0.61, -0.29, 0.37, 0.83, 1.29, 1.87, 2.43, 3.19, 4.07]  # gli stessi di worker/valuta.mjs
def campione(vera):
    """Valori della funzione vera nei punti di prova del sito: controlla_chiavi.mjs li confronta con la chiave scritta.
    Si calcola con le funzioni reali (math): dove un passaggio non è reale (logaritmo o radice di un numero negativo) il valore manca."""
    import math
    f = sp.lambdify(X, vera, 'math')
    out = []
    for t in PUNTI_SITO:
        try:
            c = f(t)
            out.append(float(c) if not isinstance(c, complex) and math.isfinite(c) and abs(c) < 1e300 else None)
        except Exception: out.append(None)
    return out
PUNTI_N = [2, 3, 4, 5, 7, 9, 12, 15, 20, 30, 50, 80]
campioni = {}; formule = {}; numeri = {}
out = []; n = 0
for P in B.PARAGRAFI:
    gruppi = []
    for G in P['gruppi']:
        es = []
        for ex in G['esercizi']:
            n += 1
            if ex['tipo'] == 'limite':
                if ex.get('expr'):  # il LaTeX non è stato letto da sympy: lo si confronta con il lettore del sito
                    formule[n] = [['limite', ex['tex'], campione(sp.sympify(ex['expr'], locals={'x': X, 'cbrt': sp.cbrt, 'e': sp.E}))]]
                lim = r'\lim_{x \to %s} %s' % (punto_tex(ex['punto']), ex['tex'])
                v = dict(n=n, l=ex['liv'], t='$$%s$$' % lim)
                if ex['ris'] == 'NE':
                    v['r'] = NOTE_NE[ex['tex']]
                    v['chiave'] = dict(campi=[dict(e='Il limite', t='scelta', opzioni=NE, v='non esiste', fisso=True)])
                else:
                    v['r'] = ris_tex(ex['ris'])
                    v['chiave'] = dict(campi=[dict(e='Valore del limite', t='numero', v=CHIAVE.get(ex['ris'], v['r']))])
            elif ex['tipo'] == 'primitiva':
                from attrezzi import digitata
                loc = {'x': X, 'cbrt': sp.cbrt, 'e': sp.E}
                f = sp.sympify(ex['f'], locals=loc); F = sp.sympify(ex['F'], locals=loc)
                v = dict(n=n, l=ex['liv'], t='$$\\int %s \\, dx$$' % ex['f_tex'], r='%s + c' % ex['F_tex'])
                v['chiave'] = dict(campi=[dict(e='Primitiva', t='funzione', v=digitata(F), primitiva=True)])
                campioni[n] = [campione(F)]
                formule[n] = [['traccia', ex['f_tex'], campione(f)], ['risultato', ex['F_tex'], campione(F)]]
            elif ex['tipo'] == 'derivata':
                from attrezzi import digitata
                f = sp.sympify(ex['f'], locals={'x': X, 'cbrt': sp.cbrt, 'e': sp.E})
                vera = sp.diff(f, X, ex['ordine'])
                v = dict(n=n, l=ex['liv'], t='$$f(x) = %s$$' % ex['f_tex'], r='%s(x) = %s' % (ex['nome'], ex['d_tex']))
                v['chiave'] = dict(campi=[dict(e='$%s(x)$' % ex['nome'], t='funzione', v=digitata(vera))])
                campioni[n] = [campione(vera)]
                formule[n] = [['traccia', ex['f_tex'], campione(f)], ['risultato', ex['d_tex'], campione(vera)]]
            else:
                from attrezzi import digitata
                v = dict(n=n, l=ex['liv'], t=ex['testo'], r=ex['ris_tex'])
                if ex['chiave']:
                    c = ex['chiave'] if isinstance(ex['chiave'], list) else [dict(e='Risultato', **ex['chiave'])]
                    campi = []; camp = []
                    for k in c:
                        k = dict(k)
                        if k['t'] == 'funzione' and 'expr' in k:
                            vera = sp.sympify(k.pop('expr'), locals={'x': X, 'cbrt': sp.cbrt, 'e': sp.E})
                            k['v'] = digitata(vera); camp.append(campione(vera))
                        else: camp.append(None)
                        campi.append(k)
                    v['chiave'] = dict(campi=campi)
                    if any(camp): campioni[n] = camp
                if ex.get('veri'):
                    def uno(u):
                        w = sp.sympify(u, locals={'e': sp.E})
                        return '+inf' if w == sp.oo else '-inf' if w == -sp.oo else float(sp.N(w, 20))
                    val = lambda t: t if t is None or isinstance(t, dict) else [uno(u) for u in t] if isinstance(t, (list, tuple)) else uno(t)
                    numeri[n] = [val(t) for t in ex['veri']]
                if ex.get('formule'):
                    # terne (nome, LaTeX, espressione) nella variabile x; con un quarto elemento 'n' la formula è una successione
                    formule[n] = []
                    for q in ex['formule']:
                        nome, tex, espr = q[:3]; variabile = q[3] if len(q) > 3 else 'x'
                        if variabile == 'n':
                            N_ = sp.symbols('n', positive=True)
                            f_ = sp.lambdify(N_, sp.sympify(espr, locals={'n': N_, 'e': sp.E, 'cbrt': sp.cbrt}), 'math'); camp = []
                            for t in PUNTI_N:
                                try:
                                    c = f_(t); camp.append(float(c) if not isinstance(c, complex) and abs(c) < 1e300 else None)
                                except Exception: camp.append(None)
                            formule[n].append([nome, tex, camp, 'n'])
                        else: formule[n].append([nome, tex, campione(sp.sympify(espr, locals={'x': X, 'cbrt': sp.cbrt, 'e': sp.E}))])
            es.append(v)
        gruppi.append(dict(consegna=G['consegna'], esercizi=es))
    out.append(dict(slug=P['slug'], titolo=P['titolo'], teoria=P['teoria'], scheda=P['scheda'], gruppi=gruppi))
dest = __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), '..', '..', 'src', 'data', 'eserciziario', B.MATERIA, B.ARGOMENTO + '.json')
import os; os.makedirs(os.path.dirname(dest), exist_ok=True)
json.dump(dict(paragrafi=out), open(dest, 'w'), ensure_ascii=False, indent=1)
qui = os.path.dirname(os.path.abspath(__file__)); os.makedirs(os.path.join(qui, 'campioni'), exist_ok=True)
json.dump(campioni, open(os.path.join(qui, 'campioni', B.MATERIA + '-' + B.ARGOMENTO + '.json'), 'w'))
json.dump(formule, open(os.path.join(qui, 'campioni', B.MATERIA + '-' + B.ARGOMENTO + '-formule.json'), 'w'))
json.dump(numeri, open(os.path.join(qui, 'campioni', B.MATERIA + '-' + B.ARGOMENTO + '-numeri.json'), 'w'))
print('esercizi con risultato:', n, '· chiavi con funzioni:', len(campioni))
