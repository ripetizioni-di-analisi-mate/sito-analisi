# Eserciziario: Analisi 2 · Funzioni implicite.
from attrezzi2 import *
MATERIA, ARGOMENTO = 'analisi-2', 'funzioni-implicite'
PARAGRAFI = nuova_banca()
def eqt(e): a, b = e.split(' = '); return tex(a) + ' = ' + tex(b), S(a) - S(b)
def ramo(F, a, b):
    """Funzione implicita numerica y = f(x) vicino ad (a, b)."""
    G = fn(F, x, y); return lambda q: mp.findroot(lambda w: G(q, w), N(b), tol=mp.mpf('1e-26'))
def num_der(F, a, b, k):
    mp.mp.dps = 40; R = ramo(F, a, b); q = mp.mpf(sp.N(S(a), 40)); h = mp.mpf('1e-5')
    try: return (R(q + h) - R(q - h)) / (2 * h) if k == 1 else (R(q + h) - 2 * R(q) + R(q - h)) / h ** 2
    finally: mp.mp.dps = 15
def d1(F, a, b): s = {x: S(a), y: S(b)}; return sp.simplify(-sp.diff(F, x).subs(s) / sp.diff(F, y).subs(s))
def d2(F, a, b):
    s = {x: S(a), y: S(b)}; p_ = d1(F, a, b); q = lambda *k: sp.diff(F, *k).subs(s); return sp.simplify(-(q(x, x) + 2 * q(x, y) * p_ + q(y, y) * p_ ** 2) / q(y))
su_c = lambda F, a, b: sp.simplify(F.subs({x: S(a), y: S(b)})) == 0
p = par('derivata-prima', 'Derivata prima della funzione implicita', ['equazione-implicita', 'funzione-definita-implicitamente', 'teorema-di-dini'], scheda=1)
g = gruppo(p, r"L'equazione definisce implicitamente una funzione $y = f(x)$ in un intorno del punto $P$. Calcolare $f'(x_0)$, dove $x_0$ è l'ascissa di $P$.")
def DP(liv, e, a, b): T, F = eqt(e); r = d1(F, a, b); E(g, liv, r'$$%s, \qquad P = %s$$' % (T, punto((a, b))), "f'(%s) = %s" % (rx(S(a)), rx(r)), lambda: su_c(F, a, b) and vicino(num_der(F, a, b, 1), N(r), 1e-5))
for a in [(1, 'x**2 + y**2 = 5', 1, 2), (1, 'x*y = 6', 2, 3), (1, 'x**2 + x*y + y**2 = 3', 1, 1), (1, 'x**3 + y**3 = 9', 1, 2), (1, 'x**2 - y**2 = 3', 2, 1), (1, 'x**2 + 4*y**2 = 8', 2, 1), (1, 'y**3 + y - x = 0', 2, 1), (2, 'exp(y) + x*y - 1 = 0', 1, 0), (2, 'x*exp(y) + y = 1', 1, 0), (2, 'y + log(y) - x**2 = 0', 1, 1), (2, 'sin(y) + x*y - x = 0', 0, 0), (2, 'x**2*y + y**3 - 2 = 0', 1, 1), (2, 'log(x*y) + 2*x - y = 1', 1, 1)][:12] + [(2, 'x**4 + y**4 - 2*x*y = 0', 1, 1), (2, 'cos(x + y) - y - 1 = 0', 0, 0), (2, 'sqrt(x) + sqrt(y) = 3', 1, 4), (2, 'log(x*y) + x = 1', 1, 1),
          (3, 'x**y - y**x = 0', 2, 4), (3, 'atan(x*y) + y - 1 = 0', 0, 1), (3, 'x*log(y) + y*log(x) = 0', 1, 1), (3, 'exp(x*y) + x - y = 0', 0, 1), (3, 'y*exp(x) + x*exp(y) = 1', 0, 1)]: DP(*a)
