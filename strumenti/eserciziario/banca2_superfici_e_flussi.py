# Eserciziario: Analisi 2 · Superfici, flussi e teoremi di Gauss e Stokes.
from attrezzi2 import *
from banca2_curve_e_integrali_di_linea import campo, der, fl, lavoro, cc
MATERIA, ARGOMENTO = 'analisi-2', 'superfici-e-flussi'
PARAGRAFI = nuova_banca()
P2 = '2*pi'
sup = lambda s: r'\sigma(u, v) = \left( %s \right)' % r',\ '.join(tex(q) for q in s)
def norm(s): a = sp.Matrix([sp.diff(S(q), u) for q in s]); b = sp.Matrix([sp.diff(S(q), v) for q in s]); return a.cross(b).applyfunc(lambda q: sp.simplify(sp.trigsimp(q)))
def nnum(s, p_, q_, h=1e-5):
    f = [mat_(k, u, v) for k in s]; a = [(k(p_ + h, q_) - k(p_ - h, q_)) / (2 * h) for k in f]; b = [(k(p_, q_ + h) - k(p_, q_ - h)) / (2 * h) for k in f]
    return a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]
p = par('vettore-normale', 'Vettore normale e piano tangente', ['superficie-parametrica', 'superficie-regolare', 'vettore-normale', 'piano-tangente'], scheda=1)
g = gruppo(p, r'Calcolare il vettore normale $\sigma_u \times \sigma_v$.')
def VN(liv, *s):
    n = norm(s); E(g, liv, '$$%s$$' % sup(s), r'\sigma_u \times \sigma_v = ' + vet(*n), lambda: all(ok(w, k.subs({u: a, v: b}), 1e-6) for a, b in ((.6, .4), (1.2, .9)) for w, k in zip(nnum(s, a, b), n)))
for a in [(1, 'u', 'v', 'u + v'), (1, 'u', 'v', 'u*v'), (1, 'u', 'v', 'u**2 + v**2'), (1, 'u', 'v', '1 - 2*u + 3*v'), (1, 'cos(u)', 'sin(u)', 'v'), (1, 'u + v', 'u - v', 'u'), (2, 'u*cos(v)', 'u*sin(v)', 'u'), (2, 'u*cos(v)', 'u*sin(v)', 'v'), (2, 'u*cos(v)', 'u*sin(v)', 'u**2'), (2, 'u', 'v', 'exp(u)*sin(v)'), (2, 'u**2', 'u*v', 'v**2'), (3, 'sin(u)*cos(v)', 'sin(u)*sin(v)', 'cos(u)'), (3, '(2 + cos(u))*cos(v)', '(2 + cos(u))*sin(v)', 'sin(u)')]: VN(*a)
g = gruppo(p, r"Scrivere l'equazione del piano tangente alla superficie nel punto corrispondente a $(u_0, v_0)$.")
def PT(liv, s, a, b):
    sb = {u: S(a), v: S(b)}; P = [sp.simplify(S(q).subs(sb)) for q in s]; n = norm(s).subs(sb).applyfunc(sp.simplify); k = sp.sympify(1)
    from functools import reduce
    if all(q.is_rational for q in n): k = reduce(sp.gcd, n)
    n = n / k; pr = next(q for q in n if q != 0); n = -n if pr < 0 else n; d = sp.simplify(sum(q * w for q, w in zip(n, P))); L = sum(q * w for q, w in zip(n, (x, y, z)))
    def prova():
        f = [mat_(q, u, v) for q in s]; a0, b0 = fl(a), fl(b); c = [fl(q) for q in n]; D = fl(d); h = 1e-4; piano = lambda p_, q_: abs(sum(w * r(p_, q_) for w, r in zip(c, f)) - D); return any(abs(q) > 1e-9 for q in c) and piano(a0, b0) < 1e-9 and all(piano(a0 + h * i, b0 + h * j) < 1e-6 for i, j in ((1, 0), (0, 1), (1, 1), (-1, 2)))
    E(g, liv, r'$$%s$$' % righe(sup(s), '(u_0, v_0) = ' + punto((a, b))), rx(L) + ' = ' + rx(d), prova)
