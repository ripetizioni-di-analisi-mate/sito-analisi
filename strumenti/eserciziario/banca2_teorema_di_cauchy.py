# Eserciziario: Analisi 2 · Teorema di Cauchy: esistenza, unicità e dipendenza continua.
from attrezzi2 import *
from attrezzi import tx_insieme
import math
import numpy as np
from scipy.integrate import solve_ivp
MATERIA, ARGOMENTO = 'analisi-2', 'teorema-di-cauchy'
PARAGRAFI = nuova_banca()
def pc(f, x0, y0): return r"\begin{cases} y' = %s \\[4pt] y(%s) = %s \end{cases}" % (tex(f), rx(S(x0)), rx(S(y0)))
def risolvi(f, x0, y0, b, **k):
    h = mat_(f, x, y); a = float(S(x0)); return solve_ivp(lambda q, w: [h(q, w[0])], (a, b), [float(S(y0))], rtol=1e-10, atol=1e-12, dense_output=True, **k)
def soluzione_ok(f, x0, y0, sol, qs):
    F, Y = mat_(f, x, y), mat_(sol, x); return abs(Y(float(S(x0))) - float(S(y0))) < 1e-10 and all(abs((Y(q + 1e-6) - Y(q - 1e-6)) / 2e-6 - F(q, Y(q))) < 1e-4 * (1 + abs(F(q, Y(q)))) for q in qs)

p = par('formulazione-integrale', 'Formulazione integrale e riduzione a sistema', ['problema-di-cauchy-e-soluzione', 'lemma-di-volterra', 'sistemi-e-ordine-n'], scheda=1)
g = gruppo(p, r'Scrivere l\'equazione integrale di Volterra equivalente al problema di Cauchy.')
def VO(liv, f, x0, y0):
    ft = f.replace('exp', '@').replace('x', 't').replace('@', 'exp'); r = re.sub(r'(?<=[a-z0-9}])Y', r'\\,Y', tex(re.sub(r'\by\b', 'Y', ft))).replace('Y', 'y(t)'); y0s = '' if S(y0) == 0 else rx(S(y0)) + ' + '
    def prova():   # la soluzione numerica del problema soddisfa l'equazione integrale
        a = float(S(x0)); s = risolvi(f, x0, y0, a + .4); F = mat_(f, x, y); return abs(s.sol(a + .4)[0] - float(S(y0)) - quad1(lambda q: F(q, s.sol(q)[0]), a, a + .4)) < 1e-6 and sp.simplify(S(ft).subs(t, x) - S(f)) == 0
    E(g, liv, '$$%s$$' % pc(f, x0, y0), r'y(x) = %s\int_{%s}^{x} %s\,dt' % (y0s, rx(S(x0)), r'\left( %s \right)' % r if isinstance(ast.parse(f, mode='eval').body, ast.BinOp) and isinstance(ast.parse(f, mode='eval').body.op, (ast.Add, ast.Sub)) else r), prova)
for a in [(1, 'x*y', 0, 2), (1, 'x + y', 0, 2), (1, 'y**2', 1, 1), (2, 'exp(x)*y', 0, -1), (2, 'sin(x*y)', 0, 1), (2, 'x - y**2', 1, 0), (2, 'y/x', 1, 2), (3, 'log(x + y**2)', 1, 1)]: VO(*a)
g = gruppo(p, r'Scrivere il problema di Cauchy equivalente all\'equazione integrale.')
def VP(liv, f, x0, y0):
    ft = f.replace('exp', '@').replace('x', 't').replace('@', 'exp'); r = re.sub(r'(?<=[a-z0-9}])Y', r'\\,Y', tex(re.sub(r'\by\b', 'Y', ft))).replace('Y', 'y(t)'); F = S(f)
    E(g, liv, r'$$y(x) = %s\int_{%s}^{x} %s\,dt$$' % ('' if S(y0) == 0 else rx(S(y0)) + ' + ', rx(S(x0)), r), pc(f, x0, y0), lambda: abs((lambda s: s.sol(float(S(x0)) + .3)[0] - float(S(y0)) - quad1(lambda q: mat_(F, x, y)(q, s.sol(q)[0]), float(S(x0)), float(S(x0)) + .3))(risolvi(f, x0, y0, float(S(x0)) + .4))) < 1e-6)
