# Eserciziario: Analisi 2 · Curve e integrali di linea.
from attrezzi2 import *
MATERIA, ARGOMENTO = 'analisi-2', 'curve-e-integrali-di-linea'
PARAGRAFI = nuova_banca()
P2 = '2*pi'
def cur(c): return r'\gamma(t) = \left( %s \right)' % r',\ '.join(tex(q) for q in c)
def iv(a, b): return r't \in \left[ %s, %s \right]' % (rx(S(a)), rx(S(b)))
def cc(c, a, b): return cur(c) + r', \quad ' + iv(a, b)
def der(f, q, h=1e-5): return (f(q + h) - f(q - h)) / (2 * h)
def fl(q): return float(sp.N(S(q)))
def semp(e): return sp.simplify(sp.powdenest(sp.simplify(sp.trigsimp(sp.expand_trig(e) if False else e)), force=True))
def vel(c):   # modulo del vettore tangente, semplificato sull'intervallo (t > 0 dove serve)
    q = sp.factor(sp.simplify(sum(sp.diff(S(k), t) ** 2 for k in c))); return sp.simplify(sp.sqrt(q))
g_ = lambda c, fun: fun

p = par('vettore-tangente', 'Vettore tangente e curve regolari', ['curva-parametrica', 'curva-regolare', 'vettore-tangente'], scheda=1)
g = gruppo(p, r'Calcolare il vettore tangente $\gamma\'(t)$ e il suo modulo $\|\gamma\'(t)\|$.')
def VT(liv, *c):
    d = [sp.simplify(sp.diff(S(k), t)) for k in c]; m = vel(c)
    def prova(): return all(all(ok(der(mat_(k, t), q), q2.subs(t, q), 1e-5) for k, q2 in zip(c, d)) and ok(sum(der(mat_(k, t), q) ** 2 for k in c) ** .5, m.subs(t, q), 1e-5) for q in (.4, 1.3))
    E(g, liv, '$$%s$$' % cur(c), righe(r"\gamma'(t) = " + vet(*d), r"\|\gamma'(t)\| = " + (r'3\,|\sin t\cos t|' if c[0] == 'cos(t)**3' else rx(m))), prova)
for a in [(1, 't', 't**2'), (1, '3*t', '4*t + 1'), (1, '2*cos(t)', '2*sin(t)'), (1, 't**2', 't**3'), (1, 'exp(t)', 't'), (1, 't', 'log(t)'), (2, 't - sin(t)', '1 - cos(t)'), (2, 'exp(t)*cos(t)', 'exp(t)*sin(t)'), (2, 'cos(t)', 'sin(t)', '2*t'), (2, 't', 't**2', 't**3'), (2, '3*cos(t)', '2*sin(t)'), (2, 't*cos(t)', 't*sin(t)'), (3, 'cos(t)**3', 'sin(t)**3'), (3, 'exp(t)', 'exp(-t)', 'sqrt(2)*t'), (3, 'cos(t) + t*sin(t)', 'sin(t) - t*cos(t)')]:
    VT(*a)
g = gruppo(p, r"Determinare i valori di $t$ in cui la curva non è regolare, cioè i valori in cui $\gamma\'(t) = (0, 0)$.")
def NR(liv, c, sol, a=-3, b=3, ris=None):
    def prova():
        F = [mat_(sp.diff(S(k), t), t) for k in c]; tr = [q for q in [a + (b - a) * i / 60000 for i in range(60001)] if sum(f(q) ** 2 for f in F) < 1e-8]; gr = []
        for q in tr:
            if not gr or q - gr[-1] > .01: gr.append(q)
        return len(gr) == len(sol) and all(abs(q - fl(s)) < 5e-2 for q, s in zip(gr, sorted(sol, key=fl)))
    E(g, liv, '$$%s$$' % cur(c), ris or (r'\text{La curva è regolare per ogni } t \in \mathbb{R}' if not sol else r' \ \text{ oppure } \ '.join('t = ' + rx(S(q)) for q in sol)), prova)
for a in [(1, ('t**2', 't**3'), [0]), (1, ('t', 't**2 - 1'), []), (2, ('t**3 - 3*t', 't**2 - 2*t'), [1]), (2, ('t**2 - 4*t', 't**3 - 12*t'), [2]), (2, ('exp(t) - t', 't**2'), [0]), (3, ('t**3 - 3*t', 't**4 - 2*t**2'), [-1, 1]), (3, ('cos(t)', 'sin(t)**2'), [0], -1.5, 1.5, r't = k\pi, \qquad k \in \mathbb{Z}')]: NR(*a)