g = gruppo(p, r"L'equazione definisce implicitamente una funzione $y = f(x)$ dove il teorema di Dini si applica. Scrivere $f'(x)$ in funzione di $x$ e di $y$.")
def DG(liv, e, a, b):
    T, F = eqt(e); q = sp.simplify(-sp.diff(F, x) / sp.diff(F, y)); r = min((sp.factor(q), q), key=lambda k: len(sp.latex(k))); E(g, liv, '$$%s$$' % T, "f'(x) = " + rx(r), lambda: su_c(F, a, b) and vicino(num_der(F, a, b, 1), N(r.subs({x: S(a), y: S(b)})), 1e-5))
for a in [(1, 'x**2 + y**2 = 1', '3/5', '4/5'), (1, 'x*y + y = 4', 1, 2), (1, 'x**3 + y**2 = 2', 1, 1), (2, 'x**3 + y**3 - 3*x*y = 0', '3/2', '3/2'), (2, 'exp(y) = x + y', 'E - 1', 1), (2, 'x*y**2 + x**2 = 2', 1, 1), (2, 'sin(x*y) = y - 1', 0, 1), (3, 'x + y = exp(x*y)', 0, 1), (3, 'log(x**2 + y**2) = y', 1, 0)]: DG(*a)

p = par('retta-tangente', 'Retta tangente a una curva definita implicitamente', ['retta-tangente-implicita', 'gradiente-ortogonale'], scheda=2)
g = gruppo(p, r"Scrivere l'equazione della retta tangente alla curva nel punto $P$.")
def RT(liv, e, a, b):
    T, F = eqt(e); s = {x: S(a), y: S(b)}; A, B = (sp.simplify(sp.diff(F, q).subs(s)) for q in (x, y)); k = sp.gcd(A, B) if A.is_rational and B.is_rational else sp.sympify(1); A, B = A / k, B / k
    if A < 0 or (A == 0 and B < 0): A, B = -A, -B
    C = sp.simplify(A * S(a) + B * S(b))
    def prova():   # punti della curva vicini a P: la distanza dalla retta è un infinitesimo del secondo ordine
        G = fn(F, x, y); mp.mp.dps = 30; a0, b0, A0, B0, C0 = (mp.mpf(sp.N(S(q), 30)) for q in (a, b, A, B, C)); n = mp.sqrt(A0 ** 2 + B0 ** 2); t_ = (-B0 / n, A0 / n); r = []
        for h in (mp.mpf('1e-3'), mp.mpf('1e-4')):
            w = mp.findroot(lambda q: G(a0 + h * t_[0] + q * A0 / n, b0 + h * t_[1] + q * B0 / n), 0, tol=mp.mpf('1e-24')); r.append(abs(w))
        mp.mp.dps = 15; return su_c(F, a, b) and (r[1] < r[0] / 30 or r[0] < 1e-12) and abs(A0 * a0 + B0 * b0 - C0) < 1e-12
    E(g, liv, r'$$%s, \qquad P = %s$$' % (T, punto((a, b))), rx(A * x + B * y) + ' = ' + rx(C), prova)
for a in [(1, 'x**2 + y**2 = 25', 3, 4), (1, 'x*y = 2', 1, 2), (1, 'x**2 - y**2 = 5', 3, 2), (1, 'x**2 + 3*y**2 = 4', 1, 1), (1, 'y**2 = 4*x', 1, 2), (2, 'x**2 + x*y - y**2 = 1', 1, 1), (2, 'x**3 + y**3 = 2*x*y', 1, 1), (2, 'x*exp(y) + y = 2', 2, 0), (2, 'log(x) + x*y = 1', 1, 1), (2, 'y**2 = x**3 - x + 1', 1, 1), (2, 'sqrt(x) + sqrt(y) = 2', 1, 1), (3, '(x**2 + y**2)**2 = 4*x*y', 1, 1), (3, 'x**4 + y**4 = 17', 2, 1), (3, 'sin(x + y) + x - 3*y = 0', 0, 0), (3, 'x**2*y**2 + x*y = 6', 1, 2)]: RT(*a)

