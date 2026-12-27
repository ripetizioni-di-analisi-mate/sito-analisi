# Eserciziario: Analisi 2 · Massimi e minimi liberi e vincolati.
from attrezzi2 import *
MATERIA, ARGOMENTO = 'analisi-2', 'massimi-e-minimi'
PARAGRAFI = nuova_banca()
sem = lambda q: sp.simplify(sp.nsimplify(q)) if q.is_Rational else sp.simplify(q)
def terna(f, q): return vet(q[0], q[1], sem(f.subs({x: q[0], y: q[1]})))
def lista(P, uno, tanti, f=None): return r'\text{%s: } %s' % (uno if len(P) == 1 else tanti, r',\ '.join(terna(f, q) if f is not None else vet(*q) for q in P))
ordp = lambda P: sorted(P, key=lambda q: (round(float(q[0]), 9), round(float(q[1]), 9)))

def natura(F, q):
    """Natura di un punto stazionario dai valori della funzione su circonferenze piccole (senza la matrice hessiana)."""
    mp.mp.dps = 40; a, b = N(q[0]), N(q[1]); f0 = F(a, b); se = set()
    for h in (mp.mpf('1e-3'), mp.mpf('1e-4')):
        ds = [F(a + h * mp.cos(2 * mp.pi * k / 180 + .003), b + h * mp.sin(2 * mp.pi * k / 180 + .003)) - f0 for k in range(180)]
        se.add('min' if min(ds) > 0 else 'max' if max(ds) < 0 else 'sella' if min(ds) < 0 < max(ds) else '?')
    mp.mp.dps = 15; return se.pop() if len(se) == 1 else '?'
def critici(f, punti=None):
    if punti is not None: return ordp([(S(a), S(b)) for a, b in punti])
    sol = sp.solve([sp.diff(f, x), sp.diff(f, y)], [x, y], dict=True); return ordp([(d[x], d[y]) for d in sol if len(d) == 2 and all(q.is_real for q in d.values()) and sp.im(sp.N(f.subs(d))) == 0])
def tutti(f, P, R=4):
    gx, gy = fn(sp.diff(f, x), x, y), fn(sp.diff(f, y), x, y); tr = set()
    for a in range(-R * 2, R * 2 + 1):
        for b in range(-R * 2, R * 2 + 1):
            try: r = mp.findroot(lambda c, d: (gx(c, d), gy(c, d)), (a * .5 + .03, b * .5 - .02), tol=1e-22)
            except Exception: continue
            if abs(mp.im(r[0])) + abs(mp.im(r[1])) > 1e-9 or max(abs(r[0]), abs(r[1])) > R + 2: continue
            if abs(gx(r[0] + .1, r[1])) + abs(gx(r[0], r[1] + .1)) < 1e-5 or abs(mp.im(fn(f, x, y)(mp.re(r[0]), mp.re(r[1])))) > 1e-9: continue
            tr.add((round(float(mp.re(r[0])), 3) + 0.0, round(float(mp.re(r[1])), 3) + 0.0))
    return tr == {(round(float(a), 3) + 0.0, round(float(b), 3) + 0.0) for a, b in P}
def CL(g, liv, e, punti=None):
    f = S(e); P = critici(f, punti); H = sp.hessian(f, (x, y)); cl = {'max': [], 'min': [], 'sella': []}
    for q in P:
        h = H.subs({x: q[0], y: q[1]}); d = sp.simplify(h.det()); a = sp.simplify(h[0, 0])
        cl['sella' if d < 0 else 'min' if a > 0 else 'max'].append(q); assert d != 0, e
    r = [lista(cl[k], a, b, f) for k, a, b in (('max', 'Massimo relativo', 'Massimi relativi'), ('min', 'Minimo relativo', 'Minimi relativi'), ('sella', 'Punto di sella', 'Punti di sella')) if cl[k]]
    E(g, liv, '$$f(x, y) = %s$$' % tex(e), righe(*r), lambda: tutti(f, P) and all(natura(fn(f, x, y), q) == k for k in cl for q in cl[k]))
