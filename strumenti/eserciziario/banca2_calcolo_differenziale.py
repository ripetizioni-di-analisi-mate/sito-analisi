# Eserciziario: Analisi 2 · Calcolo differenziale in più variabili.
from attrezzi2 import *
MATERIA, ARGOMENTO = 'analisi-2', 'calcolo-differenziale'
PARAGRAFI = nuova_banca()
def sv(e): return sp.factor_terms(sp.simplify(e)) if False else min((sp.simplify(e), sp.factor(sp.simplify(e)), e), key=lambda q: len(sp.latex(q)))

p = par('derivate-parziali', 'Derivate parziali e gradiente', ['derivata-parziale', 'gradiente'], scheda=1)
g = gruppo(p, 'Calcolare le derivate parziali della funzione.')
def DP(liv, e, var='xy'):
    f = S(e); vs = [LOC[q] for q in var]; ds = [sv(sp.diff(f, q)) for q in vs]
    pr = PROVE if len(vs) == 2 else PROVE3
    def prova():
        F = fn(f, *vs); return all(vicino(parz(F, k, q), fn(d, *vs)(*q)) for q in pr for k, d in enumerate(ds))
    E(g, liv, '$$f(%s) = %s$$' % (', '.join(var), tex(e)), righe(*[r'\frac{\partial f}{\partial %s} = %s' % (q, rx(d)) for q, d in zip(var, ds)]), prova)
for liv, L in [(1, ['x**3 + 2*x*y - y**2', 'x**2*y**3', '3*x**2 - x*y + 4*y', 'exp(2*x + y)', 'sin(x)*cos(y)', 'x/y', 'x*exp(y)', 'log(x + 2*y)', 'sqrt(x**2 + y)', 'y*sin(x)']),
               (2, ['x**2*exp(x*y)', 'x*log(x*y)', '(x - y)/(x + y)', 'cos(x**2*y)', 'atan(x*y)', 'x*y/(x**2 + y**2)', 'exp(-x**2 - y**2)', 'y*log(1 + x**2)', 'sqrt(1 + x**2*y**2)', 'sin(x/y)', '(x**2 + y)*exp(-y)', 'log(x**2 + x*y)']),
               (3, ['x**y', 'atan(x/y)', 'log((x + y)/(x - y))', 'exp(x/y)*sin(y)', 'x/sqrt(x**2 + y**2)', 'asin(x*y)'])]:
    for e in L: DP(liv, e)
g = gruppo(p, 'Calcolare le derivate parziali della funzione di tre variabili.')
for liv, e in [(1, 'x*y + y*z + z*x'), (1, 'x**2*y*z**3'), (2, 'z*exp(x*y)'), (2, 'log(x**2 + y**2 + z**2)'), (2, 'x*sin(y*z)'), (3, 'sqrt(x**2 + y**2 + z**2)'), (3, 'x*y/z')]: DP(liv, e, 'xyz')
g = gruppo(p, 'Calcolare il gradiente della funzione nel punto indicato.')
def GR(liv, e, q):
    f = S(e); G = [sp.simplify(sp.diff(f, k).subs({x: S(q[0]), y: S(q[1])})) for k in (x, y)]
    def prova(): F = fn(f, x, y); w = [N(k) for k in q]; return all(vicino(parz(F, k, w), N(G[k])) for k in (0, 1))
    E(g, liv, r'$$f(x, y) = %s, \qquad P = %s$$' % (tex(e), punto(q)), r'\nabla f%s = %s' % (punto(q), vet(*G)), prova)
for a in [(1, 'x**2 + 3*x*y', (1, 2)), (1, 'x*y**2 - x', (2, -1)), (1, 'exp(x)*y', (0, 3)), (2, 'x*exp(x*y)', (1, 0)), (2, 'log(x**2 + y**2)', (1, 1)), (2, 'sin(x*y)', ('pi', 1)), (2, 'sqrt(x**2 + y**2)', (3, 4)),
          (3, 'atan(y/x)', (1, 1)), (3, 'y*log(x/y)', (1, 1)), (3, '(x - y)/(1 + x*y)', (1, 0))]: GR(*a)

