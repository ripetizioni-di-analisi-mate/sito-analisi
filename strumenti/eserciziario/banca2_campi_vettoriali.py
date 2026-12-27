# Eserciziario: Analisi 2 · Campi vettoriali e teorema di Green.
from attrezzi2 import *
from banca2_curve_e_integrali_di_linea import lavoro, campo, cc, seg, der, fl
MATERIA, ARGOMENTO = 'analisi-2', 'campi-vettoriali'
PARAGRAFI = nuova_banca()
P2 = '2*pi'
def irrot(F):
    vs = (x, y, z)[:len(F)]; f = [S(q) for q in F]; return all(sp.simplify(sp.diff(f[i], vs[j]) - sp.diff(f[j], vs[i])) == 0 for i in range(len(f)) for j in range(i))
def grad_ok(U, F):
    vs = (x, y, z)[:len(F)]; G = fn(U, *vs); pr = PROVE if len(F) == 2 else PROVE3; return all(vicino(parz(G, k, q), fn(F[k], *vs)(*q), 1e-7) for q in pr for k in range(len(F)))
p = par('campi-irrotazionali', 'Campi irrotazionali', ['campo-vettoriale', 'campo-irrotazionale', 'conservativo-implica-irrotazionale'], scheda=1)
g = gruppo(p, r'Stabilire se il campo è irrotazionale.')
def IR(liv, *F):
    r = irrot(F); vs = (x, y, z)[:len(F)]
    def prova(): return all(vicino(parz(fn(F[i], *vs), j, q), parz(fn(F[j], *vs), i, q), 1e-7) for q in (PROVE if len(F) == 2 else PROVE3) for i in range(len(F)) for j in range(i)) == r
    E(g, liv, '$$%s$$' % campo(F), r'\text{%s}' % ('Irrotazionale' if r else 'Non irrotazionale'), prova)
for a in [(1, '2*x + y', 'x - 3'), (1, 'y', '-x'), (1, 'x*y', 'x**2'), (1, 'y**2', '2*x*y'), (1, 'x**2', 'y**3'), (2, 'exp(y)', 'x*exp(y)'), (2, 'cos(y)', 'x*sin(y)'), (2, 'y*exp(x*y)', 'x*exp(x*y)'), (2, 'log(y)', 'x/y'), (2, 'y', 'x', 'z'), (2, 'y*z', 'x*z', 'x*y'), (2, 'y', 'z', 'x'), (3, '-y/(x**2 + y**2)', 'x/(x**2 + y**2)'), (3, 'x/(x**2 + y**2)', '-y/(x**2 + y**2)'), (3, '2*x*z', 'z', 'x**2 + y')]: IR(*a)
g = gruppo(p, r'Determinare i valori dei parametri reali per i quali il campo è irrotazionale in tutto il suo dominio.')
def PA(liv, F_t, F, sol, ris):
    a_, b_ = sp.symbols('a b'); f = [sp.sympify(q, locals={**LOC, 'a': a_, 'b': b_}) for q in F]
    def prova():
        vs = (x, y, z)[:len(F)]; eqs = []
        for i in range(len(f)):
            for j in range(i): eqs += [sp.expand(sp.diff(f[i], vs[j]) - sp.diff(f[j], vs[i])).subs(dict(zip(vs, q))) for q in ((1, 2, 3), (2, 5, 7), (-3, 1, 4))]
        s = sp.solve([q for q in eqs if q != 0], [q for q in (a_, b_) if any(k.has(q) for k in f)], dict=True); return len(s) == 1 and {str(k): v for k, v in s[0].items()} == {k: S(v) for k, v in sol.items()}
    E(g, liv, '$$F = %s$$' % F_t, ris, prova)
