# Eserciziario: Analisi 2 · Serie di potenze e serie di Taylor.
from attrezzi2 import *
from attrezzi import tx_insieme
MATERIA, ARGOMENTO = 'analisi-2', 'serie-di-potenze'
PARAGRAFI = nuova_banca()
n = sp.symbols('n', integer=True, positive=True); LOC['n'] = n
oo = sp.oo
def an(c): return sp.lambdify(n, S(c), ['mpmath', {'factorial': mp.factorial, 'binomial': mp.binomial}])
def ser(c, base='x', k='n', da=1): b = {'x': 'x'}.get(base, base); return r'\sum_{n=%d}^{+\infty} %s' % (da, c.replace('POT', '%s^{%s}' % (b, k)))
def raggio(c):   # numerico: |a_n|^(-1/n) estrapolato
    A = an(c); mp.mp.dps = 25
    try:
        q = [abs(A(mp.mpf(k)) / A(mp.mpf(k + 1))) for k in (400, 800, 1600)]; return q
    finally: mp.mp.dps = 15
def term(c, x0, xv, passo, sf): A = an(c); w = N(xv) - N(x0); return lambda k: A(mp.mpf(k)) * w ** (passo * k + sf)
def comporta(tn):
    """Carattere numerico agli estremi: 'c' o 'd', dai termini (segno alterno o costante)."""
    v_ = [tn(k) for k in (2000, 2001, 4000, 8000, 16000)]; a = [abs(q) for q in v_]
    if a[4] > .5 * a[2] : return 'd'
    if v_[0] * v_[1] < 0: return 'c' if a[4] < a[3] < a[2] else 'd'
    p_ = -float(mp.log(a[4] / a[3]) / mp.log(2)); lg = float((a[4] * 16000) / (a[3] * 8000))
    if p_ > 1.2: return 'c'
    return 'c' if lg < 1 and a[4] * 16000 * mp.log(16000) ** 1.5 < a[2] * 4000 * mp.log(4000) ** 1.5 * 1.0001 else 'd'
def SP(g, liv, c, c_t, R, S_, x0=0, passo=1, sf=0, da=1):
    """Serie di termini c·(x − x0)^(passo·n + sf): raggio R (nella variabile x) e insieme S_ (stringa Interval)."""
    I = sp.sympify(S_, locals={'I': sp.Interval, 'Io': sp.Interval.open, 'Il': sp.Interval.Lopen, 'Ir': sp.Interval.Ropen, 'oo': oo, 'F': sp.FiniteSet, 'R': sp.S.Reals, 'e': sp.E, 'E': sp.E}); Rv = S(R) if R != 'oo' else oo
    b = 'x' if x0 == 0 else '(x - %s)' % x0 if x0 > 0 else '(x + %s)' % -x0; k = ('' if passo == 1 else str(passo)) + 'n' + (' + %d' % sf if sf else '')
    def prova():
        q = raggio(c)
        if Rv == oo: return q[2] > q[1] > q[0] and q[2] > 10
        if Rv == 0: return q[2] < q[1] < q[0]
        if not (abs(q[2] ** (mp.mpf(1) / passo) - N(Rv)) < .02 and abs(q[2] - N(Rv) ** passo) <= abs(q[0] - N(Rv) ** passo) + 1e-12): return False
        for e, dentro in ((x0 - Rv, I.contains(x0 - Rv) == True), (x0 + Rv, I.contains(x0 + Rv) == True)):
            if (comporta(term(c, x0, e, passo, sf)) == 'c') != dentro: return False
        return I.inf == x0 - Rv and I.sup == x0 + Rv
    E(g, liv, '$$%s$$' % ser(c_t, b, k, da), r'R = %s, \qquad %s' % (rx(R) if R != 'oo' else r'+\infty', r'\text{converge per } x \in ' + tx_insieme(I) if Rv != 0 else r'\text{converge soltanto in } x = %s' % x0), prova)