p = par('derivate-direzionali', 'Derivate direzionali e massima crescita', ['derivata-direzionale', 'formula-del-gradiente', 'direzione-di-massima-crescita'], scheda=3)
g = gruppo(p, r'Calcolare la derivata direzionale della funzione nel punto $P$, nella direzione del versore di $v$.')
def DD(liv, e, q, w):
    f = S(e); n = sp.sqrt(sum(S(k) ** 2 for k in w)); s = {x: S(q[0]), y: S(q[1])}; r = sp.radsimp(sp.simplify(sum(sp.diff(f, a).subs(s) * S(k) for a, k in zip((x, y), w)) / n))
    def prova():
        F = fn(f, x, y); a, b = N(q[0]), N(q[1]); c, d = N(S(w[0]) / n), N(S(w[1]) / n); mp.mp.dps = 30; val = mp.diff(lambda h: F(a + h * c, b + h * d), 0); mp.mp.dps = 15; return vicino(val, N(r))
    E(g, liv, '$$%s$$' % righe('f(x, y) = ' + tex(e), r'P = %s, \qquad v = %s' % (punto(q), punto(w))), rx(r), prova)
for a in [(1, 'x**2 + y**2', (1, 2), (3, 4)), (1, 'x*y', (2, 3), (1, 0)), (1, '2*x - 5*y', (0, 1), (4, 3)), (1, 'x**2 - x*y', (1, -1), (1, 1)), (1, 'x**2*y', (1, 3), (0, -1)), (1, 'x + y**2', (3, 2), (-3, 4)),
          (2, 'exp(x)*cos(y)', (0, 0), (1, 1)), (2, 'x*exp(x*y)', (2, 0), (3, -4)), (2, 'log(x + y)', (1, 1), (1, 2)), (2, 'x**3 - 3*x*y', (1, 1), (5, 12)), (2, 'sqrt(x*y)', (1, 4), (4, 3)), (2, 'x/y', (2, 1), (1, -1)), (2, 'sin(x + 2*y)', (0, 'pi'), (2, 1)),
          (3, 'atan(x/y)', (1, 1), (1, -1)), (3, 'x**y', (1, 2), (3, 4)), (3, 'exp(x**2 - y**2)', (1, 1), (-1, 2)), (3, 'log(1 + x**2*y)', (1, 1), (8, 6))]: DD(*a)
g = gruppo(p, r'Determinare il versore della direzione di massima crescita della funzione nel punto $P$ e il valore massimo della derivata direzionale.')
def MC(liv, e, q):
    f = S(e); s = {x: S(q[0]), y: S(q[1])}; G = [sp.simplify(sp.diff(f, k).subs(s)) for k in (x, y)]; n = sp.sqrt(G[0] ** 2 + G[1] ** 2); w = [sp.radsimp(k / n) for k in G]; n = sp.simplify(n)
    def prova():
        F = fn(f, x, y); a, b = N(q[0]), N(q[1]); D = lambda th: mp.diff(lambda h: F(a + h * mp.cos(th), b + h * mp.sin(th)), 0); th0 = mp.atan2(N(w[1]), N(w[0])); M = D(th0)
        return vicino(M, N(n), 1e-6) and all(D(2 * mp.pi * k / 72) <= M + mp.mpf('1e-6') for k in range(72))
    E(g, liv, r'$$f(x, y) = %s, \qquad P = %s$$' % (tex(e), punto(q)), righe(r'v = ' + vet(*w), r'\max D_v f%s = %s' % (punto(q), rx(n))), prova)
for a in [(1, 'x**2 + y**2', (3, 4)), (1, 'x*y', (1, 2)), (1, '3*x + 4*y', (0, 0)), (2, 'x**2 - y**2', (2, 1)), (2, 'exp(x*y)', (1, 0)), (2, 'x**2*y + y', (1, 2)), (2, 'log(x) - y**2', (1, 1)), (3, 'x*sin(y)', (1, 'pi/3')), (3, 'x/(x + y)', (1, 1)), (3, 'atan(x*y)', (1, 1))]: MC(*a)