C = r'Determinare i punti di massimo relativo, di minimo relativo e di sella della funzione. I risultati sono scritti nella forma $\big( x, y, f(x, y) \big)$.'
p = par('punti-critici-polinomi', 'Punti critici di funzioni polinomiali', ['punto-critico', 'teorema-di-fermat', 'criterio-della-hessiana', 'punto-di-sella'], scheda=1)
g = gruppo(p, C)
for liv, L in [(1, ['x**2 + y**2 - 6*x + 4*y', 'x**2 - y**2 + 2*x', '4*x + 6*y - x**2 - y**2', 'x**2 + x*y + y**2 - 6*x', 'x*y + 2*x - y', '2*x**2 + 3*y**2 - 4*x - 12*y', 'x**2 - 4*x*y + y**2 + 6*y']),
               (2, ['x**3 - 3*x + y**2 - 2*y', 'x**3 + y**3 - 9*x*y', 'x**3 - 12*x + y**3 - 3*y', 'x**3 + 3*x*y**2 - 15*x - 12*y', 'x**4 + y**4 - 4*x*y + 2', 'x**2*y - 2*x*y + y**2', 'x**3 - y**3 - 3*x*y', 'x**2 + y**3 - 3*y', '2*x**3 + x*y**2 + 5*x**2 + y**2', 'x*y*(3 - x - y)', '3*x*y - x**3 - y**3']),
               (3, ['x**4 + y**4 - 2*x**2 - 2*y**2', 'x**4 - 2*x**2 + y**2 - 4*y', 'x**3 + x*y**2 - 12*x', '(x**2 - 1)*(y**2 - 4)', 'x**4 + 2*y**2 - 4*x*y', 'x**2*y + x*y**2 - 3*x*y'])]:
    for e in L: CL(g, liv, e)
p = par('punti-critici-esponenziali', 'Punti critici di funzioni con esponenziali e logaritmi', ['punto-critico', 'criterio-della-hessiana'], scheda=2)
g = gruppo(p, C)
for liv, e, P in [(1, 'exp(-x**2 - y**2)', [(0, 0)]), (1, 'exp(x**2 + y**2 - 2*x)', [(1, 0)]), (1, 'exp(x*y)', [(0, 0)]), (2, 'x*exp(-x**2 - y**2)', [('sqrt(2)/2', 0), ('-sqrt(2)/2', 0)]), (2, '(x**2 + y**2)*exp(-x)', [(0, 0), (2, 0)]),
                 (2, 'x**2 + y**2 - 2*log(x) - 8*log(y)', None), (2, 'x**2 + 4*y**2 - 2*log(x*y)', None), (2, 'exp(x)*(x - y**2)', [(-1, 0)]), (2, 'log(1 + x**2 + y**2)', [(0, 0)]), (2, 'y**2 - x*exp(-x)', [(1, 0)]),
                 (3, 'x*y*exp(-x - y)', [(0, 0), (1, 1)]), (3, '(x**2 - y**2)*exp(-y)', None), (3, 'x*log(x) + y**2 - 2*y', [('exp(-1)', 1)]), (3, 'x*y*exp(-(x**2 + y**2)/2)', [(0, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)]), (3, '(x**2 + 2*y**2)*exp(-x**2 - y**2)', [(0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)])]:
    CL(g, liv, e, P)
p = par('hessiana-degenere', 'Punti critici con matrice hessiana degenere', ['caso-degenere', 'punto-critico'], scheda=3)
g = gruppo(p, r"L'origine è un punto critico della funzione con $\det H_f(0, 0) = 0$. Stabilire la natura dell'origine.")
def DG(liv, e, k):
    f = S(e); H = sp.hessian(f, (x, y)).subs({x: 0, y: 0}); F = fn(f, x, y)
    def prova():
        mp.mp.dps = 40; ok = sp.simplify(H.det()) == 0 and all(abs(parz(F, i, (0, 0))) < 1e-12 for i in (0, 1)); val = []
        for h in (mp.mpf('1e-2'), mp.mpf('1e-3')):
            for i in range(-60, 61):
                s = mp.mpf(i) / 20
                for q in ((h, s * h), (-h, s * h), (s * h, h), (s * h, -h), (h, s * h ** 2), (-h, s * h ** 2), (s * h ** 2, h), (s * h ** 2, -h)): val.append(F(*q) - F(mp.mpf(0), mp.mpf(0)))
        mp.mp.dps = 15; tr = 'sella' if min(val) < 0 < max(val) else 'min' if min(val) >= 0 else 'max'; return ok and tr == k
    E(g, liv, '$$f(x, y) = %s$$' % tex(e), r'\text{%s}' % {'min': 'Punto di minimo relativo', 'max': 'Punto di massimo relativo', 'sella': 'Punto di sella'}[k], prova)
