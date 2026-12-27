# Eserciziario: Analisi 2 · Spazi metrici e teorema delle contrazioni.
from attrezzi2 import *
import math, itertools, random
import numpy as np
MATERIA, ARGOMENTO = 'analisi-2', 'spazi-metrici-e-contrazioni'
PARAGRAFI = nuova_banca()
ENV = {'abs': abs, 'atan': math.atan, 'min': min, 'max': max, 'sqrt': math.sqrt, 'exp': math.exp, 'log': math.log, 'sin': math.sin, 'cos': math.cos}
p = par('assiomi-di-distanza', 'Assiomi di distanza', ['distanza'], scheda=1)
g = gruppo(p, r'Stabilire se la funzione $d$ è una distanza nell\'insieme $X$ indicato. In caso negativo indicare un assioma che non è soddisfatto.')
def AX(liv, d_t, X_t, d, camp, es):
    """es: None se è una distanza, altrimenti 'annullamento', 'simmetria' oppure 'triangolare'."""
    f = eval('lambda x, y: ' + d, dict(ENV)); random.seed(3); P = [camp(random.random()) for _ in range(45)] + [camp(q) for q in (0.0, .25, .5, .75, 1.0)]
    def falliti():
        v = set()
        for a, b in itertools.product(P, P):
            w = f(a, b)
            if w < -1e-12 or (a != b and abs(w) < 1e-13 and a != b) or abs(f(a, a)) > 1e-12: v.add('annullamento')
            if abs(w - f(b, a)) > 1e-9: v.add('simmetria')
        for a, b, c in itertools.product(P[::1], P[::2], P[::1]):
            if f(a, c) > f(a, b) + f(b, c) + 1e-9: v.add('triangolare')
        return v
    r = r'\text{È una distanza}' if es is None else r'\text{Non è una distanza: non è soddisfatta %s}' % {'annullamento': r'la condizione } d(x, y) = 0 \iff x = y \text{', 'simmetria': 'la simmetria', 'triangolare': 'la disuguaglianza triangolare'}[es]
    E(g, liv, r'$$d(x, y) = %s, \qquad X = %s$$' % (d_t, X_t), r.replace(r' \text{}', ''), lambda: (not falliti()) if es is None else es in falliti())
RR, PO = (lambda q: 8 * q - 4), (lambda q: .05 + 6 * q)
for a in [(1, '2|x - y|', r'\mathbb{R}', '2*abs(x - y)', RR, None), (1, r'(x - y)^{2}', r'\mathbb{R}', '(x - y)**2', RR, 'triangolare'), (1, r'x - y', r'\mathbb{R}', 'x - y', RR, 'simmetria'), (1, r'|x^{2} - y^{2}|', r'\mathbb{R}', 'abs(x*x - y*y)', RR, 'annullamento'), (1, r'|e^{x} - e^{y}|', r'\mathbb{R}', 'abs(exp(x) - exp(y))', RR, None), (2, r'\sqrt{|x - y|}', r'\mathbb{R}', 'sqrt(abs(x - y))', RR, None), (2, r'\frac{|x - y|}{1 + |x - y|}', r'\mathbb{R}', 'abs(x - y)/(1 + abs(x - y))', RR, None), (2, r'|x^{2} - y^{2}|', r'[0, +\infty)', 'abs(x*x - y*y)', PO, None), (2, r'\left| \frac{1}{x} - \frac{1}{y} \right|', r'(0, +\infty)', 'abs(1/x - 1/y)', PO, None), (2, r'\min\{1, |x - y|\}', r'\mathbb{R}', 'min(1, abs(x - y))', RR, None), (2, r'|x - 2y|', r'\mathbb{R}', 'abs(x - 2*y)', RR, 'simmetria'), (2, r'|\arctan x - \arctan y|', r'\mathbb{R}', 'abs(atan(x) - atan(y))', RR, None), (2, r'|\sin x - \sin y|', r'\mathbb{R}', 'abs(sin(x) - sin(y))', lambda q: math.pi * round(8 * q - 4), 'annullamento'),
          (3, r'|x - y| + |x^{3} - y^{3}|', r'\mathbb{R}', 'abs(x - y) + abs(x**3 - y**3)', RR, None), (3, r'\left| \ln\frac{x}{y} \right|', r'(0, +\infty)', 'abs(log(x/y))', PO, None), (3, r'|x - y|^{3}', r'\mathbb{R}', 'abs(x - y)**3', RR, 'triangolare')]: AX(*a)