p = par('retta-tangente', 'Retta tangente a una curva', ['vettore-tangente', 'curva-regolare'], scheda=2)
g = gruppo(p, r"Scrivere le equazioni parametriche della retta tangente alla curva nel punto corrispondente a $t_0$ ($s \in \mathbb{R}$ è il parametro della retta).")
def RT(liv, c, t0):
    P = [sp.simplify(S(k).subs(t, S(t0))) for k in c]; d = [sp.simplify(sp.diff(S(k), t).subs(t, S(t0))) for k in c]
    def comp(a, b):
        if b == 0: return rx(a)
        q = 's' if abs(b) == 1 else rx(abs(b)) + 's'; return (rx(a) + (' - ' if b < 0 else ' + ') if a != 0 else '-' if b < 0 else '') + q
    E(g, liv, r'$$%s, \qquad t_0 = %s$$' % (cur(c), rx(S(t0))), r'r(s) = \left( %s \right)' % r',\ '.join(comp(a, b) for a, b in zip(P, d)), lambda: all(ok(der(mat_(k, t), fl(t0)), b, 1e-5) and ok(mat_(k, t)(fl(t0)), a, 1e-9) for k, a, b in zip(c, P, d)))
for a in [(1, ('t', 't**2'), 1), (1, ('t**2', 't**3'), 1), (1, ('cos(t)', 'sin(t)'), 'pi/2'), (1, ('exp(t)', 't'), 0), (1, ('2*t + 1', '3 - t**2'), 2), (2, ('t', 't**2', 't**3'), 1), (2, ('cos(t)', 'sin(t)', 't'), 'pi'), (2, ('log(t)', 't**2 + 1'), 1), (2, ('t - sin(t)', '1 - cos(t)'), 'pi/2'), (2, ('3*cos(t)', '2*sin(t)'), 'pi/4'), (3, ('exp(t)*cos(t)', 'exp(t)*sin(t)'), 0), (3, ('atan(t)', 'log(1 + t**2)', 't'), 1), (3, ('cos(t)**3', 'sin(t)**3'), 'pi/4')]: RT(*a)

p = par('lunghezza', 'Lunghezza di una curva', ['lunghezza-di-una-curva', 'formula-della-lunghezza'], scheda=3)
def LU(liv, c, a, b, m=None, testo=None):
    q = S(m) if m else vel(c); L = sp.simplify(sp.integrate(q, (t, S(a), S(b)))); f = [mat_(k, t) for k in c]
    def prova():   # lunghezza delle poligonali inscritte, estrapolata
        import math
        def pol(n): A, B = fl(a), fl(b); w = [[h(A + (B - A) * i / n) for h in f] for i in range(n + 1)]; return sum(math.dist(p_, q_) for p_, q_ in zip(w, w[1:]))
        l1, l2 = pol(2000), pol(4000); return ok((4 * l2 - l1) / 3, L, 1e-6)
    E(g, liv, '$$%s$$' % (testo or cc(c, a, b)), 'L = ' + rx(L), prova)
g = gruppo(p, 'Calcolare la lunghezza della curva.')
for a in [(1, ('3*t', '4*t'), 0, 2), (1, ('2*cos(t)', '2*sin(t)'), 0, 'pi'), (1, ('cos(t)', 'sin(t)', 't'), 0, P2), (1, ('1 + 2*t', '3 - t', '2*t'), 0, 1), (1, ('t**2', 't**3'), 0, 1, 't*sqrt(4 + 9*t**2)'), (2, ('t', '2*t**(3/2)/3'), 0, 3, 'sqrt(1 + t)'), (2, ('exp(t)*cos(t)', 'exp(t)*sin(t)'), 0, 1, 'sqrt(2)*exp(t)'), (2, ('t - sin(t)', '1 - cos(t)'), 0, P2, '2*sin(t/2)'), (2, ('3*cos(t)', '3*sin(t)', '4*t'), 0, 'pi'), (2, ('t**2', '2*t', 'log(t)'), 1, 'E', '2*t + 1/t'),
          (2, ('cos(t)**3', 'sin(t)**3'), 0, 'pi/2', '3*sin(t)*cos(t)'), (2, ('6*t', '3*t**2', 't**3'), 0, 1, '3*(t**2 + 2)'), (3, ('cos(t) + t*sin(t)', 'sin(t) - t*cos(t)'), 0, 'pi', 't'), (3, ('exp(t)', 'exp(-t)', 'sqrt(2)*t'), 0, 1, 'exp(t) + exp(-t)'), (3, ('t', 't**2/2'), 0, 1, 'sqrt(1 + t**2)'), (3, ('exp(-t)*cos(t)', 'exp(-t)*sin(t)', 'exp(-t)'), 0, 'log(2)', 'sqrt(3)*exp(-t)')]: LU(*a)
