# Eserciziario: Analisi 2 · Successioni e serie di funzioni.
from attrezzi2 import *
import math
MATERIA, ARGOMENTO = 'analisi-2', 'successioni-e-serie-di-funzioni'
PARAGRAFI = nuova_banca()
n = sp.symbols('n', positive=True); LOC['n'] = n
def fnum(e): return mat_(e, x, n)
def lim_num(f, q, k=(10 ** 4, 10 ** 6)): return [f(q, w) for w in k]
def Iv(s): return sp.sympify(s, locals={'I': sp.Interval, 'Io': sp.Interval.open, 'Il': sp.Interval.Lopen, 'Ir': sp.Interval.Ropen, 'U': sp.Union, 'F': sp.FiniteSet, 'oo': sp.oo, 'R': sp.S.Reals, 'E': sp.E, 'pi': sp.pi})
from attrezzi import tx_insieme
def ins(s): return tx_insieme(Iv(s))
def punti(I, tanti=400, inf_=60.0):
    out = []
    for P in (I.args if isinstance(I, sp.Union) else [I]):
        a = float(P.start) if P.start != -sp.oo else -inf_; b = float(P.end) if P.end != sp.oo else inf_
        for i in range(tanti + 1): out.append(a + (b - a) * i / tanti)
        for k in range(1, 40): out += [a + (b - a) * 1.4 ** -k * .7, b - (b - a) * 1.4 ** -k * .7]
    return [q for q in out if I.contains(sp.Float(q)) == True or I.contains(sp.nsimplify(round(q, 9))) == True]
def ser(e): return 'f_n(x) = ' + tex(e)
def val(f, *a):
    try: v_ = f(*a); return v_ if isinstance(v_, (int, float)) and math.isfinite(v_) else None
    except (ValueError, ZeroDivisionError, OverflowError): return None

p = par('convergenza-puntuale', 'Convergenza puntuale di successioni di funzioni', ['successione-di-funzioni', 'convergenza-puntuale'], scheda=1)
g = gruppo(p, r'Determinare il limite puntuale $f$ della successione di funzioni nell\'insieme indicato.')
def CP(liv, e, I_, L, extra=()):
    """L: limite (espressione in x) valido in I_ tranne che nei punti di extra = [(punto, valore)]."""
    f, F, I, FM = fnum(e), mat_(L, x), Iv(I_), fn(e, x, n)
    def prova():
        for q in punti(I, 23, 8):
            if any(abs(q - float(S(a))) < 1e-3 for a, _ in extra) or any(P not in (sp.oo, -sp.oo) and 0 < abs(q - float(P)) < 1e-2 for P in (I.inf, I.sup)): continue
            mp.mp.dps = 40; r = FM(mp.mpf(q), mp.mpf(10) ** 7); mp.mp.dps = 15
            if abs(r - F(q)) > 2e-3 * (1 + abs(F(q))): return False
        return all(abs(f(float(S(a)), 10 ** 7) - float(S(b))) < 1e-3 for a, b in extra)
    if extra:
        r = r'f(x) = \begin{cases} %s \end{cases}' % r' \\[4pt] '.join([r'%s & \text{se } x \neq %s' % (tex(L), r',\ x \neq '.join(rx(S(a)) for a, _ in extra))] + [r'%s & \text{se } x = %s' % (rx(S(b)), rx(S(a))) for a, b in extra])
    else: r = 'f(x) = ' + tex(L)
    E(g, liv, r'$$%s, \qquad x \in %s$$' % (ser(e), ins(I_)), r, prova)