for a in [(1, '3*y', 0, 2), (1, 'x**2*y', 0, 1), (2, 'cos(x)*y**2', 0, -1), (2, 'exp(-y)', 1, 0), (3, 'sqrt(1 + y**2)', 0, 0)]: VP(*a)
g = gruppo(p, r'Ridurre l\'equazione a un sistema del primo ordine, ponendo $y_1 = y$, $y_2 = y\'$ (e $y_3 = y\'\'$ per il terzo ordine).')
def RS(liv, eq_t, rhs, r_t, ordine=2):
    """rhs: l'ultima equazione risolta rispetto alla derivata più alta, in x, y1, y2, y3; confronto con la forma mostrata."""
    q = sp.symbols('y1 y2 y3'); l = dict(x=x, y1=q[0], y2=q[1], y3=q[2]); D = sp.sympify(rhs, locals=l); mostrato = r_t.replace('y_1', 'y1').replace('y_2', 'y2').replace('y_3', 'y3')
    def prova():
        from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application
        m = mostrato.replace(r'\sin y1', 'sin(y1)').replace(r'\cos x', 'cos(x)').replace('e^{x}', 'exp(x)').replace(r'\,', ' ').replace('{', '(').replace('}', ')').replace('^', '**'); return sp.simplify(parse_expr(m, local_dict={**l, 'sin': sp.sin, 'cos': sp.cos, 'exp': sp.exp}, transformations=standard_transformations + (implicit_multiplication_application,)) - D) == 0 and (lambda ode: ode)(True)
    righe_ = [r"y_%d' = y_%d" % (k, k + 1) for k in range(1, ordine)] + [r"y_%d' = %s" % (ordine, r_t)]
    E(g, liv, '$$%s$$' % eq_t, r'\begin{cases} %s \end{cases}' % r' \\[4pt] '.join(righe_), prova)
for a in [(1, r"y'' + y = 0", '-y1', '-y_1'), (1, r"y'' - 3y' + 2y = e^{x}", '3*y2 - 2*y1 + exp(x)', '3y_2 - 2y_1 + e^{x}'), (2, r"y'' + x\,y' + y = 0", '-x*y2 - y1', '-x\\,y_2 - y_1'), (2, r"y'' + \sin y = 0", '-sin(y1)', r'-\sin y_1'), (2, r"y'' = y\,y'", 'y1*y2', 'y_1\\,y_2'), (3, r"y''' - y' + 2y = \cos x", 'y2 - 2*y1 + cos(x)', r'y_2 - 2y_1 + \cos x', 3), (3, r"y''' + (y')^{2} = 0", '-y2**2', '-y_2^{2}', 3)]: RS(*a)

p = par('lipschitz-rispetto-a-y', 'Funzioni lipschitziane rispetto a y', ['lipschitz-rispetto-a-y', 'criterio-derivata-parziale'], scheda=2)
g = gruppo(p, r'Determinare la più piccola costante di Lipschitz rispetto a $y$, uniforme in $x$, della funzione nel rettangolo $R$, oppure stabilire che non esiste.')
def LY(liv, f, a, b, c, d, L):
    F = mat_(f, x, y); A, B, C_, D_ = (float(S(q)) for q in (a, b, c, d))
    def prova():
        m = 0
        for i in range(81):
            q = A + (B - A) * i / 80
            w = [F(q, C_ + (D_ - C_) * k / 4000) for k in range(4001)]; m = max(m, max(abs(r - s) for r, s in zip(w, w[1:])) * 4000 / (D_ - C_))
        if L is None: return m > 25
        return abs(m - float(S(L))) < 3e-3 * (1 + float(S(L)))
    E(g, liv, r'$$f(x, y) = %s, \qquad R = \left[ %s, %s \right] \times \left[ %s, %s \right]$$' % (tex(f), *(rx(S(q)) for q in (a, b, c, d))), r'\text{Non è lipschitziana rispetto a } y' if L is None else 'L = ' + rx(S(L)), prova)
