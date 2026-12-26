# Eserciziario: Analisi 1 · Insiemi, numeri reali e funzioni.
import math
import mpmath as mp
import sympy as sp
from sympy.calculus.util import continuous_domain
from attrezzi import *
from attrezzi import _x

MATERIA, ARGOMENTO = 'analisi-1', 'insiemi'
PARAGRAFI = nuova_banca()
X, oo, FS, Iv, Un, R = _x, sp.oo, sp.FiniteSet, sp.Interval, sp.Union, sp.S.Reals
k_, n_ = sp.symbols('k n', integer=True, positive=True)
def S_(s): return sp.sympify(s, locals={'x': X, 'I': Iv, 'Io': Iv.open, 'Il': Iv.Lopen, 'Ir': Iv.Ropen, 'U': Un, 'F': FS, 'R': R, 'oo': oo, 'e': sp.E, 'E': sp.E})
def ti(S): return r'\emptyset' if S == sp.S.EmptySet else tx_insieme(S)
def nf(f): return sp.lambdify(X, f, 'mpmath')
def vl(fn, t):
    try:
        v = fn(mp.mpf(t))
        if isinstance(v, mp.mpc):
            if abs(v.imag) > mp.mpf('1e-18'): return None
            v = v.real
        return v if mp.isfinite(v) else None
    except Exception: return None
def parti(S): return list(S.args) if isinstance(S, Un) else [S]
def bordi(*insiemi):
    out = set()
    for S in insiemi:
        for P in parti(S):
            if isinstance(P, Iv): out |= {float(v) for v in (P.start, P.end) if v not in (oo, -oo)}
            elif isinstance(P, FS): out |= {float(v) for v in P}
    return out
def dentro(S, t):
    for P in parti(S):
        if isinstance(P, Iv) and (float(P.start) if P.start != -oo else -1e300) < t < (float(P.end) if P.end != oo else 1e300): return True
        if isinstance(P, FS) and any(abs(float(v) - t) < 1e-12 for v in P): return True
    return False
def campioni(insiemi, a=-12, b=12, n=900):
    vietati = bordi(*insiemi)
    for i in range(n):
        t = a + (b - a) * (i + 0.37) / n
        if all(abs(t - v) > 0.006 for v in vietati): yield t
def coincide(S, giudizio, altri=(), **kw):
    return all(giudizio(t) == dentro(S, t) for t in campioni([S, *altri], **kw))
def formula(nome, tex, expr): return (nome, tex, expr)

# ───────── 1 · Operazioni tra insiemi
p = par('operazioni-tra-insiemi', 'Operazioni tra insiemi', ['insiemi', 'operazioni-tra-insiemi', 'intervalli'], scheda=1)
g = gruppo(p, r'Determinare $A \cup B$, $A \cap B$ e $A \setminus B$.')
def OP(g, liv, a, b, a_tex=None, b_tex=None, cond_a=None, cond_b=None):
    A, B = S_(a), S_(b); U, I, D = Un(A, B), A.intersect(B), A - B
    def prova():
        ok = coincide(U, lambda t: dentro(A, t) or dentro(B, t), [A, B]) and coincide(I, lambda t: dentro(A, t) and dentro(B, t), [A, B]) and coincide(D, lambda t: dentro(A, t) and not dentro(B, t), [A, B])
        for S, c in ((A, cond_a), (B, cond_b)):
            if c: ok = ok and coincide(S, lambda t: bool(sp.sympify(c, locals={'x': sp.Float(t)})))
        return ok
    testo = r'$$A = %s, \qquad B = %s$$' % (ti(A), ti(B)) if not (a_tex or b_tex) else '$$%s$$' % righe('A = ' + (a_tex or ti(A)), 'B = ' + (b_tex or ti(B)))
    E(g, liv, testo, righe(r'A \cup B = ' + ti(U), r'A \cap B = ' + ti(I), r'A \setminus B = ' + ti(D)), prova)
OP(g, 1, 'I(-2, 3)', 'Io(1, 5)'); OP(g, 1, 'Io(-oo, 2)', 'I(0, 4)'); OP(g, 1, 'I(0, 1)', 'I(1, 2)'); OP(g, 1, 'Io(-1, 4)', 'Ir(2, oo)'); OP(g, 1, 'I(-5, 0)', 'Io(-3, -1)')
OP(g, 2, 'U(Io(-oo, -1), Io(1, oo))', 'I(-2, 2)'); OP(g, 2, 'Ir(0, 3)', 'U(Io(1, 2), Il(3, 5))'); OP(g, 2, 'I(-2, 2)', 'Io(-oo, -1)', r'\left\{ x \in \mathbb{R} : x^{2} \leq 4 \right\}', None, 'x**2 <= 4')
OP(g, 2, 'Io(-1, 3)', 'Ir(2, oo)', r'\left\{ x \in \mathbb{R} : |x - 1| < 2 \right\}', r'\left\{ x \in \mathbb{R} : x \geq 2 \right\}', 'abs(x - 1) < 2', 'x >= 2')
OP(g, 2, 'I(1, 6)', 'Io(6, 9)')
OP(g, 3, 'U(Il(-oo, -3), Ir(3, oo))', 'Io(-4, 5)', r'\left\{ x \in \mathbb{R} : x^{2} \geq 9 \right\}', None, 'x**2 >= 9')
OP(g, 3, 'Io(0, 4)', 'U(Io(-oo, 1), Io(3, oo))', r'\left\{ x \in \mathbb{R} : x^{2} < 4x \right\}', r'\left\{ x \in \mathbb{R} : |x - 2| > 1 \right\}', 'x**2 < 4*x', 'abs(x - 2) > 1')
OP(g, 3, 'I(-1, 2)', 'Il(0, 3)', r'\left\{ x \in \mathbb{R} : x^{2} - x - 2 \leq 0 \right\}', r'\left\{ x \in \mathbb{R} : 0 < x \leq 3 \right\}', 'x**2 - x - 2 <= 0', '(x > 0) & (x <= 3)')