g = gruppo(p, 'Calcolare la lunghezza del grafico della funzione.')
def LG(liv, f, a, b, m): LU(liv, ('t', f.replace('x', 't') if 'exp' not in f else f.replace('exp', 'EXP').replace('x', 't').replace('EXP', 'exp')), a, b, m, r'y = %s, \qquad x \in \left[ %s, %s \right]' % (tex(f), rx(S(a)), rx(S(b))))
for a in [(1, '2*x + 1', 0, 3, 'sqrt(5)'), (2, 'cosh(x)', 0, 1, 'cosh(t)'), (2, '2*(x - 1)**(3/2)/3', 1, 4, 'sqrt(t)'), (2, 'x**2/2 - log(x)/4', 1, 2, 't + 1/(4*t)'), (3, 'log(cos(x))', 0, 'pi/4', '1/cos(t)'), (3, 'x**3/6 + 1/(2*x)', 1, 3, 't**2/2 + 1/(2*t**2)'), (3, '(exp(2*x) + exp(-2*x))/4', 0, 1, '(exp(2*t) + exp(-2*t))/2')]: LG(*a)

p = par('integrali-prima-specie', 'Integrali di linea di prima specie', ['integrale-prima-specie', 'ascissa-curvilinea'], scheda=4)
g = gruppo(p, r'Calcolare l\'integrale di linea $\displaystyle\int_\gamma f\,ds$.')
def PS(liv, e, c, a, b, m=None):
    vs = (x, y, z)[:len(c)]; q = S(m) if m else vel(c); h = sp.simplify(S(e).subs(dict(zip(vs, map(S, c))), simultaneous=True) * q); I = sp.simplify(sp.integrate(sp.expand(h) if not h.has(sp.sqrt(t)) else h, (t, S(a), S(b)))); f = mat_(e, *vs); k = [mat_(w, t) for w in c]
    E(g, liv, '$$%s$$' % righe('f(%s) = %s' % (', '.join(map(str, vs)), tex(e)), cc(c, a, b)), rx(I), lambda: ok(quad1(lambda s: f(*[w(s) for w in k]) * sum(der(w, s) ** 2 for w in k) ** .5, a, b), I, 1e-4))
for a in [(1, 'x + y', ('t', '2*t'), 0, 1), (1, 'x*y', ('3*t', '4*t'), 0, 1), (1, 'x', ('cos(t)', 'sin(t)'), 0, 'pi/2'), (1, 'x**2 + y**2', ('2*cos(t)', '2*sin(t)'), 0, P2), (1, 'z', ('cos(t)', 'sin(t)', 't'), 0, P2), (1, 'y', ('cos(t)', 'sin(t)'), 0, 'pi'), (2, 'x', ('t', 't**2'), 0, 1, 'sqrt(1 + 4*t**2)'), (2, 'x*y', ('cos(t)', 'sin(t)'), 0, 'pi/2'), (2, 'sqrt(y)', ('t', 't**2'), 0, 2, 'sqrt(1 + 4*t**2)'), (2, 'x**2*y', ('2*cos(t)', '2*sin(t)'), 0, 'pi'), (2, 'x*y*z', ('t', '2*t', '2*t'), 0, 1),
          (2, 'x**2 + y**2 + z**2', ('cos(t)', 'sin(t)', 't'), 0, 'pi'), (2, 'y', ('t - sin(t)', '1 - cos(t)'), 0, P2, '2*sin(t/2)'), (2, 'x', ('exp(t)*cos(t)', 'exp(t)*sin(t)'), 0, 'pi', 'sqrt(2)*exp(t)'), (3, 'sqrt(x**2 + y**2)', ('exp(t)*cos(t)', 'exp(t)*sin(t)'), 0, 1, 'sqrt(2)*exp(t)'), (3, 'x*y', ('2*cos(t)', 'sin(t)'), 0, 'pi/2', 'sqrt(1 + 3*sin(t)**2)'), (3, 'sqrt(x**2 + y**2)', ('cos(t) + t*sin(t)', 'sin(t) - t*cos(t)'), 0, 1, 't'), (3, 'x*z', ('t', 't**2/2', 'sqrt(2)*t'), 0, 1, 'sqrt(3 + t**2)')]: PS(*a)

