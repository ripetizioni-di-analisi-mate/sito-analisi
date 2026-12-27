# Attrezzi per le banche di Analisi 2 (più variabili). La formula si scrive una volta sola in sintassi sympy:
# tex() la traduce in LaTeX conservando l'ordine dei termini, S() la legge, rx() scrive un risultato di sympy.
import ast, re
import mpmath as mp
import sympy as sp
from attrezzi import nuova_banca, par, gruppo, E, righe, _x
from attrezzi import tx as _tx
x = _x
y, z, t, u, v = sp.symbols('y z t u v', real=True)
LOC = dict(x=x, y=y, z=z, t=t, u=u, v=v, e=sp.E, E=sp.E, pi=sp.pi)
def S(s): return sp.sympify(s, locals=LOC) if isinstance(s, (str, int)) else s

_F = {'sin': r'\sin', 'cos': r'\cos', 'tan': r'\tan', 'log': r'\ln', 'atan': r'\arctan', 'asin': r'\arcsin', 'acos': r'\arccos', 'sinh': r'\sinh', 'cosh': r'\cosh'}
_N = {'pi': r'\pi', 'E': 'e', 'theta': r'\theta', 'phi': r'\varphi', 'rho': r'\rho', 'alpha': r'\alpha', 'lam': r'\lambda'}
def tex(s):
    def forte(n): return 1 if isinstance(n, ast.BinOp) and isinstance(n.op, (ast.Add, ast.Sub)) else 2 if isinstance(n, ast.UnaryOp) or (isinstance(n, ast.BinOp) and isinstance(n.op, ast.Div) and isinstance(n.left, ast.UnaryOp)) else 3
    def tra(a): return r'\left( %s \right)' % a if r'\frac' in a or '^' in a or r'\sqrt' in a else '(%s)' % a
    def g(n):
        if isinstance(n, ast.Expression): return g(n.body)
        if isinstance(n, ast.Constant): return str(n.value)
        if isinstance(n, ast.Name): return _N.get(n.id, n.id)
        if isinstance(n, ast.UnaryOp): return '-' + (tra(g(n.operand)) if forte(n.operand) == 1 else g(n.operand))
        if isinstance(n, ast.Call):
            f, a = n.func.id, g(n.args[0])
            if f == 'exp': return 'e^{%s}' % a
            if f == 'sqrt': return r'\sqrt{%s}' % a
            if f == 'cbrt': return r'\sqrt[3]{%s}' % a
            if f == 'Abs': return '|%s|' % a if r'\frac' not in a else r'\left| %s \right|' % a
            return _F[f] + (' ' + a if isinstance(n.args[0], (ast.Name, ast.Constant)) or (isinstance(n.args[0], ast.BinOp) and isinstance(n.args[0].op, ast.Div) and forte(n.args[0]) == 3) else tra(a))
        a, b = n.left, n.right
        if isinstance(n.op, ast.Add): return g(a) + ' + ' + (tra(g(b)) if forte(b) == 2 else g(b))
        if isinstance(n.op, ast.Sub): return g(a) + ' - ' + (tra(g(b)) if forte(b) < 3 else g(b))
        if isinstance(n.op, ast.Div) and isinstance(a, ast.UnaryOp) and forte(a.operand) > 1: return r'-\frac{%s}{%s}' % (g(a.operand), g(b))
        if isinstance(n.op, ast.Div): return r'\frac{%s}{%s}' % (g(a), g(b))
        if isinstance(n.op, ast.Pow):
            if isinstance(a, ast.Call) and a.func.id in _F:
                q = g(a); nome = _F[a.func.id]; return nome + '^{%s}' % g(b) + q[len(nome):]
            q = g(a)
            return (q if isinstance(a, (ast.Name, ast.Constant)) or (isinstance(a, ast.Call) and a.func.id == 'Abs') else tra(q)) + '^{%s}' % g(b)
        A = tra(g(a)) if forte(a) == 1 else g(a); B = tra(g(b)) if forte(b) < 3 else g(b)
        if B[0].isdigit(): return A + r' \cdot ' + B
        sep = r'\,' if B.startswith(('e^', r'\sqrt', '|')) and not A[-1].isdigit() else ' ' if A.split('{')[0].startswith('\\') and re.match(r'[a-z]', B) else ''
        return A + sep + B
    return g(ast.parse(s, mode='eval'))
def rx(e):
    """Risultato: LaTeX di un'espressione di sympy (numeri con i termini positivi per primi)."""
    if isinstance(e, str) and e in ('+oo', '-oo', 'oo'): return _tx(e)
    e = S(e)
    if isinstance(e, sp.Mul) and not e.free_symbols and any(isinstance(k, sp.Add) for k in e.args) and not any(isinstance(k, sp.Pow) and isinstance(k.base, sp.Add) for k in e.args): e = sp.expand(e)
    if isinstance(e, sp.Add):
        ts = e.as_ordered_terms()
        if ts[0].could_extract_minus_sign():
            pos = [q for q in ts if not q.could_extract_minus_sign()]; neg = [q for q in ts if q.could_extract_minus_sign()]
            if pos: return rit(' + '.join(_tx(q) for q in pos) + ''.join(' - ' + _tx(-q) for q in neg))
    return rit(_tx(e))