for a in [(1, r'\left( ax + 3y,\ bx - y \right)', ('a*x + 3*y', 'b*x - y'), dict(b=3), r'b = 3, \qquad a \in \mathbb{R}'), (1, r'\left( axy,\ x^{2} \right)', ('a*x*y', 'x**2'), dict(a=2), 'a = 2'), (2, r'\left( ay^{2} + x,\ 6xy \right)', ('a*y**2 + x', '6*x*y'), dict(a=3), 'a = 3'), (2, r'\left( y\,e^{x},\ a\,e^{x} + y \right)', ('y*exp(x)', 'a*exp(x) + y'), dict(a=1), 'a = 1'), (2, r'\left( ax^{2}y,\ x^{3} + by \right)', ('a*x**2*y', 'x**3 + b*y'), dict(a=3), r'a = 3, \qquad b \in \mathbb{R}'), (3, r'\left( ayz,\ 2xz,\ bxy \right)', ('a*y*z', '2*x*z', 'b*x*y'), dict(a=2, b=2), r'a = 2, \qquad b = 2'), (3, r'\left( 2x + ay,\ 3x + bz,\ 4y - z \right)', ('2*x + a*y', '3*x + b*z', '4*y - z'), dict(a=3, b=4), r'a = 3, \qquad b = 4')]: PA(*a)

p = par('potenziale', 'Campi conservativi e potenziale', ['campo-conservativo', 'caratterizzazione-conservativi', 'irrotazionale-su-semplicemente-connesso', 'potenziale-per-integrazione-successiva'], scheda=1)
def PO(liv, U):
    vs = (x, y, z) if S(U).has(z) else (x, y); F = [sp.sstr(sp.expand(sp.diff(S(U), q))) if not S(U).has(sp.log, sp.sqrt(x)) else sp.sstr(sp.simplify(sp.diff(S(U), q))) for q in vs]; ft = r'F(%s) = \left( %s \right)' % (', '.join(map(str, vs)), r',\ '.join(rx(sp.diff(S(U), q)) for q in vs))
    E(g, liv, '$$%s$$' % ft, 'U(%s) = %s + c' % (', '.join(map(str, vs)), tex(U)), lambda: grad_ok(U, [sp.diff(S(U), q) for q in vs]))
g = gruppo(p, r'Il campo è conservativo. Determinare un potenziale $U$, a meno della costante additiva $c$.')
for a in [(1, 'x**2 + 3*x*y'), (1, 'x**2*y - y**2'), (1, 'x*y + 2*x - y'), (1, 'x**3 + y**3'), (1, 'x*exp(y)'), (1, 'x*y**2 + x'), (2, 'exp(x*y)'), (2, 'x**2*exp(y) + y'), (2, 'sin(x)*cos(y)'), (2, 'x*sin(y) + y**2'), (2, 'log(x**2 + y**2 + 1)'), (2, 'x**2*y**3 - x*y'), (2, 'x*log(y) + x**2'), (2, 'sqrt(x**2 + y**2 + 1)'), (2, 'x/y + y**2'), (3, 'atan(x*y)'), (3, 'x*exp(x + y)'), (3, 'y*cos(x**2)'), (3, 'log(1 + x*y)')]: PO(*a)
g = gruppo(p, r'Il campo di $\mathbb{R}^{3}$ è conservativo. Determinare un potenziale $U$, a meno della costante additiva $c$.')
for a in [(1, 'x*y*z'), (1, 'x**2 + y**2 + z**2'), (2, 'x*y + y*z'), (2, 'x*exp(y*z)'), (2, 'x**2*y + z**3'), (2, 'z*sin(x) + y'), (3, 'x*y**2*z**3 - z'), (3, 'exp(x)*cos(y) + y*z')]: PO(*a)

p = par('lavoro-con-il-potenziale', 'Lavoro di un campo conservativo', ['lavoro-campo-conservativo', 'campo-conservativo'], scheda=2)
def LC(liv, U, c=None, a=0, b=1, A=None, B=None):
    vs = (x, y, z) if S(U).has(z) else (x, y); F = [sp.diff(S(U), q) for q in vs]; F_t = r'F = \left( %s \right)' % r',\ '.join(rx(q) for q in F); ev = lambda P: S(U).subs(dict(zip(vs, map(S, P))), simultaneous=True)
    if c: A = [S(k).subs(t, S(a)) for k in c]; B = [S(k).subs(t, S(b)) for k in c]; r = cc(c, a, b); num = lambda: quad1(lambda s: sum(mat_(f, *vs)(*[mat_(w, t)(s) for w in c]) * der(mat_(w, t), s) for f, w in zip(F, c)), a, b, 6)
    else:
        r = r'A = %s, \qquad B = %s' % (punto(A), punto(B)); C = seg(A, B); num = lambda: quad1(lambda s: sum(mat_(f, *vs)(*[mat_(w, t)(s) for w in C]) * der(mat_(w, t), s) for f, w in zip(F, C)), 0, 1, 6)
    v = sp.simplify(ev(B) - ev(A)); E(g, liv, '$$%s$$' % righe(F_t, r), rx(v), lambda: ok(num(), v, 1e-5))