for a in [(1, ('u', 'v', 'u**2 + v**2'), 1, 1), (1, ('u', 'v', 'u*v'), 2, 1), (1, ('u + v', 'u - v', 'u*v'), 1, 0), (2, ('u*cos(v)', 'u*sin(v)', 'u'), 1, 0), (2, ('u*cos(v)', 'u*sin(v)', 'v'), 1, 'pi/2'), (2, ('cos(u)', 'sin(u)', 'v'), 'pi/3', 1), (2, ('u**2', 'v**2', 'u + v'), 1, 1), (3, ('sin(u)*cos(v)', 'sin(u)*sin(v)', 'cos(u)'), 'pi/4', 'pi/2'), (3, ('u*cos(v)', 'u*sin(v)', 'u**2'), 1, 'pi/4')]: PT(*a)

def dbl(h, A, B): return sp.simplify(sp.integrate(sp.simplify(sp.integrate(sp.expand(h), (u, S(A[0]), S(A[1])))), (v, S(B[0]), S(B[1]))))
def modn(s): return sp.simplify(sp.sqrt(sp.factor(sp.simplify(sum(q ** 2 for q in norm(s))))))
def num_s(fun, s, A, B): f = [mat_(q, u, v) for q in s]; return quad2(lambda p_, q_: fun(*[k(p_, q_) for k in f], nnum(s, p_, q_)), A, B, 3)
nm = lambda n: sum(q * q for q in n) ** .5
p = par('area-superfici-cartesiane', 'Area di superfici cartesiane', ['superficie-cartesiana', 'area-superficie-cartesiana'], scheda=2)
g = gruppo(p, r'Calcolare l\'area della superficie cartesiana definita sulla regione $D$.')
def AC(liv, f, D_t, X, Y, J, A, B):
    """f(x, y) su D parametrizzato da x = X(u, v), y = Y(u, v), dx dy = J du dv."""
    q = 1 + sp.diff(S(f), x) ** 2 + sp.diff(S(f), y) ** 2; h = sp.simplify(sp.sqrt(sp.simplify(q.subs({x: S(X), y: S(Y)}, simultaneous=True)))) * S(J); I = dbl(h, A, B); s = (X, Y, '(' + sp.sstr(S(f).subs({x: S(X), y: S(Y)}, simultaneous=True)) + ')')
    E(g, liv, '$$%s$$' % righe('z = ' + tex(f), 'D' + D_t), 'A = ' + rx(I), lambda: ok(num_s(lambda a, b, c, n: nm(n), s, A, B), I, 1e-4))
U = sp.symbols('u v', real=True); PU = ('u*cos(v)', 'u*sin(v)', 'u')
rq = lambda a, b, c, d: r' = [%s, %s] \times [%s, %s]' % (a, b, c, d)
for a in [(1, '2*x + 2*y', rq(0, 1, 0, 2), 'u', 'v', '1', (0, 1), (0, 2)), (1, '3 - x + y', rq(0, 2, 0, 2), 'u', 'v', '1', (0, 2), (0, 2)), (1, 'x + 2*y', r':\ x^{2} + y^{2} \leq 4', *PU, (0, 2), (0, P2)), (2, 'x**2 + y**2', r':\ x^{2} + y^{2} \leq 2', *PU, (0, 'sqrt(2)'), (0, P2)), (2, 'sqrt(x**2 + y**2)', r':\ x^{2} + y^{2} \leq 9', *PU, (0, 3), (0, P2)), (2, 'x*y', r':\ x^{2} + y^{2} \leq 3', *PU, (0, 'sqrt(3)'), (0, P2)), (2, '4 - x**2 - y**2', r':\ x^{2} + y^{2} \leq 4', *PU, (0, 2), (0, P2)), (2, 'x**2 - y**2', r':\ x^{2} + y^{2} \leq 1', *PU, (0, 1), (0, P2)),
          (3, 'x**2/2', r':\ 0 \leq x \leq 1, \quad 0 \leq y \leq x', 'u', 'u*v', 'u', (0, 1), (0, 1)), (3, '2*x**(3/2)/3', rq(0, 3, 0, 1), 'u', 'v', '1', (0, 3), (0, 1)), (3, 'sqrt(4 - x**2 - y**2)', r':\ x^{2} + y^{2} \leq 3', *PU, (0, 'sqrt(3)'), (0, P2)), (3, '2*(x**(3/2) + y**(3/2))/3', rq(0, 1, 0, 1), 'u', 'v', '1', (0, 1), (0, 1))]: AC(*a)

