# Eserciziario: Analisi 2 · Equazioni differenziali e sistemi lineari.
# GEN e CAU (banca di Analisi 1) leggono equazione e soluzione così come sono mostrate e sostituiscono la soluzione nell'equazione.
from banca_equazioni_differenziali import GEN, CAU
from attrezzi2 import *
MATERIA, ARGOMENTO = 'analisi-2', 'equazioni-differenziali'
PARAGRAFI = nuova_banca()
p = par('variabili-separabili', 'Equazioni a variabili separabili', ['variabili-separabili', 'metodo-di-separazione', 'integrale-generale'], scheda=1)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni a variabili separabili ($c$ indica una costante reale arbitraria).")
for liv, o, s, an in [(1, r"y' = 5y", r'c\,e^{5x}', ()), (1, r"y' = 4x^{3}y", r'c\,e^{x^{4}}', ()), (1, r"y' = e^{x}y", r'c\,e^{e^{x}}', ()), (2, r"y' = 6xy^{2}", r'-\frac{1}{3x^{2} + c}', ('0',)), (2, r"y' = \frac{y}{x^{2}}", r'c\,e^{-\frac{1}{x}}', ()), (2, r"y' = \frac{2xy}{1 + x^{2}}", r'c\left( 1 + x^{2} \right)', ()), (2, r"y' = e^{x + y}", r'-\ln\left( c - e^{x} \right)', ()), (2, r"y' = 2x\left( 1 + y^{2} \right)", r'\tan\left( x^{2} + c \right)', ()), (3, r"y' = \frac{y - 1}{x}", r'1 + c\,x', ()), (3, r"y' = 2y(1 - y)", r'\frac{1}{1 + c\,e^{-2x}}', ('0',)), (3, r"y' = y\cos x - y", r'c\,e^{\sin x - x}', ())]: GEN(g, liv, o, s, 1, an)
g = gruppo(p, 'Risolvere i seguenti problemi di Cauchy.')
for liv, o, c, s in [(1, r"y' = 3x^{2}y", 'y(0) = 4', r'4e^{x^{3}}'), (1, r"y' = 2y", 'y(0) = -1', r'-e^{2x}'), (2, r"y' = 4xy^{2}", 'y(0) = 1', r'\frac{1}{1 - 2x^{2}}'), (2, r"y' = \frac{x^{2}}{y}", 'y(0) = 3', r'\sqrt{\frac{2x^{3}}{3} + 9}'), (2, r"y' = 2x\,e^{-y}", 'y(0) = 0', r'\ln\left( 1 + x^{2} \right)'), (2, r"y' = \frac{y}{1 + x}", 'y(0) = 2', r'2(1 + x)'), (3, r"y' = 1 + y^{2}", 'y(0) = 0', r'\tan(x)'), (3, r"y' = y^{2} - y", r'y(0) = \frac{1}{2}', r'\frac{1}{1 + e^{x}}'), (3, r"y' = x\left( 1 + y^{2} \right)", 'y(0) = 1', r'\tan\left( \frac{x^{2}}{2} + \frac{\pi}{4} \right)')]: CAU(g, liv, o, [c], s)
p = par('lineari-primo-ordine', 'Equazioni lineari del primo ordine', ['lineari-primo-ordine', 'fattore-integrante', 'struttura-primo-ordine'], scheda=4)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni lineari del primo ordine.")
for liv, o, s in [(1, r"y' + 4y = 8", r'2 + c\,e^{-4x}'), (1, r"y' - y = e^{3x}", r'\frac{e^{3x}}{2} + c\,e^{x}'), (1, r"y' + 2y = x", r'\frac{x}{2} - \frac{1}{4} + c\,e^{-2x}'), (2, r"y' + \frac{2y}{x} = x", r'\frac{x^{2}}{4} + \frac{c}{x^{2}}'), (2, r"y' - 3y = e^{3x}", r'(x + c)\,e^{3x}'), (2, r"y' + 2xy = 2x\,e^{-x^{2}}", r'\left( x^{2} + c \right)e^{-x^{2}}'), (2, r"y' - y = \cos x", r'\frac{\sin x - \cos x}{2} + c\,e^{x}'), (2, r"y' + y = x^{2}", r'x^{2} - 2x + 2 + c\,e^{-x}'), (3, r"y' - y\tan x = 1", r'\frac{\sin x + c}{\cos x}'), (3, r"y' + \frac{y}{x} = \ln x", r'\frac{x\ln x}{2} - \frac{x}{4} + \frac{c}{x}'), (3, r"\left( 1 + x^{2} \right)y' + 2xy = 1", r'\frac{x + c}{1 + x^{2}}')]: GEN(g, liv, o, s)
g = gruppo(p, 'Risolvere i seguenti problemi di Cauchy.')
for liv, o, c, s in [(1, r"y' + 3y = 6", 'y(0) = 1', r'2 - e^{-3x}'), (1, r"y' - 2y = 2", 'y(0) = 0', r'e^{2x} - 1'), (2, r"y' + y = 2e^{x}", 'y(0) = 3', r'e^{x} + 2e^{-x}'), (2, r"y' + \frac{y}{x} = 4x^{2}", 'y(1) = 0', r'x^{3} - \frac{1}{x}'), (2, r"y' - 2xy = 2x", 'y(0) = 1', r'2e^{x^{2}} - 1'), (3, r"y' - \frac{y}{x} = x\,e^{x}", 'y(1) = 0', r'x\left( e^{x} - e \right)'), (3, r"y' + y\cos x = 2\cos x", 'y(0) = 0', r'2 - 2e^{-\sin x}'), (3, r"y' + 2y = \sin x", 'y(0) = 0', r'\frac{2\sin x - \cos x + e^{-2x}}{5}')]: CAU(g, liv, o, [c], s)
p = par('bernoulli', 'Equazioni di Bernoulli', ['bernoulli', 'lineari-primo-ordine'], scheda=6)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni di Bernoulli.")
for liv, o, s, an in [(1, r"y' + 3y = 3y^{2}", r'\frac{1}{1 + c\,e^{3x}}', ('0',)), (2, r"y' - y = e^{x}y^{2}", r'\frac{1}{c\,e^{-x} - \frac{e^{x}}{2}}', ('0',)), (2, r"y' + \frac{2y}{x} = y^{2}", r'\frac{1}{x + c\,x^{2}}', ('0',)), (2, r"y' + y = 2y^{3}", r'\pm\frac{1}{\sqrt{2 + c\,e^{2x}}}', ('0',)), (2, r"y' - 2xy = -2xy^{2}", r'\frac{1}{1 + c\,e^{-x^{2}}}', ('0',)), (3, r"y' + \frac{y}{x} = x^{2}y^{2}", r'\frac{1}{c\,x - \frac{x^{3}}{2}}', ('0',)), (3, r"y' - \frac{y}{x} = \frac{1}{y}", r'\pm\sqrt{c\,x^{2} - 2x}', ()), (3, r"y' + y = x\,y^{2}", r'\frac{1}{x + 1 + c\,e^{x}}', ('0',))]: GEN(g, liv, o, s, 1, an)
g = gruppo(p, 'Risolvere i seguenti problemi di Cauchy.')
for liv, o, c, s in [(1, r"y' + y = 2y^{2}", r'y(0) = \frac{1}{3}', r'\frac{1}{2 + e^{x}}'), (2, r"y' - y = -y^{2}", r'y(0) = \frac{1}{2}', r'\frac{1}{1 + e^{-x}}'), (2, r"y' + y = e^{x}y^{2}", 'y(0) = 1', r'\frac{e^{-x}}{1 - x}'), (3, r"y' + \frac{y}{x} = -y^{2}", 'y(1) = 1', r'\frac{1}{x(1 + \ln x)}'), (3, r"y' - y = y^{3}", 'y(0) = 1', r'\frac{1}{\sqrt{2e^{-2x} - 1}}')]: CAU(g, liv, o, [c], s)
p = par('secondo-ordine-omogenee', 'Equazioni omogenee a coefficienti costanti', ['secondo-ordine-omogenea', 'equazione-caratteristica', 'spazio-delle-soluzioni', 'ordine-n'], scheda=7)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni ($c_1$, $c_2$, $c_3$ indicano costanti reali arbitrarie).")
for liv, o, s, k in [(1, r"y'' - 7y' + 10y = 0", r'c_1 e^{2x} + c_2 e^{5x}', 2), (1, r"y'' - 9y = 0", r'c_1 e^{3x} + c_2 e^{-3x}', 2), (1, r"y'' - 10y' + 25y = 0", r'\left( c_1 + c_2 x \right)e^{5x}', 2), (1, r"y'' + 25y = 0", r'c_1 \cos 5x + c_2 \sin 5x', 2), (1, r"y'' + 3y' = 0", r'c_1 + c_2 e^{-3x}', 2), (2, r"y'' + 2y' + 10y = 0", r'e^{-x}\left( c_1 \cos 3x + c_2 \sin 3x \right)', 2), (2, r"2y'' + y' - y = 0", r'c_1 e^{\frac{x}{2}} + c_2 e^{-x}', 2), (2, r"9y'' + 6y' + y = 0", r'\left( c_1 + c_2 x \right)e^{-\frac{x}{3}}', 2), (2, r"y'' - 4y' + 5y = 0", r'e^{2x}\left( c_1 \cos x + c_2 \sin x \right)', 2), (2, r"y'' - 2y = 0", r'c_1 e^{\sqrt{2}x} + c_2 e^{-\sqrt{2}x}', 2), (2, r"y''' - 4y' = 0", r'c_1 + c_2 e^{2x} + c_3 e^{-2x}', 3), (3, r"y''' - 2y'' + y' = 0", r'c_1 + \left( c_2 + c_3 x \right)e^{x}', 3), (3, r"y''' - y'' + y' - y = 0", r'c_1 e^{x} + c_2 \cos x + c_3 \sin x', 3), (3, r"y''' + 3y'' + 3y' + y = 0", r'\left( c_1 + c_2 x + c_3 x^{2} \right)e^{-x}', 3)]: GEN(g, liv, o, s, k)
p = par('secondo-ordine-non-omogenee', 'Equazioni non omogenee del secondo ordine', ['somiglianza', 'variazione-delle-costanti'], scheda=8)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni.")
for liv, o, s in [(1, r"y'' - 4y = 8", r'c_1 e^{2x} + c_2 e^{-2x} - 2'), (1, r"y'' + 9y = 18x", r'c_1 \cos 3x + c_2 \sin 3x + 2x'), (1, r"y'' - 5y' + 6y = e^{x}", r'c_1 e^{2x} + c_2 e^{3x} + \frac{e^{x}}{2}'), (1, r"y'' + y = 3e^{2x}", r'c_1 \cos x + c_2 \sin x + \frac{3e^{2x}}{5}'), (2, r"y'' - 5y' + 6y = e^{2x}", r'c_1 e^{2x} + c_2 e^{3x} - x\,e^{2x}'), (2, r"y'' + 2y' + y = x + 1", r'\left( c_1 + c_2 x \right)e^{-x} + x - 1'), (2, r"y'' + 9y = \sin x", r'c_1 \cos 3x + c_2 \sin 3x + \frac{\sin x}{8}'), (2, r"y'' - 2y' = 4x", r'c_1 + c_2 e^{2x} - x^{2} - x'), (2, r"y'' + y = 4\cos x", r'c_1 \cos x + c_2 \sin x + 2x\sin x'), (2, r"y'' - 6y' + 9y = 2e^{3x}", r'\left( c_1 + c_2 x + x^{2} \right)e^{3x}'), (2, r"y'' - y' = \sin x", r'c_1 + c_2 e^{x} + \frac{\cos x - \sin x}{2}'),
                 (3, r"y'' + y = x\,e^{x}", r'c_1 \cos x + c_2 \sin x + \frac{x - 1}{2}e^{x}'), (3, r"y'' - 2y' + y = \frac{e^{x}}{x}", r'\left( c_1 + c_2 x + x\ln x \right)e^{x}'), (3, r"y'' + 2y' + 5y = 4e^{-x}", r'e^{-x}\left( c_1 \cos 2x + c_2 \sin 2x + 1 \right)'), (3, r"y'' + 2y' + y = \frac{e^{-x}}{x^{2}}", r'\left( c_1 + c_2 x - \ln x \right)e^{-x}')]: GEN(g, liv, o, s, 2)