g = gruppo(p, r'Il campo è conservativo. Calcolare il lavoro lungo una curva regolare a tratti qualsiasi che va da $A$ a $B$.')
for a in [(1, 'x**2 + y**2', (0, 0), (1, 2)), (1, 'x*y', (1, 1), (3, 2)), (1, 'x**2*y', (0, 1), (2, 3)), (1, '3*x - 2*y', (1, 0), (4, 5)), (2, 'x*exp(y)', (1, 0), (2, 1)), (2, 'exp(x*y)', (0, 3), (1, 2)), (2, 'x*sin(y)', (1, 0), (2, 'pi/2')), (2, 'x*y*z', (0, 0, 0), (1, 2, 3)), (2, 'x**2 + y*z', (1, 0, 1), (2, 1, 3)), (3, 'log(x**2 + y**2 + 1)', (0, 0), (1, 1)), (3, 'atan(x*y)', (0, 1), (1, 1))]: LC(a[0], a[1], A=a[2], B=a[3])
g = gruppo(p, r'Il campo è conservativo. Calcolare il lavoro lungo la curva $\gamma$ usando un potenziale.')
for a in [(1, 'x**2 + y', ('t', 't**2'), 0, 2), (2, 'x*y + x', ('cos(t)', 'sin(t)'), 0, 'pi/2'), (2, 'x*exp(y)', ('t**2', 't - 1'), 0, 1), (2, 'x**2*y', ('2*cos(t)', '3*sin(t)'), 0, 'pi/3'), (2, 'x*y*z', ('t', 't**2', 't**3'), 0, 1), (3, 'exp(x*y)', ('t*exp(t)', 'cos(pi*t)'), 0, 1), (3, 'x*z + y**2', ('cos(t)', 'sin(t)', 't'), 0, 'pi'), (3, 'sqrt(x**2 + y**2 + 1)', ('t*cos(t)', 't*sin(t)'), 0, 'pi')]: LC(*a)

p = par('campi-non-conservativi', 'Lavoro di campi non conservativi', ['lavoro-e-circuitazione', 'campo-vettoriale'], scheda=3)
g = gruppo(p, r'Calcolare il lavoro del campo $F$ lungo la curva $\gamma$, nel verso delle $t$ crescenti.')
def LA(liv, F, c, a, b): I, n = lavoro(F, c, a, b); assert not irrot(F); E(g, liv, '$$%s$$' % righe(campo(F), cc(c, a, b)), rx(I), lambda: ok(n(), I, 1e-5))
for a in [(1, ('y', '2*x'), ('t', 't**2'), 0, 1), (1, ('x*y', 'y'), ('t', '2*t'), 0, 1), (1, ('y', '0'), ('cos(t)', 'sin(t)'), 0, P2), (1, ('x + y', 'x*y'), ('t', 't**2'), 0, 1), (2, ('0', 'x**2'), ('2*cos(t)', '2*sin(t)'), 0, 'pi'), (2, ('y**2', '-x'), ('t**2', 't'), 0, 2), (2, ('-y', 'x**2'), ('cos(t)', 'sin(t)'), 0, 'pi'), (2, ('x', 'x*exp(y)'), ('t', 'log(t)'), 1, 2), (2, ('z', 'x', 'y'), ('t', 't**2', '2*t'), 0, 1), (3, ('x**2*y', '-x*y**2'), ('cos(t)', 'sin(t)'), 0, P2), (3, ('y', '-x', 'z**2'), ('t*cos(t)', 't*sin(t)', 't'), 0, 'pi'), (3, ('y**3', 'x**3'), ('cos(t)', 'sin(t)'), 0, 'pi/2')]: LA(*a)