# ───────── 2 · Estremo superiore e inferiore
p = par('estremo-superiore-e-inferiore', 'Estremo superiore ed estremo inferiore', ['maggioranti-minoranti', 'massimo-minimo', 'sup-inf', 'caratterizzazione-sup', 'completezza'], scheda=2)
def ris_estremi(inf, sup, minimo, massimo):
    return righe(r'\inf A = %s, \qquad \sup A = %s' % (tx(inf), tx(sup)), r'%s, \qquad %s' % (r'\min A = %s' % tx(inf) if minimo else r'\min A \text{ non esiste}', r'\max A = %s' % tx(sup) if massimo else r'\max A \text{ non esiste}'))
g = gruppo(p, r"Determinare l'estremo inferiore e l'estremo superiore dell'insieme $A$ e stabilire se sono minimo e massimo.")
def EI(g, liv, s, tex=None, cond=None):
    A = S_(s); inf, sup = A.inf, A.sup; minimo = inf != -oo and A.contains(inf) == True; massimo = sup != oo and A.contains(sup) == True
    prova = (lambda: coincide(A, lambda t: bool(sp.sympify(cond, locals={'x': sp.Float(t)})))) if cond else (lambda: True)
    E(g, liv, '$$A = %s$$' % (tex or ti(A)), ris_estremi(inf, sup, minimo, massimo), prova)
EI(g, 1, 'Il(-2, 3)'); EI(g, 1, 'U(Ir(0, 1), Il(2, 5))'); EI(g, 1, 'Io(-oo, 4)'); EI(g, 1, 'U(F(-1), Io(0, 2))')
EI(g, 2, 'Io(-sqrt(3), sqrt(3))', r'\left\{ x \in \mathbb{R} : x^{2} < 3 \right\}', 'x**2 < 3'); EI(g, 2, 'I(-1, 5)', r'\left\{ x \in \mathbb{R} : |x - 2| \leq 3 \right\}', 'abs(x - 2) <= 3')
EI(g, 2, 'Ir(1, 3)', r'\left\{ x \in \mathbb{R} : \frac{x - 1}{x - 3} \leq 0 \right\}', '(x - 1)/(x - 3) <= 0'); EI(g, 3, 'Il(0, 1)', r'\left\{ x \in \mathbb{R} : \frac{1}{x} \geq 1 \right\}', '1/x >= 1')
g = gruppo(p, r"Determinare l'estremo inferiore e l'estremo superiore dell'insieme $A$ e stabilire se sono minimo e massimo ($n$ indica un numero naturale, $n \geq 1$).")
def ES(g, liv, tex, expr, inf, sup, minimo, massimo):
    an = sp.sympify(expr, locals={'n': n_})
    def prova():
        v = [an.subs(n_, i) for i in range(1, 601)]; lo, hi = min(v), max(v); ok = True   # valori esatti (numeri razionali)
        for dichiarato, trovato, attinto, segno in ((inf, lo, minimo, -1), (sup, hi, massimo, 1)):
            d = sy(dichiarato)
            if d in (oo, -oo): ok = ok and segno * trovato > 500 and not attinto
            else: ok = ok and segno * (trovato - d) <= 0 and abs(trovato - d) < sp.Rational(2, 100) and (trovato == d) == attinto
        return ok
    E(g, liv, r'$$A = \left\{ %s : n \in \mathbb{N},\ n \geq 1 \right\}$$' % tex, ris_estremi(sy(inf), sy(sup), minimo, massimo), prova, formule=[('termine', tex, expr, 'n')])
for liv, tex, expr, inf, sup, mn, mx in [
 (1, r'\frac{1}{n^{2}}', '1/n**2', '0', '1', False, True), (1, r'\frac{2n + 3}{n}', '(2*n+3)/n', '2', '5', False, True), (1, r'1 - \frac{1}{n}', '1-1/n', '0', '1', True, False),
 (1, r'n + \frac{1}{n}', 'n+1/n', '2', 'oo', True, False),
 (2, r'\frac{(-1)^{n}}{n}', '(-1)**n/n', '-1', '1/2', True, True), (2, r'\frac{n}{n^{2} + 1}', 'n/(n**2+1)', '0', '1/2', False, True), (2, r'\frac{3n - 1}{n + 2}', '(3*n-1)/(n+2)', '2/3', '3', True, False),
 (2, r'2 - \frac{(-1)^{n}}{n}', '2-(-1)**n/n', '3/2', '3', True, True), (2, r'\frac{n^{2} - 1}{n^{2}}', '(n**2-1)/n**2', '0', '1', True, False),
 (3, r'(-1)^{n}\left( 1 - \frac{1}{n} \right)', '(-1)**n*(1-1/n)', '-1', '1', False, False), (3, r'\frac{n - 5}{n + 1}', '(n-5)/(n+1)', '-2', '1', True, False), (3, r'\frac{4n}{n^{2} + 4}', '4*n/(n**2+4)', '0', '1', False, True),
 (3, r'\frac{1}{n} + (-1)^{n}\,n', '1/n+(-1)**n*n', '-oo', 'oo', False, False), (3, r'\frac{n^{2}}{2^{n}}', 'n**2/2**n', '0', '9/8', False, True),
]: ES(g, liv, tex, expr, inf, sup, mn, mx)

# ───────── 3 · Disequazioni
OPS = {'<': (r'<', lambda a, b: a < b), '<=': (r'\leq', lambda a, b: a <= b), '>': (r'>', lambda a, b: a > b), '>=': (r'\geq', lambda a, b: a >= b)}
def DIS(g, liv, s_tex, op, d_tex, s, d, sol, a=-12, b=12):
    fs, fd = nf(sy(s)), nf(sy(d)); S = S_(sol); D = continuous_domain(sy(s), X, R).intersect(continuous_domain(sy(d), X, R))
    def giudizio(t):
        u, v = vl(fs, t), vl(fd, t)
        return u is not None and v is not None and OPS[op][1](u, v)
    E(g, liv, '$$%s %s %s$$' % (s_tex, OPS[op][0], d_tex), r'x \in ' + ti(S), lambda: coincide(S, giudizio, [D], a=a, b=b), formule=[formula('primo membro', s_tex, s), formula('secondo membro', d_tex, d)])