p = par('piano-tangente', 'Piano tangente al grafico', ['piano-tangente', 'differenziabilita'], scheda=4)
g = gruppo(p, r"Scrivere l'equazione del piano tangente al grafico della funzione nel punto corrispondente a $(x_0, y_0)$.")
def PT(liv, e, q):
    f = S(e); s = {x: S(q[0]), y: S(q[1])}; T = sp.expand(sp.simplify(f.subs(s)) + sum(sp.simplify(sp.diff(f, k).subs(s)) * (k - s[k]) for k in (x, y)))
    def prova():
        F, G = fn(f, x, y), fn(T, x, y); a, b = N(q[0]), N(q[1]); h = mp.mpf('1e-4')
        return vicino(F(a, b), G(a, b)) and all(abs(F(a + h * c, b + h * d) - G(a + h * c, b + h * d)) < 1e-6 for c, d in ((1, 0), (0, 1), (1, 1), (-1, 1), (-1, -1)))
    E(g, liv, r'$$f(x, y) = %s, \qquad (x_0, y_0) = %s$$' % (tex(e), punto(q)), 'z = ' + rx(sp.collect(T, (x, y))), prova)
for a in [(1, 'x**2 + y**2', (1, 1)), (1, 'x*y', (2, 3)), (1, 'x**2 - 3*x*y', (1, 1)), (1, '4 - x**2 - y**2', (1, 0)), (1, 'x**2*y', (1, 2)), (1, 'exp(x + y)', (0, 0)),
          (2, 'x*exp(y)', (2, 0)), (2, 'log(x**2 + y**2)', (1, 0)), (2, 'sqrt(x + y)', (1, 3)), (2, 'x/y', (1, 1)), (2, 'sin(x*y)', (0, 2)), (2, 'x**3 + y**3 - 3*x*y', (1, 2)), (2, 'y*cos(x)', (0, 1)), (2, 'x*log(y)', (1, 1)), (2, '1/(x + y)', (1, 1)),
          (3, 'atan(x*y)', (1, 1)), (3, 'sqrt(9 - x**2 - y**2)', (2, 1)), (3, 'x**y', (1, 3)), (3, 'exp(x*y)*cos(x - 1)', (1, 0)), (3, '(x - y)/(x + y)', (2, 1))]: PT(*a)
g = gruppo(p, "Determinare i punti del grafico in cui il piano tangente è orizzontale.")
def PO(liv, e):
    f = S(e); sol = sp.solve([sp.diff(f, x), sp.diff(f, y)], [x, y], dict=True); P = sorted([(d[x], d[y]) for d in sol if all(q.is_real for q in d.values())], key=lambda q: (float(q[0]), float(q[1])))
    def prova():
        F = fn(f, x, y); ok = len(P) > 0 and all(abs(parz(F, k, [N(q) for q in w])) < 1e-9 for w in P for k in (0, 1)); trov = set()
        gx, gy = fn(sp.diff(f, x), x, y), fn(sp.diff(f, y), x, y)
        for a in range(-7, 8):
            for b in range(-7, 8):
                try: r = mp.findroot(lambda c, d: (gx(c, d), gy(c, d)), (a * .5 + .03, b * .5 - .02), tol=1e-20)
                except Exception: continue
                trov.add((round(float(r[0]), 4) + 0.0, round(float(r[1]), 4) + 0.0))
        return ok and trov == {(round(float(a), 4) + 0.0, round(float(b), 4) + 0.0) for a, b in P}
    E(g, liv, '$$f(x, y) = %s$$' % tex(e), r',\ '.join(vet(a, b, sp.simplify(f.subs({x: a, y: b}))) for a, b in P), prova)
for a in [(1, 'x**2 + y**2 - 2*x + 4*y'), (1, 'x*y - x - y'), (2, 'x**2 + x*y + y**2 - 3*x'), (2, 'x**3 - 12*x + y**2'), (2, 'x**3 + y**3 - 6*x*y'), (3, 'x**4 - 2*x**2 + 2*y**2')]: PO(*a)