for a in [(1, 'x**4 + y**4', 'min'), (1, 'x**2 + y**4', 'min'), (1, 'x**2 - y**4', 'sella'), (1, 'x**2 + y**3', 'sella'), (1, '-x**4 - y**2', 'max'), (2, 'x**3 + y**3', 'sella'), (2, 'x**2*y**2', 'min'), (2, 'x**4 - y**4', 'sella'), (2, 'x**3*y', 'sella'), (2, 'x**4 + x**2*y**2', 'min'),
          (2, 'x**2*(1 + y)', 'min'), (2, '(x - y)**2 + x**4', 'min'), (3, '(y - x**2)*(y - 2*x**2)', 'sella'), (3, '(x + y)**2 - x**4', 'sella'), (3, 'y**2 - x**2*y', 'sella'), (3, 'x**4 + y**4 - x**2*y**2', 'min'), (3, '1 - cos(x**2 + y**2)', 'min'), (3, 'x**2*y - y**3', 'sella')]: DG(*a)

def ESTR(g, liv, e, D_tex, dentro, bordo, cand, su='D'):
    """Estremi assoluti: cand = punti candidati; il risultato è il confronto dei valori; il controllo campiona l'insieme."""
    f = S(e); P = ordp({(S(a), S(b)) for a, b in cand}); val = [sem(f.subs({x: a, y: b})) for a, b in P]; M = max(val, key=lambda q: float(q)); m = min(val, key=lambda q: float(q))
    PM = [q for q, k in zip(P, val) if abs(float(k - M)) < 1e-12]; Pm = [q for q, k in zip(P, val) if abs(float(k - m)) < 1e-12]
    def prova():
        F = fn(f, x, y); pts = [q for k in range(20001) for q in [bordo(k / 20000)]] ; pts += [(a * .05, b * .05) for a in range(-140, 141) for b in range(-140, 141) if dentro and dentro(a * .05, b * .05)]
        import math; G = sp.lambdify((x, y), f, 'math'); w = [(G(a, b), a, b) for a, b in pts]; gM, gm = max(w)[0], min(w)[0]; Mf, mf = float(M), float(m)
        lon = lambda s, Q, t0: not any(abs(k - t0) < 1e-9 and all(math.hypot(a - float(q[0]), b - float(q[1])) > .05 for q in Q) for k, a, b in w)
        return gM <= Mf + 1e-9 and gm >= mf - 1e-9 and Mf - gM < 1e-3 and gm - mf < 1e-3 and lon(1, PM, Mf) and lon(-1, Pm, mf)
    d = lambda Q: r',\ '.join(vet(*q) for q in Q)
    E(g, liv, '$$%s$$' % righe('f(x, y) = ' + tex(e), D_tex), righe(r'\max f = %s \ \text{ in } %s' % (rx(M), d(PM)), r'\min f = %s \ \text{ in } %s' % (rx(m), d(Pm))), prova)
def poligono(V):
    V = [(float(S(a)), float(S(b))) for a, b in V]; n = len(V)
    def bordo(t): k = min(int(t * n), n - 1); s = t * n - k; a, b = V[k], V[(k + 1) % n]; return a[0] + s * (b[0] - a[0]), a[1] + s * (b[1] - a[1])
    def dentro(a, b): return all((V[(k + 1) % n][0] - V[k][0]) * (b - V[k][1]) - (V[(k + 1) % n][1] - V[k][1]) * (a - V[k][0]) >= -1e-12 for k in range(n))
    return dentro, bordo