p = par('studio-locale', 'Derivata seconda e studio locale', ['derivata-seconda-implicita', 'studio-locale-implicita'], scheda=3)
g = gruppo(p, r"L'equazione definisce implicitamente una funzione $y = f(x)$ in un intorno del punto $P$. Calcolare $f'(x_0)$ e $f''(x_0)$, dove $x_0$ è l'ascissa di $P$.")
def D2(liv, e, a, b): T, F = eqt(e); r, s = d1(F, a, b), d2(F, a, b); E(g, liv, r'$$%s, \qquad P = %s$$' % (T, punto((a, b))), r"f'(%s) = %s, \qquad f''(%s) = %s" % (rx(S(a)), rx(r), rx(S(a)), rx(s)), lambda: su_c(F, a, b) and vicino(num_der(F, a, b, 1), N(r), 1e-5) and vicino(num_der(F, a, b, 2), N(s), 1e-4))
for a in [(1, 'x**2 + y**2 = 2', 1, 1), (1, 'x*y = 1', 1, 1), (1, 'y**2 = x', 1, 1), (1, 'x**2 + y**2 = 10', 3, 1), (2, 'x**2 + x*y + y**2 = 7', 1, 2), (2, 'exp(y) + y = x + 1', 0, 0), (2, 'y**3 + y = 2*x', 1, 1), (2, 'x**3 + y**3 = 2', 1, 1), (2, 'y*exp(y) = x', 0, 0), (2, 'y + sin(y) = x', 0, 0), (3, 'exp(x*y) + y = 2', 0, 1), (3, 'x**2*y + x*y**2 = 2', 1, 1), (3, 'log(y) + x*y = 0', 0, 1)]: D2(*a)
g = gruppo(p, r"L'equazione definisce implicitamente una funzione $y = f(x)$ in un intorno del punto $P$, la cui ascissa $x_0$ è un punto stazionario di $f$. Calcolare $f''(x_0)$ e stabilire se $x_0$ è un punto di massimo o di minimo relativo.")
def SL(liv, e, a, b):
    T, F = eqt(e); r = d2(F, a, b); assert d1(F, a, b) == 0 and r != 0, e
    def prova(): R = ramo(F, a, b); q = N(a); v0 = R(q); h = mp.mpf('1e-2'); w = [R(q + k * h) - v0 for k in (-1, 1)]; return su_c(F, a, b) and (all(k > 0 for k in w) if r > 0 else all(k < 0 for k in w)) and vicino(num_der(F, a, b, 2), N(r), 1e-4)
    E(g, liv, r'$$%s, \qquad P = %s$$' % (T, punto((a, b))), r"f''(%s) = %s, \qquad \text{punto di %s relativo}" % (rx(S(a)), rx(r), 'minimo' if r > 0 else 'massimo'), prova)
for a in [(1, 'x**2 + y**2 = 1', 0, 1), (1, 'x**2 + y**2 = 4', 0, -2), (1, 'y**3 + x**2 = 1', 0, 1), (2, 'x**2 + y**2 - 2*x - 4*y + 4 = 0', 1, 3), (2, 'exp(y) + y - cos(x) = 0', 0, 0), (2, 'y*exp(y) - x**2 = 0', 0, 0), (2, 'x**2 - 2*x*y + 2*y**2 = 2', 'sqrt(2)', 'sqrt(2)'), (2, 'log(y) + y + x**2 = 1', 0, 1), (3, 'x**2 - x*y + y**2 = 3', 1, 2), (3, 'x**4 + 2*x**2 + y**3 + y = 2', 0, 1), (3, 'x**2*y + y**3 = 8', 0, 2), (3, 'cos(x) + y + sin(y) = 1', 0, 0)]: SL(*a)