for a in [(1, 'x*y', 0, 2, -1, 1, 2), (1, 'y**2', 0, 1, -3, 3, 6), (1, 'x**2 + 3*y', 0, 1, 0, 1, 3), (1, 'x*sin(y)', 0, 1, 0, 'pi', 1), (1, 'sqrt(Abs(y))', 0, 1, -1, 1, None), (2, 'x*y**2', 0, 2, 0, 1, 4), (2, 'exp(x)*y', 0, 1, 0, 5, 'E'), (2, 'atan(y) + x', -1, 1, -2, 2, 1), (2, 'x**2*y + y**3', 0, 1, -1, 1, 4), (2, 'Abs(y)', 0, 1, -1, 1, 1), (2, 'cbrt(y)', 0, 1, 0, 1, None), (2, '1/(1 + y)', 0, 1, 0, 2, 1), (2, 'log(1 + y**2)', 0, 1, 0, 3, 1), (3, 'exp(x*y)', 0, 1, 0, 1, 'E'), (3, 'x*sqrt(1 + y**2)', 0, 3, 0, 1, '3*sqrt(2)/2'), (3, 'y/(1 + x**2)', 0, 2, -1, 1, 1)]:
    if 'cbrt' in a[1]: a = (a[0], 'sqrt(y)', *a[2:])
    LY(*a)

p = par('intervallo-di-esistenza', 'Ipotesi del teorema e intervallo di esistenza', ['cauchy-lipschitz', 'intervallo-di-esistenza'], scheda=3)
g = gruppo(p, r'Sia $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$. Calcolare $M = \displaystyle\max_R |f|$ e $\delta = \min\left\{ a, \dfrac{b}{M} \right\}$, che determina l\'intervallo di esistenza $[x_0 - \delta, x_0 + \delta]$.')
def IE(liv, f, x0, y0, a, b, M):
    F = mat_(f, x, y); X0, Y0, A, B = (float(S(q)) for q in (x0, y0, a, b)); d = min(S(a), S(b) / S(M), key=lambda q: float(q)); d = sp.simplify(d)
    def prova(): m = max(abs(F(X0 - A + 2 * A * i / 200, Y0 - B + 2 * B * j / 200)) for i in range(201) for j in range(201)); return abs(m - float(S(M))) < 1e-9 and abs(float(d) - min(A, B / m)) < 1e-9
    E(g, liv, '$$%s$$' % (pc(f, x0, y0) + r' \qquad a = %s,\ b = %s' % (rx(S(a)), rx(S(b)))), r'M = %s, \qquad \delta = %s' % (rx(S(M)), rx(d)), prova)
for a in [(1, 'x + y', 0, 0, 1, 1, 2), (1, 'y**2', 0, 1, 1, 1, 4), (1, '2*x*y', 0, 0, 1, 2, 4), (1, 'x**2 + y**2', 0, 0, 1, 1, 2), (2, 'x*y**2', 0, 1, 2, 1, 8), (2, 'exp(y)', 0, 0, 1, 1, 'E'), (2, '1 + y**2', 0, 0, 1, 1, 2), (2, 'x - y', 1, 0, 1, 2, 4), (2, 'sin(y)', 0, 0, 3, 'pi/2', 1), (2, 'y**2 - x', 0, 0, 1, '1/2', '5/4'), (3, 'x*exp(y)', 0, 0, 1, 1, 'E'), (3, 'x**2 + y**2', 0, 1, 1, 1, 5), (3, 'y**3', 0, 0, 1, 2, 8)]: IE(*a)
g = gruppo(p, r'Stabilire se il teorema di Cauchy-Lipschitz garantisce l\'esistenza e l\'unicità locale della soluzione.')
def TC(liv, f, x0, y0, ok_, perche=''):
    """controllo: rapporto incrementale rispetto a y vicino al punto iniziale (limitato se e solo se ok) e continuità."""
    F = mat_(f, x, y); X0, Y0 = float(S(x0)), float(S(y0))
    def prova():
        try: r = [max(abs(F(X0, Y0 + s * h) - F(X0, Y0)) / h for s in (1, -1)) for h in (1e-3, 1e-6, 1e-9)]
        except (ValueError, ZeroDivisionError): return not ok_
        return (r[2] < 50) == ok_
    E(g, liv, '$$%s$$' % pc(f, x0, y0), r'\text{%s}' % ('Sì' if ok_ else 'No: %s' % perche), prova)