for a in [(1, 'x/n', 'R', '0'), (1, '(x + 1)/n + x', 'R', 'x'), (1, 'x**n', 'I(0, 1)', '0', [(1, 1)]), (1, 'n*x/(n + 1)', 'R', 'x'), (1, 'exp(-n*x)', 'Ir(0, oo)', '0', [(0, 1)]), (1, 'x + sin(x)/n', 'R', 'x'), (2, 'n*x/(1 + n*x)', 'Ir(0, oo)', '1', [(0, 0)]), (2, 'n*x/(1 + n**2*x**2)', 'R', '0'), (2, '1/(1 + n*x**2)', 'R', '0', [(0, 1)]), (2, 'sqrt(x**2 + 1/n)', 'R', 'Abs(x)'), (2, 'n*sin(x/n)', 'R', 'x'), (2, '(1 + x/n)**n', 'Ir(0, oo)', 'exp(x)'), (2, 'n*x*exp(-n*x)', 'Ir(0, oo)', '0'), (2, 'n*(exp(x/n) - 1)', 'R', 'x'), (2, 'n*x*(1 - x)**n', 'I(0, 1)', '0'), (2, 'n**2*(1 - cos(x/n))', 'R', 'x**2/2'), (2, 'n*log(1 + x/n)', 'Ir(0, oo)', 'x'),
          (3, 'x**n/(1 + x**n)', 'I(0, 1)', '0', [(1, '1/2')]), (3, '(n*x**2 + 1)/(n*x + 1)', 'Io(0, oo)', 'x'), (3, 'atan(n*x)', 'Io(0, oo)', 'pi/2'), (3, 'n*(sqrt(x + 1/n) - sqrt(x))', 'Io(0, oo)', '1/(2*sqrt(x))')]: CP(*a)
g = gruppo(p, r'Determinare l\'insieme dei valori di $x$ reali per i quali la successione di funzioni converge.')
def CI(liv, e, I_):
    f, I = fnum(e), Iv(I_)
    def conv(q):
        w = [val(f, q, k) for k in (8000, 8001, 16000, 16001, 32000, 32001)]
        if None in w: return False
        return max(w[4:]) - min(w[4:]) < 1e-2 and abs(w[4] - w[2]) < 2e-2
    pun = [q / 7 + .0131 for q in range(-40, 41)] + [float(P) for J in (I.args if isinstance(I, sp.Union) else [I]) for P in (J.start, J.end) if P not in (sp.oo, -sp.oo)]
    E(g, liv, '$$%s$$' % ser(e), 'x \\in ' + ins(I_), lambda: all(conv(q) == (I.contains(sp.nsimplify(q)) == True) for q in pun))
for a in [(1, '(x + 1)**n', 'Il(-2, 0)'), (1, '(x/2)**n', 'Il(-2, 2)'), (2, 'exp(n*x)', 'Il(-oo, 0)'), (2, '(2*x - 1)**n', 'Il(0, 1)'), (2, '(1 - x**2)**n', 'I(-sqrt(2), sqrt(2))')][:4] + [(3, 'x**n/n', 'I(-1, 1)'), (3, 'n**2*x**n', 'Io(-1, 1)')]: CI(*a)

def dentro_(I):
    J = [((float(P.start) if P.start != -sp.oo else -math.inf), (float(P.end) if P.end != sp.oo else math.inf), bool(P.left_open), bool(P.right_open)) for P in (I.args if isinstance(I, sp.Union) else [I])]
    return J, lambda q: any((q > a or (q == a and not la)) and (q < b or (q == b and not lb)) for a, b, la, lb in J)
def supn(f, F, I, k, _=None):
    """Estremo superiore numerico di |f_n − f|: griglia lineare, griglia geometrica verso gli estremi e verso l'infinito, punti critici tipici."""
    J, den = dentro_(I); P = [s_ * 10 ** (e / 25) for e in range(-250, 251) for s_ in (-1, 1)]
    for a, b, *_ in J:
        A, B = max(a, -50.0), min(b, 50.0); P += [A + (B - A) * i / 1500 for i in range(1501)] + [A + (B - A) * 10 ** (-e / 12) for e in range(1, 130)] + [B - (B - A) * 10 ** (-e / 12) for e in range(1, 130)]
    P += [c * d for c in (1.0, 2.0, .5, .5 ** .5, 2 ** .5) for d in (k ** -2.0, k ** -1.5, 1 / k, k ** -.5, k ** .5, float(k), k ** 1.5)] + [k / (k + 1), 1 / (k + 1), .5 ** (1 / k)]
    w = [abs(r - F(q)) for q in P if den(q) for r in [val(f, q, k)] if r is not None]; return max(w)
