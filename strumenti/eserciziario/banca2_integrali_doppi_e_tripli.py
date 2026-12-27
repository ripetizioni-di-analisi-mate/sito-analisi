# Eserciziario: Analisi 2 · Integrali doppi e tripli.
from attrezzi2 import *
import math
MATERIA, ARGOMENTO = 'analisi-2', 'integrali-doppi-e-tripli'
PARAGRAFI = nuova_banca()
rho, theta, phi = sp.symbols('rho theta phi', positive=True); LOC.update(rho=rho, theta=theta, phi=phi)
def quad(f, *lim):
    """Integrale iterato numerico (Gauss-Legendre); gli estremi interni sono funzioni delle variabili esterne. lim: dall'esterno verso l'interno."""
    import numpy as np; n = 48; X_, W = np.polynomial.legendre.leggauss(n)
    def I(k, v):
        if k == len(lim): return f(*v)
        a, b = (q(*v) if callable(q) else q for q in lim[k]); return (b - a) / 2 * sum(w * I(k + 1, v + [(b + a) / 2 + (b - a) / 2 * q]) for q, w in zip(X_, W))
    return I(0, [])
def F_(e, *vs): return sp.lambdify(vs, S(e), 'math')
def esatto(e, *lim):
    """lim: (variabile, a, b) dall'interno verso l'esterno."""
    r = S(e)
    for q, a, b in lim: r = sp.integrate(sp.expand(r) if r.is_polynomial() else r, (q, S(a), S(b)))
    return sp.simplify(r)
def ok(num, val, eps=1e-6): return abs(num - float(sp.N(val))) < eps * (1 + abs(float(sp.N(val))))
dx2 = somma

p = par('rettangoli', 'Integrali doppi su rettangoli', ['integrale-doppio', 'teorema-di-fubini', 'variabili-separate'], scheda=1)
g = gruppo(p, 'Calcolare i seguenti integrali doppi sul rettangolo $D$.')
def IR(liv, e, a, b, c, d):
    v = esatto(e, (y, c, d), (x, a, b)); f = F_(e, x, y); L = [float(S(q)) for q in (a, b, c, d)]
    E(g, liv, r'$$%s$$' % righe(r'\iint_D %s\,dx\,dy' % dx2(e), r'D = \left[ %s, %s \right] \times \left[ %s, %s \right]' % tuple(rx(S(q)) for q in (a, b, c, d))), rx(v), lambda: ok(quad(f, (L[0], L[1]), (L[2], L[3])), v, 1e-4))
for a in [(1, 'x + y', 0, 1, 0, 2), (1, 'x*y', 0, 2, 0, 3), (1, 'x**2*y', 0, 1, 1, 3), (1, 'x**2 + y**2', 0, 1, 0, 1), (1, '3*x - 2*y', 1, 2, 0, 1), (1, 'exp(x + y)', 0, 1, 0, 1), (1, 'x*y**2', -1, 2, 0, 3), (1, 'sin(x)*cos(y)', 0, 'pi', 0, 'pi/2'),
          (2, 'x*exp(y)', 0, 2, 0, 1), (2, 'x*exp(x*y)', 0, 1, 0, 1), (2, 'x/y', 0, 2, 1, 'E'), (2, 'sin(x + y)', 0, 'pi/2', 0, 'pi/2'), (2, '1/(x + y)**2', 1, 2, 0, 1), (2, 'x*cos(x*y)', 0, 'pi/2', 0, 1), (2, 'x**2*y*exp(y)', 0, 3, 0, 1), (2, 'y/(1 + x**2)', 0, 1, 0, 2), (2, '(x - y)**2', 0, 1, 0, 2), (2, 'sqrt(x*y)', 0, 1, 0, 4),
          (3, 'x*y*exp(x**2 + y**2)', 0, 1, 0, 1), (3, 'y*log(x)', 1, 'E', 0, 2), (3, 'x/(1 + x*y)', 0, 1, 0, 1), (3, 'y*sin(x*y)', 0, 1, 0, 'pi'), (3, 'x*sqrt(x**2 + y)', 0, 1, 0, 3), (3, '1/(x + y)', 1, 2, 0, 1)]: IR(*a)