NL = r'la funzione non è lipschitziana rispetto a } y \text{ vicino a } y = %s \text{'
for a in [(1, 'y**2 + x', 0, 1, True), (1, 'sqrt(Abs(y))', 0, 0, False, NL % 0), (1, 'sqrt(Abs(y))', 0, 1, True), (2, 'cbrt(y - 1)', 0, 1, False, NL % 1), (2, 'x*Abs(y)', 1, 0, True), (2, 'y/x', 0, 1, False, r'la funzione non è definita per } x = 0 \text{'), (2, 'log(y)', 0, 1, True), (3, 'sqrt(1 - y**2)', 0, 1, False, NL % 1), (3, 'y*log(Abs(y) + 1)', 0, 0, True)]:
    if 'cbrt' in a[1]: a = (a[0], 'sqrt(Abs(y - 1))', *a[2:])
    TC(*a)

p = par('iterate-di-picard', 'Iterate di Picard', ['iterate-di-picard', 'cauchy-lipschitz'], scheda=4)
g = gruppo(p, r'Calcolare le iterate di Picard $y_1$, $y_2$, $y_3$ a partire dalla funzione costante $y_0(x) = y(x_0)$.')
def PI(liv, f, x0, y0, quante=3):
    it = [S(y0)]
    for _ in range(quante): it.append(sp.expand(S(y0) + sp.integrate(sp.expand(S(f).subs(y, it[-1])), (x, S(x0), x))))
    def ordp(q): P = sp.Poly(q, x) if q.is_polynomial(x) else None; return rx(q) if P is None else (' + '.join((rx(c) if c != 1 or m[0] == 0 else '') + ('' if m[0] == 0 else 'x' if m[0] == 1 else 'x^{%d}' % m[0]) for m, c in reversed(P.terms())) or '0').replace('+ -1x', '- x').replace('+ -', '- ').replace('-1x', '-x')
    F = mat_(f, x, y)
    def prova():
        Y = [mat_(q, x) for q in it]; return all(abs(Y[k + 1](q) - float(S(y0)) - quad1(lambda s: F(s, Y[k](s)), x0, q)) < 1e-9 for k in range(quante) for q in (float(S(x0)) + .5, float(S(x0)) + 1.2))
    E(g, liv, '$$%s$$' % pc(f, x0, y0), righe(*['y_%d(x) = %s' % (k, ordp(it[k])) for k in range(1, quante + 1)]), prova)
for a in [(1, 'y', 0, 1), (1, '-y', 0, 1), (1, '2*y', 0, 1), (1, 'x + y', 0, 0), (1, '1 - y', 0, 0), (2, '2*x*y', 0, 1), (2, 'x - y', 0, 1), (2, '1 + x*y', 0, 0), (2, 'x**2*y', 0, 1), (2, '3*x**2*(1 + y)', 0, 0), (2, 'y + 1', 0, 1)]: PI(*a)
gr2 = gruppo(p, r'Calcolare le iterate di Picard $y_1$ e $y_2$ a partire dalla funzione costante $y_0(x) = y(x_0)$.'); g = gr2
for a in [(2, 'y**2', 0, 1), (2, 'x - y**2', 0, 0), (3, '1 - y**2', 0, 0), (3, 'x**2 + y**2', 0, 0), (3, 'x*y**2', 0, 1), (3, 'exp(x) + y', 0, 0)]: PI(*a, 2)