p = par('area-superfici-parametriche', 'Area di superfici parametriche e di rotazione', ['area-di-una-superficie', 'area-superficie-di-rotazione'], scheda=3)
dom2 = lambda A, B: r'(u, v) \in \left[ %s, %s \right] \times \left[ %s, %s \right]' % tuple(rx(S(q)) for q in (*A, *B))
g = gruppo(p, r'Calcolare l\'area della superficie parametrica.')
def AP(liv, s, A, B, m=None):
    I = dbl(S(m) if m else modn(s), A, B); E(g, liv, '$$%s$$' % righe(sup(s), dom2(A, B)), 'A = ' + rx(I), lambda: ok(num_s(lambda a, b, c, n: nm(n), s, A, B), I, 1e-4))
for a in [(1, ('u', 'v', 'u + v'), (0, 1), (0, 2)), (1, ('2*cos(u)', '2*sin(u)', 'v'), (0, P2), (0, 3)), (1, ('u + v', 'u - v', 'u'), (0, 1), (0, 1)), (2, ('u*cos(v)', 'u*sin(v)', 'u'), (0, 2), (0, P2), 'sqrt(2)*u'), (2, ('sin(u)*cos(v)', 'sin(u)*sin(v)', 'cos(u)'), (0, 'pi/2'), (0, P2), 'sin(u)'), (2, ('3*sin(u)*cos(v)', '3*sin(u)*sin(v)', '3*cos(u)'), (0, 'pi/3'), (0, P2), '9*sin(u)'), (2, ('u*cos(v)', 'u*sin(v)', 'u**2/2'), (0, 'sqrt(3)'), (0, P2), 'u*sqrt(1 + u**2)'), (3, ('u*cos(v)', 'u*sin(v)', 'v'), (0, 1), (0, P2), 'sqrt(1 + u**2)'), (3, ('(2 + cos(u))*cos(v)', '(2 + cos(u))*sin(v)', 'sin(u)'), (0, P2), (0, P2), '2 + cos(u)')]: AP(*a)
g = gruppo(p, r'Calcolare l\'area della superficie ottenuta dalla rotazione completa del grafico attorno all\'asse $x$.')
def AR(liv, f, a, b, m):
    """m = f(x)·sqrt(1 + f'(x)²) semplificato."""
    I = sp.simplify(2 * sp.pi * sp.integrate(S(m), (x, S(a), S(b)))); F = mat_(f, x); E(g, liv, r'$$y = %s, \qquad x \in \left[ %s, %s \right]$$' % (tex(f), rx(S(a)), rx(S(b))), 'A = ' + rx(I), lambda: ok(quad1(lambda q: 2 * 3.141592653589793 * F(q) * (1 + der(F, q) ** 2) ** .5, a, b), I, 1e-3))
for a in [(1, '2*x', 0, 1, '2*sqrt(5)*x'), (1, 'x + 1', 0, 2, 'sqrt(2)*(x + 1)'), (2, 'sqrt(x)', 0, 2, 'sqrt(x + 1/4)'), (2, 'x**3', 0, 1, 'x**3*sqrt(1 + 9*x**4)'), (2, 'sqrt(4 - x**2)', 0, 1, '2'), (3, 'cosh(x)', 0, 1, 'cosh(x)**2'), (3, 'x**3/3 + 1/(4*x)', 1, 2, '(x**3/3 + 1/(4*x))*(x**2 + 1/(4*x**2))')]: AR(*a)