p = par('domini-normali', 'Integrali doppi su domini normali', ['dominio-normale', 'riduzione-domini-normali'], scheda=2)
g = gruppo(p, r'Calcolare i seguenti integrali doppi sul dominio $D$, normale rispetto a uno degli assi.')
def INo(liv, e, v1, a, b, c, d):
    """Dominio: v1 ∈ [a, b], l'altra variabile fra c(v1) e d(v1)."""
    V1, V2 = (x, y) if v1 == 'x' else (y, x); v = esatto(e, (V2, c, d), (V1, a, b)); f = F_(e, V1, V2); C_, D_ = F_(c, V1), F_(d, V1)
    dom = r'D:\ %s \leq %s \leq %s, \quad %s \leq %s \leq %s' % (tex(str(a)), V1, tex(str(b)), tex(str(c)), V2, tex(str(d)))
    E(g, liv, '$$%s$$' % righe(r'\iint_D %s\,dx\,dy' % dx2(e), dom), rx(v), lambda: ok(quad(f, (float(S(a)), float(S(b))), (C_, D_)), v, 1e-4))
for a in [(1, 'x', 'x', 0, 1, 0, 'x'), (1, 'y', 'x', 0, 2, 0, 'x'), (1, 'x*y', 'x', 0, 1, 0, 'x**2'), (1, 'x + y', 'x', 0, 1, 0, '1 - x'), (1, 'x**2', 'x', 0, 2, 0, '2 - x'), (1, '1', 'x', 0, 1, 'x**2', 'x'), (1, 'y', 'y', 0, 1, 0, 'y**2'),
          (2, 'x*y', 'x', 0, 1, 'x**2', 'sqrt(x)'), (2, 'x', 'x', 0, 2, 'x**2', '2*x'), (2, 'x**2*y', 'x', -1, 1, 0, '1 - x**2'), (2, 'exp(x)', 'x', 0, 1, 0, 'x'), (2, 'y*exp(x)', 'x', 0, 1, 0, 'x'), (2, 'x + 2*y', 'y', 0, 1, 'y', '2 - y'), (2, 'exp(y/x)', 'x', 1, 2, 0, 'x**2'), (2, 'cos(x)', 'x', 0, 'pi/2', 0, 'sin(x)'), (2, 'x/y', 'x', 1, 2, 1, 'x'), (2, '1/(1 + x**2)', 'x', 0, 1, 0, 'x'), (2, 'y', 'x', 0, 'pi', 0, 'sin(x)'), (2, 'x*y', 'y', 0, 2, 'y**2', '2*y'),
          (3, 'exp(x**2)', 'x', 0, 1, 0, 'x'), (3, 'x*y**2', 'y', -1, 1, 'y**2', 1), (3, 'x*sin(y)', 'x', 0, 'pi/2', 0, 'x'), (3, 'sqrt(x**2 - y**2)*0 + x**3*y', 'x', 0, 1, 'x**2', 'x'), (3, 'y/(1 + x**2)', 'x', 0, 1, 'x', 1), (3, 'cos(x**2)', 'x', 0, 'sqrt(pi/2)', 0, '2*x')]:
    INo(*[q.replace('sqrt(x**2 - y**2)*0 + ', '') if isinstance(q, str) else q for q in a])
g = gruppo(p, r'Calcolare i seguenti integrali doppi sul triangolo $T$ di vertici assegnati.')
def TRI(liv, e, A, B, C):
    f = S(e); X, Y = [A[k] + (B[k] - A[k]) * u + (C[k] - B[k]) * u * v for k in (0, 1)]; J = abs((B[0] - A[0]) * (C[1] - B[1]) - (B[1] - A[1]) * (C[0] - B[0]))
    val = sp.simplify(sp.integrate(sp.integrate(sp.expand(f.subs({x: X, y: Y}, simultaneous=True) * u * J), (v, 0, 1)), (u, 0, 1)))
    def prova():   # rifatto a strisce verticali
        P = sorted([A, B, C]); G = F_(e, x, y); seg = lambda p1, p2: (lambda q: p1[1] + (p2[1] - p1[1]) * (q - p1[0]) / (p2[0] - p1[0])); tot = 0
        for l, r_ in ((P[0], P[1]), (P[1], P[2])):
            if l[0] == r_[0]: continue
            a_, b_ = seg(l, r_), seg(P[0], P[2]); mid = (l[0] + r_[0]) / 2; lo, hi = (a_, b_) if a_(mid) < b_(mid) else (b_, a_); tot += quad(G, (l[0], r_[0]), (lo, hi))
        return ok(tot, val)
    E(g, liv, '$$%s$$' % righe(r'\iint_T %s\,dx\,dy' % dx2(e), r'T \text{ di vertici } ' + r',\ '.join(punto(q) for q in (A, B, C))), rx(val), prova)
for a in [(1, 'x', (0, 0), (1, 0), (0, 1)), (1, 'y', (0, 0), (2, 0), (2, 2)), (2, 'x*y', (0, 0), (2, 0), (0, 1)), (2, 'x + y', (0, 0), (1, 1), (2, 0)), (2, 'x**2', (-1, 0), (1, 0), (0, 1)), (3, 'x*y', (0, 0), (1, 2), (3, 0)), (3, 'x - y', (1, 0), (3, 1), (2, 3))]: TRI(*a)