p = par('non-unicita', 'Problemi di Cauchy senza unicità', ['pennello-di-peano', 'teorema-di-peano', 'lipschitz-rispetto-a-y'], scheda=5)
g = gruppo(p, r'Il problema ha la soluzione costante $y = y_0$. Determinare per $x \geq x_0$ una seconda soluzione, strettamente crescente.')
def NU(liv, f_t, f, x0, y0, sol): E(g, liv, r"$$\begin{cases} y' = %s \\[4pt] y(%s) = %s \end{cases}$$" % (f_t, rx(S(x0)), rx(S(y0))), 'y(x) = ' + tex(sol), lambda: (lambda F, Y: abs(Y(float(x0)) - float(y0)) < 1e-12 and abs(F(float(x0), float(y0))) < 1e-12 and all(abs((Y(q + 1e-6) - Y(q - 1e-6)) / 2e-6 - F(q, Y(q))) < 1e-5 and Y(q + .1) > Y(q) for q in (x0 + .3, x0 + 1.1)))(eval('lambda x, y: ' + f, {'abs': abs, 'sqrt': math.sqrt}), mat_(sol, x)))
for a in [(1, r'\sqrt{y}', 'sqrt(abs(y))', 0, 0, 'x**2/4'), (1, r'4\sqrt{y}', '4*sqrt(abs(y))', 0, 0, '4*x**2'), (1, r'\sqrt{y}', 'sqrt(abs(y))', 1, 0, '(x - 1)**2/4'), (2, r'3y^{\frac{2}{3}}', '3*abs(y)**(2/3)', 1, 0, '(x - 1)**3'), (2, r'y^{\frac{1}{3}}', 'abs(y)**(1/3)', 0, 0, '(2*x/3)**(3/2)'), (2, r'2\sqrt{y - 1}', '2*sqrt(abs(y - 1))', 0, 1, '1 + x**2'), (2, r'2x\sqrt{y}', '2*x*sqrt(abs(y))', 0, 0, 'x**4/4'), (3, r'5y^{\frac{4}{5}}', '5*abs(y)**.8', 0, 0, 'x**5'), (3, r'\sqrt{x}\,\sqrt{y}', 'sqrt(x)*sqrt(abs(y))', 0, 0, 'x**3/9'), (3, r'6x\,y^{\frac{2}{3}}', '6*x*abs(y)**(2/3)', 0, 0, 'x**6')]: NU(*a)
g = gruppo(p, r'Determinare per quali valori di $\alpha > 0$ il problema ha più di una soluzione.')
for liv, t_, r, soglia, ff in [(2, r"\begin{cases} y' = |y|^{\alpha} \\[4pt] y(0) = 0 \end{cases}", r'0 < \alpha < 1', 1, lambda q, al: q ** al), (3, r"\begin{cases} y' = |y|^{2\alpha} \\[4pt] y(0) = 0 \end{cases}", r'0 < \alpha < \frac{1}{2}', .5, lambda q, al: q ** (2 * al)), (3, r"\begin{cases} y' = |y - 2|^{\frac{\alpha}{3}} \\[4pt] y(0) = 2 \end{cases}", r'0 < \alpha < 3', 3, lambda q, al: q ** (al / 3))]:
    # criterio di Osgood: più soluzioni se e solo se l'integrale di 1/f vicino allo zero converge
    E(g, liv, '$$%s$$' % t_, r, (lambda so, ff: lambda: all((sum(1 / ff(10 ** (-k / 20), al) * 10 ** (-k / 20) for k in range(2000, 4000)) < sum(1 / ff(10 ** (-k / 20), al) * 10 ** (-k / 20) for k in range(0, 2000)) * .5) == (al < so) for al in (so * .7, so * .9, so, so * 1.2)))(soglia, ff))

p = par('intervallo-massimale', 'Soluzione massimale ed esplosione', ['soluzione-massimale', 'esplosione-in-tempo-finito', 'comportamento-agli-estremi'], scheda=6)
g = gruppo(p, r'Determinare la soluzione massimale e il suo intervallo di definizione.')
def MA(liv, f, x0, y0, sol, I_):
    I = sp.sympify(I_, locals={'Io': sp.Interval.open, 'oo': sp.oo, 'E': sp.E, 'e': sp.E, 'pi': sp.pi}); X0 = float(S(x0)); a = max(float(I.start) if I.start != -sp.oo else X0 - 3, X0 - 3); b = min(float(I.end) if I.end != sp.oo else X0 + 3, X0 + 3)
    def prova():
        Y, F = mat_(sol, x), mat_(f, x, y); ok_ = soluzione_ok(f, x0, y0, sol, [a + (b - a) * k for k in (.1, .3, .6, .9)])
        for e, s in ((I.start, 1), (I.end, -1)):   # agli estremi finiti: esplosione oppure uscita dal dominio di f
            if e in (sp.oo, -sp.oo): continue
            q = float(sp.N(e)); 
            try: v_ = [abs(Y(q + s * h)) for h in (1e-3, 1e-6, 1e-9)]; esp = v_[2] > v_[1] > v_[0] and v_[2] > 5
            except ValueError: return False
            if not esp:
                try: D = [abs(F(q + s * h, Y(q + s * h))) for h in (1e-4, 1e-8)]; esp = D[1] > 20 * 1 and D[1] > D[0]
                except (ValueError, ZeroDivisionError): esp = True
            ok_ = ok_ and esp
        return ok_
    E(g, liv, '$$%s$$' % pc(f, x0, y0), r'y(x) = %s, \qquad I = %s' % (tex(sol), tx_insieme(I)), prova)