p = par('convergenza-uniforme', 'Convergenza uniforme con il criterio del sup', ['convergenza-uniforme', 'criterio-del-sup'], scheda=2)
g = gruppo(p, r'La successione converge puntualmente a $f$ nell\'insieme indicato. Calcolare $s_n = \displaystyle\sup |f_n - f|$ e stabilire se la convergenza è uniforme.')
def CU(liv, e, L, I_, s, unif, da=2):
    """s: estremo superiore di |f_n − f| in funzione di n ('oo' se infinito)."""
    f, F, I = fnum(e), mat_(L, x), Iv(I_)
    def prova():
        for k in (da + 3, 12, 40):
            m = supn(f, F, I, k, 400.0)
            if s == 'oo':
                if m < 50 / k: return False
                continue
            t_ = float(sp.N(S(s).subs(n, k)))
            if m > t_ * (1 + 1e-9) + 1e-12 or m < t_ * .985 - 1e-12: return False
        l = sp.oo if s == 'oo' else sp.limit(S(s), n, sp.oo); return (l == 0) == unif
    E(g, liv, '$$%s$$' % righe(r'%s, \qquad f(x) = %s' % (ser(e), tex(L)), 'x \\in ' + ins(I_)), r's_n = %s, \qquad \text{%s}' % (r'+\infty' if s == 'oo' else tex(s), 'convergenza uniforme' if unif else 'convergenza non uniforme'), prova)
T, V = True, False
for a in [(1, 'x/n', '0', 'I(0, 1)', '1/n', T), (1, 'x/n', '0', 'R', 'oo', V), (1, 'sin(n*x)/n', '0', 'R', '1/n', T), (1, 'x**n', '0', 'Ir(0, 1)', '1', V), (1, 'x**n', '0', 'I(0, 1/2)', '1/2**n', T), (1, 'exp(-n*x)', '0', 'Ir(1, oo)', 'exp(-n)', T), (2, 'x/(1 + n*x**2)', '0', 'R', '1/(2*sqrt(n))', T), (2, 'n*x/(1 + n**2*x**2)', '0', 'R', '1/2', V), (2, 'n*x*exp(-n*x)', '0', 'Ir(0, oo)', 'exp(-1)', V), (2, 'x*exp(-n*x)', '0', 'Ir(0, oo)', 'exp(-1)/n', T), (2, '1/(x**2 + n)', '0', 'R', '1/n', T), (2, 'sqrt(x**2 + 1/n**2)', 'Abs(x)', 'R', '1/n', T), (2, 'x/(x + n)', '0', 'Ir(0, oo)', '1', V), (2, 'x/(x + n)', '0', 'I(0, 3)', '3/(3 + n)', T), (2, 'n*x/(n*x + 1)', '1', 'Io(0, oo)', '1', V), (2, 'n*x/(n*x + 1)', '1', 'Ir(1, oo)', '1/(n + 1)', T), (2, 'x**2 + x/n', 'x**2', 'I(-2, 2)', '2/n', T),
          (3, 'x**n*(1 - x)', '0', 'I(0, 1)', '(n/(n + 1))**n/(n + 1)', T), (3, 'n*x**n*(1 - x)', '0', 'I(0, 1)', '(n/(n + 1))**(n + 1)', V), (3, 'x**2*exp(-n*x)', '0', 'Ir(0, oo)', '4*exp(-2)/n**2', T), (3, 'n**2*x*exp(-n*x)', '0', 'Ir(0, oo)', 'n*exp(-1)', V), (3, 'x**n - x**(2*n)', '0', 'I(0, 1)', '1/4', V), (3, 'atan(n*x)', 'pi/2', 'Ir(1, oo)', 'pi/2 - atan(n)', T), (3, 'n*x/(1 + n**3*x**2)', '0', 'R', '1/(2*sqrt(n))', T)]: CU(*a)