p = par('integrali-di-superficie', 'Integrali di superficie', ['integrale-di-superficie', 'superficie-parametrica'], scheda=4)
g = gruppo(p, r'Calcolare l\'integrale di superficie $\displaystyle\iint_\Sigma f\,dS$.')
def IS(liv, e, S_t, s, A, B, m):
    I = dbl(sp.simplify(S(e).subs(dict(zip((x, y, z), map(S, s))), simultaneous=True)) * S(m), A, B); f = mat_(e, x, y, z); E(g, liv, '$$%s$$' % righe('f(x, y, z) = ' + tex(e), r'\Sigma:\ ' + S_t), rx(I), lambda: ok(num_s(lambda a, b, c, n: f(a, b, c) * nm(n), s, A, B), I, 1e-4))
sf = lambda r: ('%s*sin(u)*cos(v)' % r, '%s*sin(u)*sin(v)' % r, '%s*cos(u)' % r); co = ('u*cos(v)', 'u*sin(v)', 'u'); ci = lambda r: ('%s*cos(v)' % r, '%s*sin(v)' % r, 'u'); pa_ = ('u*cos(v)', 'u*sin(v)', 'u**2')
for a in [(1, 'x + y + z', r'z = 1 - x - y, \quad (x, y) \in [0, 1] \times [0, 1]', ('u', 'v', '1 - u - v'), (0, 1), (0, 1), 'sqrt(3)'), (1, 'x*y', r'z = 2x + 2y, \quad (x, y) \in [0, 1] \times [0, 2]', ('u', 'v', '2*u + 2*v'), (0, 1), (0, 2), '3'), (1, 'z', r'x^{2} + y^{2} = 1, \quad 0 \leq z \leq 2', ci(1), (0, 2), (0, P2), '1'), (1, 'z', r'x^{2} + y^{2} + z^{2} = 1, \quad z \geq 0', sf(1), (0, 'pi/2'), (0, P2), 'sin(u)'), (2, 'x**2 + y**2', r'z = \sqrt{x^{2} + y^{2}}, \quad 0 \leq z \leq 1', co, (0, 1), (0, P2), 'sqrt(2)*u'), (2, 'z**2', r'x^{2} + y^{2} + z^{2} = 4', sf(2), (0, 'pi'), (0, P2), '4*sin(u)'), (2, 'x**2', r'x^{2} + y^{2} = 4, \quad 0 \leq z \leq 1', ci(2), (0, 1), (0, P2), '2'),
          (2, 'x**2 + y**2', r'x^{2} + y^{2} + z^{2} = 1', sf(1), (0, 'pi'), (0, P2), 'sin(u)'), (2, 'z', r'z = \sqrt{x^{2} + y^{2}}, \quad 1 \leq z \leq 2', co, (1, 2), (0, P2), 'sqrt(2)*u'), (3, 'sqrt(1 + 4*z)', r'z = x^{2} + y^{2}, \quad 0 \leq z \leq 1', pa_, (0, 1), (0, P2), 'u*sqrt(1 + 4*u**2)'), (3, 'z', r'z = x^{2} + y^{2}, \quad 0 \leq z \leq 2', pa_, (0, 'sqrt(2)'), (0, P2), 'u*sqrt(1 + 4*u**2)'), (3, 'x*y*z', r'x^{2} + y^{2} + z^{2} = 1, \quad x \geq 0, \quad y \geq 0, \quad z \geq 0', sf(1), (0, 'pi/2'), (0, 'pi/2'), 'sin(u)'), (3, 'sqrt(x**2 + y**2)', r'\sigma(u, v) = (u\cos v,\ u\sin v,\ v), \quad (u, v) \in [0, 1] \times [0, 2\pi]', ('u*cos(v)', 'u*sin(v)', 'v'), (0, 1), (0, P2), 'sqrt(1 + u**2)')]: IS(*a)