def EQU(g, liv, s_tex, d_tex, s, d, radici, a=-12, b=12, formule=True):
    fs_, fd_ = nf(sy(s)), nf(sy(d)); Rz = sorted((sy(r) for r in radici), key=float)
    def fn(t):   # i due membri devono essere reali ciascuno per conto proprio
        u, v = vl(fs_, t), vl(fd_, t)
        if u is None or v is None: raise ValueError('fuori dominio')
        return u - v
    def prova():
        if any(vl(fn, sp.N(r, 30)) is None or abs(vl(fn, sp.N(r, 30))) > 1e-12 for r in Rz): return False
        n = 60000; prima = None; trovati = []
        for i in range(n + 1):
            t = a + (b - a) * i / n; v = vl(fn, t)
            if v is None: prima = None; continue
            v = float(abs(v))
            if prima is not None and len(prima) == 2 and prima[1][1] < prima[0][1] and prima[1][1] <= v and prima[1][1] < 2e-2: trovati.append(prima[1][0])
            prima = (prima[-1], (t, v)) if prima else ((t, v),)
        gruppi = []
        for t in trovati:
            if gruppi and t - gruppi[-1][-1] < 0.01: gruppi[-1].append(t)
            else: gruppi.append([t])
        z = [sum(q) / len(q) for q in gruppi]
        return len(z) == len(Rz) and all(abs(u - float(v)) < 2e-3 for u, v in zip(z, Rz))
    ris = r' \ \text{ oppure } \ '.join('x = ' + tx(r) for r in Rz) if len(Rz) <= 2 else r'x \in \left\{ %s \right\}' % ', '.join(tx(r) for r in Rz)
    E(g, liv, '$$%s = %s$$' % (s_tex, d_tex), ris, prova, formule=[formula('primo membro', s_tex, s), formula('secondo membro', d_tex, d)] if formule else None)
p = par('disequazioni', 'Disequazioni con valore assoluto e con radici', ['intervalli', 'assiomi-dei-reali', 'radici'], scheda=3)
g = gruppo(p, 'Risolvere le seguenti disequazioni.')
for liv, s_tex, op, d_tex, s, d, sol in [
 (1, r'|x - 2|', '<', '3', 'Abs(x-2)', '3', 'Io(-1, 5)'), (1, r'|2x + 1|', '>=', '5', 'Abs(2*x+1)', '5', 'U(Il(-oo, -3), Ir(2, oo))'), (1, r'x^{2} - 5x + 6', '<=', '0', 'x**2-5*x+6', '0', 'I(2, 3)'),
 (1, r'\frac{x + 1}{x - 2}', '>=', '0', '(x+1)/(x-2)', '0', 'U(Il(-oo, -1), Io(2, oo))'), (1, r'\sqrt{x + 1}', '<', '3', 'sqrt(x+1)', '3', 'Ir(-1, 8)'), (1, r'|x|', '>', '4', 'Abs(x)', '4', 'U(Io(-oo, -4), Io(4, oo))'),
 (2, r'\left| x^{2} - 4 \right|', '<', '5', 'Abs(x**2-4)', '5', 'Io(-3, 3)'), (2, r'|x - 1| + |x + 2|', '<=', '5', 'Abs(x-1)+Abs(x+2)', '5', 'I(-3, 2)'), (2, r'\sqrt{x + 3}', '>', 'x + 1', 'sqrt(x+3)', 'x+1', 'Ir(-3, 1)'),
 (2, r'\sqrt{2x - 1}', '<=', 'x', 'sqrt(2*x-1)', 'x', 'Ir(1/2, oo)'), (2, r'\frac{x^{2} - 1}{x^{2} - 4}', '>=', '0', '(x**2-1)/(x**2-4)', '0', 'U(Io(-oo, -2), I(-1, 1), Io(2, oo))'),
 (2, r'|3 - x|', '>', '2x', 'Abs(3-x)', '2*x', 'Io(-oo, 1)'), (2, r'\frac{2x - 1}{x + 3}', '<', '1', '(2*x-1)/(x+3)', '1', 'Io(-3, 4)'),
 (3, r'\sqrt{x^{2} - 3x}', '<', 'x - 1', 'sqrt(x**2-3*x)', 'x-1', 'Ir(3, oo)'), (3, r'\left| x^{2} - 3x \right|', '>=', 'x', 'Abs(x**2-3*x)', 'x', 'U(Il(-oo, 2), Ir(4, oo))'), (3, r'\big| |x| - 2 \big|', '<', '1', 'Abs(Abs(x)-2)', '1', 'U(Io(-3, -1), Io(1, 3))'),
 (3, r'\sqrt{4 - x^{2}}', '>=', 'x', 'sqrt(4-x**2)', 'x', 'I(-2, sqrt(2))'), (3, r'\sqrt{x + 2} + \sqrt{x - 1}', '>', '3', 'sqrt(x+2)+sqrt(x-1)', '3', 'Io(2, oo)'),
]: DIS(g, liv, s_tex, op, d_tex, s, d, sol)