p = par('calcolo-di-distanze', 'Distanze in Rⁿ e fra funzioni continue', ['distanze-su-c', 'distanza', 'spazio-normato'], scheda=2)
g = gruppo(p, r'Calcolare le distanze $d_1$, $d_2$ e $d_\infty$ fra i punti $P$ e $Q$.')
def DR(liv, P, Q):
    d = [abs(S(a) - S(b)) for a, b in zip(P, Q)]; r = (sum(d), sp.sqrt(sum(q ** 2 for q in d)), max(d, key=float)); u_ = np.array([float(S(a)) - float(S(b)) for a, b in zip(P, Q)])
    E(g, liv, r'$$P = %s, \qquad Q = %s$$' % (punto(P), punto(Q)), r'd_1 = %s, \qquad d_2 = %s, \qquad d_\infty = %s' % tuple(rx(sp.simplify(q)) for q in r), lambda: all(abs(np.linalg.norm(u_, o) - float(q)) < 1e-12 for o, q in zip((1, 2, np.inf), r)))
for a in [(1, (0, 0), (3, 4)), (1, (1, 2), (-1, 3)), (1, (2, -1), (2, 5)), (1, (1, 0, 2), (3, 1, 0)), (2, (0, 1, -1), (2, -1, 0)), (2, ('1/2', 0), (0, '1/3')), (2, (1, 1, 1, 1), (0, 0, 0, 0)), (3, ('sqrt(2)', 0), (0, 'sqrt(2)'))]: DR(*a)
g = gruppo(p, r'Calcolare nello spazio $C\big( [a, b] \big)$ la distanza del sup $d_\infty(f, g)$ e la distanza integrale $d_1(f, g)$.')
def DF(liv, f, h, a, b, sup_, cr=None):
    q = S(f) - S(h); A, B = S(a), S(b); z_ = sorted([k for k in (sp.solve(q, x) if cr is None else [S(k) for k in cr]) if k.is_real and A < k < B], key=float); ps = [A, *z_, B]; I = sp.simplify(sum(sp.Abs(sp.integrate(q, (x, c, d))) for c, d in zip(ps, ps[1:]))); m = mat_(q, x)
    def prova(): w = [abs(m(float(A) + (float(B) - float(A)) * k / 20000)) for k in range(20001)]; return abs(max(w) - float(S(sup_))) < 1e-6 and ok(quad1(lambda k: abs(m(k)), a, b, 600), I, 1e-4)
    E(g, liv, r'$$f(x) = %s, \qquad g(x) = %s, \qquad [a, b] = \left[ %s, %s \right]$$' % (tex(f), tex(h), rx(A), rx(B)), r'd_\infty(f, g) = %s, \qquad d_1(f, g) = %s' % (rx(S(sup_)), rx(I)), prova)
for a in [(1, 'x', 'x**2', 0, 1, '1/4'), (1, 'x', '0', 0, 2, 2), (1, 'x**2', '1', -1, 1, 1), (1, 'x + 1', '2*x', 0, 3, 2), (2, 'x', 'x**3', 0, 1, '2*sqrt(3)/9'), (2, 'sin(x)', 'cos(x)', 0, 'pi/2', 1, ['pi/4']), (2, 'exp(x)', '1 + x', 0, 1, 'E - 2', []), (2, 'x**2', '2*x', 0, 3, 3), (2, 'sqrt(x)', 'x', 0, 1, '1/4', []), (3, 'exp(x)', 'E*x', 0, 1, 1, []), (3, 'log(x)', 'x - 1', 1, 'E', 'E - 2', []), (3, 'x*exp(-x)', '0', 0, 2, 'exp(-1)', [])]: DF(*a)