p = par('scambio-ordine', "Scambio dell'ordine di integrazione", ['scambio-ordine', 'dominio-normale'], scheda=3)
g = gruppo(p, "Scambiare l'ordine di integrazione.")
def SO(liv, esterna, a, b, c, d, nuovo):
    """∫_a^b d(esterna) ∫_c^d f; nuovo = elenco di (a, b, c, d) per l'altro ordine."""
    V1, V2 = ('x', 'y') if esterna == 'x' else ('y', 'x'); q = lambda s: tex(str(s))
    I = lambda A, B, C, D, w1, w2: r'\int_{%s}^{%s} d%s \int_{%s}^{%s} f(x, y)\,d%s' % (q(A), q(B), w1, q(C), q(D), w2)
    def prova():
        for e in ('1', 'x*y**2 + x', 'exp(x - y)'):
            f1, f2 = F_(e, S(V1), S(V2)), F_(e, S(V2), S(V1)); s1 = quad(f1, (float(S(a)), float(S(b))), (F_(c, S(V1)), F_(d, S(V1)))); s2 = sum(quad(f2, (float(S(A)), float(S(B))), (F_(C, S(V2)), F_(D, S(V2)))) for A, B, C, D in nuovo)
            if abs(s1 - s2) > 2e-3 * (1 + abs(s1)): return False
        return True
    E(g, liv, '$$%s$$' % I(a, b, c, d, V1, V2), ' + '.join(I(*n, V2, V1) for n in nuovo), prova)
for a in [(1, 'x', 0, 1, 0, 'x', [(0, 1, 'y', 1)]), (1, 'x', 0, 2, 'x', 2, [(0, 2, 0, 'y')]), (1, 'x', 0, 1, 0, 'x**2', [(0, 1, 'sqrt(y)', 1)]), (1, 'x', 0, 1, 'x**2', 'x', [(0, 1, 'y', 'sqrt(y)')]), (2, 'x', 0, 4, 0, 'sqrt(x)', [(0, 2, 'y**2', 4)]), (2, 'x', 0, 1, 1, 'exp(x)', [(1, 'E', 'log(y)', 1)]), (2, 'x', 1, 'E', 0, 'log(x)', [(0, 1, 'exp(y)', 'E')]),
          (2, 'y', 0, 2, 'y**2', '2*y', [(0, 4, 'x/2', 'sqrt(x)')]), (2, 'y', 0, 1, 'y', '2 - y', [(0, 1, 0, 'x'), (1, 2, 0, '2 - x')]), (2, 'x', 0, 1, 'x', '2*x', [(0, 1, 'y/2', 'y'), (1, 2, 'y/2', 1)]), (3, 'x', -1, 1, 0, 'sqrt(1 - x**2)', [(0, 1, '-sqrt(1 - y**2)', 'sqrt(1 - y**2)')]), (3, 'x', -1, 1, 'x**2', 1, [(0, 1, '-sqrt(y)', 'sqrt(y)')]), (3, 'x', 0, 2, 0, '2*x - x**2', [(0, 1, '1 - sqrt(1 - y)', '1 + sqrt(1 - y)')]), (3, 'x', -1, 2, 'x**2', 'x + 2', [(0, 1, '-sqrt(y)', 'sqrt(y)'), (1, 4, 'y - 2', 'sqrt(y)')])]: SO(*a)
g = gruppo(p, "Calcolare l'integrale dopo avere scambiato l'ordine di integrazione.")
def SC(liv, e, esterna, a, b, c, d, n):
    V1, V2 = ('x', 'y') if esterna == 'x' else ('y', 'x'); val = esatto(e, (S(V1), n[2], n[3]), (S(V2), n[0], n[1])); q = lambda s: tex(str(s))
    E(g, liv, r'$$\int_{%s}^{%s} d%s \int_{%s}^{%s} %s\,d%s$$' % (q(a), q(b), V1, q(c), q(d), dx2(e), V2), rx(val), lambda: ok(quad(F_(e, S(V1), S(V2)), (float(S(a)), float(S(b))), (F_(c, S(V1)), F_(d, S(V1)))), val, 1e-3))
for a in [(2, 'exp(y**2)', 'x', 0, 1, 'x', 1, (0, 1, 0, 'y')), (2, 'cos(y**2)', 'x', 0, 'sqrt(pi/2)', 'x', 'sqrt(pi/2)', (0, 'sqrt(pi/2)', 0, 'y')), (2, 'sin(y)/y', 'x', 0, 'pi', 'x', 'pi', (0, 'pi', 0, 'y')), (3, 'exp(x**3)', 'y', 0, 1, 'sqrt(y)', 1, (0, 1, 0, 'x**2')), (3, 'sqrt(1 + y**3)', 'x', 0, 1, 'sqrt(x)', 1, (0, 1, 0, 'y**2')), (3, 'exp(x/y)', 'x', 0, 1, 'sqrt(x)', 1, (0, 1, 0, 'y**2'))]: SC(*a)