def cand_poli(f, V):
    out = list(V); f = S(f); n = len(V); inn, _ = poligono(V)
    sol = sp.solve([sp.diff(f, x), sp.diff(f, y)], [x, y], dict=True)
    out += [(d[x], d[y]) for d in sol if len(d) == 2 and all(q.is_real for q in d.values()) and inn(float(d[x]), float(d[y]))]
    for k in range(n):
        a, b = V[k], V[(k + 1) % n]; X, Y = S(a[0]) + t * (S(b[0]) - S(a[0])), S(a[1]) + t * (S(b[1]) - S(a[1])); h = sp.simplify(f.subs({x: X, y: Y})); dh = sp.diff(h, t)
        if dh != 0: out += [(X.subs(t, r), Y.subs(t, r)) for r in sp.solve(dh, t) if r.is_real and 0 <= r <= 1]
    return out
p = par('rettangoli-e-triangoli', 'Estremi assoluti su rettangoli e triangoli', ['weierstrass-in-piu-variabili', 'metodo-del-compatto', 'studio-della-frontiera'], scheda=4)
g = gruppo(p, "Determinare il massimo e il minimo assoluti della funzione nel rettangolo $D$.")
def RE(liv, e, a, b, c, d): V = [(a, c), (b, c), (b, d), (a, d)]; inn, bo = poligono(V); ESTR(g, liv, e, r'D = [%s, %s] \times [%s, %s]' % tuple(rx(S(q)) for q in (a, b, c, d)), inn, bo, cand_poli(e, V))
for a in [(1, 'x + 2*y', 0, 1, 0, 3), (1, 'x*y', -1, 2, 0, 3), (1, 'x**2 + y**2', -1, 2, 0, 1), (1, 'x**2 - 2*y', 0, 2, -1, 1), (2, 'x**2 + y**2 - 2*x - 4*y', 0, 3, 0, 3), (2, 'x**2 - x*y + y**2', 0, 2, 0, 1), (2, 'x**2*y - y', -2, 1, 0, 2), (2, 'x**3 - 3*x + y**2', 0, 2, -1, 2), (3, 'x**2 - 2*x*y + 2*y', 0, 3, 0, 2), (3, 'x**4 + y**4 - 4*x*y', 0, 2, 0, 2), (3, 'x*y - x**2 - y**2 + 3*x', 0, 3, 0, 3)]: RE(*a)
g = gruppo(p, r"Determinare il massimo e il minimo assoluti della funzione nel triangolo chiuso $T$ di vertici assegnati.")
def TR(liv, e, *V): inn, bo = poligono(V); ESTR(g, liv, e, r'T \text{ di vertici } ' + r',\ '.join(punto(q) for q in V), inn, bo, cand_poli(e, V))
for a in [(1, '2*x - y', (0, 0), (2, 0), (0, 2)), (1, 'x + y', (0, 0), (3, 0), (0, 1)), (2, 'x*y - x', (0, 0), (4, 0), (0, 4)), (2, 'x**2 + y**2 - 2*x', (0, 0), (2, 0), (0, 2)), (2, 'x*y - x - y', (0, 0), (3, 0), (0, 3)), (2, 'x**2 + y**2', (1, 0), (2, 0), (1, 1)), (2, 'x**2 - y', (-1, 0), (1, 0), (0, 1)), (3, 'x*y*(3 - x - y)', (0, 0), (4, 0), (0, 4)), (3, 'x**2 + x*y + y**2 - 3*y', (0, 0), (3, 0), (0, 3)), (3, 'x**2 - 4*x*y + 4*y', (0, 0), (2, 0), (2, 2))]: TR(*a)

import math
p = par('cerchi-e-circonferenze', 'Estremi assoluti su cerchi e circonferenze', ['metodo-del-compatto', 'studio-della-frontiera', 'estremo-vincolato'], scheda=5)
g = gruppo(p, r'Determinare il massimo e il minimo assoluti della funzione sulla circonferenza $\Gamma$ di equazione assegnata.')
def lagr(e, h):
    f, h = S(e), S(h); L = sp.symbols('L', real=True); sol = sp.solve([sp.diff(f, x) - L * sp.diff(h, x), sp.diff(f, y) - L * sp.diff(h, y), h], [x, y, L], dict=True)
    return [(sp.simplify(d[x]), sp.simplify(d[y])) for d in sol if d[x].is_real and d[y].is_real]
