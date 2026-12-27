# Eserciziario: Analisi 2 · Funzioni di più variabili.
from attrezzi2 import *
import math
MATERIA, ARGOMENTO = 'analisi-2', 'funzioni-di-piu-variabili'
PARAGRAFI = nuova_banca()
def griglia(): return [(i * .37 + .011, j * .41 - .017) for i in range(-14, 15) for j in range(-14, 15)]
def esiste(f, a, b):
    try: v_ = f(a, b); return not isinstance(v_, complex) and math.isfinite(v_)
    except (ValueError, ZeroDivisionError, OverflowError): return False
def cond(c): return eval('lambda x, y: ' + c, {'math': math, 'abs': abs, 'exp': math.exp, 'sin': math.sin})
p = par('domini', 'Domini di funzioni di due variabili', ['funzione-due-variabili', 'dominio-naturale'], scheda=1)
g = gruppo(p, 'Determinare il dominio della funzione.')
def DO(liv, e, ris, c):
    f, k = mat_(e, x, y), cond(c); pun = griglia()
    E(g, liv, '$$f(x, y) = %s$$' % tex(e), r'D = \left\{ (x, y) \in \mathbb{R}^{2} : %s \right\}' % ris if ris else r'D = \mathbb{R}^{2}', lambda: all(esiste(f, a, b) == bool(k(a, b)) for a, b in pun))
for a in [(1, 'sqrt(x + y - 1)', r'x + y \geq 1', 'x + y >= 1'), (1, 'log(x - y)', 'x > y', 'x > y'), (1, 'log(4 - x**2 - y**2)', r'x^{2} + y^{2} < 4', 'x*x + y*y < 4'), (1, 'sqrt(x**2 + y**2 - 9)', r'x^{2} + y^{2} \geq 9', 'x*x + y*y >= 9'), (1, 'sqrt(y - x**2)', r'y \geq x^{2}', 'y >= x*x'), (1, 'exp(x*y)/(1 + x**2)', '', 'True'), (1, 'sqrt(x) + sqrt(y)', r'x \geq 0,\ y \geq 0', 'x >= 0 and y >= 0'),
          (2, 'log(x*y)', 'xy > 0', 'x*y > 0'), (2, 'sqrt(x*(y - 1))', r'x(y - 1) \geq 0', 'x*(y - 1) >= 0'), (2, 'log(y - x) + sqrt(x)', r'x \geq 0,\ y > x', 'x >= 0 and y > x'), (2, 'sqrt(4 - x**2 - y**2)/sqrt(y)', r'x^{2} + y^{2} \leq 4,\ y > 0', 'x*x + y*y <= 4 and y > 0'), (2, 'asin(x + y)', r'-1 \leq x + y \leq 1', 'abs(x + y) <= 1'), (2, 'sqrt(9 - x**2) + sqrt(4 - y**2)', r'-3 \leq x \leq 3,\ -2 \leq y \leq 2', 'abs(x) <= 3 and abs(y) <= 2'), (2, 'log(x**2 - y)', r'y < x^{2}', 'y < x*x'), (2, 'sqrt(x**2 - y**2)', r'|y| \leq |x|', 'abs(y) <= abs(x)'), (2, 'log(1 - Abs(x) - Abs(y))', r'|x| + |y| < 1', 'abs(x) + abs(y) < 1'), (2, 'sqrt(x*y - 1)', r'xy \geq 1', 'x*y >= 1'),
          (3, 'sqrt((x**2 + y**2 - 1)*(4 - x**2 - y**2))', r'1 \leq x^{2} + y^{2} \leq 4', '1 <= x*x + y*y <= 4'), (3, 'log(x)/sqrt(y - x)', r'x > 0,\ y > x', 'x > 0 and y > x'), (3, 'sqrt(y - x**2) + log(2 - x**2 - y**2)', r'y \geq x^{2},\ x^{2} + y^{2} < 2', 'y >= x*x and x*x + y*y < 2'), (3, 'log((x - y)/(x + y))', r'|y| < |x|', 'abs(y) < abs(x)'), (3, 'asin(y/x)', r'x \neq 0,\ |y| \leq |x|', 'x != 0 and abs(y) <= abs(x)'), (3, 'sqrt(log(x + y))', r'x + y \geq 1', 'x + y >= 1')]: DO(*a)