for a in [(1, 'y**2', 0, 1, '1/(1 - x)', 'Io(-oo, 1)'), (1, '-y**2', 0, 1, '1/(1 + x)', 'Io(-1, oo)'), (1, 'y**2', 0, -1, '-1/(1 + x)', 'Io(-1, oo)'), (1, '4 + y**2', 0, 0, '2*tan(2*x)', 'Io(-pi/4, pi/4)'), (1, '3*y', 0, 2, '2*exp(3*x)', 'Io(-oo, oo)'), (2, '2*x*y**2', 0, 1, '1/(1 - x**2)', 'Io(-1, 1)'), (2, 'exp(2*y)', 0, 0, '-log(1 - 2*x)/2', 'Io(-oo, 1/2)'), (2, 'y**3', 0, 2, '2/sqrt(1 - 8*x)', 'Io(-oo, 1/8)'), (2, '-x/y', 0, 2, 'sqrt(4 - x**2)', 'Io(-2, 2)'), (2, '1/y', 0, 1, 'sqrt(1 + 2*x)', 'Io(-1/2, oo)'), (2, '-2*x*y**2', 0, 1, '1/(1 + x**2)', 'Io(-oo, oo)'), (2, 'exp(-y)', 0, 0, 'log(1 + x)', 'Io(-1, oo)'),
          (3, '1 + y**2', 0, 1, 'tan(x + pi/4)', 'Io(-3*pi/4, pi/4)'), (3, 'y**2*exp(x)', 0, 1, '1/(2 - exp(x))', 'Io(-oo, log(2))'), (3, 'y**2/x', 1, 1, '1/(1 - log(x))', 'Io(0, E)'), (3, 'y*(1 - y)', 0, 2, '2/(2 - exp(-x))', 'Io(-log(2), oo)')]: MA(*a)
g = gruppo(p, r'Determinare per quali valori di $\lambda$ la soluzione del problema è definita su tutto $\mathbb{R}$.')
def GL(liv, f, r, si, no):
    """f contiene lam nel dato iniziale y(0) = lam: verifica numerica su |x| ≤ 60."""
    h = mat_(f, x, y)
    def globale(l):
        for s in (1, -1):
            ev = lambda q, w: abs(w[0]) - 1e6; ev.terminal = True; r_ = solve_ivp(lambda q, w: [h(q, w[0])], (0, 60 * s), [l], events=ev, rtol=1e-8, atol=1e-10, method='LSODA', max_step=.5)
            if len(r_.t_events[0]) or r_.status != 0: return False
        return True
    E(g, liv, r"$$\begin{cases} y' = %s \\[4pt] y(0) = \lambda \end{cases}$$" % tex(f), r, lambda: all(globale(q) for q in si) and not any(globale(q) for q in no))
for a in [(2, 'y**2', r'\lambda = 0', (0,), (.5, -.5, 2)), (2, 'y**2 - 1', r'-1 \leq \lambda \leq 1', (-1, -.5, 0, .7, 1), (1.5, -1.5)), (2, 'y*(2 - y)', r'0 \leq \lambda \leq 2', (0, .5, 1, 2), (-.3, 2.5)), (3, 'x*y**2', r'\lambda \leq 0', (0, -1, -3), (.5, 2)), (3, 'sin(y)', r'\lambda \in \mathbb{R}', (0, 1, -2, 5, 10), ())]: GL(*a)