def giro(a, b, x0=0, y0=0): a, b = float(S(a)), float(S(b)); return lambda q: (x0 + a * math.cos(2 * math.pi * q), y0 + b * math.sin(2 * math.pi * q))
def CI(liv, e, r2): ESTR(g, liv, e, r'\Gamma:\ x^{2} + y^{2} = %s' % r2, None, giro('sqrt(%s)' % r2, 'sqrt(%s)' % r2), lagr(e, 'x**2 + y**2 - %s' % r2))
for a in [(1, 'x + y', 2), (1, '3*x + 4*y', 25), (1, 'x*y', 2), (1, 'x - 2*y', 5), (2, 'x**2 - y**2', 1), (2, 'x**2 + 2*y**2', 4), (2, 'x**2 + y', 1), (2, 'x**2*y', 3), (2, 'x**2 + x*y + y**2', 2), (3, 'x**2 - 2*x + 3*y**2', 4), (3, 'x*y**2', 3), (3, 'x**3 + y**3', 1)]: CI(*a)
g = gruppo(p, r'Determinare il massimo e il minimo assoluti della funzione nel cerchio chiuso $D$.')
def CE(liv, e, r2):
    f = S(e); sol = sp.solve([sp.diff(f, x), sp.diff(f, y)], [x, y], dict=True); c = [(d[x], d[y]) for d in sol if len(d) == 2 and all(q.is_real for q in d.values()) and float(d[x]) ** 2 + float(d[y]) ** 2 <= r2]
    ESTR(g, liv, e, r'D:\ x^{2} + y^{2} \leq %s' % r2, lambda a, b: a * a + b * b <= r2, giro('sqrt(%s)' % r2, 'sqrt(%s)' % r2), lagr(e, 'x**2 + y**2 - %s' % r2) + c)
for a in [(1, 'x**2 + y**2 + 4*y + 1', 9), (1, '2*x + y', 5), (2, 'x**2 + y**2 - 2*x', 4), (2, 'x**2 + 3*y**2', 1), (2, 'x*y + 1', 8), (2, 'x**2 - y**2 + 2', 4), (2, 'x**2 + y**2 - 6*x + 8*y', 4), (3, 'x**2 + 2*y**2 - x', 1), (3, 'x**2 + y**2 + x*y', 1), (3, '2*x**2 + y**2 - y', 1)]: CE(*a)

p = par('moltiplicatori-di-lagrange', 'Moltiplicatori di Lagrange con un vincolo', ['estremo-vincolato', 'moltiplicatori-di-lagrange', 'sistema-di-lagrange'], scheda=6)
g = gruppo(p, r'Determinare il massimo e il minimo assoluti della funzione sul vincolo assegnato.')
def LA(liv, e, h_tex, h, a, b, x0=0, y0=0): ESTR(g, liv, e, h_tex, None, giro(a, b, x0, y0), lagr(e, h))
for a in [(1, 'x + y', r'\frac{x^{2}}{4} + y^{2} = 1', 'x**2/4 + y**2 - 1', 2, 1), (1, 'x*y', r'x^{2} + 4y^{2} = 8', 'x**2 + 4*y**2 - 8', 'sqrt(8)', 'sqrt(2)'), (1, 'x + 2*y', r'x^{2} + 2y^{2} = 6', 'x**2 + 2*y**2 - 6', 'sqrt(6)', 'sqrt(3)'), (2, 'x**2 + y**2', r'4x^{2} + y^{2} = 4', '4*x**2 + y**2 - 4', 1, 2), (2, 'x**2*y', r'2x^{2} + y^{2} = 3', '2*x**2 + y**2 - 3', 'sqrt(3/2)', 'sqrt(3)'),
          (2, 'x**2 + y**2', r'(x - 1)^{2} + y^{2} = 4', '(x - 1)**2 + y**2 - 4', 2, 2, 1, 0), (2, 'x**2 + y**2', r'(x - 3)^{2} + (y - 4)^{2} = 1', '(x - 3)**2 + (y - 4)**2 - 1', 1, 1, 3, 4), (2, 'x - y', r'x^{2} + 3y^{2} = 12', 'x**2 + 3*y**2 - 12', 'sqrt(12)', 2), (3, 'x**2 + y**2 - y', r'x^{2} + 4y^{2} = 4', 'x**2 + 4*y**2 - 4', 2, 1), (3, 'x**2 - 2*y', r'x^{2} + 2y^{2} = 8', 'x**2 + 2*y**2 - 8', 'sqrt(8)', 2)]: LA(*a)