# ───────── 4 · Esponenziali e logaritmi
p = par('esponenziali-e-logaritmi', 'Equazioni e disequazioni esponenziali e logaritmiche', ['esponenziale', 'logaritmo', 'equazioni-esponenziali-logaritmiche'], scheda=13)
g = gruppo(p, 'Risolvere le seguenti equazioni.')
for liv, s_tex, d_tex, s, d, rad in [
 (1, r'3^{x - 1}', '27', '3**(x-1)', '27', ['4']), (1, r'e^{2x}', '5', 'exp(2*x)', '5', ['log(5)/2']), (1, r'\log_{2} x', '3', 'log(x)/log(2)', '3', ['8']), (1, r'\ln(x + 1)', '2', 'log(x+1)', '2', ['E**2-1']),
 (2, r'4^{x} - 5 \cdot 2^{x} + 4', '0', '4**x-5*2**x+4', '0', ['0', '2']), (2, r'e^{2x} - e^{x} - 6', '0', 'exp(2*x)-exp(x)-6', '0', ['log(3)']), (2, r'\ln x + \ln(x - 3)', r'\ln 4', 'log(x)+log(x-3)', 'log(4)', ['4']),
 (2, r'\log_{3}(x + 1) + \log_{3}(x - 1)', '1', '(log(x+1)+log(x-1))/log(3)', '1', ['2']), (2, r'2^{x + 1} + 2^{x - 1}', '20', '2**(x+1)+2**(x-1)', '20', ['3']), (2, r'\ln^{2} x - \ln x - 2', '0', 'log(x)**2-log(x)-2', '0', ['exp(-1)', 'E**2']),
 (3, r'e^{x} - 2e^{-x}', '1', 'exp(x)-2*exp(-x)', '1', ['log(2)']), (3, r'\ln\left( x^{2} - 3 \right)', r'\ln(2x)', 'log(x**2-3)', 'log(2*x)', ['3']), (3, r'3^{2x + 1} - 10 \cdot 3^{x} + 3', '0', '3**(2*x+1)-10*3**x+3', '0', ['-1', '1']),
]: EQU(g, liv, s_tex, d_tex, s, d, rad, a=-6, b=10)
g = gruppo(p, 'Risolvere le seguenti disequazioni.')
for liv, s_tex, op, d_tex, s, d, sol in [
 (1, r'2^{x}', '>', '16', '2**x', '16', 'Io(4, oo)'), (1, r'\ln(x - 1)', '<', '0', 'log(x-1)', '0', 'Io(1, 2)'), (1, r'\left( \frac{1}{2} \right)^{x}', '<=', '4', '(1/2)**x', '4', 'Ir(-2, oo)'), (1, r'e^{x - 3}', '>=', '1', 'exp(x-3)', '1', 'Ir(3, oo)'),
 (2, r'\ln\left( x^{2} - 1 \right)', '<=', r'\ln 3', 'log(x**2-1)', 'log(3)', 'U(Ir(-2, -1), Il(1, 2))'), (2, r'9^{x} - 4 \cdot 3^{x} + 3', '<', '0', '9**x-4*3**x+3', '0', 'Io(0, 1)'), (2, r'\ln(2x - 1)', '>', r'\ln(x + 2)', 'log(2*x-1)', 'log(x+2)', 'Io(3, oo)'),
 (2, r'4^{x}', '<=', r'2^{x^{2}}', '4**x', '2**(x**2)', 'U(Il(-oo, 0), Ir(2, oo))'),
 (3, r'\log_{\frac{1}{2}}(x - 1)', '>', '-2', 'log(x-1)/log(1/2)', '-2', 'Io(1, 5)'), (3, r'\ln(x + 2) - \ln(x - 1)', '>', r'\ln 2', 'log(x+2)-log(x-1)', 'log(2)', 'Io(1, 4)'), (3, r'\ln(\ln x)', '>=', '0', 'log(log(x))', '0', 'Ir(E, oo)'),
 (3, r'\frac{\ln x - 1}{\ln x + 1}', '<=', '0', '(log(x)-1)/(log(x)+1)', '0', 'Il(exp(-1), E)'), (3, r'e^{2x} - 5e^{x} + 6', '>', '0', 'exp(2*x)-5*exp(x)+6', '0', 'U(Io(-oo, log(2)), Io(log(3), oo))'),
]: DIS(g, liv, s_tex, op, d_tex, s, d, sol)

# ───────── 5 · Equazioni trigonometriche
p = par('equazioni-trigonometriche', 'Equazioni e disequazioni trigonometriche', ['trigonometriche', 'identita-trigonometriche', 'equazioni-trigonometriche'], scheda=15)
g = gruppo(p, r"Risolvere le seguenti equazioni nell'intervallo $[0, 2\pi)$.")
DUEPI = 2 * math.pi - 1e-9
for liv, s_tex, d_tex, s, d, rad in [
 (1, r'\sin x', r'\frac{1}{2}', 'sin(x)', '1/2', ['pi/6', '5*pi/6']), (1, r'\cos x', r'-\frac{\sqrt{2}}{2}', 'cos(x)', '-sqrt(2)/2', ['3*pi/4', '5*pi/4']), (1, r'\tan x', '1', 'tan(x)', '1', ['pi/4', '5*pi/4']),
 (1, r'2\cos x', r'\sqrt{3}', '2*cos(x)', 'sqrt(3)', ['pi/6', '11*pi/6']), (1, r'\sin x', r'\cos x', 'sin(x)', 'cos(x)', ['pi/4', '5*pi/4']),
 (2, r'2\sin^{2} x', '1', '2*sin(x)**2', '1', ['pi/4', '3*pi/4', '5*pi/4', '7*pi/4']), (2, r'\sin(2x)', r'\sin x', 'sin(2*x)', 'sin(x)', ['0', 'pi/3', 'pi', '5*pi/3']), (2, r'2\cos^{2} x - 3\cos x + 1', '0', '2*cos(x)**2-3*cos(x)+1', '0', ['0', 'pi/3', '5*pi/3']),
 (2, r'\sin^{2} x', r'\sin x', 'sin(x)**2', 'sin(x)', ['0', 'pi/2', 'pi']), (2, r'\tan^{2} x', '3', 'tan(x)**2', '3', ['pi/3', '2*pi/3', '4*pi/3', '5*pi/3']), (2, r'\sqrt{3}\sin x', r'\cos x', 'sqrt(3)*sin(x)', 'cos(x)', ['pi/6', '7*pi/6']),
 (3, r'\cos(2x)', r'\cos x', 'cos(2*x)', 'cos(x)', ['0', '2*pi/3', '4*pi/3']), (3, r'\sin x + \cos x', '1', 'sin(x)+cos(x)', '1', ['0', 'pi/2']), (3, r'\cos(2x) + \sin x', '0', 'cos(2*x)+sin(x)', '0', ['pi/2', '7*pi/6', '11*pi/6']),
 (3, r'2\sin x\cos x', r'\frac{\sqrt{3}}{2}', '2*sin(x)*cos(x)', 'sqrt(3)/2', ['pi/6', 'pi/3', '7*pi/6', '4*pi/3']),
]: EQU(g, liv, s_tex, d_tex, s, d, rad, a=-0.0005, b=DUEPI)
g = gruppo(p, r"Risolvere le seguenti disequazioni nell'intervallo $[0, 2\pi]$.")
for liv, s_tex, op, d_tex, s, d, sol in [
 (2, r'\sin x', '>', r'\frac{1}{2}', 'sin(x)', '1/2', 'Io(pi/6, 5*pi/6)'), (2, r'\cos x', '<=', '0', 'cos(x)', '0', 'I(pi/2, 3*pi/2)'), (2, r'2\cos x', '>', '1', '2*cos(x)', '1', 'U(Ir(0, pi/3), Il(5*pi/3, 2*pi))'),
 (3, r'2\sin x', '>=', r'\sqrt{3}', '2*sin(x)', 'sqrt(3)', 'I(pi/3, 2*pi/3)'), (3, r'\sin x', '<', r'\cos x', 'sin(x)', 'cos(x)', 'U(Ir(0, pi/4), Il(5*pi/4, 2*pi))'), (3, r'2\sin^{2} x', '<', '1', '2*sin(x)**2', '1', 'U(Ir(0, pi/4), Io(3*pi/4, 5*pi/4), Il(7*pi/4, 2*pi))'),
]: DIS(g, liv, s_tex, op, d_tex, s, d, sol, a=1e-7, b=2 * math.pi - 1e-7)