def rit(q):
    q = re.sub(r'(\\(?:sinh|cosh))\((\\?\w+)\)', r'\1 \2', q)
    q = re.sub(r'(\\(?:sin|cos|tan|ln|sinh|cosh)\^\{\d+\})\((\\?\w+)\)', r'\1 \2', q)
    q = re.sub(r'\\ln (\d+)\^\{(\d+)\}', r'\\ln^{\2} \1', q)
    q = q.replace(r'e^{\frac{1}{2}}', r'\sqrt{e}').replace(r'e^{- \frac{1}{2}}', r'\frac{1}{\sqrt{e}}')
    return re.sub(r'\\left\|\{(.*?)\}\\right\|', r'\\left| \1 \\right|', q)
def vet(*c): return r'\left( %s \right)' % ', '.join(rx(q) for q in c)
def punto(p): return '(%s)' % ', '.join(rx(S(q)) for q in p) if not any('/' in str(q) for q in p) else vet(*p)
def fn(e, *var): return sp.lambdify(var, S(e), 'mpmath')
def vicino(a, b, eps=1e-8): return abs(mp.mpmathify(a) - mp.mpmathify(b)) < eps * (1 + abs(mp.mpmathify(b)))
def N(e): return mp.mpmathify(sp.N(S(e), 25))
def parz(f, k, p, n=1):
    """Derivata parziale numerica rispetto alla variabile k (indipendente dalle derivate simboliche)."""
    mp.mp.dps = 30
    try: return mp.diff(lambda h: f(*[h if i == k else mp.mpf(q) for i, q in enumerate(p)]), mp.mpf(p[k]), n)
    finally: mp.mp.dps = 15
PROVE = [(0.71, 0.43), (1.13, 0.64), (0.38, 1.21)]
PROVE3 = [(0.71, 0.43, 0.55), (1.13, 0.64, 0.92)]
import attrezzi as _A
def gruppo(p, consegna): return _A.gruppo(p, consegna.replace("\\'", "'"))
def a_capo(r):
    """Un risultato lungo scritto a parole va su più righe: sullo schermo del telefono non uscirebbe intero."""
    if r'\begin' in r: return r
    p = r.split(r', \qquad ')
    if len(p) > 2 and r'\text' in p[-1] and len(p[-1]) > 24: return _A.righe(', \\qquad '.join(p[:-1]), p[-1])
    for inizio in ('Non è una distanza: ', 'Sì: ', 'No: '):
        if r.startswith(r'\text{' + inizio) and len(r) > 62:
            corpo = r[6 + len(inizio):]; k = corpo.find(' e la sua derivata')
            if k > 0: return _A.righe(r'\text{%s}' % (inizio + corpo[:k]), r'\text{' + corpo[k + 1:])
            return _A.righe(r'\text{%s}' % inizio.strip(), r'\text{' + corpo)
    if r.startswith((r'\text{Continua, ', r'\text{Non continua, ')) and len(r) > 60: return _A.righe(*[r'\text{%s}' % x for x in r[6:-1].split(', ')])
    return r
def E(g, liv, testo, ris, prova, **k): return _A.E(g, liv, testo.replace("\\'", "'"), a_capo(ris.replace("\\'", "'").replace(r' \text{}', '')), lambda: bool(prova()), **k)
def somma(e):
    """La formula fra parentesi se al livello più alto è una somma (serve prima di dx, dy…); vuota se è 1."""
    if e == '1': return ''
    n = ast.parse(e, mode='eval').body; q = tex(e)
    return r'\left( %s \right)' % q if isinstance(n, ast.BinOp) and isinstance(n.op, (ast.Add, ast.Sub)) else q
def quad1(f, a, b, pezzi=24):
    """Integrale numerico su [a, b] (Gauss-Legendre a tratti)."""
    import numpy as np; X_, W = np.polynomial.legendre.leggauss(20); a, b = float(S(a)), float(S(b)); h = (b - a) / pezzi
    return sum(w * h / 2 * f(a + h * (k + .5 + q / 2)) for k in range(pezzi) for q, w in zip(X_, W))
def quad2(f, A, B, pezzi=6): return quad1(lambda p_: quad1(lambda q_: f(p_, q_), *B, pezzi), *A, pezzi)
import functools
@functools.lru_cache(maxsize=None)
def mat_(e, *vs): return sp.lambdify(vs, S(e), 'math')
def ok(num, val, eps=1e-6): return abs(num - float(sp.N(val))) < eps * (1 + abs(float(sp.N(val))))