g = gruppo(p, 'Risolvere i seguenti problemi di Cauchy.')
for liv, o, a, b, s in [(1, r"y'' - 3y' + 2y = 0", '0', '1', r'e^{2x} - e^{x}'), (1, r"y'' + 9y = 0", '1', '3', r'\cos 3x + \sin 3x'), (1, r"y'' + 2y' + y = 0", '1', '0', r'(1 + x)\,e^{-x}'), (2, r"y'' + 4y = 8", '0', '0', r'2 - 2\cos 2x'), (2, r"y'' - 4y = 4x", '0', '1', r'\frac{e^{2x} - e^{-2x}}{2} - x'), (2, r"y'' + 2y' + 2y = 0", '0', '1', r'e^{-x}\sin x'), (3, r"y'' - y = 2e^{x}", '0', '0', r'\left( x - \frac{1}{2} \right)e^{x} + \frac{e^{-x}}{2}'), (3, r"y'' + y = 2\cos x", '1', '0', r'\cos x + x\sin x')]: CAU(g, liv, o, ['y(0) = ' + a, "y'(0) = " + b], s)

import scipy.linalg as sl, numpy as np
def mt(M): return r'\begin{pmatrix} %s \end{pmatrix}' % r' \\ '.join(' & '.join(rx(q) for q in M.row(i)) for i in range(M.rows))
def espo(A):
    z_ = sp.Symbol('x', real=True); M = (sp.Matrix(A) * z_).exp().applyfunc(lambda q: sp.simplify(sp.re(sp.expand(q.rewrite(sp.cos), complex=True))) if q.has(sp.I) else sp.simplify(q)); return M.applyfunc(lambda q: sp.expand(q.rewrite(sp.exp) if q.has(sp.cosh, sp.sinh) else q))