p = par('divergenza-e-rotore', 'Divergenza e rotore', ['divergenza', 'rotore', 'proprieta-divergenza-rotore'], scheda=5)
g = gruppo(p, r'Calcolare la divergenza e il rotore del campo.')
dv = lambda F: sp.simplify(sum(sp.diff(S(q), k) for q, k in zip(F, (x, y, z))))
def rot(F): f = [S(q) for q in F]; return [sp.simplify(q) for q in (sp.diff(f[2], y) - sp.diff(f[1], z), sp.diff(f[0], z) - sp.diff(f[2], x), sp.diff(f[1], x) - sp.diff(f[0], y))]
def DR(liv, *F):
    d, r = dv(F), rot(F)
    def prova():
        for q in PROVE3:
            J = [[parz(fn(k, x, y, z), i, q) for i in range(3)] for k in F]; num = [J[0][0] + J[1][1] + J[2][2], J[2][1] - J[1][2], J[0][2] - J[2][0], J[1][0] - J[0][1]]
            if not all(abs(a - fn(b, x, y, z)(*q)) < 1e-8 for a, b in zip(num, [d, *r])): return False
        return True
    E(g, liv, '$$%s$$' % campo(F), righe(r'\operatorname{div} F = ' + rx(d), r'\operatorname{rot} F = ' + vet(*r)), prova)
for a in [(1, 'x', 'y', 'z'), (1, 'y', 'z', 'x'), (1, 'x*y', 'y*z', 'z*x'), (1, 'x**2', 'y**2', 'z**2'), (1, '-y', 'x', 'z'), (1, 'x*z', 'y', 'x'), (2, 'x**2*y', 'y*z', 'x*z**2'), (2, 'exp(x)', 'x*y', 'y*z'), (2, 'y*z', 'x*z', 'x*y'), (2, 'sin(y)', 'cos(x)', 'z'), (2, 'x*exp(y)', 'y*exp(z)', 'z*exp(x)'), (2, 'x*y*z', 'x', 'y**2'), (3, 'exp(x*y)', 'log(1 + z**2)', 'x*z'), (3, 'x*y**2', 'y*z**2', 'z*x**2'), (3, 'y*cos(z)', 'x*cos(z)', '-x*y*sin(z)')]: DR(*a)

p = par('flussi-calcolo-diretto', 'Flussi con il calcolo diretto', ['flusso', 'flusso-superficie-cartesiana', 'superficie-orientata'], scheda=6)
g = gruppo(p, r'Calcolare il flusso del campo $F$ attraverso la superficie $\Sigma$, orientata nel modo indicato.')
SU, ES = r'\text{normale con terza componente positiva}', r'\text{normale uscente dall\'asse } z'.replace("\\'", "'")
def FD(liv, F, S_t, s, A, B, ori=SU, segno=1):
    n = norm(s); sb = dict(zip((x, y, z), map(S, s))); h = sp.simplify(sum(S(q).subs(sb, simultaneous=True) * k for q, k in zip(F, n))); I = sp.simplify(segno * dbl(sp.expand(h), A, B)); f = [mat_(q, x, y, z) for q in F]
    def prova():   # il verso della normale si controlla in un punto interno
        a, b = (fl(A[0]) + fl(A[1])) / 2 + .01, (fl(B[0]) + fl(B[1])) / 2 + .37; q = [segno * k for k in nnum(s, a, b)]; P = [mat_(k, u, v)(a, b) for k in s]; verso = q[2] > 0 if ori == SU else q[0] * P[0] + q[1] * P[1] > 0 if ori == ES else sum(i * j for i, j in zip(q, P)) > 0
        return verso and ok(segno * num_s(lambda i, j, k, m: sum(r(i, j, k) * w for r, w in zip(f, m)), s, A, B), I, 1e-4)
    E(g, liv, '$$%s$$' % righe(campo(F), r'\Sigma:\ ' + S_t, ori), r'\Phi = ' + rx(I), prova)