g = gruppo(p, r'Determinare il punto del vincolo in cui la funzione assume il valore minimo e calcolare il minimo.')
def LR(liv, e, h_tex, h, y_di_x, dom=(-8, 8)):
    P = lagr(e, h); f = S(e); P = [q for q in P if dom[0] < float(q[0]) < dom[1]]; val = [sem(f.subs({x: a, y: b})) for a, b in P]; m = min(val, key=float); Q = ordp([q for q, k in zip(P, val) if k == m]); k_ = fn(f, x, y); Y = fn(y_di_x, x)
    def prova(): w = [k_(mp.mpf(a), Y(mp.mpf(a))) for a in [dom[0] + (dom[1] - dom[0]) * (i + .5) / 20000 for i in range(20000)]]; return min(w) >= N(m) - 1e-12 and abs(min(w) - N(m)) < 1e-4
    E(g, liv, '$$%s$$' % righe('f(x, y) = ' + tex(e), h_tex), righe(r'\min f = %s \ \text{ in } %s' % (rx(m), r',\ '.join(vet(*q) for q in Q))), prova)
for a in [(1, 'x**2 + y**2', r'x + y = 4', 'x + y - 4', '4 - x'), (1, 'x**2 + y**2', r'2x + y = 5', '2*x + y - 5', '5 - 2*x'), (1, 'x**2 + 2*y**2', r'x + y = 3', 'x + y - 3', '3 - x'), (2, 'x**2 + y**2', r'3x - 4y = 25', '3*x - 4*y - 25', '(3*x - 25)/4'), (2, 'x + 4*y', r'xy = 1, \qquad x > 0', 'x*y - 1', '1/x', (0, 8)), (2, 'x**2 + y**2', r'xy = 4, \qquad x > 0', 'x*y - 4', '4/x', (0, 8)), (3, 'x**2 + y**2', r'x^{2}y = 2, \qquad x > 0', 'x**2*y - 2', '2/x**2', (0, 8)), (3, 'x**2 + (y - 2)**2', r'y = x^{2}', 'y - x**2', 'x**2')]: LR(*a)

p = par('problemi-di-ottimizzazione', 'Problemi geometrici di ottimizzazione', ['impostazione-problemi-geometrici', 'moltiplicatori-di-lagrange'], scheda=7)
g = gruppo(p, 'Risolvere i seguenti problemi.')
def PR(liv, testo, ris, valore, f, verso, dom, terzo=None):
    """f = funzione obiettivo di una o due variabili libere (dopo aver usato il vincolo); si cerca l'estremo su griglia raffinata."""
    def prova():
        F = sp.lambdify((x, y), S(f), 'math'); (a, b), (c, d) = dom if isinstance(dom[0], tuple) else (dom, (0, 0)); s = 1 if verso == 'max' else -1; best = None
        for _ in range(9):
            xs = [a + (b - a) * (i + .5) / 60 for i in range(60)]; ys = [c + (d - c) * (i + .5) / 60 for i in range(60)] if d > c else [0]
            w = []
            for q in xs:
                for r in ys:
                    try: w.append((s * F(q, r), q, r))
                    except (ValueError, ZeroDivisionError): pass
            best = max(w); da, dc = (b - a) / 12, (d - c) / 12; a, b, c, d = max(a, best[1] - da), min(b, best[1] + da), max(c, best[2] - dc), min(d, best[2] + dc)
        return abs(s * best[0] - float(S(valore))) < 1e-5
    E(g, liv, testo, ris, prova)