def num_(M, q): return np.array([[complex(sp.N(M[i, j].subs(x, q))).real for j in range(M.cols)] for i in range(M.rows)])
p = par('esponenziale-di-matrice', 'Esponenziale di una matrice', ['esponenziale-di-matrice', 'calcolo-esponenziale-matrice'], scheda=2)
g = gruppo(p, r'Calcolare la matrice $e^{xA}$.')
def EX(liv, *A):
    M = espo(A); E(g, liv, '$$A = %s$$' % mt(sp.Matrix(A)), 'e^{xA} = ' + r'\begin{pmatrix} %s \end{pmatrix}' % r' \\[7pt] '.join(' & '.join(rx(min((q, sp.factor(q)), key=lambda w: len(sp.latex(w)))) for q in M.row(i)) for i in range(M.rows)), lambda: all(np.allclose(num_(M, q), sl.expm(q * np.array(A, float)), atol=1e-9) for q in (.4, 1.1)))
for a in [(1, [2, 0], [0, -1]), (1, [0, 1], [0, 0]), (1, [3, 1], [0, 3]), (1, [0, 1], [1, 0]), (2, [0, 1], [-1, 0]), (2, [1, 1], [0, 2]), (2, [1, 2], [2, 1]), (2, [0, 2], [-2, 0]), (2, [1, -1], [1, 1]), (2, [4, 1], [-1, 2]), (2, [0, 0], [3, 0]), (3, [0, 1], [-2, 3]), (3, [0, 1, 0], [0, 0, 1], [0, 0, 0]), (3, [1, 1, 0], [0, 1, 1], [0, 0, 1]), (3, [2, 1], [-1, 0])]: EX(*a)
p = par('sistemi-lineari', 'Sistemi lineari a coefficienti costanti', ['sistema-lineare-costante', 'sistema-per-diagonalizzazione'], scheda=10)
def riga(r, b=0):
    s = ''
    for k, q in enumerate(r):
        if q: s += (' - ' if q < 0 else ' + ') * bool(s) + ('-' if q < 0 and not s else '') + ('' if abs(q) == 1 else str(abs(q))) + 'y_%d' % (k + 1)
    return s or '0'