CON = r"Determinare il raggio di convergenza $R$ e l'insieme di convergenza della serie di potenze."
p = par('raggio-criterio-rapporto', 'Raggio e insieme di convergenza con il criterio del rapporto', ['serie-di-potenze', 'teorema-del-raggio', 'calcolo-raggio-rapporto'], scheda=1)
g = gruppo(p, CON)
for a in [(1, '1/n', r'\frac{POT}{n}', '1', 'Ir(-1, 1)'), (1, 'n', r'n\,POT', '1', 'Io(-1, 1)'), (1, '1/factorial(n)', r'\frac{POT}{n!}', 'oo', 'R'), (1, 'factorial(n)', r'n!\,POT', '0', 'F(0)'), (1, '1/n**2', r'\frac{POT}{n^{2}}', '1', 'I(-1, 1)'), (1, '1/(n*2**n)', r'\frac{POT}{n\,2^{n}}', '2', 'Ir(-2, 2)'), (1, '3**n/n', r'\frac{3^{n}}{n}\,POT', '1/3', 'Ir(-1/3, 1/3)'), (2, '(-1)**n/n', r'\frac{(-1)^{n}}{n}\,POT', '1', 'Il(-1, 1)'), (2, '1/sqrt(n)', r'\frac{POT}{\sqrt{n}}', '1', 'Ir(-1, 1)'), (2, '2**n/n**2', r'\frac{2^{n}}{n^{2}}\,POT', '1/2', 'I(-1/2, 1/2)'), (2, 'n/3**n', r'\frac{n}{3^{n}}\,POT', '3', 'Io(-3, 3)'), (2, '2**n/factorial(n)', r'\frac{2^{n}}{n!}\,POT', 'oo', 'R'), (2, '1/(n**2 + 1)', r'\frac{POT}{n^{2} + 1}', '1', 'I(-1, 1)'), (2, 'n/(n + 1)', r'\frac{n}{n + 1}\,POT', '1', 'Io(-1, 1)'), (2, '1/(n*(n + 1))', r'\frac{POT}{n(n + 1)}', '1', 'I(-1, 1)'), (3, 'factorial(n)**2/factorial(2*n)', r'\frac{(n!)^{2}}{(2n)!}\,POT', '4', 'Io(-4, 4)'), (3, 'factorial(n)/n**n', r'\frac{n!}{n^{n}}\,POT', 'E', 'Io(-E, E)'), (3, '1/(n*log(n)**2)', r'\frac{POT}{n\ln^{2} n}', '1', 'I(-1, 1)')]:
    if a[1] == '1/(n*log(n)**2)': SP(g, *a, da=2)
    else: SP(g, *a)
p = par('raggio-criterio-radice', 'Raggio di convergenza con il criterio della radice', ['calcolo-raggio-radice', 'teorema-del-raggio'], scheda=2)
g = gruppo(p, 'Determinare il raggio di convergenza $R$ della serie di potenze.')
def RR(liv, c, c_t, R, da=1):
    Rv = None if R == 'oo' else S(R)
    def prova(): q = raggio(c); return (q[2] > q[1] > q[0] and q[2] > 7) if Rv is None else q[2] < q[1] < q[0] and q[2] < .1 if Rv == 0 else abs(q[2] - N(Rv)) < .02
    E(g, liv, '$$%s$$' % ser(c_t, 'x', 'n', da), 'R = ' + (r'+\infty' if Rv is None else rx(Rv)), prova)