p = par('curve-di-livello', 'Curve di livello', ['curve-di-livello', 'funzione-due-variabili'], scheda=2)
g = gruppo(p, r"Scrivere l'equazione della curva di livello $c$ indicato, nella forma più semplice, e riconoscere la curva.")
def CL(liv, e, c, eq_t, nome, curva, a, b):
    """curva: parametrizzazione (t) di controllo: la funzione vale c su tutti i punti e l'equazione scritta è soddisfatta."""
    f = mat_(e, x, y); X, Y = (mat_(q, t) for q in curva); s, d = eq_t.split(' = '); F = mat_('(%s) - (%s)' % (s, d), x, y); cv = float(sp.N(S(c))); T = [a + (b - a) * (k + .5) / 40 for k in range(40)]
    def prova():
        su = all(abs(f(X(q), Y(q)) - cv) < 1e-8 and abs(F(X(q), Y(q))) < 1e-8 for q in T); P = [w for w in griglia() if esiste(f, *w)]
        return su and all(abs(F(*w)) > 1e-9 for w in P if abs(f(*w) - cv) > 1e-6)
    E(g, liv, r'$$f(x, y) = %s, \qquad c = %s$$' % (tex(e), rx(S(c))), r'%s = %s, \qquad \text{%s}' % (tex(s), tex(d), nome), prova)
PG = 6.283185
for a in [(1, 'x**2 + y**2', 9, 'x**2 + y**2 = 9', 'circonferenza', ('3*cos(t)', '3*sin(t)'), 0, PG), (1, 'x + 2*y', 4, 'x + 2*y = 4', 'retta', ('4 - 2*t', 't'), -3, 3), (1, 'y - x**2', 1, 'y = x**2 + 1', 'parabola', ('t', 't**2 + 1'), -3, 3), (1, 'x*y', 2, 'x*y = 2', 'iperbole equilatera', ('t', '2/t'), .3, 5), (1, 'x**2 + 4*y**2', 4, 'x**2/4 + y**2 = 1', 'ellisse', ('2*cos(t)', 'sin(t)'), 0, PG), (1, 'x**2 - y**2', 1, 'x**2 - y**2 = 1', 'iperbole', ('cosh(t)', 'sinh(t)'), -2, 2),
          (2, 'exp(x + y)', 1, 'y = -x', 'retta', ('t', '-t'), -3, 3), (2, 'log(x**2 + y**2)', 0, 'x**2 + y**2 = 1', 'circonferenza', ('cos(t)', 'sin(t)'), 0, PG), (2, 'sqrt(9 - x**2 - y**2)', 2, 'x**2 + y**2 = 5', 'circonferenza', ('sqrt(5)*cos(t)', 'sqrt(5)*sin(t)'), 0, PG), (2, 'x**2 + y**2 - 2*x', 3, '(x - 1)**2 + y**2 = 4', 'circonferenza', ('1 + 2*cos(t)', '2*sin(t)'), 0, PG), (2, 'exp(-x**2 - y**2)', 'exp(-4)', 'x**2 + y**2 = 4', 'circonferenza', ('2*cos(t)', '2*sin(t)'), 0, PG), (2, 'log(y - x)', 1, 'y = x + E', 'retta', ('t', 't + E'), -3, 3), (2, '9*x**2 + y**2', 9, 'x**2 + y**2/9 = 1', 'ellisse', ('cos(t)', '3*sin(t)'), 0, PG), (2, 'sqrt(y - x**2)', 2, 'y = x**2 + 4', 'parabola', ('t', 't**2 + 4'), -3, 3), (2, 'x**2 + y**2 + 4*y', 0, 'x**2 + (y + 2)**2 = 4', 'circonferenza', ('2*cos(t)', '2*sin(t) - 2'), 0, PG),
          (3, '(x**2 + y**2)/(1 + x**2 + y**2)', '1/2', 'x**2 + y**2 = 1', 'circonferenza', ('cos(t)', 'sin(t)'), 0, PG), (3, 'y/(1 + x**2)', 1, 'y = x**2 + 1', 'parabola', ('t', 't**2 + 1'), -3, 3), (3, 'x**2 - 4*y**2 + 8*y', 5, '4*(y - 1)**2 - x**2 = -1', 'iperbole', ('cosh(t)', '1 + sinh(t)/2'), -2, 2), (3, 'atan(x*y)', 'pi/4', 'x*y = 1', 'iperbole equilatera', ('t', '1/t'), .3, 5)]: CL(*a)