p = par('palle-aperti-chiusi', 'Palle, insiemi aperti e insiemi chiusi', ['palla', 'aperti-e-chiusi', 'palla-aperta-e-aperta', 'compattezza'], scheda=3)
g = gruppo(p, r'Stabilire se il punto $P$ appartiene alla palla aperta $B(C, r)$ di $\mathbb{R}^{2}$ rispetto a ciascuna delle distanze $d_1$, $d_2$, $d_\infty$.')
def PA(liv, C, r, P):
    d = [abs(S(a) - S(b)) for a, b in zip(P, C)]; v = [sum(d), sp.sqrt(sum(q ** 2 for q in d)), max(d)]; ap = [bool(q < S(r)) for q in v]; w = np.array([float(q) for q in d])
    E(g, liv, r'$$C = %s, \qquad r = %s, \qquad P = %s$$' % (punto(C), rx(S(r)), punto(P)), r', \qquad '.join(r'd_{%s}: \text{%s}' % (k, 'sì' if q else 'no') for k, q in zip(('1', '2', r'\infty'), ap)), lambda: [bool(np.linalg.norm(w, o) < float(S(r)) - 1e-12) for o in (1, 2, np.inf)] == ap)
for a in [(1, (0, 0), 2, (1, 1)), (1, (0, 0), 5, (3, 4)), (1, (1, 1), 1, (1, '3/2')), (2, (0, 0), 1, ('4/5', '3/5')), (2, (2, -1), 3, (4, 1)), (2, (0, 0), 1, ('1/2', '1/2')), (3, (1, 2), 2, ('14/5', '16/5'))]: PA(*a)
g = gruppo(p, r'In $\mathbb{R}$ con la distanza usuale determinare l\'interno, la frontiera e la chiusura dell\'insieme $A$, e stabilire se $A$ è aperto o chiuso.')
from attrezzi import tx_insieme
def TO(liv, s, t_=None):
    A = sp.sympify(s, locals={'I': sp.Interval, 'Io': sp.Interval.open, 'Il': sp.Interval.Lopen, 'Ir': sp.Interval.Ropen, 'U': sp.Union, 'F': sp.FiniteSet, 'oo': sp.oo}); i, b, c = A.interior, A.boundary, A.closure; ti = lambda q: r'\emptyset' if q == sp.S.EmptySet else r'\left\{ %s \right\}' % ', '.join(rx(k) for k in sorted(q, key=float)) if isinstance(q, sp.FiniteSet) else tx_insieme(q); st = 'aperto' if A == i else 'chiuso' if A == c else 'né aperto né chiuso'
    def prova():
        den = lambda q: A.contains(sp.nsimplify(q)) == True; e = sp.Rational(1, 10 ** 6)
        for q in [sp.Rational(k, 4) for k in range(-16, 25)]:
            vic = [den(q - e), den(q), den(q + e)]
            if (all(vic)) != (i.contains(q) == True) or any(vic) != (c.contains(q) == True) or (any(vic) and not all(vic)) != (b.contains(q) == True): return False
        return True
    E(g, liv, '$$A = %s$$' % (t_ or ti(A)), righe(r'\mathring{A} = %s, \qquad \partial A = %s' % (ti(i), ti(b)), r'\overline{A} = %s, \qquad \text{%s}' % (ti(c), st)), prova)
for a in [(1, 'I(0, 1)'), (1, 'Io(0, 2)'), (1, 'Ir(-1, 3)'), (1, 'Io(0, oo)'), (2, 'U(Io(0, 1), F(2))'), (2, 'F(1, 2, 3)'), (2, 'U(Io(0, 1), Io(1, 2))'), (2, 'U(Il(-oo, 0), I(1, 2))'), (3, 'U(Ir(0, 1), Il(1, 3), F(4))'), (3, 'U(Io(-oo, 2), Io(2, oo))')]: TO(*a)