def sist(A): return r"\begin{cases} %s \end{cases}" % r' \\[4pt] '.join("y_%d' = %s" % (k + 1, riga(r)) for k, r in enumerate(A))
g = gruppo(p, r"Determinare l'integrale generale del sistema, scrivendolo con gli autovalori e gli autovettori della matrice dei coefficienti.")
def SG(liv, *A):
    M = sp.Matrix(A); ev = sorted(M.eigenvects(), key=lambda q: (-float(sp.re(q[0])), -float(sp.im(q[0])))); r = []; sol = []
    ex = lambda l: '' if l == 0 else 'e^{%s}' % rx(l * x)
    def col(v_): d = sp.ilcm(*[sp.fraction(q)[1] for q in v_]) if all(q.is_rational for q in v_) else 1; return v_ * d
    if ev[0][0].is_real:
        k = 1
        for l, m, vs in ev:
            for w in vs: w = col(w); r.append(r'c_%d %s%s' % (k, ex(l), mt(w))); sol.append(w * sp.exp(l * x)); k += 1
            if len(vs) < m: q = (M - l * sp.eye(2)); w0 = col(vs[0]); a, b = sp.symbols('a b'); s = sp.solve(list(q * sp.Matrix([a, b]) - w0), [a, b], dict=True)[0]; w1 = sp.Matrix([s.get(a, a), s.get(b, b)]).subs({a: 0, b: 0}); r.append(r'c_%d %s\left[ x%s + %s \right]' % (k, ex(l), mt(w0), mt(w1))); sol.append((x * w0 + w1) * sp.exp(l * x)); k += 1
    else:
        l, _, vs = ev[0]; al, be = sp.re(l), sp.im(l); w = vs[0]; w = w * (1 / w[1]) if False else w; R, J = w.applyfunc(sp.re), w.applyfunc(sp.im); v1, v2 = (R * sp.cos(be * x) - J * sp.sin(be * x)), (R * sp.sin(be * x) + J * sp.cos(be * x)); sol = [v1 * sp.exp(al * x), v2 * sp.exp(al * x)]; r = [r'c_1 %s%s' % (ex(al), mt(v1)), r'c_2 %s%s' % (ex(al), mt(v2))]
    def prova():
        ok_ = True
        for q in sol:
            f = [mat_(k, x) for k in q]
            for w in (.3, .9): ok_ = ok_ and np.allclose([(h(w + 1e-6) - h(w - 1e-6)) / 2e-6 for h in f], np.array(A, float) @ [h(w) for h in f], rtol=1e-5, atol=1e-5)
        return ok_ and abs(np.linalg.det(np.array([[mat_(k, x)(.4) for k in q] for q in sol]))) > 1e-6
    E(g, liv, '$$%s$$' % sist(A), r'\begin{pmatrix} %s \end{pmatrix} = %s' % (r' \\ '.join('y_%d' % (k + 1) for k in range(len(A))), ' + '.join(r)), prova)