# ───────── 6 · Domini
p = par('domini', 'Dominio di una funzione', ['funzione', 'dominio-naturale', 'radici', 'logaritmo', 'inverse-trigonometriche'], scheda=9)
g = gruppo(p, 'Determinare il dominio delle seguenti funzioni.')
def DO(g, liv, tex, expr, manuale=None):
    f = sy(expr); D = S_(manuale) if manuale else continuous_domain(f, X, R); fn = nf(f)
    E(g, liv, '$$f(x) = %s$$' % tex, 'D = ' + ti(D), lambda: coincide(D, lambda t: vl(fn, t) is not None), formule=[formula('funzione', tex, expr)])
for liv, tex, expr, man in [
 (1, r'\sqrt{2x - 6}', 'sqrt(2*x-6)', None), (1, r'\frac{1}{x^{2} - 5x + 4}', '1/(x**2-5*x+4)', None), (1, r'\ln(5 - x)', 'log(5-x)', None), (1, r'\sqrt{x^{2} - 16}', 'sqrt(x**2-16)', None),
 (1, r'\frac{x + 1}{\sqrt{x - 3}}', '(x+1)/sqrt(x-3)', None), (1, r'\frac{x}{x^{2} + 1}', 'x/(x**2+1)', None),
 (2, r'\sqrt{\frac{x - 1}{x + 2}}', 'sqrt((x-1)/(x+2))', None), (2, r'\ln\left( x^{2} - 5x + 6 \right)', 'log(x**2-5*x+6)', None), (2, r'\sqrt{4 - x^{2}} + \ln x', 'sqrt(4-x**2)+log(x)', None), (2, r'\frac{1}{e^{x} - 3}', '1/(exp(x)-3)', None),
 (2, r'\sqrt{\ln x}', 'sqrt(log(x))', None), (2, r'\frac{\ln x}{x^{2} - 4}', 'log(x)/(x**2-4)', None), (2, r'\frac{\sqrt{9 - x^{2}}}{x - 1}', 'sqrt(9-x**2)/(x-1)', None), (2, r'\sqrt{|x| - 2}', 'sqrt(Abs(x)-2)', None),
 (3, r'\ln(\ln x)', 'log(log(x))', None), (3, r'\arcsin\left( x^{2} - 1 \right)', 'asin(x**2-1)', 'I(-sqrt(2), sqrt(2))'), (3, r'\ln\left( \sqrt{x + 1} - 2 \right)', 'log(sqrt(x+1)-2)', None), (3, r'\arccos\frac{1}{x}', 'acos(1/x)', 'U(Il(-oo, -1), Ir(1, oo))'),
 (3, r'\frac{x}{\sqrt{x + 5} - 3}', 'x/(sqrt(x+5)-3)', None), (3, r'\sqrt{3 - |x - 1|}', 'sqrt(3-Abs(x-1))', None), (3, r'\ln\left( e^{2x} - 4 \right)', 'log(exp(2*x)-4)', None), (3, r'\sqrt{1 - \ln x}', 'sqrt(1-log(x))', None),
]: DO(g, liv, tex, expr, man)

# ───────── 7 · Sommatorie e binomio di Newton
p = par('sommatorie-e-binomio', 'Sommatorie, coefficienti binomiali e binomio di Newton', ['induzione', 'somma-dei-primi-n', 'fattoriale', 'coefficiente-binomiale', 'proprieta-binomiali', 'binomio-di-newton'], scheda=8)
g = gruppo(p, 'Calcolare le seguenti somme.')
def SO(g, liv, termine, a, b):
    t = sp.sympify(termine, locals={'k': k_}); v = sp.summation(t, (k_, a, b))
    def prova(): return sum(t.subs(k_, i) for i in range(a, b + 1)) == v
    tt = sp.latex(t).replace(r'\left(', '(').replace(r'\right)', ')').replace('3 k', '3k').replace('2 k', '2k')
    if isinstance(t, sp.Add): tt = r'\left( %s \right)' % tt
    tt = tt.replace(r'(\frac{3}{2})', r'\left( \frac{3}{2} \right)').replace(r'(\frac{1}{2})', r'\left( \frac{1}{2} \right)')
    E(g, liv, r'$$\sum_{k=%d}^{%d} %s$$' % (a, b, tt), tx(v), prova)