p = par('domini-non-semplicemente-connessi', 'Campi irrotazionali su domini non semplicemente connessi', ['semplicemente-connesso', 'irrotazionale-su-semplicemente-connesso', 'lavoro-e-circuitazione'], scheda=4)
g = gruppo(p, r'Il campo è irrotazionale nel suo dominio. Calcolare la circuitazione lungo la circonferenza assegnata, percorsa una volta in verso antiorario, e stabilire se il campo è conservativo nel dominio.')
def CN(liv, F, C_t, x0, y0, r, val, cons):
    c = ('%s + %s*cos(t)' % (x0, r), '%s + %s*sin(t)' % (y0, r)); f = [mat_(q, x, y) for q in F]; X, Y = mat_(c[0], t), mat_(c[1], t)
    def prova():
        assert irrot(F); w = quad1(lambda s: f[0](X(s), Y(s)) * der(X, s) + f[1](X(s), Y(s)) * der(Y, s), 0, P2); return abs(w - fl(val)) < 1e-4 and (cons is None or cons == (abs(quad1(lambda s: -f[0](S0[0] + .5 * __import__('math').cos(s), S0[1] + .5 * __import__('math').sin(s)) * .5 * __import__('math').sin(s) + f[1](S0[0] + .5 * __import__('math').cos(s), S0[1] + .5 * __import__('math').sin(s)) * .5 * __import__('math').cos(s), 0, P2)) < 1e-4))
    S0 = (1, 0) if 'x - 1' in F[0] else (0, 0)
    E(g, liv, '$$%s$$' % righe(campo(F), r'\Gamma:\ ' + C_t), righe(rx(S(val)), r'\text{%s}' % ('Conservativo nel dominio' if cons else 'Non conservativo nel dominio')), prova)
R_ = '(x**2 + y**2)'
for a in [(1, ('-y/%s' % R_, 'x/%s' % R_), r'x^{2} + y^{2} = 4', 0, 0, 2, P2, False), (1, ('x/%s' % R_, 'y/%s' % R_), r'x^{2} + y^{2} = 1', 0, 0, 1, 0, True), (2, ('3*y/%s' % R_, '-3*x/%s' % R_), r'x^{2} + y^{2} = 1', 0, 0, 1, '-6*pi', False), (2, ('-y/%s' % R_, 'x/%s' % R_), r'(x - 3)^{2} + y^{2} = 1', 3, 0, 1, 0, False), (2, ('-y/%s + 2*x' % R_, 'x/%s + 1' % R_), r'x^{2} + y^{2} = 9', 0, 0, 3, P2, False), (2, ('x/%s**2' % R_, 'y/%s**2' % R_), r'x^{2} + y^{2} = 4', 0, 0, 2, 0, True), (3, ('-y/((x - 1)**2 + y**2)', '(x - 1)/((x - 1)**2 + y**2)'), r'(x - 1)^{2} + y^{2} = 1', 1, 0, 1, P2, False), (3, ('(x - y)/%s' % R_, '(x + y)/%s' % R_), r'x^{2} + y^{2} = 1', 0, 0, 1, P2, False), (3, ('-y/(x**2 + 4*y**2)', 'x/(x**2 + 4*y**2)'), r'x^{2} + y^{2} = 1', 0, 0, 1, 'pi', False)]: CN(*a)