p = par('massa-e-baricentro', 'Massa e baricentro di un filo', ['massa-e-baricentro', 'integrale-prima-specie'], scheda=5)
g = gruppo(p, r'Calcolare la massa del filo che ha la forma della curva $\gamma$ e densità lineare $\delta$.')
def PSm(liv, e, c, a, b, m=None):
    vs = (x, y, z)[:len(c)]; q = S(m) if m else vel(c); I = sp.simplify(sp.integrate(sp.expand(sp.simplify(S(e).subs(dict(zip(vs, map(S, c))), simultaneous=True) * q)), (t, S(a), S(b)))); f = mat_(e, *vs); k = [mat_(w, t) for w in c]
    E(g, liv, '$$%s$$' % righe(r'\delta(%s) = %s' % (', '.join(map(str, vs)), tex(e)), cc(c, a, b)), 'M = ' + rx(I), lambda: ok(quad1(lambda s: f(*[w(s) for w in k]) * sum(der(w, s) ** 2 for w in k) ** .5, a, b), I, 1e-4))
for a in [(1, '1 + x', ('t', '2*t'), 0, 2), (1, '3*y', ('2*cos(t)', '2*sin(t)'), 0, 'pi'), (2, 'x + 2', ('cos(t)', 'sin(t)'), 0, P2), (2, 'z', ('3*cos(t)', '3*sin(t)', '4*t'), 0, P2), (2, 'x**2', ('cos(t)', 'sin(t)'), 0, 'pi'), (3, 'x', ('t', 'log(t)'), 1, 2, 'sqrt(1 + 1/t**2)')]: PSm(*a)
g = gruppo(p, r'Determinare il baricentro del filo omogeneo che ha la forma della curva $\gamma$.')
def BA(liv, c, a, b, m=None):
    q = S(m) if m else vel(c); L = sp.integrate(q, (t, S(a), S(b))); G = [sp.simplify(sp.integrate(sp.expand(S(w) * q), (t, S(a), S(b))) / L) for w in c]; k = [mat_(w, t) for w in c]; sp_ = lambda s: sum(der(w, s) ** 2 for w in k) ** .5
    E(g, liv, '$$%s$$' % cc(c, a, b), 'G = ' + vet(*G), lambda: all(ok(quad1(lambda s: w(s) * sp_(s), a, b) / quad1(sp_, a, b), r, 1e-5) for w, r in zip(k, G)))
for a in [(1, ('2*t', '4 - t'), 0, 2), (1, ('cos(t)', 'sin(t)'), 0, 'pi'), (1, ('3*cos(t)', '3*sin(t)'), 0, 'pi/2'), (2, ('cos(t)', 'sin(t)', 't'), 0, 'pi'), (2, ('2*cos(t)', '2*sin(t)'), 0, '2*pi/3'), (2, ('cos(t)', 'sin(t)', '2*t'), 0, P2), (3, ('t - sin(t)', '1 - cos(t)'), 0, P2, '2*sin(t/2)'), (3, ('cos(t)**3', 'sin(t)**3'), 0, 'pi/2', '3*sin(t)*cos(t)')]: BA(*a)

p = par('lavoro', 'Lavoro di un campo lungo una curva', ['integrale-seconda-specie', 'campo-vettoriale', 'forma-differenziale'], scheda=6)
def lavoro(F, c, a, b):
    vs = (x, y, z)[:len(c)]; s = dict(zip(vs, map(S, c))); I = sp.simplify(sp.integrate(sp.expand(sp.simplify(sum(S(k).subs(s, simultaneous=True) * sp.diff(S(w), t) for k, w in zip(F, c)))), (t, S(a), S(b)))); f = [mat_(k, *vs) for k in F]; k = [mat_(w, t) for w in c]
    return I, lambda: quad1(lambda s_: sum(h(*[w(s_) for w in k]) * der(w, s_) for h, w in zip(f, k)), a, b)