for a in [(1, [1, 0], [0, -2]), (1, [2, 1], [0, 3]), (1, [0, 1], [1, 0]), (1, [1, 2], [2, 1]), (2, [4, -2], [1, 1]), (2, [1, 1], [4, 1]), (2, [0, 1], [-1, 0]), (2, [1, -1], [1, 1]), (2, [3, 1], [0, 3]), (2, [2, 3], [1, 4]), (3, [3, -1], [1, 1]), (3, [1, -2], [2, 1]), (3, [-1, 1], [-2, 1])]: SG(*a)
g = gruppo(p, r'Risolvere il sistema con le condizioni iniziali assegnate.')
def SI(liv, A, y0):
    Y = (espo(A) * sp.Matrix(y0)).applyfunc(lambda q: sp.expand(sp.simplify(q)))
    def prova(): return all(np.allclose([mat_(k, x)(q) for k in Y], sl.expm(q * np.array(A, float)) @ np.array(y0, float), atol=1e-8) for q in (.5, 1.2))
    E(g, liv, r'$$%s \qquad %s$$' % (sist(A), r',\ '.join('y_%d(0) = %s' % (k + 1, q) for k, q in enumerate(y0))), righe(*['y_%d(x) = %s' % (k + 1, rx(min((q, sp.factor(q)), key=lambda w: len(sp.latex(w))))) for k, q in enumerate(Y)]), prova)
for a in [(1, ([2, 0], [0, -1]), (3, 1)), (1, ([0, 1], [1, 0]), (2, 0)), (1, ([0, 1], [-1, 0]), (1, 0)), (2, ([1, 2], [2, 1]), (1, 1)), (2, ([1, 1], [0, 2]), (0, 1)), (2, ([1, 2], [2, 1]), (2, 0)), (2, ([3, 1], [0, 3]), (1, 2)), (2, ([4, -2], [1, 1]), (1, 0)), (2, ([1, -1], [1, 1]), (1, 0)), (3, ([0, 1], [-2, -3]), (1, 0)), (3, ([3, -1], [1, 1]), (1, 0)), (3, ([1, 0, 0], [0, 0, 1], [0, 1, 0]), (1, 2, 0))]: SI(*a)