for a in [(1, '1/n**n', r'\frac{POT}{n^{n}}', 'oo'), (1, '5**n', r'5^{n}\,POT', '1/5'), (1, '(1/2)**n*n**3', r'\frac{n^{3}}{2^{n}}\,POT', '2'), (2, '(n/(2*n + 1))**n', r'\left( \frac{n}{2n + 1} \right)^{n}POT', '2'), (2, '((3*n + 1)/(n + 2))**n', r'\left( \frac{3n + 1}{n + 2} \right)^{n}POT', '1/3'), (2, '(1 + 1/n)**(n**2)', r'\left( 1 + \frac{1}{n} \right)^{n^{2}}POT', 'exp(-1)'), (2, '1/log(n)**n', r'\frac{POT}{\ln^{n} n}', 'oo', 2), (2, 'n**n', r'n^{n}\,POT', '0'), (2, '(2**n + 3**n)', r'\left( 2^{n} + 3^{n} \right)POT', '1/3'), (3, '(1 - 2/n)**(n**2)', r'\left( 1 - \frac{2}{n} \right)^{n^{2}}POT', 'E**2', 3), (3, '(n/(n + 1))**(n**2)', r'\left( \frac{n}{n + 1} \right)^{n^{2}}POT', 'E'), (3, '((n**2 + 1)/(4*n**2 + n))**n', r'\left( \frac{n^{2} + 1}{4n^{2} + n} \right)^{n}POT', '4')]: RR(*a)
p = par('serie-con-centro', 'Serie con centro diverso da zero e serie lacunari', ['insieme-di-convergenza', 'comportamento-agli-estremi', 'serie-lacunari'], scheda=3)
g = gruppo(p, CON)
for a, k in [((1, '1/n', r'\frac{POT}{n}', '1', 'Ir(0, 2)', 1), {}), ((1, '1/n**2', r'\frac{POT}{n^{2}}', '1', 'I(-3, -1)', -2), {}), ((1, 'n/2**n', r'\frac{n}{2^{n}}\,POT', '2', 'Io(-1, 3)', 1), {}), ((2, '1/(n*3**n)', r'\frac{POT}{n\,3^{n}}', '3', 'Ir(-1, 5)', 2), {}), ((2, '(-1)**n/(n*2**n)', r'\frac{(-1)^{n}}{n\,2^{n}}\,POT', '2', 'Il(-3, 1)', -1), {}), ((2, '4**n/n**2', r'\frac{4^{n}}{n^{2}}\,POT', '1/4', 'I(3/4, 5/4)', 1), {}), ((2, '1/(n + 2)', r'\frac{POT}{n + 2}', '1', 'Ir(2, 4)', 3), {}),
             ((2, '1/n', r'\frac{POT}{n}', '1', 'Io(-1, 1)'), dict(passo=2)), ((2, '1/4**n', r'\frac{POT}{4^{n}}', '2', 'Io(-2, 2)'), dict(passo=2)), ((2, '1/(n**2*9**n)', r'\frac{POT}{n^{2}\,9^{n}}', '3', 'I(-3, 3)'), dict(passo=2)), ((3, '(-1)**n/(n*4**n)', r'\frac{(-1)^{n}}{n\,4^{n}}\,POT', '2', 'I(-2, 2)'), dict(passo=2)), ((3, '1/(n*8**n)', r'\frac{POT}{n\,8^{n}}', '2', 'Ir(-2, 2)'), dict(passo=3)), ((3, '1/(2*n + 1)', r'\frac{POT}{2n + 1}', '1', 'Io(-1, 1)'), dict(passo=2, sf=1)), ((3, '1/(n*4**n)', r'\frac{POT}{n\,4^{n}}', '2', 'Io(-1, 3)', 1), dict(passo=2)), ((3, '1/factorial(2*n)', r'\frac{POT}{(2n)!}', 'oo', 'R'), dict(passo=2))]: SP(g, *a, **k)