p = par('completezza', 'Completezza di sottoinsiemi', ['successione-di-cauchy', 'spazio-completo', 'chiuso-di-un-completo', 'completezza-di-rn'], scheda=4)
g = gruppo(p, r'Stabilire se l\'insieme $X$, con la distanza usuale, è uno spazio metrico completo e se è compatto.')
def CO(liv, X, den, chiuso, lim_):
    """den: appartenenza; il controllo cerca punti di frontiera fuori da X (non chiuso) su una griglia fine attorno a valori notevoli."""
    f = eval('lambda x: ' + den, dict(ENV))
    def prova():
        ch = True
        for q in [k / 4 for k in range(-40, 41)] + [math.sqrt(2), -math.sqrt(2), math.sqrt(3), -math.sqrt(3), math.e, 0.0, 1.0]:
            if not f(q) and any(f(q + s * 10.0 ** -e) for s in (1, -1) for e in (9, 10)): ch = False
        return ch == chiuso and lim_ == (not any(f(s * R) for s in (1, -1) for R in (1e3, 1e6)))
    E(g, liv, '$$X = %s$$' % X, r'\text{%s, %s}' % ('Completo' if chiuso else 'Non completo', 'compatto' if chiuso and lim_ else 'non compatto'), prova)
T, V = True, False
for a in [(1, '[0, 1]', '0 <= x <= 1', T, T), (1, '(0, 1]', '0 < x <= 1', V, T), (1, r'[2, +\infty)', 'x >= 2', T, V), (1, r'\mathbb{Z}', 'x == int(x)', T, V), (2, r'\left\{ x \in \mathbb{R} : x^{2} < 2 \right\}', 'x*x < 2 - 1e-12', V, T), (2, r'\left\{ x \in \mathbb{R} : x^{2} \leq 3 \right\}', 'x*x <= 3 + 1e-12', T, T), (2, r'[0, 1] \cup [2, 3]', '0 <= x <= 1 or 2 <= x <= 3', T, T), (2, r'[0, 1) \cup [2, 3]', '0 <= x < 1 or 2 <= x <= 3', V, T), (2, r'(-\infty, 0) \cup (0, +\infty)', 'x != 0', V, V), (3, r'\left\{ x \in \mathbb{R} : x > 0,\ \ln x \leq 1 \right\}', 'x > 0 and x <= math_e', V, T)]:
    ENV['math_e'] = math.e; CO(*a)
g = gruppo(p, r'La successione è formata da elementi di $X$, con la distanza usuale. Stabilire se è di Cauchy e se converge in $X$.')
def SC(liv, e, X, den, cau, lim_, da=1):
    f = eval('lambda n: ' + e[1], dict(ENV)); d = eval('lambda x: ' + den, dict(ENV))
    def prova():
        a = [f(k) for k in (10 ** 6, 10 ** 6 + 1, 2 * 10 ** 6, 5 * 10 ** 6 + 1)]; c = max(a) - min(a) < 1e-3; return c == cau and all(d(f(k)) for k in range(da, 40)) and (not cau or (abs(a[-1] - float(S(lim_[0]))) < 1e-3 and d(float(S(lim_[0]))) == lim_[1]))
    r = r'\text{Non è di Cauchy, quindi non converge}' if not cau else r'\text{È di Cauchy, %s}' % ('converge in } X \\text{ a } %s' % rx(S(lim_[0])) if lim_[1] else 'non converge in } X')
    r = r if not cau else (r'\text{È di Cauchy e converge in } X \text{ a } ' + rx(S(lim_[0])) if lim_[1] else r'\text{È di Cauchy e non converge in } X')
    E(g, liv, r'$$x_n = %s, \qquad X = %s$$' % (e[0], X), r, prova)
for a in [(1, (r'\frac{1}{n}', '1/n'), '(0, 1]', '0 < x <= 1', T, (0, V)), (1, (r'\frac{1}{n}', '1/n'), '[0, 1]', '0 <= x <= 1', T, (0, T)), (1, (r'(-1)^{n}', '(-1)**n'), r'\mathbb{R}', 'True', V, None), (1, (r'n', 'n'), r'\mathbb{R}', 'True', V, None), (2, (r'\frac{n}{n + 1}', 'n/(n + 1)'), '[0, 1)', '0 <= x < 1', T, (1, V)), (2, (r'2 + \frac{(-1)^{n}}{n}', '2 + (-1)**n/n'), r'\mathbb{R}', 'True', T, (2, T)), (2, (r'\left( 1 + \frac{1}{n} \right)^{n}', '(1 + 1/n)**n'), r'\mathbb{R}', 'True', T, ('E', T)), (3, (r'\sqrt{n + 1} - \sqrt{n}', 'sqrt(n + 1) - sqrt(n)'), r'(0, +\infty)', 'x > 0', T, (0, V)), (3, (r'\ln n', 'log(n)'), r'\mathbb{R}', 'True', V, None)]: SC(*a)

