# Eserciziario: Analisi 2 · Serie di Fourier.
from attrezzi2 import *
import math
MATERIA, ARGOMENTO = 'analisi-2', 'serie-di-fourier'
PARAGRAFI = nuova_banca()
n = sp.symbols('n', integer=True, positive=True)
def tratti(P): return (tex(P[0][0]) if len(P) == 1 else r'\begin{cases} %s \end{cases}' % r' \\[4pt] '.join(r'%s & %s \leq x < %s' % (tex(f), rx(S(a)), rx(S(b))) for f, a, b in P))
def valori(P):
    F = [(mat_(f, x), float(S(a)), float(S(b))) for f, a, b in P]
    def f(q):
        for h, a, b in F:
            if a - 1e-13 <= q < b: return h(q)
        return 0.0
    return f
def coeff(P, L, k):
    """a_k e b_k numerici, integrando tratto per tratto; L = metà del periodo."""
    A = B = 0
    for f, a, b in P:
        h = mat_(f, x); A += quad1(lambda q: h(q) * math.cos(k * math.pi * q / L), a, b, 40); B += quad1(lambda q: h(q) * math.sin(k * math.pi * q / L), a, b, 40)
    return A / L, B / L
def disp(k): return 1 if k % 2 else 0
def controlla(P, L, a0, an, bn, N_=9): 
    for k in range(0, N_):
        A, B = coeff(P, L, k)
        if k == 0:
            if abs(A - float(S(a0))) > 1e-8: return False
        elif abs(A - an(k)) > 1e-8 or abs(B - bn(k)) > 1e-8: return False
    return True
dom = lambda P: r' \quad \text{in } \left[ %s, %s \right)' % (rx(S(P[0][1])), rx(S(P[-1][2])))
def testo(P): return 'f(x) = ' + tratti(P) + (r', \qquad x \in \left[ %s, %s \right)' % (rx(S(P[0][1])), rx(S(P[0][2]))) if len(P) == 1 else '')
PI = math.pi
def SF(g, liv, P, serie, a0, an, bn, L='pi'):
    E(g, liv, '$$%s$$' % testo(P), serie, lambda: controlla(P, float(S(L)), a0, an, bn))
C = r'La funzione è prolungata con periodo $2\pi$. Scrivere la sua serie di Fourier.'
Z = lambda k: 0.0
sg = lambda k: (-1) ** k
pp, mm = ('-pi', 0), (0, 'pi')
p = par('onde-quadre', 'Onde quadre e funzioni a gradino', ['funzione-periodica', 'coefficienti-di-fourier', 'serie-di-fourier'], scheda=1)
g = gruppo(p, C)
D_ = r'\sum_{k=0}^{+\infty} \frac{\sin\big( (2k + 1)x \big)}{2k + 1}'
for liv, P, s, a0, an, bn in [(1, [('-2', *pp), ('2', *mm)], r'\frac{8}{\pi} ' + D_, 0, Z, lambda k: 8 / PI / k * disp(k)), (1, [('0', *pp), ('3', *mm)], r'\frac{3}{2} + \frac{6}{\pi} ' + D_, 3, Z, lambda k: 6 / PI / k * disp(k)), (1, [('1', *pp), ('0', *mm)], r'\frac{1}{2} - \frac{2}{\pi} ' + D_, 1, Z, lambda k: -2 / PI / k * disp(k)), (2, [('1', *pp), ('3', *mm)], r'2 + \frac{4}{\pi} ' + D_, 4, Z, lambda k: 4 / PI / k * disp(k)), (2, [('-1', *pp), ('2', *mm)], r'\frac{1}{2} + \frac{6}{\pi} ' + D_, 1, Z, lambda k: 6 / PI / k * disp(k)),
                             (2, [('0', '-pi', '-pi/2'), ('1', '-pi/2', 'pi/2'), ('0', 'pi/2', 'pi')], r'\frac{1}{2} + \frac{2}{\pi} \sum_{k=0}^{+\infty} \frac{(-1)^{k}}{2k + 1}\cos\big( (2k + 1)x \big)', 1, lambda k: 2 / PI / k * math.sin(k * PI / 2), Z), (3, [('0', *pp), ('1', 0, 'pi/2'), ('0', 'pi/2', 'pi')], r'\frac{1}{4} + \frac{1}{\pi} \sum_{n=1}^{+\infty} \left( \frac{\sin\frac{n\pi}{2}}{n}\cos(nx) + \frac{1 - \cos\frac{n\pi}{2}}{n}\sin(nx) \right)', '1/2', lambda k: math.sin(k * PI / 2) / PI / k, lambda k: (1 - math.cos(k * PI / 2)) / PI / k)]: SF(g, liv, P, s, a0, an, bn)