p = par('serie-riconducibili', 'Serie riconducibili a serie di potenze', ['insieme-di-convergenza', 'serie-di-potenze'], scheda=4)
g = gruppo(p, r"Determinare l'insieme dei valori di $x$ per i quali la serie converge, ponendo $t$ uguale alla funzione di $x$ opportuna.")
def SR(liv, T, c, c_t, S_, da=1):
    I = sp.sympify(S_, locals={'I': sp.Interval, 'Io': sp.Interval.open, 'Il': sp.Interval.Lopen, 'Ir': sp.Interval.Ropen, 'U': sp.Union, 'oo': oo, 'E': sp.E, 'e': sp.E, 'x': x}); f = fn(T, x); A = an(c)
    def prova():
        for i in range(-60, 61):
            q = mp.mpf(i) * mp.mpf('.137') + mp.mpf('.003')
            try: w = f(q)
            except Exception: continue
            if isinstance(w, mp.mpc) or not mp.isfinite(w): conv = False
            else: conv = abs(A(mp.mpf(500)) * w ** 500) < abs(A(mp.mpf(250)) * w ** 250) and abs(A(mp.mpf(500)) * w ** 500) < 1e-2 if abs(abs(w * A(mp.mpf(2001)) / A(mp.mpf(2000))) - 1) > .01 else None
            if conv is not None and conv != (I.contains(sp.Float(str(q))) == True): return False
        for P in (I.args if isinstance(I, sp.Union) else [I]):
            for e in (P.start, P.end):
                if e in (oo, -oo): continue
                try: w = N(sp.limit(S(T), x, e, '+' if e == P.start else '-')) if True else 0
                except Exception: continue
                if not mp.isfinite(w) or sp.im(S(T).subs(x, e)) != 0 or not S(T).subs(x, e).is_finite: 
                    if I.contains(e) == True: return False
                    continue
                if (comporta(lambda k: A(mp.mpf(k)) * w ** k) == 'c') != (I.contains(e) == True): return False
        return True
    q = tex(T); q = r'\left( %s \right)^{n}' % q if not T.startswith('exp(') else 'e^{%s}' % c_t.pop() if isinstance(c_t, list) else r'\left( %s \right)^{n}' % q
    E(g, liv, '$$%s$$' % ser(c_t.replace('POT', 'QQ'), 'x', 'n', da).replace('QQ', q), r'x \in ' + tx_insieme(I), prova)
for a in [(1, '2*x - 1', '1', 'POT', 'Io(0, 1)'), (1, 'x/3', '1/n', r'\frac{1}{n}POT', 'Ir(-3, 3)'), (2, '1/x', '1/n**2', r'\frac{1}{n^{2}}POT', 'U(Il(-oo, -1), Ir(1, oo))'), (2, 'log(x)', '1/n', r'\frac{1}{n}POT', 'Ir(exp(-1), E)'), (2, 'exp(x)', '1/n', r'\frac{1}{n}POT', 'Io(-oo, 0)'), (2, 'x**2 - 1', '1', 'POT', 'U(Io(-sqrt(2), 0), Io(0, sqrt(2)))'), (2, '1/(x + 1)', '1/n', r'\frac{1}{n}POT', 'U(Il(-oo, -2), Io(0, oo))'), (3, '(x - 1)/(x + 1)', '1/n', r'\frac{1}{n}POT', 'Ir(0, oo)'), (3, 'x/(x - 2)', '1', 'POT', 'Io(-oo, 1)'), (3, 'log(x)', '1/n**2', r'\frac{1}{n^{2}}POT', 'I(exp(-1), E)'), (3, '2*x/(1 + x**2)', '1/n**2', r'\frac{1}{n^{2}}POT', 'Io(-oo, oo)')]: SR(*a)

def somma_ok(f, c, passo, sf, da, x0, xs):
    F, A = fn(f, x), an0(c); return all(abs(mp.nsum(lambda k: A(k) * (mp.mpf(q) - N(x0)) ** (passo * k + sf), [da, mp.inf]) - F(mp.mpf(q))) < 1e-8 for q in xs)