O = r'\lim_{(x, y) \to (0, 0)} '
RAGGI = [2 * math.pi * k / 48 + .013 for k in range(48)]
def sup_vicino(f, L, r):
    P = [(r * math.cos(q), r * math.sin(q)) for q in RAGGI] + [(s * r, m * r ** k) for s in (-1, 1) for m in (-2, -1, -.5, .5, 1, 2) for k in (1.5, 2, 3) if not (s < 0 and k == 1.5)] + [(m * r ** k, s * r) for s in (-1, 1) for m in (-2, -1, -.5, .5, 1, 2) for k in (2, 3)]
    w = [abs(f(a, b) - L) for a, b in P if esiste(f, a, b)]; return max(w)
def preciso(e):   # valutazione a 40 cifre: niente cancellazioni vicino all'origine
    F = fn(e, x, y)
    def f(a, b):
        mp.mp.dps = 40
        try: return float(F(mp.mpf(a), mp.mpf(b)))
        finally: mp.mp.dps = 15
    return f
def LIM(g, liv, e, L, mostra=None):
    f = preciso(e); Lv = float(sp.N(S(L)))
    def prova(): a, b, c = (sup_vicino(f, Lv, r) for r in (1e-1, 1e-2, 1e-3)); return c < b < a and c < .02 if a > 1e-12 else True
    E(g, liv, '$$%s%s$$' % (O, mostra or tex(e)), rx(S(L)), prova)
p = par('non-esistenza-di-limiti', 'Non esistenza di limiti con le restrizioni', ['limite-due-variabili', 'teorema-delle-restrizioni'], scheda=3)
g = gruppo(p, r'Il limite non esiste. Calcolare i limiti delle restrizioni alle due curve indicate, che sono diversi.')
def NE(liv, e, c1, c2, n1, n2):
    f = S(e); ls = []
    for c in (c1, c2): ls.append(sp.limit(sp.simplify(f.subs({x: S(c[0]).subs(t, sp.Symbol('s', positive=True)), y: S(c[1]).subs(t, sp.Symbol('s', positive=True))}, simultaneous=True)), sp.Symbol('s', positive=True), 0, '+'))
    assert ls[0] != ls[1], e; F = preciso(e)
    E(g, liv, '$$%s$$' % righe(O + tex(e), r'%s \quad \text{e} \quad %s' % (n1, n2)), r'%s \quad \text{e} \quad %s' % (rx(ls[0]), rx(ls[1])), lambda: all(abs(F(mat_(c[0], t)(1e-4), mat_(c[1], t)(1e-4)) - float(l)) < 1e-2 for c, l in zip((c1, c2), ls)))
AX, AY, BI, AN, PA_, PB = (('t', '0*t'), 'y = 0'), (('0*t', 't'), 'x = 0'), (('t', 't'), 'y = x'), (('t', '-t'), 'y = -x'), (('t', 't**2'), 'y = x^{2}'), (('t**2', 't'), 'x = y^{2}')
for liv, e, A, B in [(1, 'x*y/(x**2 + y**2)', AX, BI), (1, '(x**2 - y**2)/(x**2 + y**2)', AX, AY), (1, '(x + 2*y)/(x + y)', AX, AY), (1, 'x**2/(x**2 + y**2)', AX, AY), (1, '(x - y)**2/(x**2 + y**2)', BI, AN), (2, 'x**2*y/(x**4 + y**2)', AX, PA_), (2, 'x*y**2/(x**2 + y**4)', AX, PB), (2, 'sin(x*y)/(x**2 + y**2)', AX, BI), (2, '(x**2 + y)/sqrt(x**2 + y**2)', AX, AY), (2, '(1 - cos(x*y))/(x**4 + y**4)', AX, BI), (2, 'y**2/(x**2 + y**2 + x*y)', AX, BI), (2, '(exp(x*y) - 1)/(x**2 + y**2)', AY, AN), (3, 'x**2*y**2/(x**2*y**2 + (x - y)**2)', AX, BI), (3, 'log(1 + x*y)/(x**2 + 2*y**2)', AX, BI), (3, 'x**4/(x**4 + (y - x**2)**2)', AY, PA_)]: NE(liv, e, A[0], B[0], A[1], B[1])