p = par('coordinate-polari', 'Integrali doppi in coordinate polari', ['coordinate-polari', 'cambiamento-di-variabili'], scheda=4)
g = gruppo(p, r'Calcolare i seguenti integrali doppi con le coordinate polari.')
def PO(liv, e, D_tex, r1, r2, t1, t2, c=(0, 0)):
    X, Y = c[0] + rho * sp.cos(theta), c[1] + rho * sp.sin(theta); h = sp.simplify(S(e).subs({x: X, y: Y}, simultaneous=True)).subs(sp.atan(sp.tan(theta)), theta); val = sp.simplify(sp.integrate(sp.simplify(sp.integrate(sp.expand(h * rho), (rho, S(r1), S(r2)))), (theta, S(t1), S(t2))))
    G = F_(e, x, y); R1, R2 = F_(r1, theta), F_(r2, theta)
    E(g, liv, '$$%s$$' % righe(r'\iint_D %s\,dx\,dy' % dx2(e), 'D:\\ ' + D_tex), rx(val), lambda: ok(quad(lambda th, r: G(c[0] + r * math.cos(th), c[1] + r * math.sin(th)) * r, (float(S(t1)), float(S(t2))), (R1, R2)), val, 1e-4))
P2 = '2*pi'
for a in [(1, 'x**2 + y**2', r'x^{2} + y^{2} \leq 4', 0, 2, 0, P2), (1, 'sqrt(x**2 + y**2)', r'x^{2} + y^{2} \leq 9', 0, 3, 0, P2), (1, 'exp(x**2 + y**2)', r'x^{2} + y^{2} \leq 1', 0, 1, 0, P2), (1, '1/(x**2 + y**2)', r'1 \leq x^{2} + y^{2} \leq 4', 1, 2, 0, P2), (1, 'x', r'x^{2} + y^{2} \leq 1, \quad x \geq 0', 0, 1, '-pi/2', 'pi/2'), (1, 'y', r'x^{2} + y^{2} \leq 4, \quad y \geq 0', 0, 2, 0, 'pi'),
          (2, 'x*y', r'x^{2} + y^{2} \leq 4, \quad x \geq 0, \quad y \geq 0', 0, 2, 0, 'pi/2'), (2, 'x**2', r'x^{2} + y^{2} \leq 1', 0, 1, 0, P2), (2, '1/(1 + x**2 + y**2)', r'x^{2} + y^{2} \leq 1', 0, 1, 0, P2), (2, 'sqrt(4 - x**2 - y**2)', r'x^{2} + y^{2} \leq 4', 0, 2, 0, P2), (2, 'x + y', r'1 \leq x^{2} + y^{2} \leq 4, \quad x \geq 0, \quad y \geq 0', 1, 2, 0, 'pi/2'), (2, 'log(x**2 + y**2)', r'1 \leq x^{2} + y^{2} \leq 4', 1, 2, 0, P2), (2, 'x', r'x^{2} + y^{2} \leq 2, \quad 0 \leq y \leq x', 0, 'sqrt(2)', 0, 'pi/4'),
          (2, 'exp(-x**2 - y**2)', r'x^{2} + y^{2} \leq 4, \quad y \geq 0', 0, 2, 0, 'pi'), (2, 'atan(y/x)', r'x^{2} + y^{2} \leq 1, \quad 0 \leq y \leq x', 0, 1, 0, 'pi/4'), (3, 'sqrt(x**2 + y**2)', r'x^{2} + y^{2} \leq 2x', 0, '2*cos(theta)', '-pi/2', 'pi/2'), (3, 'x', r'x^{2} + y^{2} \leq 2x', 0, '2*cos(theta)', '-pi/2', 'pi/2'), (3, 'y', r'x^{2} + y^{2} \leq 2y', 0, '2*sin(theta)', 0, 'pi'), (3, 'x*y', r'x^{2} + y^{2} \leq 2x, \quad y \geq 0', 0, '2*cos(theta)', 0, 'pi/2'), (3, 'x**2 + y**2', r'(x - 1)^{2} + (y - 2)^{2} \leq 1', 0, 1, 0, P2, (1, 2)), (3, 'x**2*y**2', r'x^{2} + y^{2} \leq 1', 0, 1, 0, P2)]: PO(*a)