p = par('teorema-di-green', 'Circuitazioni con il teorema di Green', ['teorema-di-green', 'bordo-orientato', 'lavoro-e-circuitazione'], scheda=5)
g = gruppo(p, r'Calcolare con il teorema di Green la circuitazione del campo $F$ lungo il bordo di $D$, percorso in verso antiorario.')
def GR(liv, F, D_t, bordi, dom):
    """bordi: curve (c, a, b) in verso antiorario (controllo diretto); dom = ('n', a, b, g1, g2) oppure ('p', x0, y0, r1, r2, t1, t2)."""
    h = sp.simplify(sp.diff(S(F[1]), x) - sp.diff(S(F[0]), y))
    if dom[0] == 'n': I = sp.integrate(sp.expand(sp.integrate(sp.expand(h), (y, S(dom[3]), S(dom[4])))), (x, S(dom[1]), S(dom[2])))
    else: r_ = sp.symbols('r_', positive=True); I = sp.integrate(sp.integrate(sp.expand(h.subs({x: dom[1] + r_ * sp.cos(t), y: dom[2] + r_ * sp.sin(t)}, simultaneous=True) * r_), (r_, S(dom[3]), S(dom[4]))), (t, S(dom[5]), S(dom[6])))
    I = sp.simplify(I); f = [mat_(q, x, y) for q in F]
    def prova():
        w = 0
        for c, a, b in bordi: X, Y = mat_(c[0], t), mat_(c[1], t); w += quad1(lambda s: f[0](X(s), Y(s)) * der(X, s) + f[1](X(s), Y(s)) * der(Y, s), a, b)
        return ok(w, I, 1e-5)
    E(g, liv, '$$%s$$' % righe(campo(F), 'D' + D_t), rx(I), prova)
def rett(a, b, c, d): V = [(a, c), (b, c), (b, d), (a, d), (a, c)]; return r' = [%s, %s] \times [%s, %s]' % (a, b, c, d), [(seg(p_, q), 0, 1) for p_, q in zip(V, V[1:])], ('n', a, b, c, d)
def tri(a, h): V = [(0, 0), (a, 0), (0, h), (0, 0)]; return r' \text{ triangolo di vertici } (0, 0),\ (%s, 0),\ (0, %s)' % (a, h), [(seg(p_, q), 0, 1) for p_, q in zip(V, V[1:])], ('n', 0, a, 0, '%s - %s*x/%s' % (h, h, a))
def cer(r2): r = 'sqrt(%s)' % r2; return r':\ x^{2} + y^{2} \leq %s' % r2, [((r + '*cos(t)', r + '*sin(t)'), 0, P2)], ('p', 0, 0, 0, r, 0, P2)
cor = (r':\ 1 \leq x^{2} + y^{2} \leq 4', [(('2*cos(t)', '2*sin(t)'), 0, P2), (('cos(t)', '-sin(t)'), 0, P2)], ('p', 0, 0, 1, 2, 0, P2))
semi = (r':\ x^{2} + y^{2} \leq 4, \quad y \geq 0', [(('2*cos(t)', '2*sin(t)'), 0, 'pi'), (('-2 + 4*t', '0'), 0, 1)], ('p', 0, 0, 0, 2, 0, 'pi'))
para = (r':\ x^{2} \leq y \leq 1', [(('t', 't**2'), -1, 1), (('-t', '1'), -1, 1)], ('n', -1, 1, 'x**2', 1))
lente = (r':\ x^{2} \leq y \leq x', [(('t', 't**2'), 0, 1), (('1 - t', '1 - t'), 0, 1)], ('n', 0, 1, 'x**2', 'x'))
for liv, F, d in [(1, ('-y', 'x'), cer(4)), (1, ('x*y', 'x**2'), rett(0, 1, 0, 2)), (1, ('y**2', 'x'), rett(0, 2, 0, 1)), (1, ('3*y', '5*x'), tri(2, 2)), (1, ('x**2 - y', 'x + y**2'), cer(1)), (1, ('0', 'x*y'), rett(0, 1, 0, 1)), (2, ('-y**3', 'x**3'), cer(1)), (2, ('x*y', 'x + y'), tri(1, 1)), (2, ('y**2', 'x**2'), tri(2, 1)), (2, ('x**2*y', '-x*y**2'), cer(4)), (2, ('exp(x) - y', 'x*y'), para), (2, ('x*y**2', 'x**2*y + x'), para), (2, ('-x**2*y', 'x*y**2'), cor), (2, ('y', '3*x'), cor), (2, ('y**2', '3*x*y'), semi), (2, ('x*y', 'x**2'), lente),
          (3, ('exp(x)*y', 'x*y + exp(x)'), rett(0, 1, 0, 1)), (3, ('x**3 - y**3', 'x**3 + y**3'), semi), (3, ('sin(x) - x*y', 'x**2 + cos(y)'), lente), (3, ('-y*(x**2 + y**2)', 'x*(x**2 + y**2)'), cor)]: GR(liv, F, *d)