p = par('limiti-coordinate-polari', 'Limiti con le coordinate polari', ['coordinate-polari', 'limite-due-variabili'], scheda=4)
g = gruppo(p, r'Calcolare i seguenti limiti con le coordinate polari.')
for a in [(1, 'x*y**3/(x**2 + y**2)', 0), (1, 'x**3/(x**2 + y**2)', 0), (1, 'x**2/sqrt(x**2 + y**2)', 0), (1, 'sin(x**2 + y**2)/(x**2 + y**2)', 1), (1, '(exp(x**2 + y**2) - 1)/(x**2 + y**2)', 1), (2, '(1 - cos(sqrt(x**2 + y**2)))/(x**2 + y**2)', '1/2'), (2, '(x**2 + y**2)*log(x**2 + y**2)', 0), (2, '(x**4 + x*y**3)/(x**2 + y**2)', 0), (2, 'x**3*y/(x**2 + y**2)', 0), (2, 'log(1 + x**2 + y**2)/(x**2 + y**2)', 1), (2, '(sqrt(1 + x**2 + y**2) - 1)/(x**2 + y**2)', '1/2'), (2, '(x**3 - y**3)/(x**2 + y**2)', 0), (2, 'tan(2*(x**2 + y**2))/(x**2 + y**2)', 2),
          (3, 'x*y**2*log(x**2 + y**2)/(x**2 + y**2)', 0), (3, '(x**2 + y**2 - sin(x**2 + y**2))/(x**2 + y**2)**3', '1/6'), (3, 'x**3*y/(x**2 + y**2)**(3/2)', 0)]: LIM(g, *a)

p = par('limiti-maggiorazioni', 'Limiti con maggiorazioni e limiti notevoli', ['maggiorazioni-utili', 'confronto-due-variabili', 'limitata-per-infinitesima'], scheda=5)
g = gruppo(p, r'Calcolare i seguenti limiti.')
for a in [(1, 'x*sin(1/(x**2 + y**2))', 0), (1, 'x**2*cos(y)', 0), (1, '(x**2*y + x*y**2)/(x**2 + y**2)', 0), (1, 'sin(x*y)/(x*y)', 1), (1, '(exp(x*y) - 1)/(x*y)', 1), (2, 'x*y**2/(x**2 + 2*y**2)', 0), (2, 'sin(x**2*y)/(x**2 + y**2)', 0), (2, '(1 - cos(x*y))/(x**2*y**2)', '1/2'), (2, 'log(1 + x*y)/(x**2 + 1)', 0), (2, 'x**2*y**3/(x**4 + y**4)', 0), (2, '(1 - cos(x*y))/(x**2 + y**2)', 0), (2, 'x*atan(y)/sqrt(x**2 + y**2)', 0), (2, 'x**2*y**2/(x**2 + y**4)', 0), (3, 'x**2*sin(y)**2/(x**2 + 2*y**2)', 0), (3, '(sin(x)**2 + sin(y)**2)/(x**2 + y**2)', 1), (3, 'x**4*y/(x**4 + y**2)', 0), (3, '(exp(x**2*y) - 1)/(x**2 + y**2)', 0)]: LIM(g, *a)

p = par('continuita', "Continuità nell'origine", ['continuita-due-variabili', 'continuita-elementari-due-variabili'], scheda=6)
g = gruppo(p, r"Determinare i valori del parametro reale $k$ per i quali la funzione, prolungata ponendo $f(0, 0) = k$, è continua nell'origine.")
def KO(liv, e, L):
    f = preciso(e)
    def prova():
        if L is None:
            w = [f(1e-4 * math.cos(q), 1e-4 * math.sin(q)) for q in RAGGI if esiste(f, 1e-4 * math.cos(q), 1e-4 * math.sin(q))] + [f(1e-3, 1e-6), f(1e-3, 0.0), f(1e-2, 1e-6)]; return max(w) - min(w) > .1
        a, b, c = (sup_vicino(f, float(S(L)), r) for r in (1e-1, 1e-2, 1e-3)); return c <= b <= a and c < .02
    E(g, liv, '$$f(x, y) = %s$$' % tex(e), r'\text{Nessun valore di } k \text{ (il limite non esiste)}' if L is None else 'k = ' + rx(S(L)), prova)