p = par('cambiamenti-di-variabile', 'Cambiamenti di variabile', ['cambiamento-di-variabili'], scheda=5)
g = gruppo(p, r'Calcolare i seguenti integrali doppi con un cambiamento di variabili.')
def CV(liv, e, D_tex, X, Y, lu, lv):
    J = sp.simplify(sp.Matrix([[sp.diff(S(X), u), sp.diff(S(X), v)], [sp.diff(S(Y), u), sp.diff(S(Y), v)]]).det()); val = esatto(sp.simplify(S(e).subs({x: S(X), y: S(Y)}, simultaneous=True) * sp.Abs(J)), (v, *lv), (u, *lu)); h = F_(e, x, y); a_, b_ = F_(X, u, v), F_(Y, u, v)
    def prova():
        H = 1e-5
        def j(p_, q_): return abs((a_(p_ + H, q_) - a_(p_ - H, q_)) * (b_(p_, q_ + H) - b_(p_, q_ - H)) - (a_(p_, q_ + H) - a_(p_, q_ - H)) * (b_(p_ + H, q_) - b_(p_ - H, q_))) / (4 * H * H)
        lvf = [F_(q, u) for q in lv]; return ok(quad(lambda p_, q_: h(a_(p_, q_), b_(p_, q_)) * j(p_, q_), (float(S(lu[0])), float(S(lu[1]))), tuple(lvf)), val, 1e-5)
    E(g, liv, '$$%s$$' % righe(r'\iint_D %s\,dx\,dy' % dx2(e), 'D:\\ ' + D_tex), rx(val), prova)
L1 = r'0 \leq x + y \leq 2, \quad 0 \leq x - y \leq 1'; EL = r'\frac{x^{2}}{4} + \frac{y^{2}}{9} \leq 1'
for a in [(1, 'x + y', L1, '(u + v)/2', '(u - v)/2', (0, 2), (0, 1)), (1, 'x - y', L1, '(u + v)/2', '(u - v)/2', (0, 2), (0, 1)), (2, '(x + y)*(x - y)', L1, '(u + v)/2', '(u - v)/2', (0, 2), (0, 1)), (2, '(x + y)**2*exp(x - y)', L1, '(u + v)/2', '(u - v)/2', (0, 2), (0, 1)), (1, '1', EL, '2*u*cos(v)', '3*u*sin(v)', (0, 1), (0, P2)), (2, 'x**2', EL, '2*u*cos(v)', '3*u*sin(v)', (0, 1), (0, P2)),
          (2, 'x**2/4 + y**2/9', EL, '2*u*cos(v)', '3*u*sin(v)', (0, 1), (0, P2)), (2, 'y**2', r'x^{2} + 4y^{2} \leq 4', '2*u*cos(v)', 'u*sin(v)', (0, 1), (0, P2)), (2, '1', r'0 \leq 2x + y \leq 3, \quad 1 \leq x - y \leq 2', '(u + v)/3', '(u - 2*v)/3', (0, 3), (1, 2)), (2, 'x + 2*y', r'0 \leq x + 2y \leq 2, \quad 0 \leq x - y \leq 3', '(u + 2*v)/3', '(u - v)/3', (0, 2), (0, 3)),
          (3, '1', r'1 \leq xy \leq 2, \quad x \leq y \leq 3x, \quad x > 0', 'sqrt(u/v)', 'sqrt(u*v)', (1, 2), (1, 3)), (3, 'x*y', r'1 \leq xy \leq 3, \quad x \leq y \leq 2x, \quad x > 0', 'sqrt(u/v)', 'sqrt(u*v)', (1, 3), (1, 2)), (3, 'y/x', r'1 \leq xy \leq 2, \quad 1 \leq \frac{y}{x} \leq 4, \quad x > 0', 'sqrt(u/v)', 'sqrt(u*v)', (1, 2), (1, 4)), (3, 'exp((x - y)/(x + y))', r'x \geq 0, \quad y \geq 0, \quad x + y \leq 1', '(u + v)/2', '(u - v)/2', (0, 1), ('-u', 'u')), (3, 'x*y', r'\frac{x^{2}}{4} + y^{2} \leq 1, \quad x \geq 0, \quad y \geq 0', '2*u*cos(v)', 'u*sin(v)', (0, 1), (0, 'pi/2'))]: CV(*a)