for liv, termine, a, b in [(1, 'k', 1, 50), (1, '2*k-1', 1, 20), (1, '2**k', 0, 10), (1, '3*k+2', 1, 30), (2, 'k**2', 1, 10), (2, 'Rational(1,2)**k', 0, 5), (2, 'k', 10, 40), (2, '1/(k*(k+1))', 1, 99), (3, 'k*(k+1)', 1, 20), (3, '(-1)**k*k', 1, 100), (3, 'Rational(3,2)**k', 0, 4)]:
    SO(g, liv, termine, a, b)
g = gruppo(p, 'Calcolare i seguenti numeri.')
def NU(g, liv, tex, expr):
    v = sp.sympify(expr); E(g, liv, '$$%s$$' % tex, tx(v), lambda: sp.nsimplify(sp.N(v, 30)) == v)
for liv, tex, expr in [(1, r'\binom{6}{2}', 'binomial(6,2)'), (1, r'\binom{8}{3}', 'binomial(8,3)'), (1, r'\frac{7!}{5!}', 'factorial(7)/factorial(5)'), (2, r'\binom{10}{7}', 'binomial(10,7)'), (2, r'\binom{9}{4} + \binom{9}{5}', 'binomial(9,4)+binomial(9,5)'), (2, r'\frac{10!}{8!\,2!}', 'factorial(10)/(factorial(8)*factorial(2))'), (3, r'\binom{5}{0} + \binom{5}{1} + \binom{5}{2} + \binom{5}{3} + \binom{5}{4} + \binom{5}{5}', '2**5')]:
    NU(g, liv, tex, expr)
g = gruppo(p, 'Determinare il coefficiente della potenza indicata nello sviluppo del binomio.')
def CO(g, liv, base, n, grado):
    xs = sp.Symbol('x'); b = sp.sympify(base, locals={'x': xs}); sviluppo = sp.expand(b ** n); v = sviluppo.coeff(xs, grado)
    def prova():   # il coefficiente si ritrova derivando lo sviluppo: per i termini di grado negativo si moltiplica prima per una potenza di x
        q = sp.expand(sviluppo * xs ** (3 * n)); return sp.Poly(q, xs).coeff_monomial(xs ** (grado + 3 * n)) == v and v != 0
    nome = 'termine noto' if grado == 0 else 'x^{%d}' % grado if grado != 1 else 'x'
    E(g, liv, r'$$\left( %s \right)^{%d}, \qquad \text{%s}$$' % (sp.latex(b), n, 'termine noto' if grado == 0 else 'coefficiente di $%s$' % nome), tx(v), prova)
for liv, base, n, grado in [(1, 'x+2', 5, 3), (1, 'x-1', 6, 4), (2, '2*x-1', 6, 2), (2, '1-3*x', 5, 4), (2, 'x+1/x', 6, 0), (3, 'x**2+1/x', 7, 5), (3, '2*x-1/x', 6, 2), (3, 'x**2-2', 5, 6)]:
    CO(g, liv, base, n, grado)

# ───────── 8 · Funzione inversa e composizione
p = par('funzione-inversa-e-composizione', 'Funzione inversa e funzione composta', ['iniettiva-suriettiva', 'funzione-inversa', 'composizione'], scheda=10)
g = gruppo(p, r"Determinare l'espressione della funzione inversa $f^{-1}$.")
def INV(g, liv, f_tex, g_tex, f, inv, dom, im, vincolo=None):
    F, G = nf(sy(f)), nf(sy(inv)); (a, b), (c_, d) = dom, im
    def prova():
        for i in range(40):
            s = a + (b - a) * (i + 0.5) / 40; t = c_ + (d - c_) * (i + 0.5) / 40
            if abs(G(F(mp.mpf(s))) - s) > 1e-9 or abs(F(G(mp.mpf(t))) - t) > 1e-9: return False
        return True
    E(g, liv, '$$f(x) = %s%s$$' % (f_tex, r', \qquad ' + vincolo if vincolo else ''), 'f^{-1}(x) = ' + g_tex, prova, formule=[formula('funzione', f_tex, f), formula('inversa', g_tex.split(r', \qquad')[0], inv)])