p = par('punti-singolari', 'Punti singolari e applicabilità del teorema di Dini', ['teorema-di-dini', 'scambio-delle-variabili'], scheda=4)
g = gruppo(p, r'Determinare i punti singolari della curva, cioè i punti della curva in cui il gradiente si annulla.')
def PS(liv, e):
    T, F = eqt(e); sol = sp.solve([sp.diff(F, x), sp.diff(F, y)], [x, y], dict=True); P = set()
    for d in sol:
        if len(d) == 2 and all(q.is_real for q in d.values()) and sp.simplify(F.subs(d)) == 0: P.add((d[x], d[y]))
    P = sorted(P, key=lambda q: (float(q[0]), float(q[1])))
    def prova():   # ricerca su griglia dei minimi di |F| + |grad F|
        f, gx, gy = (mat_(q, x, y) for q in (F, sp.diff(F, x), sp.diff(F, y))); h = lambda a, b: abs(f(a, b)) + abs(gx(a, b)) + abs(gy(a, b)); vis = {}
        for i in range(-60, 61):
            for j in range(-60, 61):
                a, b = i * .05, j * .05
                if h(a, b) < .6:
                    s = .05
                    while s > 1e-7:
                        w = min(((h(a + p_ * s, b + q_ * s), a + p_ * s, b + q_ * s) for p_ in (-1, 0, 1) for q_ in (-1, 0, 1)))
                        if w[1] == a and w[2] == b: s /= 2
                        else: a, b = w[1], w[2]
                    if h(a, b) < 1e-4: vis[(round(a, 1) + 0.0, round(b, 1) + 0.0)] = 1
        return set(vis) == {(round(float(a), 1) + 0.0, round(float(b), 1) + 0.0) for a, b in P}
    E(g, liv, '$$%s$$' % T, r',\ '.join(vet(*q) for q in P) if P else r'\text{Nessun punto singolare}', prova)
for a in [(1, 'x**2 - 4*y**2 = 0'), (1, 'x**2 + y**2 = 4'), (1, 'y**2 = x**3'), (2, 'y**2 = x**2*(x + 1)'), (2, 'x**3 + y**3 - 6*x*y = 0'), (2, 'x**2 + y**2 - 2*x + 1 = y**3'), (2, 'x*y - x - y + 1 = 0'), (2, 'x**4 + y**4 - x*y = 0'), (3, '(x**2 - 1)**2 - y**2 = 0'), (3, 'x**2*y - y**3 + x**4 = 0'), (3, 'y**2 = x**3 - 3*x + 2')]: PS(*a)
g = gruppo(p, r'Stabilire se in un intorno del punto $P$ il teorema di Dini assicura che l\'equazione definisce una funzione $y = f(x)$, una funzione $x = g(y)$ o entrambe.')
def AP(liv, e, a, b):
    T, F = eqt(e); f = fn(F, x, y); w = (N(a), N(b)); fx, fy = (abs(parz(f, k, w)) > 1e-8 for k in (0, 1)); s = {x: S(a), y: S(b)}
    r = {(1, 1): r'\text{Entrambe: } y = f(x) \text{ e } x = g(y)', (0, 1): r'\text{Soltanto } y = f(x)', (1, 0): r'\text{Soltanto } x = g(y)', (0, 0): r'\text{Il teorema di Dini non si applica in } P'}[(int(fx), int(fy))]
    E(g, liv, r'$$%s, \qquad P = %s$$' % (T, punto((a, b))), r, lambda: su_c(F, a, b) and (sp.simplify(sp.diff(F, x).subs(s)) != 0) == fx and (sp.simplify(sp.diff(F, y).subs(s)) != 0) == fy)
for a in [(1, 'x**2 + y**2 = 1', 1, 0), (1, 'x**2 + y**2 = 1', 0, 1), (1, 'x*y = 1', 1, 1), (1, 'x**2 - y**2 = 0', 0, 0), (2, 'y**2 = x', 0, 0), (2, 'y**2 = x**3', 0, 0), (2, 'x**3 + y**3 - 3*x*y = 0', '3/2', '3/2'), (2, 'exp(x*y) = 1', 0, 2), (2, 'x*exp(y) - y*exp(x) = 0', 0, 0), (3, 'x**3 + y**3 - 3*x*y = 0', 'cbrt(2)', 'cbrt(4)'), (3, 'sin(x) + sin(y) = 1', 'pi/2', 0), (3, 'x**2*y + log(y) = 0', 0, 1)]: AP(*a)