p = par('integrali-tripli', 'Integrali tripli per fili e per strati', ['integrale-triplo', 'integrazione-per-fili', 'integrazione-per-strati'], scheda=6)
g = gruppo(p, r'Calcolare i seguenti integrali tripli.')
def IT(liv, e, D_tex, *lim):
    """lim: (variabile, a, b) dall'esterno verso l'interno."""
    val = esatto(e, *reversed(lim)); vs = [q[0] for q in lim]; f = F_(e, *vs); L = [(F_(a, *vs[:k]), F_(b, *vs[:k])) for k, (_, a, b) in enumerate(lim)]
    def quadr(k, v_):   # Gauss con 14 nodi per variabile
        import numpy as np; X_, W = np.polynomial.legendre.leggauss(14 if len(lim) == 3 else 40)
        if k == len(lim): return f(*v_)
        a, b = L[k][0](*v_), L[k][1](*v_); return (b - a) / 2 * sum(w * quadr(k + 1, v_ + [(a + b) / 2 + (b - a) / 2 * q]) for q, w in zip(X_, W))
    E(g, liv, '$$%s$$' % righe(r'\iiint_\Omega %s\,dx\,dy\,dz' % dx2(e), r'\Omega' + D_tex), rx(val), lambda: ok(quadr(0, []), val, 1e-4))
box = lambda *q: r' = [%s, %s] \times [%s, %s] \times [%s, %s]' % tuple(rx(S(k)) for k in q)
TT = r':\ x \geq 0, \quad y \geq 0, \quad z \geq 0, \quad x + y + z \leq 1'; lt = ((x, 0, 1), (y, 0, '1 - x'), (z, 0, '1 - x - y'))
for a in [(1, 'x + y + z', box(0, 1, 0, 1, 0, 1), (x, 0, 1), (y, 0, 1), (z, 0, 1)), (1, 'x*y*z', box(0, 1, 0, 2, 0, 3), (x, 0, 1), (y, 0, 2), (z, 0, 3)), (1, 'x*y**2', box(0, 2, 0, 1, 0, 3), (x, 0, 2), (y, 0, 1), (z, 0, 3)), (1, 'z*exp(x)', box(0, 1, 0, 2, 0, 1), (x, 0, 1), (y, 0, 2), (z, 0, 1)), (1, 'x**2 + z', box(0, 1, 0, 1, 0, 2), (x, 0, 1), (y, 0, 1), (z, 0, 2)),
          (2, '1', TT, *lt), (2, 'x', TT, *lt), (2, 'z', TT, *lt), (3, 'x*y', TT, *lt), (3, 'x**2', TT, *lt), (2, 'z', r':\ 0 \leq x \leq 1, \quad 0 \leq y \leq x, \quad 0 \leq z \leq x + y', (x, 0, 1), (y, 0, 'x'), (z, 0, 'x + y')), (2, 'x', r':\ 0 \leq x \leq 1, \quad 0 \leq y \leq 1 - x, \quad 0 \leq z \leq y', (x, 0, 1), (y, 0, '1 - x'), (z, 0, 'y')),
          (2, 'y*z', r':\ 0 \leq x \leq 2, \quad 0 \leq y \leq 1, \quad 0 \leq z \leq xy', (x, 0, 2), (y, 0, 1), (z, 0, 'x*y')), (3, 'exp(x + y + z)', r':\ 0 \leq x \leq 1, \quad 0 \leq y \leq x, \quad 0 \leq z \leq y', (x, 0, 1), (y, 0, 'x'), (z, 0, 'y')), (3, 'x', r':\ 0 \leq x \leq 1, \quad x^{2} \leq y \leq x, \quad 0 \leq z \leq xy', (x, 0, 1), (y, 'x**2', 'x'), (z, 0, 'x*y'))]: IT(*a)

p = par('cilindriche-e-sferiche', 'Coordinate cilindriche e sferiche', ['coordinate-cilindriche', 'coordinate-sferiche'], scheda=7)
g = gruppo(p, r'Calcolare i seguenti integrali tripli con le coordinate cilindriche o sferiche.')
def CS(liv, tipo, e, D_tex, l1, l2, l3=None):
    """cil: rho in l1, z in l2(rho), theta in l3; sfe: r in l1, phi (angolo con l'asse z) in l2, theta in l3."""
    l3 = l3 or (0, P2)
    if tipo == 'cil': X, Y, Z, J = rho * sp.cos(theta), rho * sp.sin(theta), z, rho; ordine = ((z, *l2), (rho, *l1), (theta, *l3))
    else: X, Y, Z, J = rho * sp.sin(phi) * sp.cos(theta), rho * sp.sin(phi) * sp.sin(theta), rho * sp.cos(phi), rho ** 2 * sp.sin(phi); ordine = ((rho, *l1), (phi, *l2), (theta, *l3))
    h = sp.simplify(S(e).subs({x: X, y: Y, z: Z}, simultaneous=True)); val = esatto(sp.simplify(h) * J, *ordine); f = F_(e, x, y, z)
    def prova():
        import numpy as np; X_, W = np.polynomial.legendre.leggauss(26); g1 = lambda a, b: [((a + b) / 2 + (b - a) / 2 * q, (b - a) / 2 * w) for q, w in zip(X_, W)]; tot = 0; num = lambda q: float(sp.N(S(q)))
        for r, w1 in g1(num(l1[0]), num(l1[1])):
            a, b = (F_(l2[0], rho)(r), F_(l2[1], rho)(r))
            for q, w2 in g1(a, b):
                for th, w3 in g1(num(l3[0]), num(l3[1])):
                    if tipo == 'cil': tot += w1 * w2 * w3 * f(r * math.cos(th), r * math.sin(th), q) * r
                    else: tot += w1 * w2 * w3 * f(r * math.sin(q) * math.cos(th), r * math.sin(q) * math.sin(th), r * math.cos(q)) * r * r * math.sin(q)
        return ok(tot, val, 2e-3)
    E(g, liv, '$$%s$$' % righe(r'\iiint_\Omega %s\,dx\,dy\,dz' % dx2(e), r'\Omega:\ ' + D_tex), rx(val), prova)