p = par('contrazioni', 'Funzioni lipschitziane e contrazioni', ['funzione-lipschitziana', 'contrazione', 'criterio-della-derivata'], scheda=5)
g = gruppo(p, r'Determinare la più piccola costante di Lipschitz $L$ della funzione nell\'intervallo $I$, se esiste, e stabilire se la funzione è una contrazione di $I$, cioè se $f(I) \subseteq I$ e $L < 1$.')
def LI(liv, f, a, b, L, contr):
    F = mat_(f, x); A = float(S(a)) if a != '-oo' else -60.0; B = float(S(b)) if b != 'oo' else 60.0
    I = r'\mathbb{R}' if (a, b) == ('-oo', 'oo') else r'\left[ %s, +\infty \right)' % rx(S(a)) if b == 'oo' else r'\left[ %s, %s \right]' % (rx(S(a)), rx(S(b)))
    def prova():
        n_ = 60000; w = [F(A + (B - A) * k / n_) for k in range(n_ + 1)]; h = (B - A) / n_; l = max(abs(q - r) for q, r in zip(w, w[1:])) / h
        if L is None: return l > 50 or max(abs(q - r) for q, r in zip(w[::600], w[600::600])) / (600 * h) > 50 or abs(F(A + 1e-10) - F(A)) / 1e-10 > 1e3
        dentro = all((a == '-oo' or q >= A - 1e-9) and (b == 'oo' or q <= B + 1e-9) for q in w); return abs(l - float(S(L))) < 3e-3 * (1 + float(S(L))) and (dentro and float(S(L)) < 1) == contr
    E(g, liv, r'$$f(x) = %s, \qquad I = %s$$' % (tex(f), I), (r'L = %s, \qquad ' % rx(S(L)) if L is not None else r'\text{Non è lipschitziana}, \qquad ') + (r'\text{contrazione}' if contr else r'\text{non è una contrazione}'), prova)
for a in [(1, 'x/2 + 1', '-oo', 'oo', '1/2', T), (1, '3*x - 2', '-oo', 'oo', 3, V), (1, 'cos(x)/2', '-oo', 'oo', '1/2', T), (1, 'x**2', 0, 1, 2, V), (1, 'x**2/4', 0, 1, '1/2', T), (2, 'atan(x)/2', '-oo', 'oo', '1/2', T), (2, 'sin(x)', '-oo', 'oo', 1, V), (2, 'sqrt(x + 2)', 0, 'oo', 'sqrt(2)/4', T), (2, 'sqrt(x)', 0, 1, None, V), (2, 'exp(-x)', 0, 1, 1, V), (2, '1/(1 + x)', 1, 2, '1/4', V), (2, '1/(1 + x)', '1/2', 1, '4/9', T), (2, 'log(x + 2)', 0, 2, '1/2', T), (2, 'x**2/3 - 1', 0, 1, '2/3', V), (3, '(x + 2/x)/2', 1, 2, '1/2', T), (3, 'cos(x)', 0, 1, 'sin(1)', T), (3, 'log(1 + x**2)/2', '-oo', 'oo', '1/2', T), (3, 'x*exp(-x)', 1, 3, 'exp(-2)', V)]: LI(*a)

p = par('punto-fisso-e-stime', "Punto fisso, iterate e stime dell'errore", ['teorema-delle-contrazioni', 'stime-dell-errore', 'contrazione-delle-iterate'], scheda=6)
g = gruppo(p, r'La funzione è una contrazione di $I$. Calcolare le iterate $x_1$, $x_2$, $x_3$ e il punto fisso $\bar{x}$.')
def IT(liv, f, I_t, x0, fisso):
    F = S(f); it = [S(x0)]
    for _ in range(3): it.append(sp.simplify(F.subs(x, it[-1])))
    def prova():
        q = float(S(x0)); m = mat_(f, x); w = []
        for _ in range(200): q = m(q); w.append(q)
        return all(abs(a - float(b)) < 1e-12 for a, b in zip(w, it[1:])) and abs(q - float(S(fisso))) < 1e-9
    E(g, liv, r'$$f(x) = %s, \qquad I = %s, \qquad x_0 = %s$$' % (tex(f), I_t, rx(S(x0))), righe(r'x_1 = %s, \qquad x_2 = %s, \qquad x_3 = %s' % tuple(rx(q) for q in it[1:]), r'\bar{x} = ' + rx(S(fisso))), prova)