p = par('regola-della-catena', 'Regola della catena', ['regola-della-catena', 'teorema-del-differenziale-totale'], scheda=5)
g = gruppo(p, r'Calcolare la derivata $F\'(t)$ della funzione composta $F(t) = f\big( x(t), y(t) \big)$.')
def RC(liv, e, a, b):
    F = S(e).subs({x: S(a), y: S(b)}, simultaneous=True); d = sv(sp.diff(F, t)); f = S(e); cat = (sp.diff(f, x).subs({x: S(a), y: S(b)}) * sp.diff(S(a), t) + sp.diff(f, y).subs({x: S(a), y: S(b)}) * sp.diff(S(b), t))
    def prova(): h, k = fn(f, x, y), fn(d, t); A, B = fn(a, t), fn(b, t); return all(vicino(mp.diff(lambda s: h(A(s), B(s)), q), k(q), 1e-6) and vicino(fn(cat, t)(q), k(q), 1e-6) for q in (mp.mpf('.4'), mp.mpf('.9')))
    E(g, liv, '$$%s$$' % righe('f(x, y) = ' + tex(e), r'x(t) = %s, \qquad y(t) = %s' % (tex(a), tex(b))), "F'(t) = " + rx(d), prova)
for a in [(1, 'x**2 + y**2', 't', 't**2'), (1, 'x*y', 't**2', 't**3'), (1, 'x*y', 'cos(t)', 'sin(t)'), (1, 'x**2*y', 't', 'exp(t)'), (1, 'x - y**2', '3*t', '2*t'), (2, 'exp(x*y)', 't', '1/t**2'), (2, 'log(x + y)', 't**2', 'exp(t)'), (2, 'x*exp(y)', 'sin(t)', 't**2'),
          (2, 'x**2 - y**2', 'cosh(t)', 'sinh(t)'), (2, 'x/y', 't', '1 + t**2'), (2, 'sqrt(x**2 + y**2)', '3*t', 't**2'), (3, 'atan(y/x)', 'cos(t)', 'sin(t)'), (3, 'x**y', 't', 't'), (3, 'x*log(y)', 'exp(-t)', '1 + t**2')]: RC(*a)
g = gruppo(p, r'Sia $F(u, v) = f\big( x(u, v), y(u, v) \big)$. Calcolare le derivate parziali di $F$.')
def RP(liv, e, a, b):
    F = S(e).subs({x: S(a), y: S(b)}, simultaneous=True); ds = [sv(sp.diff(F, q)) for q in (u, v)]
    def prova(): H = fn(F, u, v); return all(vicino(parz(H, k, q), fn(ds[k], u, v)(*q)) for q in PROVE for k in (0, 1))
    E(g, liv, '$$%s$$' % righe('f(x, y) = ' + tex(e), r'x = %s, \qquad y = %s' % (tex(a), tex(b))), righe(*[r'\frac{\partial F}{\partial %s} = %s' % (q, rx(d)) for q, d in zip('uv', ds)]), prova)
for a in [(2, 'x*y', 'u + v', 'u - v'), (2, 'x**2 + y**2', 'u*cos(v)', 'u*sin(v)'), (2, 'exp(x + y)', 'u*v', 'u'), (2, 'x**2*y', 'u - v', 'u*v'), (3, 'log(x**2 + y**2)', 'u*cos(v)', 'u*sin(v)'), (3, 'x/y', 'u**2*v', 'u + v'), (3, 'x*exp(y)', 'u/v', 'u*v')]: RP(*a)

p = par('derivate-seconde', 'Derivate seconde e matrice hessiana', ['derivate-parziali-seconde', 'teorema-di-schwarz', 'matrice-hessiana'], scheda=6)
def mat(M): return r'\begin{pmatrix} %s \end{pmatrix}' % r' \\[6pt] '.join(' & '.join(rx(sv(q)) for q in M.row(i)) for i in range(M.rows))
g = gruppo(p, 'Scrivere la matrice hessiana della funzione.')
def HE(liv, e, q=None):
    f = S(e); H = sp.Matrix(2, 2, lambda i, j: sp.diff(f, (x, y)[i], (x, y)[j])).applyfunc(sp.simplify)
    if q: H = H.subs({x: S(q[0]), y: S(q[1])}).applyfunc(sp.simplify)
    def prova():
        F = fn(f, x, y); mp.mp.dps = 30; ok = True
        for w in ([[N(k) for k in q]] if q else PROVE):
            w = [mp.mpf(k) for k in w]; K = [[fn(H[i, j], x, y)(*w) for j in (0, 1)] for i in (0, 1)]
            ok = ok and vicino(mp.diff(F, w, (2, 0)), K[0][0], 1e-6) and vicino(mp.diff(F, w, (0, 2)), K[1][1], 1e-6) and vicino(mp.diff(F, w, (1, 1)), K[0][1], 1e-6) and vicino(K[0][1], K[1][0])
        mp.mp.dps = 15; return ok
    E(g, liv, '$$f(x, y) = %s%s$$' % (tex(e), r', \qquad P = ' + punto(q) if q else ''), ('H_f(x, y) = ' if not q else 'H_f%s = ' % punto(q)) + mat(H), prova)
