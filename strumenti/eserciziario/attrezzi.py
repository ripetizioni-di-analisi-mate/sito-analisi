# Attrezzi comuni alle banche dell'Eserciziario (una banca per capitolo: banca_<capitolo>.py).
# Livelli: 1 base, 2 intermedio, 3 livello esame.
import sympy as _sp
_x = _sp.symbols('x', real=True)

_PARAGRAFI = None
def nuova_banca():
    global _PARAGRAFI
    _PARAGRAFI = []
    return _PARAGRAFI

def par(slug, titolo, teoria, scheda=None):
    p = dict(slug=slug, titolo=titolo, teoria=teoria, scheda=scheda, gruppi=[])
    _PARAGRAFI.append(p)
    return p

def gruppo(p, consegna):
    g = dict(consegna=consegna, esercizi=[])
    p['gruppi'].append(g)
    return g

def L(g, liv, tex, punto, ris, expr=None, confronto=None):
    """Limite: corpo in LaTeX, punto ('0', '0+', '+oo', 'pi/2-'…), risultato in sintassi sympy ('3/2', 'oo', 'E**2', 'NE')."""
    g['esercizi'].append(dict(tipo='limite', liv=liv, tex=tex, punto=punto, ris=ris, expr=expr, confronto=confronto))

def D(g, liv, f_tex, d_tex, f, d=None, ordine=1, nome="f'"):
    """Derivata: f(x) = f_tex, risultato f'(x) = d_tex. f è la funzione in sintassi sympy (la verità si ricava derivando f);
    d serve solo se il LaTeX del risultato non si legge da solo. ordine=2 per la derivata seconda (nome = "f''")."""
    g['esercizi'].append(dict(tipo='derivata', liv=liv, f_tex=f_tex, d_tex=d_tex, f=f, d=d, ordine=ordine, nome=nome))

def P(g, liv, f_tex, F_tex, f, F):
    """Integrale indefinito: ∫ f_tex dx = F_tex + c. f e F in sintassi sympy; verifica.py controlla che la derivata di F sia f."""
    g['esercizi'].append(dict(tipo='primitiva', liv=liv, f_tex=f_tex, F_tex=F_tex, f=f, F=F))

def E(g, liv, testo, ris_tex, prova, chiave=None, veri=None, formule=None):
    """Esercizio generico: testo e risultato in Markdown/LaTeX, prova = funzione che ricalcola e restituisce True.
    veri: per ogni casella della chiave il valore vero in sintassi sympy (un numero, o un elenco per le caselle «valori»; None dove non serve):
    controlla_chiavi.mjs lo confronta con la chiave scritta in LaTeX. formule: terne (nome, LaTeX, espressione sympy) da confrontare
    con il lettore del sito."""
    g['esercizi'].append(dict(tipo='generico', liv=liv, testo=testo, ris_tex=ris_tex, prova=prova, chiave=chiave, veri=veri, formule=formule))

# Caselle della chiave di correzione (formato di src/data/chiavi).
def eq(e, v): return dict(e=e, t='equazione', v=v)
def val(e, v): return dict(e=e, t='valori', v=v)
def num(e, v): return dict(e=e, t='numero', v=v)
def scelta(e, opzioni, v, fisso=False): return dict(e=e, t='scelta', opzioni=opzioni, v=v, **({'fisso': True} if fisso else {}))
def intv(e, v, var='x'): return dict(e=e, t='intervallo', v=v, var=var)
def fun(e, expr):
    """Casella «funzione»: expr in sintassi sympy; genera.py la scrive come la leggerebbe il correttore del sito."""
    return dict(e=e, t='funzione', expr=expr)

def sy(s, **extra):
    return _sp.sympify(s, locals={'x': _x, 'cbrt': _sp.cbrt, 'e': _sp.E, **extra})

def digitata(expr):
    """Espressione sympy scritta come la scriverebbe uno studente nella casella (sintassi letta da worker/valuta.mjs)."""
    t = _sp.sstr(expr)
    for a, b in (('**', '^'), ('log(', 'ln('), ('atan(', 'arctan('), ('asin(', 'arcsin('), ('acos(', 'arccos('), ('Abs(', 'abs('), ('E', 'e')):
        t = t.replace(a, b)
    return t