n0 = sp.symbols('n', integer=True, nonnegative=True)
def an0(c): return sp.lambdify(sp.Symbol('n'), sp.sympify(c, locals={'E': sp.E, 'pi': sp.pi}), ['mpmath', {'factorial': mp.factorial}])
VAL = {'|x| < 1': (.3, -.6), '|x| < 2': (.7, -1.1), r'x \in \mathbb{R}': (.8, -1.3)}
p = par('sviluppi-per-sostituzione', 'Sviluppi di MacLaurin per sostituzione', ['serie-di-taylor', 'sviluppi-notevoli', 'sviluppi-per-composizione'], scheda=5)
def SV(g, liv, f, c, c_t, k_t, passo, sf, dove, da=0, x0=0, xs=None):
    dv_ = r', \qquad ' + dove; b = 'x' if x0 == 0 else '(x - %s)' % x0
    if xs is None: xs = VAL.get(dove) or next(tuple(float(S(r)) * q for q in (.4, -.55)) for r in [re.search(r'<\s*(.*)$', dove).group(1).replace(r'\frac{1}{', '1/').replace('}', '').replace(r'\sqrt{', 'sqrt(')])
    E(g, liv, '$$f(x) = %s$$' % tex(f), r'\sum_{n=%d}^{+\infty} %s%s' % (da, c_t.replace('POT', '%s^{%s}' % (b, k_t) if k_t != '1' else b), dv_), lambda: somma_ok(f, c, passo, sf, da, x0, xs))
g = gruppo(p, "Scrivere lo sviluppo in serie di MacLaurin della funzione e indicare dove vale.")
RR_ = r'x \in \mathbb{R}'
for a in [(1, 'exp(2*x)', '2**n/factorial(n)', r'\frac{2^{n}}{n!}\,POT', 'n', 1, 0, RR_), (1, 'exp(-x)', '(-1)**n/factorial(n)', r'\frac{(-1)^{n}}{n!}\,POT', 'n', 1, 0, RR_), (1, '1/(1 + x)', '(-1)**n', r'(-1)^{n}POT', 'n', 1, 0, '|x| < 1'), (1, '1/(1 - 3*x)', '3**n', r'3^{n}\,POT', 'n', 1, 0, r'|x| < \frac{1}{3}'), (1, 'exp(x**2)', '1/factorial(n)', r'\frac{POT}{n!}', '2n', 2, 0, RR_), (1, '1/(1 + x**2)', '(-1)**n', r'(-1)^{n}POT', '2n', 2, 0, '|x| < 1'),
          (2, 'sin(2*x)', '(-1)**n*2**(2*n + 1)/factorial(2*n + 1)', r'\frac{(-1)^{n}2^{2n + 1}}{(2n + 1)!}\,POT', '2n + 1', 2, 1, RR_), (2, 'cos(x**2)', '(-1)**n/factorial(2*n)', r'\frac{(-1)^{n}}{(2n)!}\,POT', '4n', 4, 0, RR_), (2, 'x*exp(x)', '1/factorial(n)', r'\frac{POT}{n!}', 'n + 1', 1, 1, RR_), (2, '1/(2 - x)', '1/2**(n + 1)', r'\frac{POT}{2^{n + 1}}', 'n', 1, 0, '|x| < 2'), (2, 'x/(1 - x**2)', '1', 'POT', '2n + 1', 2, 1, '|x| < 1'), (2, 'log(1 + x**2)', '(-1)**(n + 1)/n', r'\frac{(-1)^{n + 1}}{n}\,POT', '2n', 2, 0, '|x| < 1', 1), (2, 'x**2*sin(x)', '(-1)**n/factorial(2*n + 1)', r'\frac{(-1)^{n}}{(2n + 1)!}\,POT', '2n + 3', 2, 3, RR_), (2, '1/(4 + x**2)', '(-1)**n/4**(n + 1)', r'\frac{(-1)^{n}}{4^{n + 1}}\,POT', '2n', 2, 0, '|x| < 2'), (2, 'log(1 - 2*x)', '-2**n/n', r'-\frac{2^{n}}{n}\,POT', 'n', 1, 0, r'|x| < \frac{1}{2}', 1),
          (3, 'cosh(x)', '1/factorial(2*n)', r'\frac{POT}{(2n)!}', '2n', 2, 0, RR_), (3, 'sin(x)**2', '(-1)**(n + 1)*2**(2*n - 1)/factorial(2*n)', r'\frac{(-1)^{n + 1}2^{2n - 1}}{(2n)!}\,POT', '2n', 2, 0, RR_, 1), (3, 'log((1 + x)/(1 - 2*x))', '(2**n + (-1)**(n + 1))/n', r'\frac{2^{n} + (-1)^{n + 1}}{n}\,POT', 'n', 1, 0, r'|x| < \frac{1}{2}', 1), (3, '1/(1 - x - 2*x**2)', '(2**(n + 1) + (-1)**n)/3', r'\frac{2^{n + 1} + (-1)^{n}}{3}\,POT', 'n', 1, 0, r'|x| < \frac{1}{2}')]: SV(g, *a)