PR(1, r'Determinare i lati del rettangolo di perimetro $20$ che ha area massima e calcolare l\'area.', r'\text{lati } 5 \text{ e } 5, \qquad A = 25', '25', 'x*(10 - x)', 'max', (0, 10))
PR(1, r'Determinare due numeri positivi con somma $12$ e prodotto massimo, e calcolare il prodotto.', r'6 \text{ e } 6, \qquad xy = 36', '36', 'x*(12 - x)', 'max', (0, 12))
PR(1, r'Determinare i lati del rettangolo di area $16$ che ha perimetro minimo e calcolare il perimetro.', r'\text{lati } 4 \text{ e } 4, \qquad 2p = 16', '16', '2*(x + 16/x)', 'min', (0.1, 40))
PR(2, r'Calcolare la distanza minima del punto $(3, 0)$ dalla parabola $y = x^{2}$.', r'd = \sqrt{5}, \qquad \text{nel punto } (1, 1)', 'sqrt(5)', 'sqrt((x - 3)**2 + x**4)', 'min', (-3, 3))
PR(2, r'Calcolare la distanza dell\'origine dal piano $x + 2y + 2z = 9$ e il punto di minima distanza.', r'd = 3, \qquad \text{nel punto } (1, 2, 2)', '3', 'sqrt(x**2 + y**2 + ((9 - x - 2*y)/2)**2)', 'min', ((-5, 5), (-5, 5)))
PR(2, r'Determinare il rettangolo di area massima con i lati paralleli agli assi inscritto nella circonferenza $x^{2} + y^{2} = 8$, e calcolare l\'area.', r'\text{quadrato di lato } 4, \qquad A = 16', '16', '4*x*sqrt(8 - x**2)', 'max', (0, 2.8284))
PR(2, r'Determinare tre numeri positivi con somma $9$ e prodotto massimo, e calcolare il prodotto.', r'3,\ 3,\ 3, \qquad xyz = 27', '27', 'x*y*(9 - x - y)', 'max', ((0, 9), (0, 9)))
PR(2, r'Determinare le dimensioni della scatola rettangolare chiusa di volume $8$ che ha superficie totale minima, e calcolare la superficie.', r'\text{cubo di lato } 2, \qquad S = 24', '24', '2*(x*y + 8/x + 8/y)', 'min', ((0.1, 12), (0.1, 12)))
PR(2, r'Determinare i cateti del triangolo rettangolo di ipotenusa $6$ che ha area massima, e calcolare l\'area.', r'\text{cateti } 3\sqrt{2} \text{ e } 3\sqrt{2}, \qquad A = 9', '9', 'x*sqrt(36 - x**2)/2', 'max', (0, 6))
PR(3, r'Determinare il rettangolo di area massima con i lati paralleli agli assi inscritto nell\'ellisse $\dfrac{x^{2}}{9} + \dfrac{y^{2}}{4} = 1$, e calcolare l\'area.', r'\text{lati } 3\sqrt{2} \text{ e } 2\sqrt{2}, \qquad A = 12', '12', '4*x*2*sqrt(1 - x**2/9)', 'max', (0, 3))
PR(3, r'Determinare le dimensioni della scatola rettangolare aperta in alto di volume $32$ che ha superficie minima, e calcolare la superficie.', r'\text{base } 4 \times 4, \text{ altezza } 2, \qquad S = 48', '48', 'x*y + 64/x + 64/y', 'min', ((0.5, 20), (0.5, 20)))
PR(3, r'Determinare il volume massimo di un parallelepipedo rettangolo inscritto nella sfera di raggio $\sqrt{3}$.', r'V = 8, \qquad \text{cubo di lato } 2', '8', '8*x*y*sqrt(3 - x**2 - y**2)', 'max', ((0, 1.732), (0, 1.732)))
PR(3, r'Determinare il raggio e l\'altezza del cilindro chiuso di volume $2\pi$ che ha superficie totale minima, e calcolare la superficie.', r'r = 1, \quad h = 2, \qquad S = 6\pi', '6*pi', '2*pi*x**2 + 4*pi/x', 'min', (0.1, 8))
PR(3, r'Calcolare la distanza minima fra la retta $x + y = 6$ e la circonferenza $x^{2} + y^{2} = 2$.', r'd = 2\sqrt{2}', '2*sqrt(2)', '(6 - sqrt(2)*(cos(x) + sin(x)))/sqrt(2)', 'min', (0, 3))