p = par('superfici-di-livello', 'Superfici di livello e piano tangente', ['piano-tangente-implicito', 'teorema-di-dini-tre-variabili', 'gradiente-ortogonale'], scheda=5)
g = gruppo(p, r"Scrivere l'equazione del piano tangente alla superficie nel punto $P$.")
def PI(liv, e, q):
    T, F = eqt(e); s = dict(zip((x, y, z), map(S, q))); n = [sp.simplify(sp.diff(F, k).subs(s)) for k in (x, y, z)]; k = sp.gcd(sp.gcd(n[0], n[1]), n[2]) if all(w.is_rational for w in n) else sp.sympify(1); n = [w / k for w in n]; pr = next(w for w in n if w != 0); n = [-w for w in n] if pr < 0 else n; D = sp.simplify(sum(a * S(b) for a, b in zip(n, q)))
    def prova(): G = fn(F, x, y, z); gr = [parz(G, i, [N(w) for w in q]) for i in range(3)]; m = [N(w) for w in n]; cr = [gr[1] * m[2] - gr[2] * m[1], gr[2] * m[0] - gr[0] * m[2], gr[0] * m[1] - gr[1] * m[0]]; return sp.simplify(F.subs(s)) == 0 and all(abs(w) < 1e-9 for w in cr)
    E(g, liv, r'$$%s, \qquad P = %s$$' % (T, punto(q)), rx(sum(a * b for a, b in zip(n, (x, y, z)))) + ' = ' + rx(D), prova)
for a in [(1, 'x**2 + y**2 + z**2 = 6', (1, 1, 2)), (1, 'x**2 + y**2 - z = 0', (1, 2, 5)), (1, 'x*y*z = 6', (1, 2, 3)), (1, 'x**2 + 2*y**2 + 3*z**2 = 6', (1, 1, 1)), (2, 'x**2 + y**2 = z**2', (3, 4, 5)), (2, 'x*y + y*z + z*x = 3', (1, 1, 1)), (2, 'x*exp(y) + z = 3', (2, 0, 1)), (2, 'x**2 - y**2 + z**2 = 1', (1, 1, 1)), (2, 'log(x) + y*z = 2', (1, 1, 2)), (3, 'x**3 + y**3 + z**3 - 3*x*y*z = 4', (1, 1, 2)), (3, 'z + exp(z) = x*y + 1', (0, 1, 0)), (3, 'sin(x*y) + z = 1', (1, 'pi', 1))]: PI(*a)
g = gruppo(p, r"L'equazione definisce implicitamente una funzione $z = f(x, y)$ in un intorno del punto $P$. Calcolare il gradiente di $f$ nel punto $(x_0, y_0)$ corrispondente a $P$.")
def GZ(liv, e, q):
    T, F = eqt(e); s = dict(zip((x, y, z), map(S, q))); r = [sp.simplify(-sp.diff(F, k).subs(s) / sp.diff(F, z).subs(s)) for k in (x, y)]
    def prova():
        G = fn(F, x, y, z); mp.mp.dps = 30; a, b, c = (mp.mpf(sp.N(S(w), 30)) for w in q); h = mp.mpf('1e-6'); f = lambda p_, w: mp.findroot(lambda k: G(p_, w, k), c, tol=mp.mpf('1e-26')); d = [(f(a + h, b) - f(a - h, b)) / (2 * h), (f(a, b + h) - f(a, b - h)) / (2 * h)]; mp.mp.dps = 15; return sp.simplify(F.subs(s)) == 0 and all(vicino(i, N(j), 1e-5) for i, j in zip(d, r))
    E(g, liv, r'$$%s, \qquad P = %s$$' % (T, punto(q)), r'\nabla f%s = %s' % (punto(q[:2]), vet(*r)), prova)
for a in [(1, 'x**2 + y**2 + z**2 = 9', (1, 2, 2)), (1, 'x + y*z = 4', (1, 1, 3)), (2, 'exp(z) + x*y + z = 1', (0, 1, 0)), (2, 'x*z + y*z**2 = 2', (1, 1, 1)), (2, 'z**3 + x*z - y = 1', (1, 1, 1)), (2, 'log(z) + x*y*z = 1', (1, 1, 1)), (3, 'x*exp(z) + y*z = 1', (1, 2, 0))]: GZ(*a)