p = par('sviluppi-derivazione-integrazione', 'Sviluppi per derivazione e integrazione termine a termine', ['derivazione-termine-a-termine', 'integrazione-termine-a-termine', 'sviluppi-per-derivazione-integrazione'], scheda=6)
g = gruppo(p, "Scrivere lo sviluppo in serie di MacLaurin della funzione derivando o integrando uno sviluppo noto.")
for a in [(1, 'atan(x)', '(-1)**n/(2*n + 1)', r'\frac{(-1)^{n}}{2n + 1}\,POT', '2n + 1', 2, 1, '|x| < 1'), (1, '1/(1 - x)**2', 'n + 1', r'(n + 1)\,POT', 'n', 1, 0, '|x| < 1'), (2, 'atan(x**2)', '(-1)**n/(2*n + 1)', r'\frac{(-1)^{n}}{2n + 1}\,POT', '4n + 2', 4, 2, '|x| < 1'), (2, 'x/(1 - x)**2', 'n', r'n\,POT', 'n', 1, 0, '|x| < 1', 1), (2, '1/(1 + x)**2', '(-1)**n*(n + 1)', r'(-1)^{n}(n + 1)\,POT', 'n', 1, 0, '|x| < 1'), (2, 'x/(1 + x**2)**2', '(-1)**(n + 1)*n', r'(-1)^{n + 1}n\,POT', '2n - 1', 2, -1, '|x| < 1', 1), (3, 'x*atan(x)', '(-1)**n/(2*n + 1)', r'\frac{(-1)^{n}}{2n + 1}\,POT', '2n + 2', 2, 2, '|x| < 1'), (3, '2/(1 - x)**3', '(n + 1)*(n + 2)', r'(n + 1)(n + 2)\,POT', 'n', 1, 0, '|x| < 1'), (3, '(1 + x)*log(1 + x) - x', '(-1)**n/(n*(n - 1))', r'\frac{(-1)^{n}}{n(n - 1)}\,POT', 'n', 1, 0, '|x| < 1', 2)]: SV(g, *a)
g = gruppo(p, "Scrivere lo sviluppo in serie di MacLaurin della funzione integrale $F(x)$. Lo sviluppo vale per ogni $x$ reale.")
def FI(liv, h, c, c_t, k_t, passo, sf):
    H = fn(h, t); A = an0(c); E(g, liv, r'$$F(x) = \int_{0}^{x} %s\,dt$$' % tex(h), r'\sum_{n=0}^{+\infty} ' + c_t.replace('POT', 'x^{%s}' % k_t), lambda: all(abs(mp.nsum(lambda k: A(k) * mp.mpf(q) ** (passo * k + sf), [0, mp.inf]) - mp.quad(H, [0, q])) < 1e-9 for q in (.7, 1.2)))