for liv, L in [(1, ['x**2 + 3*x*y - y**2', 'x**3*y', 'x**2*y**2', 'x**3 + y**3 - 3*x*y', 'exp(x + 2*y)', 'x*sin(y)']), (2, ['x*exp(y) + y', 'x**2*log(y)', 'exp(x*y)', 'cos(x - y)', 'x/y', 'log(x + y)', 'y*exp(-x)']), (3, ['log(x**2 + y**2)', 'sqrt(x*y)', 'sin(x*y)'])]:
    for e in L: HE(liv, e)
g = gruppo(p, r'Calcolare la matrice hessiana della funzione nel punto $P$.')
for a in [(1, 'x**2*y - y**3', (1, 2)), (1, 'x**4 + x*y**2', (1, -1)), (2, 'x*exp(x*y)', (1, 0)), (2, 'exp(x)*sin(y)', (0, 'pi/2')), (2, 'exp(-x**2 - y**2)', (0, 0)), (2, 'x*log(x*y)', (1, 1)), (3, 'sqrt(1 + x**2 + y**2)', (0, 0)), (3, 'atan(x*y)', (1, 1)), (3, '(x - y)/(x + y)', (1, 1))]: HE(*a)

p = par('taylor', 'Polinomio di Taylor del secondo ordine', ['formula-di-taylor-secondo-ordine', 'matrice-hessiana'], scheda=7)
g = gruppo(p, r"Scrivere il polinomio di Taylor del secondo ordine della funzione con centro nel punto indicato.")
def TA(liv, e, q=(0, 0)):
    f = S(e); s = {x: S(q[0]), y: S(q[1])}; dx, dy = x - s[x], y - s[y]; c = lambda *k: sp.simplify((sp.diff(f, *k) if k else f).subs(s))
    X, Y = sp.symbols('X Y'); lam = lambda a, w: '(%s - %s)' % (a, w) if w > 0 else '(%s + %s)' % (a, -w) if w < 0 else a
    termini = [(c(), ''), (c(x), 'X'), (c(y), 'Y'), (c(x, x) / 2, 'X^{2}'), (c(x, y), 'XY'), (c(y, y) / 2, 'Y^{2}')]; pz = ''
    for k, m in termini:
        if k == 0: continue
        seg = '-' if k.could_extract_minus_sign() else '+'; a = abs(k); w = m.replace('X', lam('x', s[x])).replace('Y', lam('y', s[y])); num = '' if a == 1 and m else rx(a)
        pz += (' %s ' % seg if pz else '-' if seg == '-' else '') + num + w
    T = sum(k * eval(m.replace('^{2}', '**2').replace('XY', 'X*Y') or '1', {'X': dx, 'Y': dy}) for k, m in termini)
    def prova():
        F, G = fn(f, x, y), fn(T, x, y); mp.mp.dps = 40; a, b = N(q[0]), N(q[1]); ok = True
        for c_, d_ in ((1, 0), (0, 1), (1, 1), (1, -2), (-2, 1)):
            r = [abs(F(a + h * c_, b + h * d_) - G(a + h * c_, b + h * d_)) / h ** 2 for h in (mp.mpf('1e-3'), mp.mpf('1e-6'))]; ok = ok and r[1] < mp.mpf('1e-3') and r[1] <= r[0] + mp.mpf('1e-15')
        mp.mp.dps = 15; return ok
    E(g, liv, r'$$f(x, y) = %s, \qquad P_0 = %s$$' % (tex(e), punto(q)), 'T_2(x, y) = ' + (pz or '0'), prova)