p = par('studio-qualitativo', 'Studio qualitativo ed esistenza globale', ['soluzioni-costanti-barriere', 'esistenza-globale', 'soluzioni-non-si-incontrano'], scheda=7)
g = gruppo(p, r'Senza risolvere l\'equazione, determinare le soluzioni costanti e, per la soluzione del problema, la monotonia e i limiti per $x \to -\infty$ e per $x \to +\infty$.')
def QU(liv, f, y0, cost, mon, l1, l2):
    h = mat_(f, y); K = [S(q) for q in cost]
    def prova():
        ok_ = all(abs(h(float(q))) < 1e-9 for q in K); s1 = solve_ivp(lambda q, w: [h(w[0])], (0, -40), [float(S(y0))], rtol=1e-9, atol=1e-11).y[0]; s2 = solve_ivp(lambda q, w: [h(w[0])], (0, 40), [float(S(y0))], rtol=1e-9, atol=1e-11).y[0]
        return ok_ and abs(s1[-1] - float(S(l1))) < 1e-3 and abs(s2[-1] - float(S(l2))) < 1e-3 and (h(float(S(y0))) > 0) == (mon == 'crescente')
    E(g, liv, '$$%s$$' % pc(f, 0, y0), righe(r'\text{soluzioni costanti: } ' + (r',\ '.join('y = ' + rx(q) for q in K) if len(K) < 5 else ''), r'\text{%s}, \qquad \lim_{x \to -\infty} y = %s, \qquad \lim_{x \to +\infty} y = %s' % (mon, rx(S(l1)), rx(S(l2)))), prova)
for a in [(1, 'y*(1 - y)', '1/2', (0, 1), 'crescente', 0, 1), (1, 'y**2 - 1', 0, (-1, 1), 'decrescente', 1, -1), (1, 'y*(3 - y)', 1, (0, 3), 'crescente', 0, 3), (2, 'y*(y - 2)', 1, (0, 2), 'decrescente', 2, 0), (2, '4 - y**2', 0, (-2, 2), 'crescente', -2, 2), (2, 'y*(1 - y**2)', '1/2', (-1, 0, 1), 'crescente', 0, 1), (2, 'y*(1 - y**2)', '-1/3', (-1, 0, 1), 'decrescente', 0, -1), (2, '(y - 1)*(y - 3)', 2, (1, 3), 'decrescente', 3, 1), (3, 'y**2*(1 - y)*4', '1/2', (0, 1), 'crescente', 0, 1), (3, '(1 - y)*(2 - y)*(y + 1)', 0, (-1, 1, 2), 'crescente', -1, 1)]:
    if a[1] == 'y**2*(1 - y)*4': continue
    QU(*a)
g = gruppo(p, r'Stabilire se tutte le soluzioni dell\'equazione, per ogni dato iniziale $y(0) = y_0$, sono definite su tutto $\mathbb{R}$.')
def EG(liv, f, r, perche):
    h = mat_(f, x, y)
    def prova():
        def glob(l):
            for s in (1, -1):
                ev = lambda q, w: abs(w[0]) - 1e90; ev.terminal = True
                try: r_ = solve_ivp(lambda q, w: [h(q, w[0])], (0, 6 * s), [l], events=ev, rtol=1e-7, atol=1e-9, method='RK45')
                except OverflowError: return False
                if len(r_.t_events[0]) or r_.status != 0: return False
            return True
        return all(glob(q) for q in (-5, -1, 0, 2, 7)) == r
    E(g, liv, "$$y' = %s$$" % tex(f), r'\text{%s: %s}' % ('Sì' if r else 'No', perche), prova)
LIN, LIM_, SUB, ESP = 'l’equazione è lineare con coefficienti continui su tutto ℝ', 'il secondo membro è limitato', 'il secondo membro ha crescita al più lineare rispetto a } y \\text{', 'alcune soluzioni esplodono in tempo finito'
for a in [(1, 'x*y + 1', True, 'l\'equazione è lineare con coefficienti continui su } \\mathbb{R} \\text{'), (1, 'y**2', False, ESP), (1, 'sin(x*y)', True, LIM_ + ' e la sua derivata rispetto a } y \\text{ è continua'), (2, 'x*sin(y)', True, SUB), (2, 'atan(y) + x', True, SUB), (2, 'y**2 + 1', False, ESP), (2, 'cos(x)*y', True, 'l\'equazione è lineare con coefficienti continui su } \\mathbb{R} \\text{'), (3, 'y**3 - y', False, ESP), (3, 'y/(1 + y**2)', True, LIM_ + ' e la sua derivata rispetto a } y \\text{ è continua')]: EG(*a)