for a in [(1, 'cil', 'x**2 + y**2', r'x^{2} + y^{2} \leq 1, \quad 0 \leq z \leq 2', (0, 1), (0, 2)), (1, 'cil', 'z', r'x^{2} + y^{2} \leq 4, \quad 0 \leq z \leq 3', (0, 2), (0, 3)), (1, 'cil', 'z*sqrt(x**2 + y**2)', r'x^{2} + y^{2} \leq 1, \quad 0 \leq z \leq 1', (0, 1), (0, 1)), (1, 'sfe', 'x**2 + y**2 + z**2', r'x^{2} + y^{2} + z^{2} \leq 1', (0, 1), (0, 'pi')), (1, 'sfe', 'sqrt(x**2 + y**2 + z**2)', r'x^{2} + y^{2} + z^{2} \leq 4', (0, 2), (0, 'pi')),
          (2, 'cil', '1', r'x^{2} + y^{2} \leq z \leq 4', (0, 2), ('rho**2', 4)), (2, 'cil', 'z', r'x^{2} + y^{2} \leq z \leq 1', (0, 1), ('rho**2', 1)), (2, 'cil', 'z', r'\sqrt{x^{2} + y^{2}} \leq z \leq 1', (0, 1), ('rho', 1)), (2, 'cil', 'x**2 + y**2', r'\sqrt{x^{2} + y^{2}} \leq z \leq 2', (0, 2), ('rho', 2)), (2, 'sfe', 'z', r'x^{2} + y^{2} + z^{2} \leq 1, \quad z \geq 0', (0, 1), (0, 'pi/2')), (2, 'sfe', 'z**2', r'x^{2} + y^{2} + z^{2} \leq 1', (0, 1), (0, 'pi')), (2, 'sfe', '1/(x**2 + y**2 + z**2)', r'1 \leq x^{2} + y^{2} + z^{2} \leq 9', (1, 3), (0, 'pi')),
          (2, 'cil', 'x', r'x^{2} + y^{2} \leq 4, \quad x \geq 0, \quad 0 \leq z \leq 1', (0, 2), (0, 1), ('-pi/2', 'pi/2')), (3, 'sfe', 'exp(sqrt(x**2 + y**2 + z**2))', r'x^{2} + y^{2} + z^{2} \leq 1', (0, 1), (0, 'pi')), (3, 'sfe', 'z', r'x^{2} + y^{2} + z^{2} \leq 1, \quad z \geq \sqrt{x^{2} + y^{2}}', (0, 1), (0, 'pi/4')), (3, 'cil', '1', r'x^{2} + y^{2} \leq z \leq 2 - x^{2} - y^{2}', (0, 1), ('rho**2', '2 - rho**2')), (3, 'cil', 'z', r'x^{2} + y^{2} \leq 1, \quad 0 \leq z \leq \sqrt{4 - x^{2} - y^{2}}', (0, 1), (0, 'sqrt(4 - rho**2)')), (3, 'sfe', 'x*y*z', r'x^{2} + y^{2} + z^{2} \leq 1, \quad x \geq 0, \quad y \geq 0, \quad z \geq 0', (0, 1), (0, 'pi/2'), (0, 'pi/2'))]: CS(*a)

p = par('aree-volumi-baricentri', 'Aree, volumi e baricentri', ['area-e-volume', 'massa-e-baricentro', 'simmetrie'], scheda=8)
g = gruppo(p, "Calcolare l'area della regione piana.")
def AR(liv, D_tex, a, b, c, d):
    v = esatto('1', (y, c, d), (x, a, b)); f1, f2 = F_(c, x), F_(d, x)
    E(g, liv, '$$D:\\ %s$$' % D_tex, r'\text{Area} = ' + rx(v), lambda: ok(quad(lambda q: f2(q) - f1(q), (float(S(a)), float(S(b)))), v, 1e-3))