Rt = r'\mathbb{R}'
for a in [(1, 'x/2 + 1', Rt, 0, 2), (1, 'x/3 - 2', Rt, 0, -3), (1, '1 - x/4', Rt, 0, '4/5'), (2, 'x**2/4', '[0, 1]', 1, 0), (2, '(x + 3)/4', Rt, 5, 1), (2, '1/(1 + x)', r'\left[ \frac{1}{2}, 1 \right]', 1, '(sqrt(5) - 1)/2'), (3, '(x + 2/x)/2', '[1, 2]', 1, 'sqrt(2)'), (3, '(x + 5/x)/2', '[2, 3]', 2, 'sqrt(5)')]: IT(*a)
g = gruppo(p, r'La funzione $f$ è una contrazione con costante $L$ e $x_1 = f(x_0)$. Determinare il più piccolo $n$ per cui la stima a priori $\dfrac{L^{n}}{1 - L}\,|x_1 - x_0|$ è minore o uguale a $\varepsilon$.')
def ST(liv, L, d, e_t, eps):
    k = 0; l, dd, ee = S(L), S(d), S(eps)
    while l ** k / (1 - l) * dd > ee: k += 1
    E(g, liv, r'$$L = %s, \qquad |x_1 - x_0| = %s, \qquad \varepsilon = %s$$' % (rx(l), rx(dd), e_t), 'n = %d' % k, lambda: float(l) ** k / (1 - float(l)) * float(dd) <= float(ee) * (1 + 1e-12) and float(l) ** (k - 1) / (1 - float(l)) * float(dd) > float(ee) and k == math.ceil(math.log(float(ee) * (1 - float(l)) / float(dd)) / math.log(float(l)) - 1e-12))
for a in [(1, '1/2', 1, r'\frac{1}{100}', '1/100'), (1, '1/10', 9, r'10^{-3}', '1/1000'), (1, '1/3', 2, r'\frac{1}{100}', '1/100'), (2, '3/4', 1, r'\frac{1}{10}', '1/10'), (2, '1/4', 3, r'10^{-4}', '1/10000'), (2, '2/3', '1/2', r'10^{-2}', '1/100'), (3, '9/10', 1, r'10^{-2}', '1/100')]: ST(*a)
g = gruppo(p, r'Determinare quanti punti fissi ha la funzione in $\mathbb{R}$ e calcolarli.')
def PF(liv, f, P):
    m = mat_(sp.simplify(S(f) - x), x)
    def prova():
        w = [(-20 + k * .001 + .00037) for k in range(40000)]; v = []
        for a, b in zip(w, w[1:]):
            try:
                if m(a) * m(b) < 0 and abs(m(a)) < 5: v.append((a + b) / 2)
            except (ValueError, ZeroDivisionError): pass
        return len(v) == len(P) and all(abs(a - float(S(b))) < 2e-3 for a, b in zip(v, P)) and all(sp.simplify(S(f).subs(x, S(q)) - S(q)) == 0 for q in P)
    E(g, liv, '$$f(x) = %s$$' % tex(f), (r'\text{Nessun punto fisso}' if not P else (r'\text{%s: } ' % ('Un punto fisso' if len(P) == 1 else ['', '', 'Due', 'Tre'][len(P)] + ' punti fissi')) + r',\ '.join(rx(S(q)) for q in P)), prova)
for a in [(1, 'x**2', [0, 1]), (1, '3 - 2*x', [1]), (1, 'x + 1', []), (2, 'x**3', [-1, 0, 1]), (2, 'x**2 - 2', [-1, 2]), (2, '2/x', ['-sqrt(2)', 'sqrt(2)']), (3, 'x**2 + 1', []), (3, 'x*exp(x)', [0])][:7]: PF(*a)