for a in [(2, 'exp(-t**2)', '(-1)**n/(factorial(n)*(2*n + 1))', r'\frac{(-1)^{n}}{n!\,(2n + 1)}\,POT', '2n + 1', 2, 1), (2, 'sin(t**2)', '(-1)**n/(factorial(2*n + 1)*(4*n + 3))', r'\frac{(-1)^{n}}{(2n + 1)!\,(4n + 3)}\,POT', '4n + 3', 4, 3), (2, 'sin(t)/t', '(-1)**n/(factorial(2*n + 1)*(2*n + 1))', r'\frac{(-1)^{n}}{(2n + 1)!\,(2n + 1)}\,POT', '2n + 1', 2, 1), (3, '(exp(t) - 1)/t', '1/(factorial(n + 1)*(n + 1))', r'\frac{POT}{(n + 1)!\,(n + 1)}', 'n + 1', 1, 1), (3, 'cos(t**2)', '(-1)**n/(factorial(2*n)*(4*n + 1))', r'\frac{(-1)^{n}}{(2n)!\,(4n + 1)}\,POT', '4n + 1', 4, 1)]: FI(*a)
p = par('taylor-altro-centro', 'Serie di Taylor con centro diverso da zero', ['serie-di-taylor', 'criterio-di-sviluppabilita', 'unicita-dello-sviluppo'], scheda=7)
g = gruppo(p, r"Scrivere lo sviluppo in serie di Taylor della funzione con il centro $x_0$ indicato e dire dove vale.")
def TY(liv, f, x0, c, c_t, dove, passo=1, sf=0, da=0, k_t='n', xs=None):
    x0v = N(x0); b = '(x - %s)' % x0 if not str(x0).startswith('-') else '(x + %s)' % str(x0)[1:]
    if 'pi' in str(x0): b = r'\left( x - %s \right)' % rx(S(x0))
    A, F = an0(c), fn(f, x); xs = xs or (.3, -.4)
    E(g, liv, r'$$f(x) = %s, \qquad x_0 = %s$$' % (tex(f), rx(S(x0))), r'\sum_{n=%d}^{+\infty} %s, \qquad %s' % (da, c_t.replace('POT', b + '^{%s}' % k_t), dove), lambda: all(abs(mp.nsum(lambda k: A(k) * mp.mpf(q) ** (passo * k + sf), [da, mp.inf]) - F(x0v + mp.mpf(q))) < 1e-8 for q in xs))