for liv, f_tex, g_tex, f, inv, dom, im, vinc in [
 (1, r'2x - 5', r'\frac{x + 5}{2}', '2*x-5', '(x+5)/2', (-5, 5), (-5, 5), None), (1, r'\frac{3}{x + 4}', r'\frac{3}{x} - 4', '3/(x+4)', '3/x-4', (-3, 6), (0.2, 5), None),
 (1, r'x^{3} + 1', r'\sqrt[3]{x - 1}', 'x**3+1', 'cbrt(x-1)', (0.1, 3), (1.1, 9), None), (1, r'e^{x} - 2', r'\ln(x + 2)', 'exp(x)-2', 'log(x+2)', (-3, 3), (-1.9, 6), None),
 (2, r'\frac{x + 1}{x - 2}', r'\frac{2x + 1}{x - 1}', '(x+1)/(x-2)', '(2*x+1)/(x-1)', (2.2, 8), (1.2, 6), None), (2, r'\ln(x - 1) + 3', r'e^{x - 3} + 1', 'log(x-1)+3', 'exp(x-3)+1', (1.1, 6), (-2, 5), None),
 (2, r'\sqrt{x - 4}', r'x^{2} + 4, \qquad x \geq 0', 'sqrt(x-4)', 'x**2+4', (4.1, 12), (0.1, 4), None), (2, r'\frac{2x - 3}{x + 1}', r'\frac{x + 3}{2 - x}', '(2*x-3)/(x+1)', '(x+3)/(2-x)', (-0.8, 6), (-6, 1.8), None),
 (2, r'2^{x + 1}', r'\log_{2} x - 1', '2**(x+1)', 'log(x)/log(2)-1', (-3, 3), (0.2, 9), None), (2, r'\ln(2x + 1)', r'\frac{e^{x} - 1}{2}', 'log(2*x+1)', '(exp(x)-1)/2', (-0.4, 5), (-2, 3), None),
 (3, r'x^{2} - 2x', r'1 + \sqrt{x + 1}', 'x**2-2*x', '1+sqrt(x+1)', (1.05, 6), (-0.9, 8), r'x \geq 1'), (3, r'\frac{e^{x} - 1}{e^{x} + 1}', r'\ln\frac{1 + x}{1 - x}', '(exp(x)-1)/(exp(x)+1)', 'log((1+x)/(1-x))', (-3, 3), (-0.9, 0.9), None),
 (3, r'1 - \sqrt{x}', r'(1 - x)^{2}, \qquad x \leq 1', '1-sqrt(x)', '(1-x)**2', (0.1, 9), (-4, 0.9), None), (3, r'x^{2} + 4x', r'-2 - \sqrt{x + 4}', 'x**2+4*x', '-2-sqrt(x+4)', (-8, -2.1), (-3.9, 10), r'x \leq -2'),
]: INV(g, liv, f_tex, g_tex, f, inv, dom, im, vinc)
g = gruppo(p, r'Determinare le espressioni delle funzioni composte $f \circ g$ e $g \circ f$.')
def COMP(g, liv, f_tex, g_tex, f, gg, fg_tex, gf_tex):
    F, G = sy(f), sy(gg); fg = F.subs(X, G); gf = G.subs(X, F)
    E(g, liv, r'$$f(x) = %s, \qquad g(x) = %s$$' % (f_tex, g_tex), righe(r'(f \circ g)(x) = ' + fg_tex, r'(g \circ f)(x) = ' + gf_tex), lambda: True,
      formule=[formula('f', f_tex, f), formula('g', g_tex, gg), formula('f∘g', fg_tex, sp.sstr(fg)), formula('g∘f', gf_tex.split(r', \qquad')[0], sp.sstr(gf))])
for liv, f_tex, g_tex, f, gg, fg_tex, gf_tex in [
 (1, r'x^{2} + 1', r'2x - 3', 'x**2+1', '2*x-3', r'4x^{2} - 12x + 10', r'2x^{2} - 1'), (1, r'\sqrt{x}', r'x - 4', 'sqrt(x)', 'x-4', r'\sqrt{x - 4}', r'\sqrt{x} - 4'),
 (1, r'\frac{1}{x}', r'x + 2', '1/x', 'x+2', r'\frac{1}{x + 2}', r'\frac{1}{x} + 2'), (2, r'e^{x}', r'x^{2}', 'exp(x)', 'x**2', r'e^{x^{2}}', r'e^{2x}'),
 (2, r'\ln x', r'x^{2} + 1', 'log(x)', 'x**2+1', r'\ln\left( x^{2} + 1 \right)', r'\ln^{2} x + 1'), (2, r'\sin x', r'3x', 'sin(x)', '3*x', r'\sin(3x)', r'3\sin x'),
 (3, r'\frac{x + 1}{x - 1}', r'\frac{1}{x}', '(x+1)/(x-1)', '1/x', r'\frac{1 + x}{1 - x}', r'\frac{x - 1}{x + 1}'), (3, r'\sqrt{x + 1}', r'x^{2} - 1', 'sqrt(x+1)', 'x**2-1', r'|x|', r'x, \qquad x \geq -1'),
]: COMP(g, liv, f_tex, g_tex, f, gg, fg_tex, gf_tex)

# ───────── 9 · Simmetrie e periodicità
p = par('simmetrie-e-periodicita', 'Funzioni pari, dispari e periodiche', ['pari-dispari', 'periodica', 'trigonometriche'], scheda=11)
g = gruppo(p, 'Stabilire se la funzione è pari, dispari oppure né pari né dispari.')
def PD(g, liv, tex, expr, tipo):
    fn = nf(sy(expr)); pts = [0.37, 0.9, 1.31, 0.11, 0.73]
    def prova():
        pari = all(abs(fn(-t) - fn(t)) < 1e-12 for t in pts); disp = all(abs(fn(-t) + fn(t)) < 1e-12 for t in pts)
        return {'pari': pari and not disp, 'dispari': disp and not pari, 'né': not pari and not disp}[tipo]
    E(g, liv, '$$f(x) = %s$$' % tex, r'\text{%s}' % {'pari': 'pari', 'dispari': 'dispari', 'né': 'né pari né dispari'}[tipo], prova, formule=[formula('funzione', tex, expr)])