campo = lambda F: r'F(%s) = \left( %s \right)' % (', '.join('xyz'[:len(F)]), r',\ '.join(tex(q) for q in F))
g = gruppo(p, r'Calcolare il lavoro del campo $F$ lungo la curva $\gamma$, nel verso delle $t$ crescenti.')
def LA(liv, F, c, a, b): I, n = lavoro(F, c, a, b); E(g, liv, '$$%s$$' % righe(campo(F), cc(c, a, b)), rx(I), lambda: ok(n(), I, 1e-5))
for a in [(1, ('x', 'y'), ('t', '2*t'), 0, 1), (1, ('y', 'x'), ('t', 't**2'), 0, 2), (1, ('-y', 'x'), ('cos(t)', 'sin(t)'), 0, P2), (1, ('x*y', 'x + y'), ('t', 't'), 0, 1), (1, ('x**2', 'y'), ('t', '1 - t'), 0, 1), (2, ('x*y', 'y**2'), ('t', 't**2'), 0, 1), (2, ('x - y', 'x + y'), ('2*cos(t)', '2*sin(t)'), 0, 'pi'), (2, ('y**2', 'x**2'), ('cos(t)', 'sin(t)'), 0, 'pi/2'), (2, ('y', 'z', 'x'), ('t', 't**2', 't**3'), 0, 1), (2, ('-y', 'x', 'z'), ('cos(t)', 'sin(t)', 't'), 0, P2), (2, ('exp(x)', 'x*y'), ('t', 't**2'), 0, 1), (2, ('2*x*y', 'x**2'), ('t**2', 't**3'), 0, 1),
          (3, ('y*exp(x)', 'exp(x)'), ('t', 'sin(t)'), 0, 'pi'), (3, ('x**2 - y', 'x + y**2'), ('3*cos(t)', '2*sin(t)'), 0, P2), (3, ('z', 'x', 'y'), ('cos(t)', 'sin(t)', 't'), 0, P2), (3, ('x*z', 'y*z', 'x**2 + y**2'), ('t*cos(t)', 't*sin(t)', 't'), 0, 'pi')]: LA(*a)

p = par('curve-a-tratti', 'Integrali su curve regolari a tratti', ['curva-regolare-a-tratti', 'orientazione', 'curva-semplice-chiusa'], scheda=7)
seg = lambda A, B: tuple('%s + (%s)*t' % (S(a), S(b) - S(a)) for a, b in zip(A, B))
g = gruppo(p, r'Calcolare il lavoro del campo $F$ lungo la poligonale che unisce nell\'ordine i punti assegnati.')
def SP(liv, F, *V):
    r = [lavoro(F, seg(A, B), 0, 1) for A, B in zip(V, V[1:])]; I = sp.simplify(sum(q[0] for q in r))
    E(g, liv, '$$%s$$' % righe(campo(F), r' \to '.join(punto(q) for q in V)), rx(I), lambda: ok(sum(q[1]() for q in r), I, 1e-5))
for a in [(1, ('x', 'y'), (0, 0), (1, 0), (1, 2)), (1, ('y', '-x'), (0, 0), (2, 0), (2, 1)), (1, ('x + y', 'x'), (0, 0), (0, 1), (1, 1)), (2, ('x*y', 'x**2'), (0, 0), (1, 0), (1, 1), (0, 0)), (2, ('-y', 'x'), (0, 0), (3, 0), (3, 2), (0, 2), (0, 0)), (2, ('y**2', 'x'), (0, 0), (2, 0), (0, 2), (0, 0)), (2, ('x**2 + y', 'x - y**2'), (0, 0), (1, 1), (2, 0)), (3, ('x*y', 'y*z', 'x*z'), (0, 0, 0), (1, 0, 0), (1, 1, 0), (1, 1, 1)), (3, ('x*exp(y)', 'x**2'), (0, 0), (1, 0), (1, 1), (0, 1))]: SP(*a)
g = gruppo(p, r'Calcolare l\'integrale di linea di prima specie della funzione $f$ sulla poligonale che unisce nell\'ordine i punti assegnati.')
def SQ(liv, e, *V):
    f = mat_(e, x, y); I, num = 0, []
    for A, B in zip(V, V[1:]): c = seg(A, B); m = sp.sqrt(sum((S(q) - S(p_)) ** 2 for p_, q in zip(A, B))); I += sp.integrate(sp.expand(S(e).subs({x: S(c[0]), y: S(c[1])}, simultaneous=True) * m), (t, 0, 1)); num.append((mat_(c[0], t), mat_(c[1], t), float(m)))
    I = sp.simplify(I); E(g, liv, '$$%s$$' % righe('f(x, y) = ' + tex(e), r' \to '.join(punto(q) for q in V)), rx(I), lambda: ok(sum(quad1(lambda s: f(a(s), b(s)) * m, 0, 1) for a, b, m in num), I))
for a in [(1, 'x + y', (0, 0), (1, 0), (1, 1)), (1, 'x*y', (0, 0), (2, 0), (2, 3)), (2, 'x**2 + y**2', (0, 0), (1, 0), (1, 1), (0, 1), (0, 0)), (2, 'x + y', (0, 0), (1, 0), (0, 1), (0, 0)), (2, 'x*y', (0, 0), (3, 0), (0, 4), (0, 0)), (3, 'x**2', (-1, 0), (0, 1), (1, 0), (-1, 0)), (3, 'exp(x + y)', (0, 0), (1, 0), (1, 1))]: SQ(*a)