OR = r"\text{normale uscente dalla sfera}"
for a in [(1, ('x', 'y', 'z'), r'z = 1 - x - y, \quad x \geq 0, \quad y \geq 0, \quad z \geq 0', ('u*(1 - v)', 'u*v', '1 - u'), (0, 1), (0, 1)), (1, ('0', '0', 'z'), r'z = x + y, \quad (x, y) \in [0, 1] \times [0, 1]', ('u', 'v', 'u + v'), (0, 1), (0, 1)), (1, ('y', 'x', '2'), r'z = x^{2} + y^{2}, \quad (x, y) \in [0, 1] \times [0, 1]', ('u', 'v', 'u**2 + v**2'), (0, 1), (0, 1)), (1, ('x', 'y', '0'), r'x^{2} + y^{2} = 4, \quad 0 \leq z \leq 3', ('2*cos(u)', '2*sin(u)', 'v'), (0, P2), (0, 3), ES), (2, ('x', 'y', 'z'), r'z = x^{2} + y^{2}, \quad x^{2} + y^{2} \leq 1', pa_, (0, 1), (0, P2)), (2, ('x', 'y', '1'), r'z = \sqrt{x^{2} + y^{2}}, \quad 0 \leq z \leq 1', co, (0, 1), (0, P2)),
          (2, ('0', '0', 'z'), r'x^{2} + y^{2} + z^{2} = 1, \quad z \geq 0', sf(1), (0, 'pi/2'), (0, P2), OR), (2, ('x', 'y', 'z'), r'x^{2} + y^{2} + z^{2} = 4, \quad z \geq 0', sf(2), (0, 'pi/2'), (0, P2), OR), (2, ('y', '-x', 'z**2'), r'z = 4 - x^{2} - y^{2}, \quad z \geq 0', ('u*cos(v)', 'u*sin(v)', '4 - u**2'), (0, 2), (0, P2)), (2, ('x*z', 'y*z', '0'), r'x^{2} + y^{2} = 1, \quad 0 \leq z \leq 2', ('cos(u)', 'sin(u)', 'v'), (0, P2), (0, 2), ES), (2, ('x', '2*y', 'z'), r'z = x*y'.replace('x*y', 'xy') + r', \quad (x, y) \in [0, 1] \times [0, 2]', ('u', 'v', 'u*v'), (0, 1), (0, 2)), (3, ('x**2', 'y**2', 'z'), r'z = x^{2} + y^{2}, \quad x^{2} + y^{2} \leq 1', pa_, (0, 1), (0, P2)), (3, ('x*z', 'y*z', 'z**2'), r'x^{2} + y^{2} + z^{2} = 1, \quad z \geq 0', sf(1), (0, 'pi/2'), (0, P2), OR), (3, ('y', 'x', 'z'), r'\sigma(u, v) = (u\cos v,\ u\sin v,\ v), \quad (u, v) \in [0, 1] \times [0, 2\pi]', ('u*cos(v)', 'u*sin(v)', 'v'), (0, 1), (0, P2))]: FD(*a)

p = par('teorema-della-divergenza', 'Flussi con il teorema della divergenza', ['teorema-della-divergenza', 'divergenza', 'dominio-regolare'], scheda=7)
g = gruppo(p, r'Calcolare con il teorema della divergenza il flusso uscente del campo $F$ dal bordo del solido $\Omega$.')
rr, th, ph = sp.symbols('rr th ph', positive=True)
def TD(liv, F, O_t, tipo, *L):
    d = dv(F)
    if tipo == 'box': I = sp.integrate(sp.expand(d), (z, L[4], L[5]), (y, L[2], L[3]), (x, L[0], L[1])); facce = [(('u', 'v', str(L[5])), L[0:2], L[2:4], 1), (('u', 'v', str(L[4])), L[0:2], L[2:4], -1), ((str(L[1]), 'u', 'v'), L[2:4], L[4:6], 1), ((str(L[0]), 'u', 'v'), L[2:4], L[4:6], -1), (('v', str(L[3]), 'u'), L[4:6], L[0:2], 1), (('v', str(L[2]), 'u'), L[4:6], L[0:2], -1)]
    elif tipo == 'sfera': R = L[0]; I = sp.integrate(sp.integrate(sp.integrate(sp.expand(d.subs({x: rr * sp.sin(ph) * sp.cos(th), y: rr * sp.sin(ph) * sp.sin(th), z: rr * sp.cos(ph)}, simultaneous=True) * rr ** 2 * sp.sin(ph)), (rr, 0, S(R))), (ph, 0, sp.pi)), (th, 0, 2 * sp.pi)); facce = [(sf(R), (0, 'pi'), (0, P2), 1)]
    else:   # solido di rotazione: rho in [0, R], z tra g1(rho) e g2(rho)
        R, g1, g2 = L; f1, f2 = (S(q).subs(LOC['u'], rr) if not isinstance(q, int) else sp.Integer(q) for q in (g1, g2)); I = sp.integrate(sp.integrate(sp.expand(sp.integrate(sp.expand(d.subs({x: rr * sp.cos(th), y: rr * sp.sin(th)}, simultaneous=True) * rr), (z, f1, f2))), (rr, 0, S(R))), (th, 0, 2 * sp.pi))
        facce = [(('u*cos(v)', 'u*sin(v)', str(g2)), (0, R), (0, P2), 1), (('u*cos(v)', 'u*sin(v)', str(g1)), (0, R), (0, P2), -1)]
        if abs(fl(S(str(g2)).subs(u, S(R))) - fl(S(str(g1)).subs(u, S(R)))) > 1e-9: facce.append((('%s*cos(u)' % R, '%s*sin(u)' % R, 'v'), (0, P2), (str(S(str(g1)).subs(u, S(R))), str(S(str(g2)).subs(u, S(R)))), 1))
    I = sp.simplify(I); f = [mat_(q, x, y, z) for q in F]
    def prova(): return ok(sum(k * num_s(lambda a, b, c, m: sum(r(a, b, c) * w for r, w in zip(f, m)), s, A, B) for s, A, B, k in facce), I, 1e-4)
    E(g, liv, '$$%s$$' % righe(campo(F), r'\Omega' + O_t), r'\Phi = ' + rx(I), prova)