for a, k in [((1, 'exp(x)', 1, 'E/factorial(n)', r'\frac{e}{n!}\,POT', RR_), {}), ((1, '1/x', 1, '(-1)**n', r'(-1)^{n}POT', '0 < x < 2'), {}), ((1, 'log(x)', 1, '(-1)**(n + 1)/n', r'\frac{(-1)^{n + 1}}{n}\,POT', r'0 < x \leq 2'), dict(da=1)), ((2, '1/x', 2, '(-1)**n/2**(n + 1)', r'\frac{(-1)^{n}}{2^{n + 1}}\,POT', '0 < x < 4'), {}), ((2, 'sin(x)', 'pi/2', '(-1)**n/factorial(2*n)', r'\frac{(-1)^{n}}{(2n)!}\,POT', RR_), dict(passo=2, k_t='2n')), ((2, 'cos(x)', 'pi', '(-1)**(n + 1)/factorial(2*n)', r'\frac{(-1)^{n + 1}}{(2n)!}\,POT', RR_), dict(passo=2, k_t='2n')), ((2, '1/(1 - x)', -1, '1/2**(n + 1)', r'\frac{POT}{2^{n + 1}}', '-3 < x < 1'), {}), ((2, 'exp(2*x)', -1, 'exp(-2)*2**n/factorial(n)', r'\frac{2^{n}}{e^{2}\,n!}\,POT', RR_), {}), ((3, '1/(x + 3)', 1, '(-1)**n/4**(n + 1)', r'\frac{(-1)^{n}}{4^{n + 1}}\,POT', '-3 < x < 5'), {}), ((3, '1/x**2', 1, '(-1)**n*(n + 1)', r'(-1)^{n}(n + 1)\,POT', '0 < x < 2'), {}), ((3, 'x*exp(x)', 1, 'E*(n + 1)/factorial(n)', r'\frac{e(n + 1)}{n!}\,POT', RR_), {})]: TY(*a, **k)
p = par('somme-di-serie', 'Somme di serie con gli sviluppi notevoli', ['somma-di-serie-numeriche', 'sviluppi-notevoli', 'teorema-di-abel'], scheda=8)
def SO(g, liv, c, c_t, val, da=0): A = an0(c); E(g, liv, r'$$\sum_{n=%d}^{+\infty} %s$$' % (da, c_t), rx(S(val)), lambda: abs(mp.nsum(A, [da, mp.inf]) - N(val)) < 1e-8)
g = gruppo(p, 'Calcolare la somma delle seguenti serie numeriche.')
for a in [(1, '1/factorial(n)', r'\frac{1}{n!}', 'E'), (1, '3**n/factorial(n)', r'\frac{3^{n}}{n!}', 'exp(3)'), (1, '(-1)**n/factorial(n)', r'\frac{(-1)^{n}}{n!}', 'exp(-1)'), (1, '(-1)**(n + 1)/n', r'\frac{(-1)^{n + 1}}{n}', 'log(2)', 1), (2, '(-1)**n/(2*n + 1)', r'\frac{(-1)^{n}}{2n + 1}', 'pi/4'), (2, 'n/2**n', r'\frac{n}{2^{n}}', '2', 1), (2, '1/(n*3**n)', r'\frac{1}{n\,3^{n}}', 'log(3/2)', 1), (2, '(-1)**n*pi**(2*n)/factorial(2*n)', r'\frac{(-1)^{n}\pi^{2n}}{(2n)!}', '-1'), (2, '1/factorial(n + 1)', r'\frac{1}{(n + 1)!}', 'E - 1'), (2, 'n/factorial(n)', r'\frac{n}{n!}', 'E', 1), (2, '(n + 1)/3**n', r'\frac{n + 1}{3^{n}}', '9/4'), (3, 'n**2/2**n', r'\frac{n^{2}}{2^{n}}', '6', 1), (3, '(-1)**n/((2*n + 1)*3**n)', r'\frac{(-1)^{n}}{(2n + 1)\,3^{n}}', 'pi*sqrt(3)/6'), (3, 'n**2/factorial(n)', r'\frac{n^{2}}{n!}', '2*E', 1), (3, '1/factorial(2*n)', r'\frac{1}{(2n)!}', 'cosh(1)')]: SO(g, *a)
g = gruppo(p, 'Determinare la funzione somma della serie di potenze per $|x| < 1$.')
def FS(liv, c, c_t, k_t, passo, sf, f, da=0): A, F = an0(c), fn(f, x); E(g, liv, r'$$\sum_{n=%d}^{+\infty} %s$$' % (da, c_t.replace('POT', 'x^{%s}' % k_t)), 'S(x) = ' + tex(f), lambda: all(abs(mp.nsum(lambda k: A(k) * mp.mpf(q) ** (passo * k + sf), [da, mp.inf]) - F(mp.mpf(q))) < 1e-9 for q in (.4, -.5)))
for a in [(1, '1', 'POT', '2n', 2, 0, '1/(1 - x**2)'), (1, '1', 'POT', 'n + 2', 1, 2, 'x**2/(1 - x)'), (2, '1/n', r'\frac{POT}{n}', '2n', 2, 0, '-log(1 - x**2)', 1), (2, 'n', r'n\,POT', 'n - 1', 1, -1, '1/(1 - x)**2', 1), (2, '(-1)**n', r'(-1)^{n}POT', '3n', 3, 0, '1/(1 + x**3)'), (3, 'n*(n - 1)', r'n(n - 1)\,POT', 'n', 1, 0, '2*x**2/(1 - x)**3', 2), (3, 'n**2', r'n^{2}\,POT', 'n', 1, 0, 'x*(1 + x)/(1 - x)**3', 1)]: FS(*a)