p = par('aree-con-green', 'Aree con la formula di Green', ['area-con-green', 'teorema-di-green'], scheda=6)
g = gruppo(p, r'Calcolare con una formula di Green l\'area della regione racchiusa dalla curva chiusa $\gamma$.')
def AG(liv, c, a, b, extra=''):
    X, Y = S(c[0]), S(c[1]); I = sp.Abs(sp.simplify(sp.integrate(sp.expand(sp.simplify(X * sp.diff(Y, t) - Y * sp.diff(X, t))), (t, S(a), S(b))) / 2)); f, h = mat_(c[0], t), mat_(c[1], t)
    def prova():   # area del poligono inscritto
        n = 20000; A, B = fl(a), fl(b); w = [(f(A + (B - A) * i / n), h(A + (B - A) * i / n)) for i in range(n + 1)]; return ok(abs(sum(p_[0] * q[1] - q[0] * p_[1] for p_, q in zip(w, w[1:] + w[:1]))) / 2, I, 1e-5)
    E(g, liv, '$$%s$$' % cc(c, a, b), r'\text{Area} = ' + rx(I), prova)
for a in [(1, ('3*cos(t)', '3*sin(t)'), 0, P2), (1, ('5*cos(t)', '2*sin(t)'), 0, P2), (2, ('cos(t)**3', 'sin(t)**3'), 0, P2), (2, ('2*cos(t) - cos(2*t)', '2*sin(t) - sin(2*t)'), 0, P2), (2, ('t**2 - 1', 't**3 - t'), -1, 1), (2, ('sin(2*t)', 'sin(t)'), 0, 'pi'), (3, ('(1 + cos(t))*cos(t)', '(1 + cos(t))*sin(t)'), 0, P2), (3, ('t - t**2', 't - t**3'), 0, 1), (3, ('2*cos(t) + cos(2*t)', '2*sin(t) - sin(2*t)'), 0, P2), (3, ('sin(t)', 'sin(t)*cos(t)**2'), 0, 'pi')][:9]: AG(*a)
g = gruppo(p, r'Calcolare con una formula di Green l\'area del poligono di vertici assegnati, in ordine antiorario.')
def PG(liv, *V):
    A = sp.Rational(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(V, V[1:] + V[:1])), 2)
    def prova():   # conteggio dei punti a coordinate intere (teorema di Pick)
        from math import gcd; n = len(V); b_ = sum(gcd(abs(V[k][0] - V[(k + 1) % n][0]), abs(V[k][1] - V[(k + 1) % n][1])) for k in range(n)); i_ = 0
        for q in range(-20, 21):
            for r in range(-20, 21):
                bordo = any((B[0] - A_[0]) * (r - A_[1]) == (B[1] - A_[1]) * (q - A_[0]) and min(A_[0], B[0]) <= q <= max(A_[0], B[0]) and min(A_[1], B[1]) <= r <= max(A_[1], B[1]) for A_, B in zip(V, V[1:] + V[:1]))
                den = False
                for A_, B in zip(V, V[1:] + V[:1]):
                    if (A_[1] > r) != (B[1] > r) and q < (B[0] - A_[0]) * (r - A_[1]) / (B[1] - A_[1]) + A_[0]: den = not den
                i_ += den and not bordo
        return A == i_ + sp.Rational(b_, 2) - 1
    V = tuple(V); E(g, liv, '$$%s$$' % r',\ '.join(punto(q) for q in V), r'\text{Area} = ' + rx(A), prova)
for a in [(1, (0, 0), (4, 0), (1, 3)), (1, (0, 0), (3, 1), (4, 4), (1, 3)), (2, (0, 0), (5, 0), (6, 3), (2, 5), (-1, 2)), (2, (-2, -1), (3, 0), (1, 4)), (3, (0, 0), (4, 0), (4, 4), (2, 1), (0, 3))]: PG(*a)