p = par('sottointervalli', 'Convergenza uniforme su sottointervalli', ['convergenza-uniforme', 'continuita-del-limite-uniforme'], scheda=3)
g = gruppo(p, r'Stabilire se la successione di funzioni converge uniformemente in ciascuno dei due insiemi.')
def DI(liv, e, L, A, rA, B, rB):
    f, F = fnum(e), mat_(L, x)
    def un(I_): w = [supn(f, F, Iv(I_), k, 1e5) for k in (20, 80, 320)]; return w[2] < .7 * w[0] and w[2] < .12
    r = lambda q: r'\text{uniforme}' if q else r'\text{non uniforme}'
    E(g, liv, '$$%s$$' % righe(ser(e), r'A = %s, \qquad B = %s' % (ins(A), ins(B))), r'\text{in } A: %s, \qquad \text{in } B: %s' % (r(rA), r(rB)), lambda: un(A) == rA and un(B) == rB)
for a in [(1, 'x**n', '0', 'I(0, 1/3)', T, 'Ir(0, 1)', V), (1, 'x/n', '0', 'I(-5, 5)', T, 'R', V), (1, 'exp(-n*x)', '0', 'Io(0, oo)', V, 'Ir(2, oo)', T), (2, 'n*x/(1 + n**2*x**2)', '0', 'I(0, 1)', V, 'I(1, 2)', T), (2, '1/(1 + n*x)', '0', 'Il(0, 1)', V, 'Ir(1, oo)', T), (2, 'n*x*exp(-n*x)', '0', 'I(0, 1)', V, 'Ir(1, oo)', T), (2, 'x**2/(x**2 + n)', '0', 'I(-1, 1)', T, 'R', V), (2, 'sin(x/n)', '0', 'I(0, pi)', T, 'Ir(0, oo)', V), (3, 'n*x*(1 - x)**n', '0', 'I(0, 1)', V, 'I(1/2, 1)', T), (3, 'atan(n*x)', 'pi/2', 'Io(0, oo)', V, 'Ir(3, oo)', T), (3, 'n*sin(x/n) - x', '0', 'I(0, 2)', T, 'R', V), (3, 'x**(2*n)/(1 + x**(2*n))', '0', 'I(-1/2, 1/2)', T, 'Io(-1, 1)', V)]: DI(*a)