for a in [(1, '3*x**2*y/(x**2 + y**2)', 0), (1, 'sin(5*(x**2 + y**2))/(x**2 + y**2)', 5), (1, '2*x*y/(x**2 + y**2)', None), (2, '(1 - cos(2*sqrt(x**2 + y**2)))/(x**2 + y**2)', 2), (2, 'x**2*y/(x**4 + y**2)', None), (2, '(exp(-x**2 - y**2) - 1)/(x**2 + y**2)', -1), (2, '(x**3 + 2*x**2 + 2*y**2)/(x**2 + y**2)', 2), (2, '(x**2 + y**2 + x*y**2)/(x**2 + y**2)', 1), (2, '(x**2 - 3*y**2)/(x**2 + y**2)', None), (3, '(sin(x**2 + y**2) - x*y**3)/(x**2 + y**2)', 1), (3, 'log(1 + 4*x**2 + 4*y**2)/(x**2 + y**2)', 4), (3, 'x**3*y/(x**6 + y**2)', None)]: KO(*a)
g = gruppo(p, r"La funzione è prolungata ponendo $f(0, 0) = 0$. Determinare i valori di $\alpha > 0$ per i quali è continua nell'origine.")
def AL(liv, e_t, e, soglia):
    """continua se e solo se alpha > soglia (soglia esclusa)."""
    def prova():
        for al, giu in ((soglia + .3, True), (soglia - .2, False), (soglia, False)):
            if al <= 0: continue
            f = eval('lambda x, y: ' + e.replace('A', '(%r)' % al), {'abs': abs, 'sin': math.sin, 'math': math}); w = [max(abs(f(r * math.cos(q), r * math.sin(q))) for q in RAGGI) for r in (1e-3, 1e-6, 1e-12)]
            if (w[2] < w[1] < w[0] and w[2] < 1e-2) != giu: return False
        return True
    E(g, liv, '$$f(x, y) = %s$$' % e_t, r'\alpha > ' + rx(sp.nsimplify(soglia)), prova)
for a in [(1, r'\frac{|x|^{\alpha}}{x^{2} + y^{2}}', 'abs(x)**A/(x*x + y*y)', 2), (2, r'\frac{|x|^{\alpha}|y|}{x^{2} + y^{2}}', 'abs(x)**A*abs(y)/(x*x + y*y)', 1), (2, r'\frac{|xy|^{\alpha}}{x^{2} + y^{2}}', 'abs(x*y)**A/(x*x + y*y)', 1), (2, r'\frac{|x|^{\alpha}}{\sqrt{x^{2} + y^{2}}}', 'abs(x)**A/(x*x + y*y)**.5', 1), (3, r'\frac{|x|^{\alpha}y^{2}}{(x^{2} + y^{2})^{2}}', 'abs(x)**A*y*y/(x*x + y*y)**2', 2), (3, r'\frac{\sin(xy)}{(x^{2} + y^{2})^{\alpha}}', '', None)][:5]: AL(*a)