for a in [(1, r'x^{2} \leq y \leq 4', -2, 2, 'x**2', 4), (1, r'x^{2} \leq y \leq 2x', 0, 2, 'x**2', '2*x'), (2, r'x^{2} \leq y \leq \sqrt{x}', 0, 1, 'x**2', 'sqrt(x)'), (2, r'x^{2} - 2 \leq y \leq x', -1, 2, 'x**2 - 2', 'x'), (2, r'x^{2} \leq y \leq 2 - x^{2}', -1, 1, 'x**2', '2 - x**2'), (2, r'0 \leq x \leq 1, \quad x \leq y \leq e^{x}', 0, 1, 'x', 'exp(x)'), (3, r'1 \leq x \leq e, \quad 0 \leq y \leq \ln x', 1, 'E', 0, 'log(x)'), (3, r'0 \leq x \leq \frac{\pi}{4}, \quad \sin x \leq y \leq \cos x', 0, 'pi/4', 'sin(x)', 'cos(x)')]: AR(*a)
g = gruppo(p, r'Calcolare il volume del solido.')
def VO(liv, D_tex, h, r1, r2, t1=0, t2=P2):
    val = esatto(S(h) * rho, (rho, r1, r2), (theta, t1, t2)); f = F_(h, rho, theta); R2 = F_(r2, theta)
    E(g, liv, r'$$\Omega:\ %s$$' % D_tex, r'\text{Volume} = ' + rx(val), lambda: ok(quad(lambda th, r: f(r, th) * r, (float(S(t1)), float(S(t2))), (float(S(r1)), R2)), val, 2e-3))
for a in [(1, r'x^{2} + y^{2} \leq 9, \quad 0 \leq z \leq 2', '2', 0, 3), (1, r'0 \leq z \leq 4 - x^{2} - y^{2}', '4 - rho**2', 0, 2), (2, r'\sqrt{x^{2} + y^{2}} \leq z \leq 3', '3 - rho', 0, 3), (2, r'x^{2} + y^{2} \leq 1, \quad 0 \leq z \leq x^{2} + y^{2}', 'rho**2', 0, 1), (2, r'x^{2} + y^{2} \leq 1, \quad 0 \leq z \leq 2 - x', '2 - rho*cos(theta)', 0, 1), (3, r'x^{2} + y^{2} \leq z \leq \sqrt{x^{2} + y^{2}}', 'rho - rho**2', 0, 1), (3, r'x^{2} + y^{2} + z^{2} \leq 4, \quad x^{2} + y^{2} \leq 1', '2*sqrt(4 - rho**2)', 0, 1), (3, r'x^{2} + y^{2} \leq z \leq 2x', '2*rho*cos(theta) - rho**2', 0, '2*cos(theta)', '-pi/2', 'pi/2')]: VO(*a)
g = gruppo(p, r'Determinare il baricentro della lamina piana omogenea che occupa la regione $D$.')
def BA(liv, D_tex, a, b, c, d):
    A_ = esatto('1', (y, c, d), (x, a, b)); xs, ys = [sp.simplify(esatto(q, (y, c, d), (x, a, b)) / A_) for q in ('x', 'y')]; L = (float(S(a)), float(S(b))), (F_(c, x), F_(d, x))
    E(g, liv, '$$D:\\ %s$$' % D_tex, 'G = ' + vet(xs, ys), lambda: all(ok(quad(F_(q, x, y), *L) / quad(lambda *_: 1, *L), w, 2e-3) for q, w in (('x', xs), ('y', ys))))
for a in [(1, r'0 \leq x \leq 3, \quad 0 \leq y \leq 3 - x', 0, 3, 0, '3 - x'), (1, r'0 \leq x \leq 2, \quad 0 \leq y \leq x', 0, 2, 0, 'x'), (2, r'0 \leq x \leq 1, \quad 0 \leq y \leq x^{2}', 0, 1, 0, 'x**2'), (2, r'x^{2} \leq y \leq 1', -1, 1, 'x**2', 1), (2, r'x^{2} \leq y \leq x', 0, 1, 'x**2', 'x'), (3, r'x^{2} + y^{2} \leq 1, \quad y \geq 0', -1, 1, 0, 'sqrt(1 - x**2)'), (3, r'0 \leq x \leq \pi, \quad 0 \leq y \leq \sin x', 0, 'pi', 0, 'sin(x)'), (3, r'0 \leq x \leq 1, \quad 0 \leq y \leq e^{x}', 0, 1, 0, 'exp(x)')]: BA(*a)