# ───────────── Scritture in LaTeX ricavate dai valori di sympy (una sola dichiarazione: niente doppioni scritti a mano)
import re as _re
def tx(v):
    """LaTeX di un numero o di un'espressione data in sintassi sympy ('3/2', 'pi/4', 'log(2)', '+oo')."""
    if isinstance(v, str) and v.strip() in ('+oo', 'oo'): return r'+\infty'
    if isinstance(v, str) and v.strip() == '-oo': return r'-\infty'
    e = sy(v) if isinstance(v, str) else v
    if e == _sp.oo: return r'+\infty'
    if e == -_sp.oo: return r'-\infty'
    t = _sp.latex(e, inv_trig_style='full').replace(r'\log', r'\ln')
    t = _re.sub(r'\{\\left\(([^()]*?) \\right\)\}', r'(\1)', t)
    t = _re.sub(r'\\ln\((\\frac\{\d+\}\{\d+\})\)', r'\\ln \1', t)
    t = _re.sub(r'\\(ln|arctan|arcsin|sin|cos|tan)\(([0-9a-z\\]+)\)', r'\\\1 \2', t)
    return t.replace('- ', '-') if t.startswith('- ') else t

def righe(*parti):
    """Più risultati uno sotto l'altro (si leggono bene anche sullo schermo del telefono)."""
    return r'\begin{array}{l} ' + r' \\[7pt] '.join(r'\displaystyle ' + p for p in parti) + r' \end{array}'

def tx_insieme(S):
    """LaTeX di un insieme di numeri reali (intervalli e punti isolati), nella scrittura letta dalle caselle «intervallo»."""
    if S == _sp.S.Reals: return r'\mathbb{R}'
    pezzi = []
    for P in sorted(S.args if isinstance(S, _sp.Union) else [S], key=lambda P: float(P.inf) if P.inf != -_sp.oo else -1e300):
        if isinstance(P, _sp.FiniteSet):
            pezzi += [r'\left\{ %s \right\}' % tx(a) for a in sorted(P, key=float)]
        else:
            a = r'-\infty' if P.start == -_sp.oo else tx(P.start); b = r'+\infty' if P.end == _sp.oo else tx(P.end)
            pezzi.append(r'\left%s %s, %s \right%s' % ('(' if P.left_open else '[', a, b, ')' if P.right_open else ']'))
    return r' \cup '.join(pezzi)

def pezzi_insieme(S):
    """L'insieme come elenco di [a, b, chiuso_a, chiuso_b] (None = infinito): è la forma della chiave compilata dal sito."""
    f = lambda v: None if v in (_sp.oo, -_sp.oo) else float(_sp.N(v, 20))
    out = []
    for P in (S.args if isinstance(S, _sp.Union) else [S]):
        if isinstance(P, _sp.FiniteSet): out += [[f(a), f(a), True, True] for a in P]
        else: out.append([f(P.start), f(P.end), not P.left_open and P.start != -_sp.oo, not P.right_open and P.end != _sp.oo])
    return {'insieme': sorted(out, key=lambda q: -1e300 if q[0] is None else q[0])}

def ins(e, S, var='x'): return intv(e, tx_insieme(S), var)

_n = _sp.symbols('n', positive=True, integer=True)
def limite_n(expr):
    """Limite per n → +∞ di una successione (sintassi sympy nella variabile n); None se sympy non lo calcola."""
    try: return _sp.limit_seq(_sp.sympify(expr, locals={'n': _n, 'e': _sp.E, 'cbrt': _sp.cbrt}), _n)
    except Exception: return None
def SL(g, liv, tex, expr, ris, prova=None, formula=True):
    """Limite di successione: lim per n → +∞ di tex. ris in sintassi sympy ('1/2', 'E**2', '+oo', '-oo')."""
    def calcolo():
        import mpmath as mp
        an = _sp.sympify(expr, locals={'n': _n, 'e': _sp.E, 'cbrt': _sp.cbrt}); atteso = sy(ris.replace('+oo', 'oo'))
        try:
            m = _sp.symbols('m', positive=True)   # variabile reale: con n intero sympy semplifica male sin(pi/n)
            v = _sp.limit(an.subs(_n, m), m, _sp.oo)
            if not v.has(_sp.Limit, _sp.AccumBounds): return _sp.simplify(v - atteso) == 0 if atteso.is_finite else v == atteso
        except Exception: pass
        mp.mp.dps = 40; f = _sp.lambdify(_n, an, 'mpmath'); vals = [f(mp.mpf(10) ** k) for k in (4, 6, 8)]
        if atteso in (_sp.oo, -_sp.oo): return all((x > 0) == (atteso == _sp.oo) for x in vals) and abs(vals[2]) > abs(vals[1]) > abs(vals[0])
        a = mp.mpf(_sp.N(atteso, 40)); d = [abs(x - a) for x in vals]
        return d[2] < d[1] < d[0] and d[2] < mp.mpf('1e-3')
    E(g, liv, r'$$\lim_{n \to +\infty} %s$$' % tex, tx(ris), prova or calcolo, [num('Valore del limite', tx(ris))], veri=[ris.replace('+oo', 'oo')], formule=[('successione', tex, expr, 'n')] if formula else None)