for a in [(1, 'exp(x + y)'), (1, 'cos(x)*cos(y)'), (1, 'sin(x + y)'), (1, '1/(1 - x - y)'), (1, 'x*exp(y)'), (2, 'log(1 + x + 2*y)'), (2, 'exp(x)*cos(y)'), (2, 'sqrt(1 + x + y)'), (2, 'exp(x)*log(1 + y)'), (2, 'x**2*y + x*y', (1, 1)), (2, 'x*y**2', (1, 2)), (2, 'log(x*y)', (1, 1)), (2, 'exp(x*y)', (1, 0)),
          (3, 'x/y', (1, 1)), (3, 'x**y', (1, 1)), (3, 'atan(x + y**2)'), (3, 'sin(x*y)', (1, 'pi')), (3, 'sqrt(x**2 + y**2)', (3, 4)), (3, '1/(x + y)', (1, 0))]: TA(*a)

p = par('differenziabilita', "Differenziabilità nell'origine", ['differenziabilita', 'differenziabile-implica-continua', 'teorema-del-differenziale-totale'], scheda=2)
g = gruppo(p, r"La funzione è prolungata ponendo $f(0, 0) = 0$. Stabilire se nell'origine è continua, se esistono le derivate parziali e se è differenziabile.")
def DZ(liv, e, cont, der, diff):
    f = S(e); F = fn(f, x, y)
    def prova():
        mp.mp.dps = 30; dirs = [2 * mp.pi * k / 36 + mp.mpf('.01') for k in range(36)]; h1, h2 = mp.mpf('1e-5'), mp.mpf('1e-10')
        def sup(G, h): return max(abs(G(a, b)) for a, b in [(h * mp.cos(q), h * mp.sin(q)) for q in dirs] + [(h, s * h ** 2) for s in (-1, 1)] + [(s * h ** 2, h) for s in (-1, 1)] + [(h, h), (h, -h)])
        c = sup(F, h2) < mp.mpf('.01') and sup(F, h2) < sup(F, h1)
        def q(G):   # rapporto incrementale lungo un asse, da destra e da sinistra
            v_ = [G(s * h) / (s * h) for h in (h1, h2) for s in (1, -1)]; return v_[2] if max(v_) - min(v_) < mp.mpf('1e-3') else None
        fx, fy = q(lambda h: F(h, mp.mpf(0))), q(lambda h: F(mp.mpf(0), h)); d = fx is not None and fy is not None; D = False
        if d: fx, fy = mp.nint(fx), mp.nint(fy); R = lambda a, b: (F(a, b) - fx * a - fy * b) / mp.sqrt(a * a + b * b); D = sup(R, h2) < mp.mpf('.01')
        mp.mp.dps = 15; return (c, d, D) == (cont, der, diff)
    if diff: r = r'\text{Continua, derivabile e differenziabile}'
    else: r = r'\text{%s, %s, non differenziabile}' % ('Continua' if cont else 'Non continua', 'derivabile' if der else 'priva di almeno una derivata parziale')
    E(g, liv, '$$f(x, y) = %s$$' % tex(e), r, prova)
T, V = True, False
for a in [(1, 'x*y/(x**2 + y**2)', V, T, V), (1, 'x**2*y**2/(x**2 + y**2)', T, T, T), (1, 'x**4/(x**2 + y**2)', T, T, T), (2, 'x**2*y/(x**2 + y**2)', T, T, V), (2, 'x*y/sqrt(x**2 + y**2)', T, T, V), (2, 'x**3/(x**2 + y**2)', T, T, V), (2, 'x**3*y/(x**2 + y**2)', T, T, T), (2, 'x**2/sqrt(x**2 + y**2)', T, V, V),
          (2, 'x**2*y/(x**4 + y**2)', V, T, V), (2, 'x*y**3/(x**2 + y**2)', T, T, T), (3, '(x**2 + y**2)*sin(1/(x**2 + y**2))', T, T, T), (3, 'x**3*y/(x**4 + y**2)', T, T, V), (3, 'sin(x**2*y)/(x**2 + y**2)', T, T, V), (3, '(1 - cos(x*y))/(x**2 + y**2)', T, T, T), (3, '(x**3 - y**3)/(x**2 + y**2)', T, T, V)]: DZ(*a)