p = par('sistemi-lineari', 'Sistemi lineari e contrazioni in Rⁿ', ['sistemi-lineari', 'criterio-della-jacobiana', 'teorema-delle-contrazioni'], scheda=7)
def ms(M): return r'\begin{pmatrix} %s \end{pmatrix}' % r' \\[6pt] '.join(' & '.join(rx(q) for q in M.row(i)) for i in range(M.rows))
g = gruppo(p, r'Sia $F(X) = AX + B$. Calcolare la costante di Lipschitz di $F$ rispetto alla distanza $d_\infty$ (la più grande somma dei valori assoluti di una riga di $A$) e rispetto alla distanza $d_1$ (la più grande somma di una colonna), e stabilire per quali delle due distanze $F$ è una contrazione.')
def SL(liv, *A):
    M = sp.Matrix([[S(q) for q in r] for r in A]); li = max(sum(abs(q) for q in M.row(i)) for i in range(M.rows)); l1 = max(sum(abs(q) for q in M.col(i)) for i in range(M.cols)); a = np.array(M.tolist(), float); r = {(1, 1): r'\text{contrazione per entrambe}', (1, 0): r'\text{contrazione solo per } d_\infty', (0, 1): r'\text{contrazione solo per } d_1', (0, 0): r'\text{contrazione per nessuna delle due}'}[(int(bool(li < 1)), int(bool(l1 < 1)))]
    E(g, liv, '$$A = %s$$' % ms(M), righe(r'L_\infty = %s, \qquad L_1 = %s' % (rx(li), rx(l1)), r), lambda: abs(np.linalg.norm(a, np.inf) - float(li)) < 1e-12 and abs(np.linalg.norm(a, 1) - float(l1)) < 1e-12)
for a in [(1, ['1/2', '1/4'], ['1/4', '1/2']), (1, ['1/2', 0], [0, '1/3']), (1, ['1/2', '1/2'], ['1/3', '1/3']), (2, ['1/3', '1/2'], ['1/4', '1/4']), (2, ['1/2', '-1/3'], ['1/3', '1/2']), (2, ['1/5', '3/5'], ['1/5', '3/5']), (2, ['3/4', '1/8'], ['1/2', '1/8']), (3, ['1/2', '1/4', '1/8'], ['1/4', '1/2', '1/8'], ['1/8', '1/8', '1/2']), (3, ['2/3', '2/3'], ['1/6', '1/6'])]: SL(*a)
g = gruppo(p, r'Il sistema $X = AX + B$ ha una e una sola soluzione. Calcolare le iterate $X_1$ e $X_2$ a partire da $X_0 = (0, 0)$ e la soluzione esatta $\bar{X}$.')
def SX(liv, A, B):
    M = sp.Matrix([[S(q) for q in r] for r in A]); b = sp.Matrix([S(q) for q in B]); X1 = b; X2 = M * b + b; Xb = (sp.eye(2) - M).inv() * b; a, c = np.array(M.tolist(), float), np.array(b.tolist(), float).ravel()
    def prova():
        q = np.zeros(2); w = []
        for _ in range(400): q = a @ q + c; w.append(q)
        return np.allclose(w[0], [float(k) for k in X1]) and np.allclose(w[1], [float(k) for k in X2]) and np.allclose(q, [float(k) for k in Xb], atol=1e-8)
    E(g, liv, r'$$A = %s, \qquad B = %s$$' % (ms(M), ms(b)), r'X_1 = %s, \qquad X_2 = %s, \qquad \bar{X} = %s' % tuple(vet(*q) for q in (X1, X2, Xb)), prova)
for a in [(1, (['1/2', 0], [0, '1/2']), (1, 2)), (1, ([0, '1/2'], ['1/2', 0]), (1, 1)), (2, (['1/2', '1/4'], ['1/4', '1/2']), (1, 0)), (2, ([0, '1/3'], ['1/2', 0]), (2, 1)), (2, (['1/4', '1/4'], ['1/2', 0]), (1, 1)), (3, (['1/3', '-1/3'], ['1/3', '1/3']), (1, 1)), (3, (['1/2', '1/3'], ['1/6', '1/2']), (0, 1))]: SX(*a)