p = par('serie-convergenza-puntuale', 'Convergenza puntuale di serie di funzioni', ['serie-di-funzioni', 'convergenza-puntuale'], scheda=4)
g = gruppo(p, r'Determinare l\'insieme dei valori di $x$ per i quali la serie converge.')
def stato(e, q):
    """Carattere numerico della serie di termini e in x = q: True, False oppure None se dubbio."""
    f = fnum(e); a = []
    for k in (10 ** 4, 10 ** 5, 10 ** 6):
        w = [val(f, q, k + i * (k // 50)) for i in range(51)]
        if None in w: return False
        a.append(max(map(abs, w)))
    if a[2] < 1e-14: return True
    c, d = val(f, q, 10 ** 4), val(f, q, 10 ** 4 + 1)
    if a[2] > .5 * a[1]: return False
    if c * d < 0 and 'sin' not in e: return True
    p_ = -math.log10(a[2] / a[1]); return True if p_ > 1.01 else False if p_ < 1.004 else None
def SPu(liv, e, I_, da=1, extra=()):
    I = Iv(I_); pun = [q / 7 + .0131 for q in range(-45, 46)] + [float(P) for J in (I.args if isinstance(I, sp.Union) else [I]) if isinstance(J, sp.Interval) for P in (J.start, J.end) if P not in (sp.oo, -sp.oo)]
    _, den = dentro_(I)
    def prova(): return all(k is None or k == den(q) for q in pun for k in [stato(e, q)])
    E(g, liv, r'$$\sum_{n=%d}^{+\infty} %s$$' % (da, tex(e)), 'x \\in ' + ins(I_), prova)
for a in [(1, '1/n**x', 'Io(1, oo)'), (1, 'exp(-n*x)', 'Io(0, oo)'), (1, 'x**n/n**2', 'I(-1, 1)'), (1, 'sin(n*x)/n**2', 'R'), (1, '1/(n**2 + x**2)', 'R'), (2, 'n*exp(-n*x)', 'Io(0, oo)'), (2, '1/n**(x**2)', 'U(Io(-oo, -1), Io(1, oo))'), (2, '1/n**(2*x - 1)', 'Io(1, oo)'), (2, '(x/(1 + x**2))**n', 'R'), (2, '1/(1 + x**2)**n', 'U(Io(-oo, 0), Io(0, oo))'), (2, '(log(x))**n', 'Io(exp(-1), E)'), (2, '(1 - x)**n/n', 'Il(0, 2)'), (3, 'exp(n*x)/n**2', 'Il(-oo, 0)'), (3, 'x**(2*n)/(1 + x**(2*n))', 'Io(-1, 1)'), (3, '(2*x/(1 + x**2))**n/n**2', 'R'), (3, 'n**(log(x))', 'Io(0, exp(-1))')]: SPu(*a)

p = par('convergenza-totale', 'Convergenza totale', ['convergenza-totale', 'totale-implica-uniforme', 'convergenza-uniforme-serie'], scheda=6)
g = gruppo(p, r'Calcolare $M_n = \displaystyle\sup |f_n|$ nell\'insieme indicato e stabilire se la serie $\displaystyle\sum f_n$ converge totalmente.')
def CT(liv, e, I_, M, tot):
    f, I = fnum(e), Iv(I_); zero = mat_('0*x', x)
    def prova():
        for k in (5, 12, 40):
            m = supn(f, zero, I, k, 400.0); t_ = float(sp.N(S(M).subs(n, k)))
            if m > t_ * (1 + 1e-9) + 1e-12 or m < t_ * .985 - 1e-12: return False
        h = sp.lambdify(n, S(M), 'mpmath'); a = [h(mp.mpf(k)) for k in (1000, 2000, 4000)]; 
        if a[2] < 1e-30: return tot
        q = -float(mp.log(a[2] / a[1]) / mp.log(2)); return (q > 1.05) == tot
    E(g, liv, '$$%s$$' % righe(ser(e), 'x \\in ' + ins(I_)), r'M_n = %s, \qquad \text{%s}' % (tex(M), 'converge totalmente' if tot else 'non converge totalmente'), prova)
for a in [(1, 'sin(n*x)/n**2', 'R', '1/n**2', T), (1, 'x**n', 'I(0, 1/2)', '1/2**n', T), (1, 'x**n', 'Ir(0, 1)', '1', V), (1, 'cos(n*x)/n', 'R', '1/n', V), (1, 'exp(-n*x)', 'Ir(1, oo)', 'exp(-n)', T), (2, '1/(n**2 + x**2)', 'R', '1/n**2', T), (2, 'x**n/n**2', 'I(-1, 1)', '1/n**2', T), (2, 'x/(1 + n**4*x**2)', 'R', '1/(2*n**2)', T), (2, 'x/(1 + n*x**2)', 'R', '1/(2*sqrt(n))', V), (2, 'x*exp(-n*x)', 'Ir(0, oo)', 'exp(-1)/n', V), (2, 'x**2*exp(-n*x)', 'Ir(0, oo)', '4*exp(-2)/n**2', T), (2, 'atan(x)/n**2', 'R', 'pi/(2*n**2)', T), (2, '1/n**x', 'Ir(2, oo)', '1/n**2', T), (3, 'x/(n**2 + x**2)', 'R', '1/(2*n)', V), (3, 'x/(n**2 + x**2)', 'I(-1, 1)', '1/(n**2 + 1)', T), (3, 'x**n*(1 - x)', 'I(0, 1)', '(n/(n + 1))**n/(n + 1)', V), (3, 'n*x**2/(n**3 + x**2)', 'I(0, 1)', 'n/(n**3 + 1)', T), (3, 'sqrt(x)*exp(-n**2*x)', 'Ir(0, oo)', 'exp(-1/2)/(sqrt(2)*n)', V)]: CT(*a)

p = par('scambio-limite-integrale', 'Limiti e serie sotto il segno di integrale', ['scambio-limite-integrale', 'integrazione-termine-a-termine'], scheda=5)
g = gruppo(p, r'La convergenza è uniforme nell\'intervallo di integrazione. Calcolare il limite.')
def LI(liv, e, a, b, L):
    f = fnum(e); I = sp.simplify(sp.integrate(S(L), (x, S(a), S(b)))); E(g, liv, r'$$\lim_{n \to +\infty} \int_{%s}^{%s} %s\,dx$$' % (rx(S(a)), rx(S(b)), somma(e)), rx(I), lambda: abs(quad1(lambda q: f(q, 10 ** 5), a, b, 200) - float(sp.N(I))) < 2e-2)
for a in [(1, 'x**2 + sin(n*x)/n', 0, 1, 'x**2'), (1, 'exp(x/n)', 0, 1, '1'), (1, 'n*x/(n + x)', 0, 2, 'x'), (2, 'sqrt(x**2 + 1/n**2)', 0, 1, 'x'), (2, 'cos(x/n)*exp(x)', 0, 1, 'exp(x)'), (2, 'n*sin(x/n)', 0, 1, 'x'), (2, '(1 + x/n)**n', 0, 1, 'exp(x)'), (2, '1/(1 + x**2 + x/n)', 0, 1, '1/(1 + x**2)'), (3, 'n*x/(1 + n*x)', 1, 3, '1'), (3, 'n*(exp(x/n) - 1)', 0, 2, 'x'), (3, 'n*log(1 + x**2/n)', 0, 1, 'x**2')]: LI(*a)
g = gruppo(p, r'La successione converge puntualmente a zero in $[0, 1]$. Calcolare il limite degli integrali e stabilire se coincide con l\'integrale del limite.')
def LN(liv, e, val_):
    f = fnum(e); nn = 400
    def prova(): w = quad1(lambda q: f(q, nn), 0, 1, 4000); return abs(w - float(S(val_))) < 2e-2
    E(g, liv, '$$%s$$' % ser(e), r'\lim_{n \to +\infty} \int_{0}^{1} f_n(x)\,dx = %s, \qquad \text{%s}' % (rx(S(val_)), 'coincide' if S(val_) == 0 else 'non coincide'), prova)
for a in [(2, 'n*x*exp(-n*x**2)', '1/2'), (2, 'n**2*x*exp(-n*x)', 1), (2, 'n*x**n*(1 - x)', 0), (3, 'n**2*x*(1 - x**2)**n*0 + 2*n*x*(1 - x**2)**n', 1), (3, 'n*x/(1 + n**2*x**4)', 'pi/4')]: LN(a[0], a[1].replace('n**2*x*(1 - x**2)**n*0 + ', ''), a[2])
g = gruppo(p, r'Integrare termine a termine e scrivere il risultato come serie numerica.')
def IT(liv, e, a, b, r, term, da=1):
    f, A = fnum(e), sp.lambdify(n, S(term), 'mpmath'); E(g, liv, r'$$\int_{%s}^{%s} \sum_{n=%d}^{+\infty} %s\,dx$$' % (rx(S(a)), rx(S(b)), da, tex(e)), r'\sum_{n=%d}^{+\infty} %s' % (da, r), lambda: all(abs(quad1(lambda q: f(q, k), a, b, 60) - float(A(mp.mpf(k)))) < 1e-9 for k in range(max(da, 1), 9)))
for a in [(1, 'x**n/n**2', 0, 1, r'\frac{1}{n^{2}(n + 1)}', '1/(n**2*(n + 1))'), (2, 'exp(-n*x)', 1, 2, r'\frac{e^{-n} - e^{-2n}}{n}', '(exp(-n) - exp(-2*n))/n'), (2, 'cos(n*x)/n**2', 0, 'pi/2', r'\frac{1}{n^{3}}\sin\frac{n\pi}{2}', 'sin(n*pi/2)/n**3'), (2, 'sin(n*x)/n**2', 0, 'pi', r'\frac{1 - (-1)^{n}}{n^{3}}', '(1 - cos(n*pi))/n**3'), (3, 'x*exp(-n*x**2)', 1, 2, r'\frac{e^{-n} - e^{-4n}}{2n}', '(exp(-n) - exp(-4*n))/(2*n)'), (3, '1/(n**2 + x**2)', 0, 1, r'\frac{1}{n}\arctan\frac{1}{n}', 'atan(1/n)/n')]: IT(*a)

p = par('proprieta-della-somma', 'Somma di una serie di funzioni e derivazione termine a termine', ['continuita-della-somma', 'derivazione-termine-a-termine', 'serie-di-funzioni'], scheda=7)
g = gruppo(p, r'Determinare la somma della serie nell\'insieme di convergenza indicato.')
def SS(liv, e, I_, s, da, xs): f, F = sp.lambdify((x, n), S(e), 'mpmath'), mat_(s, x); E(g, liv, r'$$\sum_{n=%d}^{+\infty} %s, \qquad x \in %s$$' % (da, tex(e), ins(I_)), 'S(x) = ' + tex(s), lambda: all(abs(mp.nsum(lambda k: f(mp.mpf(q), k), [da, mp.inf]) - F(q)) < 1e-8 for q in xs))
for a in [(1, 'exp(-n*x)', 'Io(0, oo)', '1/(1 - exp(-x))', 0, (.8, 2)), (1, '(x/3)**n', 'Io(-3, 3)', '3/(3 - x)', 0, (1, -2)), (2, '1/(1 + x**2)**n', 'Io(0, oo)', '1/x**2', 1, (1, 2.5)), (2, 'x*(1 - x)**n', 'Il(0, 1)', '1', 0, (.6, .9)), (2, '(1 - x**2)*x**n', 'Io(-1, 1)', '1 + x', 0, (.5, -.4)), (2, '(sin(x)/2)**n', 'R', '2/(2 - sin(x))', 0, (1, 4)), (3, 'exp(-2*n*x)*(-1)**n', 'Io(0, oo)', '1/(1 + exp(-2*x))', 0, (.7, 1.6)), (3, 'n*exp(-n*x)', 'Io(0, oo)', 'exp(x)/(exp(x) - 1)**2', 1, (1, 2)), (3, 'log(x)**n', 'Io(exp(-1), E)', '1/(1 - log(x))', 0, (1.5, .6))]: SS(*a)
g = gruppo(p, r'La serie si può derivare termine a termine. Scrivere la derivata della somma $S(x)$ come serie.')
def DS(liv, e, r, d, I_, da=1): f, D = fnum(e), fnum(d); E(g, liv, r'$$S(x) = \sum_{n=%d}^{+\infty} %s, \qquad x \in %s$$' % (da, tex(e), ins(I_)), r"S'(x) = \sum_{n=%d}^{+\infty} %s" % (da, r), lambda: all(abs((f(q + 1e-5, k) - f(q - 1e-5, k)) / 2e-5 - D(q, k)) < 1e-4 * (1 + abs(D(q, k))) for q in (.4, .8) for k in range(da, 7)))
for a in [(1, 'sin(n*x)/n**3', r'\frac{\cos(nx)}{n^{2}}', 'cos(n*x)/n**2', 'R'), (1, 'cos(n*x)/n**4', r'-\frac{\sin(nx)}{n^{3}}', '-sin(n*x)/n**3', 'R'), (2, 'exp(-n*x)/n**2', r'-\frac{e^{-nx}}{n}', '-exp(-n*x)/n', 'Io(0, oo)'), (2, 'atan(x/n**2)', r'\frac{n^{2}}{n^{4} + x^{2}}', 'n**2/(n**4 + x**2)', 'R'), (2, 'log(1 + x**2/n**2)', r'\frac{2x}{n^{2} + x^{2}}', '2*x/(n**2 + x**2)', 'R'), (3, '1/n**x', r'-\frac{\ln n}{n^{x}}', '-log(n)/n**x', 'Io(1, oo)'), (3, '1/(n**2 + x**2)', r'-\frac{2x}{\left( n^{2} + x^{2} \right)^{2}}', '-2*x/(n**2 + x**2)**2', 'R')]: DS(*a)