cubo = lambda *q: r' = [%s, %s] \times [%s, %s] \times [%s, %s]' % q
for a in [(1, ('x', 'y', 'z'), cubo(0, 1, 0, 1, 0, 1), 'box', 0, 1, 0, 1, 0, 1), (1, ('x**2', 'y', 'z'), cubo(0, 1, 0, 2, 0, 1), 'box', 0, 1, 0, 2, 0, 1), (1, ('2*x', '3*y', '-z'), r':\ x^{2} + y^{2} + z^{2} \leq 1', 'sfera', 1), (1, ('x + y', 'y + z', 'z + x'), r':\ x^{2} + y^{2} + z^{2} \leq 4', 'sfera', 2), (1, ('x', 'y', 'z'), r':\ x^{2} + y^{2} \leq 1, \quad 0 \leq z \leq 3', 'rot', 1, 0, 3), (2, ('x*y', 'y*z', 'x*z'), cubo(0, 1, 0, 1, 0, 1), 'box', 0, 1, 0, 1, 0, 1), (2, ('x**3', 'y**3', 'z**3'), r':\ x^{2} + y^{2} + z^{2} \leq 1', 'sfera', 1), (2, ('x', 'y', 'z**2'), r':\ x^{2} + y^{2} \leq 4, \quad 0 \leq z \leq 1', 'rot', 2, 0, 1), (2, ('x', 'y', 'z'), r':\ x^{2} + y^{2} \leq z \leq 1', 'rot', 1, 'u**2', 1), (2, ('x*z', 'y*z', 'x'), r':\ x^{2} + y^{2} \leq 1, \quad 0 \leq z \leq 2', 'rot', 1, 0, 2), (2, ('y', 'x', 'z'), r':\ \sqrt{x^{2} + y^{2}} \leq z \leq 2', 'rot', 2, 'u', 2), (2, ('x**2', 'y**2', 'z**2'), cubo(0, 1, 0, 1, 0, 2), 'box', 0, 1, 0, 1, 0, 2),
          (3, ('x**3', 'y**3', 'z'), r':\ x^{2} + y^{2} \leq z \leq 4', 'rot', 2, 'u**2', 4), (3, ('x*y**2', 'y*x**2', 'z'), r':\ 0 \leq z \leq 1 - x^{2} - y^{2}', 'rot', 1, 0, '1 - u**2'), (3, ('x*exp(z)', 'y*exp(z)', 'x*y'), r':\ x^{2} + y^{2} \leq 1, \quad 0 \leq z \leq 1', 'rot', 1, 0, 1), (3, ('x*z', 'y*z', 'z**2'), r':\ x^{2} + y^{2} \leq z \leq \sqrt{x^{2} + y^{2}}', 'rot', 1, 'u**2', 'u')]: TD(*a)