p = par('equazioni-integrali', 'Equazioni integrali di Fredholm e di Volterra', ['equazione-di-fredholm', 'equazione-di-volterra', 'completezza-di-c'], scheda=8)
g = gruppo(p, r'Determinare la soluzione continua dell\'equazione integrale di Fredholm.')
def FR(liv, h, lam_t, lam, K, a, b, sol):
    """y(x) = h(x) + λ ∫_a^b K(x, t) y(t) dt."""
    H, k, Y = mat_(h, x), mat_(K, x, t), mat_(sol, x); L = float(S(lam))
    E(g, liv, r'$$y(x) = %s %s \int_{%s}^{%s} %sy(t)\,dt$$' % (tex(h), lam_t, rx(S(a)), rx(S(b)), somma(K) + r'\,' if K != '1' else ''), 'y(x) = ' + tex(sol), lambda: all(abs(Y(q) - H(q) - L * quad1(lambda s: k(q, s) * Y(s), a, b)) < 1e-9 for q in (float(S(a)), .3, .85)))
for a in [(1, '1', r'+ \frac{1}{2}', '1/2', '1', 0, 1, '2'), (1, 'x', r'+ \frac{1}{2}', '1/2', '1', 0, 1, 'x + 1/2'), (1, '1', r'+ \frac{1}{2}', '1/2', 'x', 0, 1, '1 + 2*x/3'), (2, 'x', '+', '1', 'x*t', 0, 1, '3*x/2'), (2, '1', '+', '1', 'x*t', 0, 1, '1 + 3*x/4'), (2, 'exp(x)', r'+ \frac{1}{2}', '1/2', '1', 0, 1, 'exp(x) + E - 1'), (2, 'x**2', '+', '1', 'x*t', 0, 1, 'x**2 + 3*x/8'), (3, 'sin(x)', r'+ \frac{1}{4}', '1/4', '1', 0, 'pi', 'sin(x) + 2/(4 - pi)'), (3, 'x', r'+ \frac{1}{2}', '1/2', 'x + t', 0, 1, '(36*x + 8)/23')]:
    FR(*a)
g = gruppo(p, r'Determinare la soluzione dell\'equazione integrale di Volterra, derivando i due membri e risolvendo il problema di Cauchy ottenuto.')
def VO(liv, testo, h, K, sol, x0=0):
    H, k, Y = mat_(h, x), mat_(K, x, t), mat_(sol, x); E(g, liv, '$$y(x) = %s$$' % testo, 'y(x) = ' + tex(sol), lambda: all(abs(Y(q) - H(q) - quad1(lambda s: k(q, s) * Y(s), x0, q)) < 1e-8 for q in (.4, 1.1)))
for a in [(1, r'1 + \int_{0}^{x} y(t)\,dt', '1', '1', 'exp(x)'), (1, r'2 - \int_{0}^{x} y(t)\,dt', '2', '-1', '2*exp(-x)'), (1, r'1 + \int_{0}^{x} 2t\,y(t)\,dt', '1', '2*t', 'exp(x**2)'), (2, r'x + \int_{0}^{x} y(t)\,dt', 'x', '1', 'exp(x) - 1'), (2, r'x - \int_{0}^{x} y(t)\,dt', 'x', '-1', '1 - exp(-x)'), (2, r'1 + x + \int_{0}^{x} y(t)\,dt', '1 + x', '1', '2*exp(x) - 1'), (2, r'3 + \int_{0}^{x} \cos t\,y(t)\,dt', '3', 'cos(t)', '3*exp(sin(x))'), (3, r'x - \int_{0}^{x} (x - t)\,y(t)\,dt', 'x', 't - x', 'sin(x)'), (3, r'1 + \int_{0}^{x} (x - t)\,y(t)\,dt', '1', 'x - t', '(exp(x) + exp(-x))/2'), (3, r'e^{x} + \int_{0}^{x} y(t)\,dt', 'exp(x)', '1', '(1 + x)*exp(x)')]: VO(*a)