p = par('insiemi-del-piano', 'Insiemi del piano: aperti, chiusi, limitati, compatti', ['aperti-e-chiusi', 'punti-interni-esterni-frontiera', 'limitati-e-compatti', 'weierstrass-piu-variabili'], scheda=8)
g = gruppo(p, r"Stabilire se l'insieme è aperto, chiuso, limitato e compatto.")
def IN(liv, ts, c, ap, ch, li, bordo):
    """bordo: punti della frontiera (parametrizzazioni t -> (x, y)); l'insieme è chiuso se contiene la frontiera, aperto se non ne contiene alcun punto."""
    k = cond(c)
    def prova():
        P = [q(s / 50) for q in bordo for s in range(-250, 251)]; den = [bool(k(a, b)) for a, b in P]; fr = all(any(bool(k(a + 1e-4 * math.cos(q), b + 1e-4 * math.sin(q))) for q in RAGGI + [0, math.pi / 2, math.pi, 1.5 * math.pi]) and not all(bool(k(a + 1e-4 * math.cos(q), b + 1e-4 * math.sin(q))) for q in RAGGI) for a, b in P[::25])
        lim = not any(k(R * math.cos(q), R * math.sin(q)) for R in (50, 300, 1000) for q in RAGGI + [0, math.pi / 2, math.pi, 1.5 * math.pi, math.pi / 4]); return fr and (not any(den)) == ap and all(den) == ch and lim == li
    r = [('aperto' if ap else 'chiuso' if ch else 'né aperto né chiuso'), 'limitato' if li else 'non limitato', 'compatto' if ch and li else 'non compatto']
    E(g, liv, r'$$A = \left\{ (x, y) \in \mathbb{R}^{2} : %s \right\}$$' % ts, r'\text{%s, %s, %s}' % (r[0][0].upper() + r[0][1:], r[1], r[2]), prova)
cr = lambda r, a=0, b=0: (lambda s: (a + r * math.cos(s + 7), b + r * math.sin(s + 7))); T, V = True, False; cl = lambda s, a, b: max(a, min(b, s))
def seg_(a, b): return lambda s: (a[0] + (b[0] - a[0]) * (s + 5) / 10, a[1] + (b[1] - a[1]) * (s + 5) / 10)
for a in [(1, r'x^{2} + y^{2} < 4', 'x*x + y*y < 4 - 1e-12', T, V, T, [cr(2)]), (1, r'x^{2} + y^{2} \geq 1', 'x*x + y*y >= 1 - 1e-12', V, T, V, [cr(1)]), (1, 'x > 0', 'x > 0', T, V, V, [lambda s: (0, s)]), (1, r'0 \leq x \leq 1,\ 0 \leq y \leq 2', '0 <= x <= 1 and 0 <= y <= 2', V, T, T, [seg_((0, 0), (1, 0)), seg_((1, 0), (1, 2)), seg_((0, 2), (1, 2)), seg_((0, 0), (0, 2))]), (1, r'y \geq x^{2}', 'y >= x*x', V, T, V, [lambda s: (s, s * s)]), (2, r'1 \leq x^{2} + y^{2} < 4', '1 - 1e-12 <= x*x + y*y < 4 - 1e-12', V, V, T, [cr(1), cr(2)]), (2, r'xy > 1', 'x*y > 1 + 1e-12', T, V, V, [lambda s: (s + 5.5, 1 / (s + 5.5))]), (2, r'x^{2} \leq y \leq 1', 'x*x <= y + 1e-12 and y <= 1', V, T, T, [lambda s: (s / 5, s * s / 25), lambda s: (s / 5, 1)]),
          (2, r'|x| + |y| < 1', 'abs(x) + abs(y) < 1 - 1e-12', T, V, T, [seg_((1, 0), (0, 1)), seg_((-1, 0), (0, 1)), seg_((-1, 0), (0, -1)), seg_((1, 0), (0, -1))]), (2, r'0 < x < 1', '0 < x < 1', T, V, V, [lambda s: (0, s), lambda s: (1, s)]), (2, r'x \geq 0,\ y > 0', 'x >= 0 and y > 0', V, V, V, [lambda s: (s + 5.1, 0), lambda s: (0, s + 5.1)]), (3, r'x^{2} + y^{2} \leq 2x', 'x*x + y*y <= 2*x + 1e-12', V, T, T, [cr(1, 1)]), (3, r'x^{2} + 4y^{2} \leq 4,\ y \geq 0', 'x*x + 4*y*y <= 4 + 1e-12 and y >= 0', V, T, T, [lambda s: (2 * math.cos((s + 5) * math.pi / 10), max(0.0, math.sin((s + 5) * math.pi / 10))), lambda s: (s * .4, 0)]), (3, r'e^{-x} \leq y < 1,\ x > 0', 'math.exp(-x) <= y < 1 and x > 0', V, V, V, [lambda s: (s + 5.1, math.exp(-(s + 5.1))), lambda s: (s + 5.1, 1)])]: IN(*a)