p = par('teorema-di-stokes', 'Circuitazioni con il teorema di Stokes', ['teorema-di-stokes', 'rotore', 'orientazione-coerente'], scheda=8)
g = gruppo(p, r'Calcolare con il teorema di Stokes la circuitazione del campo $F$ lungo il bordo della superficie $\Sigma$. La superficie è orientata con la normale di terza componente positiva e il bordo ha l\'orientazione coerente.')
def ST(liv, F, S_t, s, A, B, bordo):
    n = norm(s); r = rot(F); sb = dict(zip((x, y, z), map(S, s))); I = dbl(sp.expand(sp.simplify(sum(q.subs(sb, simultaneous=True) * k for q, k in zip(r, n)))), A, B)
    def prova(): q = nnum(s, (fl(A[0]) + fl(A[1])) / 2, .3); return q[2] > 0 and ok(sum(lavoro(F, c, a, b)[1]() for c, a, b in bordo), I, 1e-4)
    E(g, liv, '$$%s$$' % righe(campo(F), r'\Sigma:\ ' + S_t), rx(I), prova)
cz = lambda r, h: [(('%s*cos(t)' % r, '%s*sin(t)' % r, str(h)), 0, P2)]
trg = (r'x + y + z = 1, \quad x \geq 0, \quad y \geq 0, \quad z \geq 0', ('u*(1 - v)', 'u*v', '1 - u'), (0, 1), (0, 1), [(('1 - t', 't', '0'), 0, 1), (('0', '1 - t', 't'), 0, 1), (('t', '0', '1 - t'), 0, 1)])
def tetto(h, H): return ('u', 'v', h), (0, 1), (0, 1), [((a, b, sp.sstr(S(h).subs({u: S(a), v: S(b)}, simultaneous=True))), 0, 1) for a, b in (('t', '0'), ('1', 't'), ('1 - t', '1'), ('0', '1 - t'))]
for a in [(1, ('-y', 'x', 'z'), r'z = 4 - x^{2} - y^{2}, \quad z \geq 0', ('u*cos(v)', 'u*sin(v)', '4 - u**2'), (0, 2), (0, P2), cz(2, 0)), (1, ('y', 'z', 'x'), *trg), (1, ('z', 'x', 'y'), r'x^{2} + y^{2} + z^{2} = 1, \quad z \geq 0', sf(1), (0, 'pi/2'), (0, P2), cz(1, 0)), (1, ('0', 'x', '0'), r'z = x^{2} + y^{2}, \quad z \leq 1', pa_, (0, 1), (0, P2), cz(1, 1)), (2, ('y*z', 'x*z', 'x*y'), r'z = \sqrt{x^{2} + y^{2}}, \quad z \leq 3', co, (0, 3), (0, P2), cz(3, 3)), (2, ('-y*z', 'x*z', '0'), r'z = x^{2} + y^{2}, \quad z \leq 4', pa_, (0, 2), (0, P2), cz(2, 4)), (2, ('x*y', 'y*z', 'z*x'), *trg), (2, ('-y**3', 'x**3', 'z**3'), r'x^{2} + y^{2} + z^{2} = 1, \quad z \geq 0', sf(1), (0, 'pi/2'), (0, P2), cz(1, 0)), (2, ('y**2', 'z**2', 'x**2'), *trg), (2, ('y', '-x', 'x*y'), r'z = x + y, \quad (x, y) \in [0, 1] \times [0, 1]', *tetto('u + v', 0)),
          (3, ('z', 'x*y', 'x'), r'z = xy, \quad (x, y) \in [0, 1] \times [0, 1]', *tetto('u*v', 0)), (3, ('x**2*z', 'x*y**2', 'z**2'), r'z = 1 - x, \quad x^{2} + y^{2} \leq 1', ('u*cos(v)', 'u*sin(v)', '1 - u*cos(v)'), (0, 1), (0, P2), [(('cos(t)', 'sin(t)', '1 - cos(t)'), 0, P2)]), (3, ('y', '2*z', '3*x'), r'z = y, \quad x^{2} + y^{2} \leq 1', ('u*cos(v)', 'u*sin(v)', 'u*sin(v)'), (0, 1), (0, P2), [(('cos(t)', 'sin(t)', 'sin(t)'), 0, P2)])]: ST(*a)