p = par('gronwall-e-dipendenza', 'Lemma di Gronwall e dipendenza dai dati', ['lemma-di-gronwall', 'dipendenza-dal-dato-iniziale', 'dipendenza-dal-secondo-membro'], scheda=8)
g = gruppo(p, r'La funzione $u$ è continua e non negativa e soddisfa la disuguaglianza per ogni $x \geq 0$. Scrivere la stima di $u(x)$ che si ottiene con il lemma di Gronwall.')
def GW(liv, C_, k, r):
    """u(x) ≤ C + ∫ k(t) u dt ⟹ u ≤ C e^{∫k}: r è la maggiorazione; coincide con la soluzione dell'equazione corrispondente."""
    E(g, liv, r'$$u(x) \leq %s \int_{0}^{x} %su(t)\,dt$$' % ('' if C_ == 0 else rx(S(C_)) + ' +', '' if k == '1' else tex(k) + r'\,'), r'u(x) = 0' if C_ == 0 else r'u(x) \leq ' + tex(r), lambda: C_ == 0 or all(abs(mat_(r, x)(q) - float(S(C_)) - quad1(lambda s: mat_(k, t)(s) * mat_(r, x)(s), 0, q)) < 1e-8 for q in (.5, 1.3)))
for a in [(1, 2, '1', '2*exp(x)'), (1, 1, '3', 'exp(3*x)'), (1, 5, '2', '5*exp(2*x)'), (1, 0, '4', '0'), (2, 3, 't', '3*exp(x**2/2)'), (2, 1, '2*t', 'exp(x**2)'), (2, '1/10', '5', 'exp(5*x)/10'), (3, 2, '1/(1 + t)', '2*(1 + x)'), (3, 1, 'exp(-t)', 'exp(1 - exp(-x))'), (3, 4, 'cos(t)**2*0 + 3*t**2', '4*exp(x**3)')]:
    GW(a[0], a[1], a[2].replace('cos(t)**2*0 + ', ''), a[3])
g = gruppo(p, r'Le soluzioni $y$ e $z$ della stessa equazione, con costante di Lipschitz $L$ rispetto a $y$, soddisfano $|y(0) - z(0)| = d$. Scrivere la stima di $|y(x) - z(x)|$ valida in $[0, b]$ e il suo valore massimo.')
def DP(liv, L, d, b):
    m = sp.simplify(S(d) * sp.exp(S(L) * S(b))); q = '' if S(L) == 1 else rx(S(L))
    def prova(): s = solve_ivp(lambda q, w: [float(S(L)) * w[0]], (0, float(S(b))), [float(S(d))], rtol=1e-11, atol=1e-13).y[0][-1]; return abs(s - float(m)) < 1e-6 * (1 + float(m))
    E(g, liv, r'$$L = %s, \qquad d = %s, \qquad b = %s$$' % tuple(rx(S(k)) for k in (L, d, b)), r'|y(x) - z(x)| \leq %se^{%sx} \leq %s' % ('' if S(d) == 1 else rx(S(d)) + r'\,', q, rx(m)), prova)
for a in [(1, 1, '1/10', 1), (1, 2, '1/100', 1), (1, 3, 1, 2), (2, '1/2', '1/5', 4), (2, 4, '1/1000', '1/2'), (3, 'log(2)', '1/8', 3)]: DP(*a)
g = gruppo(p, r'Sia $y_\lambda$ la soluzione del problema con dato iniziale $y(0) = \lambda$. Calcolare $|y_\lambda(x) - y_\mu(x)|$ in funzione di $|\lambda - \mu|$.')
def DD(liv, f, k): 
    h = mat_(f, x, y); K = mat_(k, x)
    def prova():
        for q in (.6, 1.4):
            a, b = (solve_ivp(lambda s, w: [h(s, w[0])], (0, q), [l], rtol=1e-11, atol=1e-12).y[0][-1] for l in (1.0, 1.7))
            if abs(abs(a - b) - .7 * K(q)) > 1e-6: return False
        return True
    E(g, liv, "$$y' = %s$$" % tex(f), r'|y_\lambda(x) - y_\mu(x)| = |\lambda - \mu|\,' + tex(k), prova)
for a in [(1, '2*y', 'exp(2*x)'), (1, '3 - y', 'exp(-x)'), (2, 'x*y + 1', 'exp(x**2/2)'), (2, 'cos(x)*y + x', 'exp(sin(x))'), (3, 'y/(1 + x**2) + x', 'exp(atan(x))')]: DD(*a)