g = gruppo(p, r'La funzione è prolungata con periodo $2\pi$. Calcolare i coefficienti di Fourier indicati.')
def CF(liv, P, quali):
    r = []; num = []
    for c, k in quali:
        w = (sp.cos if c == 'a' else sp.sin)(k * x); r.append(sp.simplify(sum(sp.integrate(S(f) * w, (x, S(a), S(b))) for f, a, b in P) / sp.pi)); num.append(lambda c=c, k=k: coeff(P, PI, k)[0 if c == 'a' else 1])
    E(g, liv, '$$%s$$' % righe(testo(P), r',\ '.join('%s_{%d}' % q for q in quali)), r', \qquad '.join('%s_{%d} = %s' % (c, k, rx(q)) for (c, k), q in zip(quali, r)), lambda: all(abs(h() - float(sp.N(q))) < 1e-8 for h, q in zip(num, r)))
for a in [(1, [('0', *pp), ('5', *mm)], [('a', 0), ('b', 1), ('b', 2)]), (1, [('-3', *pp), ('3', *mm)], [('a', 0), ('a', 1), ('b', 3)]), (1, [('2', *pp), ('0', *mm)], [('a', 0), ('b', 1)]), (2, [('0', '-pi', 0), ('1', 0, 'pi/2'), ('0', 'pi/2', 'pi')], [('a', 0), ('a', 1), ('b', 2)]), (2, [('1', *pp), ('4', *mm)], [('a', 0), ('b', 3), ('b', 4)]), (2, [('0', *pp), ('x', *mm)], [('a', 0), ('a', 1), ('b', 1)]), (2, [('x', *pp), ('1', *mm)], [('a', 0), ('a', 2)]), (3, [('0', *pp), ('cos(x)', *mm)], [('a', 1), ('b', 1), ('b', 2)]), (3, [('0', *pp), ('x**2', *mm)], [('a', 0), ('a', 1), ('b', 1)]), (3, [('x + 1', *pp), ('0', *mm)], [('a', 0), ('a', 1), ('b', 1)])]: CF(*a)
p = par('funzioni-pari-e-dispari', 'Funzioni pari e funzioni dispari', ['serie-di-coseni-e-di-seni', 'coefficienti-di-fourier'], scheda=2)
g = gruppo(p, r'La funzione è prolungata con periodo $2\pi$. Stabilire se è pari o dispari (a meno del valore in $-\pi$) e scrivere la sua serie di Fourier.')
K0 = r'\sum_{k=0}^{+\infty} '
for liv, P, s, a0, an, bn in [(1, [('2*x', '-pi', 'pi')], r'\text{dispari}, \qquad 4\sum_{n=1}^{+\infty} \frac{(-1)^{n + 1}}{n}\sin(nx)', 0, Z, lambda k: -4 * sg(k) / k), (1, [('1 - Abs(x)', '-pi', 'pi')], r'\text{pari}, \qquad 1 - \frac{\pi}{2} + \frac{4}{\pi} ' + K0 + r'\frac{\cos\big( (2k + 1)x \big)}{(2k + 1)^{2}}', '2 - pi', lambda k: 4 / PI / k ** 2 * disp(k), Z), (2, [('3*x**2', '-pi', 'pi')], r'\text{pari}, \qquad \pi^{2} + 12\sum_{n=1}^{+\infty} \frac{(-1)^{n}}{n^{2}}\cos(nx)', '2*pi**2', lambda k: 12 * sg(k) / k ** 2, Z), (2, [('pi - Abs(x)', '-pi', 'pi')], r'\text{pari}, \qquad \frac{\pi}{2} + \frac{4}{\pi} ' + K0 + r'\frac{\cos\big( (2k + 1)x \big)}{(2k + 1)^{2}}', 'pi', lambda k: 4 / PI / k ** 2 * disp(k), Z),
                             (2, [('sin(x)**2', '-pi', 'pi')], r'\text{pari}, \qquad \frac{1}{2} - \frac{1}{2}\cos(2x)', 1, lambda k: -.5 * (k == 2), Z), (3, [('Abs(cos(x))', '-pi', 'pi')], r'\text{pari}, \qquad \frac{2}{\pi} + \frac{4}{\pi} \sum_{k=1}^{+\infty} \frac{(-1)^{k + 1}}{4k^{2} - 1}\cos(2kx)', '4/pi', lambda k: 0 if k % 2 else 4 / PI * (-1) ** (k // 2 + 1) / (k * k - 1), Z), (3, [('x*Abs(x)', '-pi', 'pi')], r'\text{dispari}, \qquad \sum_{n=1}^{+\infty} \left( \frac{2\pi(-1)^{n + 1}}{n} - \frac{4\left( 1 - (-1)^{n} \right)}{\pi n^{3}} \right)\sin(nx)', 0, Z, lambda k: -2 * PI * sg(k) / k - 4 * (1 - sg(k)) / PI / k ** 3), (3, [('cosh(x)', '-pi', 'pi')], r'\text{pari}, \qquad \frac{\sinh\pi}{\pi}\left( 1 + 2\sum_{n=1}^{+\infty} \frac{(-1)^{n}}{n^{2} + 1}\cos(nx) \right)', '2*sinh(pi)/pi', lambda k: 2 * math.sinh(PI) / PI * sg(k) / (k * k + 1), Z)]:
    if 'cos(x)' in P[0][0]: P = [(P[0][0].replace('Abs(cos(x))', '-cos(x)'), '-pi', '-pi/2'), ('cos(x)', '-pi/2', 'pi/2'), ('-cos(x)', 'pi/2', 'pi')]
    elif 'Abs' in P[0][0]: Pn = [(P[0][0].replace('Abs(x)', '(-x)'), *pp), (P[0][0].replace('Abs(x)', 'x'), *mm)]; E(g, liv, '$$%s$$' % testo(P), s, (lambda q, *w: lambda: controlla(q, PI, *w))(Pn, a0, an, bn)); continue
    if len(P) == 3: E(g, liv, r'$$f(x) = |\cos x|, \qquad x \in [-\pi, \pi)$$', s, (lambda q, *w: lambda: controlla(q, PI, *w))(P, a0, an, bn)); continue
    SF(g, liv, P, s, a0, an, bn)
g = gruppo(p, r'La funzione è definita in $(0, \pi)$. Scrivere il suo sviluppo in serie di soli seni.')
def SS(liv, f, s, bn, L='pi'): E(g, liv, '$$f(x) = %s$$' % tex(f), s, lambda: all(abs(2 / float(S(L)) * quad1(lambda q: mat_(f, x)(q) * math.sin(k * PI * q / float(S(L))), 0, L, 40) - bn(k)) < 1e-8 for k in range(1, 9)))
for a in [(1, '1', r'\frac{4}{\pi} ' + D_, lambda k: 4 / PI / k * disp(k)), (2, 'pi - x', r'2\sum_{n=1}^{+\infty} \frac{\sin(nx)}{n}', lambda k: 2 / k), (2, 'x*(pi - x)', r'\frac{8}{\pi} ' + K0 + r'\frac{\sin\big( (2k + 1)x \big)}{(2k + 1)^{3}}', lambda k: 8 / PI / k ** 3 * disp(k)), (3, 'cos(x)', r'\frac{8}{\pi} \sum_{k=1}^{+\infty} \frac{k}{4k^{2} - 1}\sin(2kx)', lambda k: 0 if k % 2 else 4 / PI * k / (k * k - 1))]: SS(*a)
g = gruppo(p, r'La funzione è definita in $(0, \pi)$. Scrivere il suo sviluppo in serie di soli coseni.')
def SCo(liv, f, s, a0, an): E(g, liv, '$$f(x) = %s$$' % tex(f), s, lambda: all(abs(2 / PI * quad1(lambda q: mat_(f, x)(q) * math.cos(k * q), 0, 'pi', 40) - (float(S(a0)) if k == 0 else an(k))) < 1e-8 for k in range(0, 9)))
for a in [(1, 'x', r'\frac{\pi}{2} - \frac{4}{\pi} ' + K0 + r'\frac{\cos\big( (2k + 1)x \big)}{(2k + 1)^{2}}', 'pi', lambda k: -4 / PI / k ** 2 * disp(k)), (2, 'sin(x)', r'\frac{2}{\pi} - \frac{4}{\pi} \sum_{k=1}^{+\infty} \frac{\cos(2kx)}{4k^{2} - 1}', '4/pi', lambda k: 0 if k % 2 else -4 / PI / (k * k - 1)), (3, 'exp(x)', r'\frac{e^{\pi} - 1}{\pi} + \frac{2}{\pi} \sum_{n=1}^{+\infty} \frac{(-1)^{n}e^{\pi} - 1}{n^{2} + 1}\cos(nx)', '2*(exp(pi) - 1)/pi', lambda k: 2 / PI * (sg(k) * math.exp(PI) - 1) / (k * k + 1))]: SCo(*a)

p = par('polinomi-e-tratti', 'Polinomi e funzioni definite a tratti', ['coefficienti-di-un-polinomio', 'coefficienti-di-fourier', 'regolare-a-tratti'], scheda=3)
g = gruppo(p, C); SN = r'\sum_{n=1}^{+\infty} '
for liv, P, s, a0, an, bn in [(1, [('x + 1', '-pi', 'pi')], r'1 + 2' + SN + r'\frac{(-1)^{n + 1}}{n}\sin(nx)', 2, Z, lambda k: -2 * sg(k) / k), (1, [('3 - x', '-pi', 'pi')], r'3 + 2' + SN + r'\frac{(-1)^{n}}{n}\sin(nx)', 6, Z, lambda k: 2 * sg(k) / k), (2, [('x**2 + x', '-pi', 'pi')], r'\frac{\pi^{2}}{3} + ' + SN + r'(-1)^{n}\left( \frac{4}{n^{2}}\cos(nx) - \frac{2}{n}\sin(nx) \right)', '2*pi**2/3', lambda k: 4 * sg(k) / k ** 2, lambda k: -2 * sg(k) / k), (2, [('0', *pp), ('x', *mm)], r'\frac{\pi}{4} + ' + SN + r'\left( \frac{(-1)^{n} - 1}{\pi n^{2}}\cos(nx) + \frac{(-1)^{n + 1}}{n}\sin(nx) \right)', 'pi/2', lambda k: (sg(k) - 1) / PI / k ** 2, lambda k: -sg(k) / k), (2, [('x', *pp), ('0', *mm)], r'-\frac{\pi}{4} + ' + SN + r'\left( \frac{1 - (-1)^{n}}{\pi n^{2}}\cos(nx) + \frac{(-1)^{n + 1}}{n}\sin(nx) \right)', '-pi/2', lambda k: (1 - sg(k)) / PI / k ** 2, lambda k: -sg(k) / k),
                             (2, [('(pi - x)/2', 0, '2*pi')], SN + r'\frac{\sin(nx)}{n}', 0, Z, lambda k: 1 / k), (2, [('x', 0, '2*pi')], r'\pi - 2' + SN + r'\frac{\sin(nx)}{n}', '2*pi', Z, lambda k: -2 / k), (3, [('x**3', '-pi', 'pi')], SN + r'(-1)^{n}\left( \frac{12}{n^{3}} - \frac{2\pi^{2}}{n} \right)\sin(nx)', 0, Z, lambda k: sg(k) * (12 / k ** 3 - 2 * PI ** 2 / k)), (3, [('0', *pp), ('sin(x)', *mm)], r'\frac{1}{\pi} + \frac{1}{2}\sin x - \frac{2}{\pi} \sum_{k=1}^{+\infty} \frac{\cos(2kx)}{4k^{2} - 1}', '2/pi', lambda k: 0 if k % 2 else -2 / PI / (k * k - 1), lambda k: .5 * (k == 1)), (3, [('exp(x)', '-pi', 'pi')], r'\frac{\sinh\pi}{\pi}\left( 1 + 2' + SN + r'\frac{(-1)^{n}}{n^{2} + 1}\big( \cos(nx) - n\sin(nx) \big) \right)', '2*sinh(pi)/pi', lambda k: 2 * math.sinh(PI) / PI * sg(k) / (k * k + 1), lambda k: -2 * math.sinh(PI) / PI * sg(k) * k / (k * k + 1)), (3, [('0', *pp), ('x**2', *mm)], r'\frac{\pi^{2}}{6} + ' + SN + r'\left( \frac{2(-1)^{n}}{n^{2}}\cos(nx) + \left( \frac{\pi(-1)^{n + 1}}{n} + \frac{2\left( (-1)^{n} - 1 \right)}{\pi n^{3}} \right)\sin(nx) \right)', 'pi**2/3', lambda k: 2 * sg(k) / k ** 2, lambda k: -PI * sg(k) / k + 2 * (sg(k) - 1) / PI / k ** 3)]:
    if P[0][1] == 0:
        E(g, liv, '$$%s$$' % testo(P), s, (lambda q, *w: lambda: controlla(q, PI, *w))(P, a0, an, bn))
    else: SF(g, liv, P, s, a0, an, bn)
g = gruppo(p, r'Scrivere la serie di Fourier del polinomio trigonometrico, cioè esprimerlo come combinazione di $\cos(nx)$ e $\sin(nx)$.')
for liv, f, r in [(1, 'cos(x)**2', '1/2 + cos(2*x)/2'), (1, 'sin(x)*cos(x)', 'sin(2*x)/2'), (2, '(1 + sin(x))**2', '3/2 + 2*sin(x) - cos(2*x)/2'), (2, 'cos(x)**3', '3*cos(x)/4 + cos(3*x)/4'), (2, 'sin(x)**3', '3*sin(x)/4 - sin(3*x)/4'), (2, 'sin(2*x)*cos(x)', 'sin(x)/2 + sin(3*x)/2'), (3, 'sin(x)**4', '3/8 - cos(2*x)/2 + cos(4*x)/8'), (3, 'sin(x)**2*cos(x)**2', '1/8 - cos(4*x)/8')]: E(g, liv, '$$f(x) = %s$$' % tex(f), tex(r), (lambda f, r: lambda: all(abs(mat_(f, x)(q) - mat_(r, x)(q)) < 1e-12 for q in (.3, 1.1, 2.7, -1.9)))(f, r))

p = par('convergenza', 'Convergenza e valore della somma', ['convergenza-puntuale', 'convergenza-uniforme', 'regolare-a-tratti'], scheda=4)
g = gruppo(p, r'La funzione è prolungata con periodo $2\pi$. Calcolare la somma della sua serie di Fourier nel punto $x_0$.')
def SO(liv, P, x0, val):
    f = valori(P); a, b = float(S(P[0][1])), float(S(P[-1][2]))
    def prova():   # somme di Fejér: convergono alla media dei limiti destro e sinistro
        q = float(S(x0)); T = b - a; h = 1e-7; per = lambda w: f(a + (w - a) % T); media = (per(q + h) + per(q - h)) / 2
        A0 = coeff(P, PI, 0)[0] / 2; M = 60; s = A0
        for k in range(1, M):
            A, B = coeff(P, PI, k); s += (1 - k / M) * (A * math.cos(k * q) + B * math.sin(k * q))
        return abs(media - float(S(val))) < 1e-5 and abs(s - float(S(val))) < .12 * (1 + abs(float(S(val))))
    E(g, liv, r'$$%s$$' % righe(testo(P), 'x_0 = ' + rx(S(x0))), 'S = ' + rx(S(val)), prova)
for a in [(1, [('0', *pp), ('4', *mm)], 0, 2), (1, [('x', '-pi', 'pi')], 'pi', 0), (1, [('x**2', '-pi', 'pi')], 'pi', 'pi**2'), (1, [('-1', *pp), ('3', *mm)], 'pi', 1), (2, [('0', *pp), ('x', *mm)], 'pi', 'pi/2'), (2, [('0', *pp), ('x + 1', *mm)], 0, '1/2'), (2, [('exp(x)', '-pi', 'pi')], 'pi', 'cosh(pi)'), (2, [('x', 0, '2*pi')], 0, 'pi'), (2, [('1', *pp), ('x', *mm)], '3*pi/2', 1), (3, [('x**2', 0, '2*pi')], 0, '2*pi**2'), (3, [('x + pi', *pp), ('cos(x)', *mm)], 0, '(pi + 1)/2'), (3, [('x + 2', '-pi', 'pi')], '5*pi/2', 'pi/2 + 2')]: SO(*a)
g = gruppo(p, r'La funzione è prolungata con periodo $2\pi$. Stabilire se la sua serie di Fourier converge uniformemente su $\mathbb{R}$.')
def UN(liv, P, r, mostra=None):
    f = valori(P); a, b = float(S(P[0][1])), float(S(P[-1][2]))
    def prova(): T = b - a; per = lambda w: f(a + (w - a) % T); s = max(abs(per(q + 1e-9) - per(q - 1e-9)) for q in [a] + [float(S(w[1])) for w in P]); return (s < 1e-6) == r
    E(g, liv, '$$%s$$' % (mostra or testo(P)), r'\text{%s}' % ('Converge uniformemente' if r else 'Non converge uniformemente'), prova)
for a in [(1, [('x**2', '-pi', 'pi')], True), (1, [('x', '-pi', 'pi')], False), (1, [('-x', *pp), ('x', *mm)], True, r'f(x) = |x|, \qquad x \in \left[ -\pi, \pi \right)'), (2, [('0', *pp), ('sin(x)', *mm)], True), (2, [('0', *pp), ('x', *mm)], False), (2, [('x**2 - pi**2', '-pi', 'pi')], True), (2, [('exp(x)', '-pi', 'pi')], False), (3, [('x**3 - pi**2*x', '-pi', 'pi')], True), (3, [('x', '0', '2*pi')], False), (3, [('x*(2*pi - x)', '0', '2*pi')], True)]: UN(*a)

p = par('parseval-e-somme', 'Uguaglianza di Parseval e somme di serie', ['uguaglianza-di-parseval', 'convergenza-puntuale'], scheda=5)
g = gruppo(p, r'Usare lo sviluppo assegnato, valutato nel punto indicato, per calcolare la somma della serie numerica.')
def SX(liv, svil, dove, s, term, val, da=1): E(g, liv, '$$%s$$' % righe(svil, dove, r'\sum_{n=%d}^{+\infty} %s' % (da, s)), rx(S(val)), lambda: abs(mp.nsum(lambda k: S(term).subs(sp.Symbol('v', real=True), 0) if False else mp.mpf(eval(term, {'n': k, 'pi': mp.pi})), [da, mp.inf]) - N(val)) < 1e-8)
X2 = r'x^{2} = \frac{\pi^{2}}{3} + 4\sum_{n=1}^{+\infty} \frac{(-1)^{n}}{n^{2}}\cos(nx), \quad x \in [-\pi, \pi]'
AB = r'|x| = \frac{\pi}{2} - \frac{4}{\pi}\sum_{k=0}^{+\infty} \frac{\cos\big( (2k + 1)x \big)}{(2k + 1)^{2}}, \quad x \in [-\pi, \pi]'
SI = r'|\sin x| = \frac{2}{\pi} - \frac{4}{\pi}\sum_{k=1}^{+\infty} \frac{\cos(2kx)}{4k^{2} - 1}, \quad x \in \mathbb{R}'
ME = r'\frac{\pi - x}{2} = \sum_{n=1}^{+\infty} \frac{\sin(nx)}{n}, \quad x \in (0, 2\pi)'
for a in [(1, X2, r'x = \pi', r'\frac{1}{n^{2}}', '1/n**2', 'pi**2/6'), (1, X2, 'x = 0', r'\frac{(-1)^{n + 1}}{n^{2}}', '(-1)**(n + 1)/n**2', 'pi**2/12'), (1, AB, 'x = 0', r'\frac{1}{(2n + 1)^{2}}', '1/(2*n + 1)**2', 'pi**2/8', 0), (2, SI, 'x = 0', r'\frac{1}{4n^{2} - 1}', '1/(4*n**2 - 1)', '1/2'), (2, SI, r'x = \frac{\pi}{2}', r'\frac{(-1)^{n + 1}}{4n^{2} - 1}', '(-1)**(n + 1)/(4*n**2 - 1)', 'pi/4 - 1/2'), (2, ME, r'x = \frac{\pi}{2}', r'\frac{(-1)^{n}}{2n + 1}', '(-1)**n/(2*n + 1)', 'pi/4', 0)]: SX(*a)
g = gruppo(p, r'Usare l\'uguaglianza di Parseval per la funzione $f$, prolungata con periodo $2\pi$, e calcolare la somma della serie numerica.')
for a in [(2, r'f(x) = x, \quad x \in [-\pi, \pi)', r'b_n = \frac{2(-1)^{n + 1}}{n}', r'\frac{1}{n^{2}}', '1/n**2', 'pi**2/6'), (2, r'f(x) = x^{2}, \quad x \in [-\pi, \pi)', r'a_0 = \frac{2\pi^{2}}{3}, \quad a_n = \frac{4(-1)^{n}}{n^{2}}', r'\frac{1}{n^{4}}', '1/n**4', 'pi**4/90'), (2, r'f(x) = |x|, \quad x \in [-\pi, \pi)', r'a_0 = \pi, \quad a_{2k + 1} = -\frac{4}{\pi(2k + 1)^{2}}', r'\frac{1}{(2n + 1)^{4}}', '1/(2*n + 1)**4', 'pi**4/96', 0), (3, r'f(x) = |\sin x|', r'a_0 = \frac{4}{\pi}, \quad a_{2k} = -\frac{4}{\pi\left( 4k^{2} - 1 \right)}', r'\frac{1}{\left( 4n^{2} - 1 \right)^{2}}', '1/(4*n**2 - 1)**2', '(pi**2 - 8)/16'), (3, r'f(x) = x^{3} - \pi^{2}x, \quad x \in [-\pi, \pi)', r'b_n = \frac{12(-1)^{n}}{n^{3}}', r'\frac{1}{n^{6}}', '1/n**6', 'pi**6/945')]: SX(*a)
g = gruppo(p, r'Calcolare l\'integrale con l\'uguaglianza di Parseval.')
for liv, f, v_ in [(1, '1 + 2*cos(x) - sin(3*x)', '7*pi'), (1, '3*sin(x) + 4*cos(2*x)', '25*pi'), (2, '2 - cos(x) + sin(x) + 3*cos(5*x)', '19*pi'), (2, 'sin(x) + sin(2*x) + sin(3*x)', '3*pi'), (3, '1/2 + cos(x)/2 + cos(2*x)/4', '13*pi/16')]: E(g, liv, r'$$\int_{-\pi}^{\pi} \left( %s \right)^{2} dx$$' % tex(f), rx(S(v_)), (lambda f, v_: lambda: ok(quad1(lambda q: mat_(f, x)(q) ** 2, '-pi', 'pi'), S(v_)))(f, v_))

p = par('periodo-generico', 'Funzioni di periodo generico', ['periodo-generico', 'coefficienti-di-fourier'], scheda=6)
g = gruppo(p, r'La funzione è prolungata per periodicità, con periodo uguale all\'ampiezza dell\'intervallo assegnato. Scrivere la sua serie di Fourier.')
for liv, P, s, a0, an, bn, L in [(1, [('x', -1, 1)], r'\frac{2}{\pi} ' + SN + r'\frac{(-1)^{n + 1}}{n}\sin(n\pi x)', 0, Z, lambda k: -2 * sg(k) / PI / k, 1), (1, [('-1', -2, 0), ('1', 0, 2)], r'\frac{4}{\pi} ' + K0 + r'\frac{1}{2k + 1}\sin\frac{(2k + 1)\pi x}{2}', 0, Z, lambda k: 4 / PI / k * disp(k), 2), (2, [('x**2', -1, 1)], r'\frac{1}{3} + \frac{4}{\pi^{2}} ' + SN + r'\frac{(-1)^{n}}{n^{2}}\cos(n\pi x)', '2/3', lambda k: 4 * sg(k) / PI ** 2 / k ** 2, Z, 1), (2, [('0', -1, 0), ('1', 0, 1)], r'\frac{1}{2} + \frac{2}{\pi} ' + K0 + r'\frac{\sin\big( (2k + 1)\pi x \big)}{2k + 1}', 1, Z, lambda k: 2 / PI / k * disp(k), 1), (2, [('x', 0, 1)], r'\frac{1}{2} - \frac{1}{\pi} ' + SN + r'\frac{\sin(2n\pi x)}{n}', 1, Z, lambda k: -1 / PI / k, '1/2'), (2, [('x', -2, 2)], r'\frac{4}{\pi} ' + SN + r'\frac{(-1)^{n + 1}}{n}\sin\frac{n\pi x}{2}', 0, Z, lambda k: -4 * sg(k) / PI / k, 2), (3, [('1 - x**2', -1, 1)], r'\frac{2}{3} + \frac{4}{\pi^{2}} ' + SN + r'\frac{(-1)^{n + 1}}{n^{2}}\cos(n\pi x)', '4/3', lambda k: -4 * sg(k) / PI ** 2 / k ** 2, Z, 1), (3, [('sin(x)', 0, 'pi')], r'\frac{2}{\pi} - \frac{4}{\pi} ' + SN + r'\frac{\cos(2nx)}{4n^{2} - 1}', '4/pi', lambda k: -4 / PI / (4 * k * k - 1), Z, 'pi/2')]: SF(g, liv, P, s, a0, an, bn, L)