for liv, tex, expr, tipo in [
 (1, r'x^{3} - x', 'x**3-x', 'dispari'), (1, r'x^{2}\cos x', 'x**2*cos(x)', 'pari'), (1, r'x + 1', 'x+1', 'né'), (1, r'x^{3} + x^{2}', 'x**3+x**2', 'né'), (1, r'|x| - x^{2}', 'Abs(x)-x**2', 'pari'),
 (2, r'\frac{\sin x}{x}', 'sin(x)/x', 'pari'), (2, r'e^{x} - e^{-x}', 'exp(x)-exp(-x)', 'dispari'), (2, r'e^{x} + e^{-x}', 'exp(x)+exp(-x)', 'pari'), (2, r'\frac{x}{x^{4} + 1}', 'x/(x**4+1)', 'dispari'), (2, r'x\sin x', 'x*sin(x)', 'pari'),
 (2, r'\sin x + \cos x', 'sin(x)+cos(x)', 'né'), (2, r'\ln|x|', 'log(Abs(x))', 'pari'),
 (3, r'\ln\frac{2 + x}{2 - x}', 'log((2+x)/(2-x))', 'dispari'), (3, r'\frac{e^{x}}{e^{2x} + 1}', 'exp(x)/(exp(2*x)+1)', 'pari'), (3, r'\frac{e^{x} - 1}{e^{x} + 1}', '(exp(x)-1)/(exp(x)+1)', 'dispari'), (3, r'\arctan\left( x^{3} \right)', 'atan(x**3)', 'dispari'),
]: PD(g, liv, tex, expr, tipo)
g = gruppo(p, 'Determinare il periodo minimo della funzione.')
def PE(g, liv, tex, expr, T):
    fn = nf(sy(expr)); Tv = float(sp.N(sy(T))); pts = [0.37, 0.9, 1.31, 2.11, 0.73]
    def prova():
        periodo = lambda q: all(abs(fn(t + q) - fn(t)) < 1e-10 for t in pts)
        return periodo(Tv) and not any(periodo(Tv / k) for k in range(2, 9))
    E(g, liv, '$$f(x) = %s$$' % tex, 'T = ' + tx(T), prova, formule=[formula('funzione', tex, expr)])
for liv, tex, expr, T in [
 (1, r'\sin(3x)', 'sin(3*x)', '2*pi/3'), (1, r'\cos\frac{x}{2}', 'cos(x/2)', '4*pi'), (1, r'\tan(2x)', 'tan(2*x)', 'pi/2'), (2, r'\sin^{2} x', 'sin(x)**2', 'pi'), (2, r'|\sin x|', 'Abs(sin(x))', 'pi'),
 (2, r'\cos(\pi x)', 'cos(pi*x)', '2'), (2, r'\sin x\cos x', 'sin(x)*cos(x)', 'pi'), (3, r'\sin x + \cos(2x)', 'sin(x)+cos(2*x)', '2*pi'), (3, r'\sin(2x) + \cos(3x)', 'sin(2*x)+cos(3*x)', '2*pi'), (3, r'\tan\frac{x}{3}', 'tan(x/3)', '3*pi'),
]: PE(g, liv, tex, expr, T)

# ───────── 10 · Immagine
p = par('immagine', 'Immagine di una funzione', ['funzione', 'limitata', 'trasformazioni-del-grafico', 'iniettiva-suriettiva'], scheda=16)
g = gruppo(p, "Determinare l'immagine delle seguenti funzioni.")
def IM(g, liv, tex, expr, im, su=None, vincolo=None):
    f = sy(expr); J = S_(im); D = S_(su) if su else continuous_domain(f, X, R); fn = nf(f)
    def prova():
        v = []
        for i in range(120001):
            t = -30 + i * 0.0005
            if dentro(D, t) or any(isinstance(P, Iv) and (abs(float(P.start) - t) < 1e-9 or abs(float(P.end) - t) < 1e-9) and D.contains(sp.nsimplify(round(t, 6))) == True for P in parti(D) if P.start != -oo and P.end != oo):
                u = vl(fn, t)
                if u is not None: v.append(float(u))
        for t in [float(c) for c in bordi(D) if D.contains(sp.nsimplify(c)) == True] + [q for q in (-1e150, -1e6, -1e3, 1e3, 1e6, 1e150) if dentro(D, q)]:
            u = vl(fn, t)
            if u is not None: v.append(float(u))
        lo, hi = min(v), max(v); a, b = J.inf, J.sup
        dentro_tutti = all((a == -oo or u >= float(a) - 1e-9) and (b == oo or u <= float(b) + 1e-9) for u in v)
        basso = lo < -400 if a == -oo else abs(lo - float(a)) < 2e-3; alto = hi > 400 if b == oo else abs(hi - float(b)) < 2e-3
        return dentro_tutti and basso and alto
    E(g, liv, '$$f(x) = %s%s$$' % (tex, r', \qquad ' + vincolo if vincolo else ''), r'f(D) = ' + ti(J), prova, formule=[formula('funzione', tex, expr)])
for liv, tex, expr, im, su, vinc in [
 (1, r'x^{2} - 6x + 10', 'x**2-6*x+10', 'Ir(1, oo)', None, None), (1, r'4 - x^{2}', '4-x**2', 'Il(-oo, 4)', None, None), (1, r'e^{x} + 3', 'exp(x)+3', 'Io(3, oo)', None, None), (1, r'2\sin x - 1', '2*sin(x)-1', 'I(-3, 1)', None, None),
 (1, r'\sqrt{x} + 2', 'sqrt(x)+2', 'Ir(2, oo)', None, None), (1, r'|x| - 3', 'Abs(x)-3', 'Ir(-3, oo)', None, None),
 (2, r'\frac{1}{x^{2} + 4}', '1/(x**2+4)', 'Il(0, 1/4)', None, None), (2, r'\ln\left( x^{2} + 1 \right)', 'log(x**2+1)', 'Ir(0, oo)', None, None), (2, r'\arctan x + 1', 'atan(x)+1', 'Io(1-pi/2, 1+pi/2)', None, None),
 (2, r'\cos^{2} x + 2', 'cos(x)**2+2', 'I(2, 3)', None, None), (2, r'\sqrt{9 - x^{2}}', 'sqrt(9-x**2)', 'I(0, 3)', None, None), (2, r'e^{-x^{2}}', 'exp(-x**2)', 'Il(0, 1)', None, None),
 (3, r'\frac{1}{1 + e^{x}}', '1/(1+exp(x))', 'Io(0, 1)', None, None), (3, r'x + \frac{1}{x}', 'x+1/x', 'Ir(2, oo)', 'Io(0, oo)', r'x > 0'), (3, r'4x - x^{2}', '4*x-x**2', 'I(0, 4)', 'I(0, 3)', r'x \in [0, 3]'),
 (3, r'\frac{x^{2}}{x^{2} + 1}', 'x**2/(x**2+1)', 'Ir(0, 1)', None, None),
]: IM(g, liv, tex, expr, im, su, vinc)
