# Eserciziario: Analisi 1 · Successioni numeriche (senza successioni per ricorrenza).
import math
import mpmath as _mp
from attrezzi import *
from attrezzi import _sp, _x, _n

MATERIA, ARGOMENTO = 'analisi-1', 'successioni'
PARAGRAFI = nuova_banca()
oo = _sp.oo
LIM = 'Calcolare i seguenti limiti.'
def A(expr): return _sp.sympify(expr, locals={'n': _n, 'e': _sp.E, 'cbrt': _sp.cbrt})
def interi(expr):
    """La successione come funzione di un intero di Python (valori float)."""
    f = _sp.lambdify(_n, A(expr), 'mpmath')
    return lambda k: float(f(_mp.mpf(k)).real)

# ───────── 1
p = par('rapporti-di-polinomi-e-radici', 'Rapporti di polinomi e di radici', ['algebra-dei-limiti', 'forme-indeterminate'], scheda=2)
g = gruppo(p, LIM)
SL(g, 1, r'\frac{3n^{2}+1}{n^{2}+n}', '(3*n**2+1)/(n**2+n)', '3')
SL(g, 1, r'\frac{n+5}{n^{2}+1}', '(n+5)/(n**2+1)', '0')
SL(g, 1, r'\frac{n^{3}+1}{n^{2}+4}', '(n**3+1)/(n**2+4)', '+oo')
SL(g, 1, r'\frac{4n^{2}-n}{2n^{2}+3}', '(4*n**2-n)/(2*n**2+3)', '2')
SL(g, 1, r'\frac{1-n^{2}}{n+2}', '(1-n**2)/(n+2)', '-oo')
SL(g, 1, r'\frac{2n+1}{3n-2}', '(2*n+1)/(3*n-2)', '2/3')
SL(g, 1, r'\frac{n^{2}+n+1}{3n^{3}-1}', '(n**2+n+1)/(3*n**3-1)', '0')
SL(g, 2, r'\frac{\sqrt{n^{2}+1}}{n+1}', 'sqrt(n**2+1)/(n+1)', '1')
SL(g, 2, r'\frac{2n+\sqrt{n}}{n+3\sqrt{n}}', '(2*n+sqrt(n))/(n+3*sqrt(n))', '2')
SL(g, 2, r'\frac{\sqrt{9n^{2}+2}}{2n-1}', 'sqrt(9*n**2+2)/(2*n-1)', '3/2')
SL(g, 2, r'\frac{n^{3}-2n}{1-2n^{3}}', '(n**3-2*n)/(1-2*n**3)', '-1/2')
SL(g, 2, r'\frac{\sqrt[3]{n^{3}+n}}{n}', 'cbrt(n**3+n)/n', '1')
SL(g, 2, r'\frac{\sqrt{n}+1}{\sqrt{4n}+3}', '(sqrt(n)+1)/(sqrt(4*n)+3)', '1/2')
SL(g, 2, r'\frac{(2n-1)^{3}}{n^{3}+1}', '(2*n-1)**3/(n**3+1)', '8')
SL(g, 2, r'\frac{n(n+1)}{(2n+1)^{2}}', 'n*(n+1)/(2*n+1)**2', '1/4')
SL(g, 2, r'\frac{n\sqrt{n}+1}{n^{2}+\sqrt{n}}', '(n*sqrt(n)+1)/(n**2+sqrt(n))', '0')
SL(g, 3, r'\frac{\sqrt{n^{4}+1}-n}{n^{2}+1}', '(sqrt(n**4+1)-n)/(n**2+1)', '1')
SL(g, 3, r'\frac{n+\sqrt{n^{2}+1}}{2n-1}', '(n+sqrt(n**2+1))/(2*n-1)', '1')
SL(g, 3, r'\frac{\sqrt[3]{8n^{3}+1}}{\sqrt{n^{2}+4}}', 'cbrt(8*n**3+1)/sqrt(n**2+4)', '2')
SL(g, 3, r'\frac{(n+1)^{4}-n^{4}}{n^{3}}', '((n+1)**4-n**4)/n**3', '4')
SL(g, 3, r'\frac{1+2+\dots+n}{n^{2}}', 'n*(n+1)/(2*n**2)', '1/2', formula=False)
SL(g, 3, r'\frac{1^{2}+2^{2}+\dots+n^{2}}{n^{3}}', 'n*(n+1)*(2*n+1)/(6*n**3)', '1/3', formula=False)

# ───────── 2
p = par('differenze-di-radici', 'Differenze di radici', ['forme-indeterminate', 'algebra-dei-limiti'], scheda=2)
g = gruppo(p, LIM)
SL(g, 1, r'\left( \sqrt{n+1}-\sqrt{n} \right)', 'sqrt(n+1)-sqrt(n)', '0')
SL(g, 1, r'\left( \sqrt{n^{2}+n}-n \right)', 'sqrt(n**2+n)-n', '1/2')
SL(g, 1, r'\left( \sqrt{n^{2}+4n}-n \right)', 'sqrt(n**2+4*n)-n', '2')
SL(g, 1, r'\left( n-\sqrt{n^{2}-2n} \right)', 'n-sqrt(n**2-2*n)', '1')
SL(g, 2, r'\left( \sqrt{n^{2}+2n}-\sqrt{n^{2}-n} \right)', 'sqrt(n**2+2*n)-sqrt(n**2-n)', '3/2')
SL(g, 2, r'\left( \sqrt{4n^{2}+n}-2n \right)', 'sqrt(4*n**2+n)-2*n', '1/4')
SL(g, 2, r'\sqrt{n}\left( \sqrt{n+1}-\sqrt{n} \right)', 'sqrt(n)*(sqrt(n+1)-sqrt(n))', '1/2')
SL(g, 2, r'\left( \sqrt{n+\sqrt{n}}-\sqrt{n} \right)', 'sqrt(n+sqrt(n))-sqrt(n)', '1/2')
SL(g, 2, r'n\left( \sqrt{n^{2}+1}-n \right)', 'n*(sqrt(n**2+1)-n)', '1/2')
SL(g, 2, r'\left( \sqrt{n^{2}+1}-\sqrt{n^{2}-1} \right)', 'sqrt(n**2+1)-sqrt(n**2-1)', '0')
SL(g, 2, r'\left( \sqrt{2n+1}-\sqrt{n+3} \right)', 'sqrt(2*n+1)-sqrt(n+3)', '+oo')
SL(g, 3, r'\left( \sqrt[3]{n^{3}+n^{2}}-n \right)', 'cbrt(n**3+n**2)-n', '1/3')
SL(g, 3, r'\left( \sqrt{n^{4}+n^{2}}-n^{2} \right)', 'sqrt(n**4+n**2)-n**2', '1/2')
SL(g, 3, r'\sqrt{n}\left( \sqrt{n+2}-\sqrt{n} \right)', 'sqrt(n)*(sqrt(n+2)-sqrt(n))', '1')
SL(g, 3, r'\left( \sqrt{n^{2}+n}-\sqrt{n^{2}+1} \right)', 'sqrt(n**2+n)-sqrt(n**2+1)', '1/2')
SL(g, 3, r'\frac{1}{\sqrt{n^{2}+n}-n}', '1/(sqrt(n**2+n)-n)', '2')

# ───────── 3
def stretta(expr, l, magg):
    """|a_n − l| ≤ b_n per gli n provati e b_n → 0."""
    def prova():
        a, b, lv = interi(expr), interi(magg), float(_sp.N(sy(l)))
        pts = list(range(5, 1500)) + [10 ** 4 + 1, 10 ** 5 + 3, 10 ** 6 + 7]
        return all(abs(a(k) - lv) <= b(k) * (1 + 1e-9) + 1e-15 for k in pts) and _sp.limit(A(magg), _n, oo) == 0
    return prova
p = par('carabinieri', 'Teorema dei carabinieri e successioni limitate', ['teorema-dei-carabinieri', 'limitata-per-infinitesima'], scheda=3)
g = gruppo(p, LIM)
def SC(g, liv, tex, expr, ris, magg, formula=True): SL(g, liv, tex, expr, ris, prova=stretta(expr, ris, magg), formula=formula)
SC(g, 1, r'\frac{\sin n}{n}', 'sin(n)/n', '0', '1/n')
SC(g, 1, r'\frac{\cos n}{\sqrt{n}}', 'cos(n)/sqrt(n)', '0', '1/sqrt(n)')
SC(g, 1, r'\frac{(-1)^{n}}{n^{2}}', '(-1)**n/n**2', '0', '1/n**2')
SC(g, 1, r'\frac{2+\sin n}{n}', '(2+sin(n))/n', '0', '3/n')
SC(g, 2, r'\frac{n+\sin n}{n}', '(n+sin(n))/n', '1', '1/n')
SC(g, 2, r'\frac{n+(-1)^{n}}{n-(-1)^{n}}', '(n+(-1)**n)/(n-(-1)**n)', '1', '2/(n-1)')
SC(g, 2, r'\frac{3n+\sin n}{n+\cos n}', '(3*n+sin(n))/(n+cos(n))', '3', '4/(n-1)')
SC(g, 2, r'\frac{\sin\left( n^{2} \right)}{n}', 'sin(n**2)/n', '0', '1/n')
SC(g, 2, r'\frac{\cos^{2} n}{n+1}', 'cos(n)**2/(n+1)', '0', '1/(n+1)')
SC(g, 2, r'(-1)^{n}\, \frac{\sqrt{n}}{n+1}', '(-1)**n*sqrt(n)/(n+1)', '0', 'sqrt(n)/(n+1)')
SC(g, 2, r'\frac{\arctan n \cdot \sin n}{n}', 'atan(n)*sin(n)/n', '0', 'pi/(2*n)')
SC(g, 2, r'\frac{n!}{n^{n}}', 'factorial(n)/n**n', '0', '1/n', formula=False)
SC(g, 3, r'\frac{2^{n}+(-1)^{n}}{2^{n+1}}', '(2**n+(-1)**n)/2**(n+1)', '1/2', '1/2**(n+1)')
SC(g, 3, r'\frac{n^{2}+n\sin n}{2n^{2}+1}', '(n**2+n*sin(n))/(2*n**2+1)', '1/2', '(2*n+1)/(4*n**2)')
SC(g, 3, r'\left( \frac{\sin n}{n}+\frac{n}{n+1} \right)', 'sin(n)/n+n/(n+1)', '1', '1/n+1/(n+1)')
SC(g, 3, r'e^{-n}\cos n', 'exp(-n)*cos(n)', '0', 'exp(-n)')

# ───────── 4
p = par('numero-di-nepero', 'Limiti con il numero di Nepero', ['numero-e', 'limiti-con-e'], scheda=4)
g = gruppo(p, LIM)
SL(g, 1, r'\left( 1+\frac{1}{n} \right)^{2n}', '(1+1/n)**(2*n)', 'E**2')
SL(g, 1, r'\left( 1+\frac{3}{n} \right)^{n}', '(1+3/n)**n', 'E**3')
SL(g, 1, r'\left( 1-\frac{1}{n} \right)^{n}', '(1-1/n)**n', '1/E')
SL(g, 1, r'\left( 1+\frac{1}{n} \right)^{n+5}', '(1+1/n)**(n+5)', 'E')
SL(g, 1, r'\left( 1+\frac{1}{2n} \right)^{n}', '(1+1/(2*n))**n', 'sqrt(E)')
SL(g, 1, r'\left( 1+\frac{2}{n} \right)^{\frac{n}{2}}', '(1+2/n)**(n/2)', 'E')
SL(g, 2, r'\left( 1+\frac{1}{n^{2}} \right)^{n}', '(1+1/n**2)**n', '1')
SL(g, 2, r'\left( 1+\frac{1}{n} \right)^{n^{2}}', '(1+1/n)**(n**2)', '+oo')
SL(g, 2, r'\left( \frac{n}{n+1} \right)^{n}', '(n/(n+1))**n', '1/E')
SL(g, 2, r'\left( \frac{n+3}{n+1} \right)^{n}', '((n+3)/(n+1))**n', 'E**2')
SL(g, 2, r'\left( \frac{2n+1}{2n-1} \right)^{n}', '((2*n+1)/(2*n-1))**n', 'E')
SL(g, 2, r'\left( 1-\frac{3}{n^{2}} \right)^{n^{2}}', '(1-3/n**2)**(n**2)', 'exp(-3)')
SL(g, 2, r'\left( \frac{n-1}{n+1} \right)^{2n}', '((n-1)/(n+1))**(2*n)', 'exp(-4)')
SL(g, 2, r'\left( 1+\frac{1}{\sqrt{n}} \right)^{\sqrt{n}}', '(1+1/sqrt(n))**sqrt(n)', 'E')
SL(g, 2, r'\left( 1+\frac{1}{n+2} \right)^{3n}', '(1+1/(n+2))**(3*n)', 'E**3')
SL(g, 3, r'\left( \frac{n^{2}+n}{n^{2}+1} \right)^{n}', '((n**2+n)/(n**2+1))**n', 'E')
SL(g, 3, r'\left( \frac{n^{2}+2n+3}{n^{2}+1} \right)^{n}', '((n**2+2*n+3)/(n**2+1))**n', 'E**2')
SL(g, 3, r'\left( 1+\frac{1}{n} \right)^{\sqrt{n}}', '(1+1/n)**sqrt(n)', '1')
SL(g, 3, r'n\left( \ln(n+1)-\ln n \right)', 'n*(log(n+1)-log(n))', '1')
SL(g, 3, r'\left( \frac{3n+1}{3n-2} \right)^{2n}', '((3*n+1)/(3*n-2))**(2*n)', 'E**2')
SL(g, 3, r'\left( 1+\sin\frac{1}{n} \right)^{n}', '(1+sin(1/n))**n', 'E')
SL(g, 3, r'\left( \cos\frac{1}{n} \right)^{n^{2}}', 'cos(1/n)**(n**2)', '1/sqrt(E)')

# ───────── 5
p = par('gerarchia-degli-infiniti', 'Gerarchia degli infiniti e criterio del rapporto', ['gerarchia-degli-infiniti', 'criterio-del-rapporto', 'successione-geometrica'], scheda=5)
g = gruppo(p, LIM)
SL(g, 1, r'\frac{n^{2}}{2^{n}}', 'n**2/2**n', '0')
SL(g, 1, r'\frac{3^{n}}{n^{5}}', '3**n/n**5', '+oo')
SL(g, 1, r'\frac{\ln n}{n}', 'log(n)/n', '0')
SL(g, 1, r'\frac{n}{\ln n}', 'n/log(n)', '+oo')
SL(g, 1, r'\frac{2^{n}}{n!}', '2**n/factorial(n)', '0', formula=False)
SL(g, 1, r'\frac{n^{100}}{e^{n}}', 'n**100/exp(n)', '0')
SL(g, 1, r'\frac{(n+1)!}{n \cdot n!}', 'factorial(n+1)/(n*factorial(n))', '1', formula=False)
SL(g, 2, r'\frac{2^{n}+n^{2}}{3^{n}+n}', '(2**n+n**2)/(3**n+n)', '0')
SL(g, 2, r'\frac{3^{n}+n^{3}}{3^{n+1}+2^{n}}', '(3**n+n**3)/(3**(n+1)+2**n)', '1/3')
SL(g, 2, r'\frac{\ln^{2} n}{\sqrt{n}}', 'log(n)**2/sqrt(n)', '0')
SL(g, 2, r'\frac{n!+2^{n}}{n!+n^{2}}', '(factorial(n)+2**n)/(factorial(n)+n**2)', '1', formula=False)
SL(g, 2, r'\frac{n^{2}+\ln n}{n^{2}+\sqrt{n}}', '(n**2+log(n))/(n**2+sqrt(n))', '1')
SL(g, 2, r'\frac{5^{n}-3^{n}}{5^{n}+4^{n}}', '(5**n-3**n)/(5**n+4**n)', '1')
SL(g, 2, r'\frac{n\ln n}{n^{2}+1}', 'n*log(n)/(n**2+1)', '0')
SL(g, 2, r'\frac{e^{n}}{n^{n}}', 'exp(n)/n**n', '0')
SL(g, 2, r'\frac{2^{n}\, n^{2}}{n!}', '2**n*n**2/factorial(n)', '0', formula=False)
SL(g, 3, r'\frac{3^{n}\, n!}{n^{n}}', '3**n*factorial(n)/n**n', '+oo', formula=False)
SL(g, 3, r'\frac{n^{n}}{(2n)!}', 'n**n/factorial(2*n)', '0', formula=False)
SL(g, 3, r'\frac{(n!)^{2}}{(2n)!}', 'factorial(n)**2/factorial(2*n)', '0', formula=False)
SL(g, 3, r'\frac{n^{\sqrt{n}}}{2^{n}}', 'n**sqrt(n)/2**n', '0')
SL(g, 3, r'\frac{(n+1)!-n!}{n \cdot n!}', '(factorial(n+1)-factorial(n))/(n*factorial(n))', '1', formula=False)

# ───────── 6
p = par('radici-n-esime', 'Limiti con radici n-esime', ['radice-n-esima', 'teorema-dei-carabinieri'])
g = gruppo(p, LIM)
SL(g, 1, r'\sqrt[n]{5}', '5**(1/n)', '1')
SL(g, 1, r'\sqrt[n]{n}', 'n**(1/n)', '1')
SL(g, 1, r'\sqrt[n]{n^{2}}', '(n**2)**(1/n)', '1')
SL(g, 1, r'\sqrt[n]{2n+1}', '(2*n+1)**(1/n)', '1')
SL(g, 2, r'\sqrt[n]{3^{n}+1}', '(3**n+1)**(1/n)', '3')
SL(g, 2, r'\sqrt[n]{n\, 2^{n}}', '(n*2**n)**(1/n)', '2')
SL(g, 2, r'\sqrt[n]{n^{2}+3^{n}}', '(n**2+3**n)**(1/n)', '3')
SL(g, 2, r'\sqrt[n]{5^{n}-4^{n}}', '(5**n-4**n)**(1/n)', '5')
SL(g, 2, r'\sqrt[n]{2^{n}+n^{3}}', '(2**n+n**3)**(1/n)', '2')
SL(g, 2, r'\sqrt[n]{n^{2}+n}', '(n**2+n)**(1/n)', '1')
SL(g, 3, r'\sqrt[n]{n!}', 'factorial(n)**(1/n)', '+oo', formula=False)
SL(g, 3, r'\frac{\sqrt[n]{n!}}{n}', 'factorial(n)**(1/n)/n', '1/E', formula=False)
SL(g, 3, r'\sqrt[n]{2^{n}+3^{n}+5^{n}}', '(2**n+3**n+5**n)**(1/n)', '5')
SL(g, 3, r'n\left( \sqrt[n]{2}-1 \right)', 'n*(2**(1/n)-1)', 'log(2)')
SL(g, 3, r'n\left( \sqrt[n]{e}-1 \right)', 'n*(exp(1/n)-1)', '1')

# ───────── 7
p = par('limiti-notevoli', 'Limiti notevoli applicati alle successioni', ['teorema-ponte', 'limiti-notevoli-successioni'], scheda=8)
g = gruppo(p, LIM)
SL(g, 1, r'n\sin\frac{1}{n}', 'n*sin(1/n)', '1')
SL(g, 1, r'n\tan\frac{2}{n}', 'n*tan(2/n)', '2')
SL(g, 1, r'n^{2}\left( 1-\cos\frac{1}{n} \right)', 'n**2*(1-cos(1/n))', '1/2')
SL(g, 1, r'n\ln\left( 1+\frac{3}{n} \right)', 'n*log(1+3/n)', '3')
SL(g, 1, r'n^{2}\sin\frac{1}{n}', 'n**2*sin(1/n)', '+oo')
SL(g, 1, r'n\left( e^{\frac{2}{n}}-1 \right)', 'n*(exp(2/n)-1)', '2')
SL(g, 2, r'\sqrt{n}\sin\frac{1}{\sqrt{n}}', 'sqrt(n)*sin(1/sqrt(n))', '1')
SL(g, 2, r'n^{2}\left( e^{\frac{1}{n^{2}}}-1 \right)', 'n**2*(exp(1/n**2)-1)', '1')
SL(g, 2, r'n\arctan\frac{1}{n}', 'n*atan(1/n)', '1')
SL(g, 2, r'n^{2}\ln\left( 1+\frac{1}{n^{2}} \right)', 'n**2*log(1+1/n**2)', '1')
SL(g, 2, r'n\left( \sqrt{1+\frac{2}{n}}-1 \right)', 'n*(sqrt(1+2/n)-1)', '1')
SL(g, 2, r'\frac{\sin\dfrac{1}{n}}{\ln\left( 1+\dfrac{1}{n} \right)}', 'sin(1/n)/log(1+1/n)', '1')
SL(g, 2, r'\frac{1-\cos\dfrac{2}{n}}{\sin^{2}\dfrac{1}{n}}', '(1-cos(2/n))/sin(1/n)**2', '2')
SL(g, 2, r'n^{2}\sin\frac{1}{n}\tan\frac{3}{n}', 'n**2*sin(1/n)*tan(3/n)', '3')
SL(g, 2, r'\frac{e^{\frac{2}{n}}-1}{\sin\dfrac{1}{n}}', '(exp(2/n)-1)/sin(1/n)', '2')
SL(g, 2, r'n\sin\frac{\pi}{n}', 'n*sin(pi/n)', 'pi')
SL(g, 3, r'n^{3}\left( \frac{1}{n}-\sin\frac{1}{n} \right)', 'n**3*(1/n-sin(1/n))', '1/6')
SL(g, 3, r'n\left( 1-n\ln\left( 1+\frac{1}{n} \right) \right)', 'n*(1-n*log(1+1/n))', '1/2')
SL(g, 3, r'n^{2}\left( e^{\frac{1}{n}}-1-\frac{1}{n} \right)', 'n**2*(exp(1/n)-1-1/n)', '1/2')
SL(g, 3, r'n\left( \arctan n-\frac{\pi}{2} \right)', 'n*(atan(n)-pi/2)', '-1')
SL(g, 3, r'n^{4}\left( \cos\frac{1}{n}-1+\frac{1}{2n^{2}} \right)', 'n**4*(cos(1/n)-1+1/(2*n**2))', '1/24')

# ───────── 8
C4 = ['converge', r'diverge a $+\infty$', r'diverge a $-\infty$', 'è indeterminata']
def estratte(expr, attese, passo=2):
    """Limiti delle successioni estratte a_{passo·k+j}; attese = elenco dei limiti (stringhe sympy)."""
    def prova():
        k = _sp.symbols('k', positive=True, integer=True)
        for j, att in enumerate(attese):
            l = _sp.limit(_sp.simplify(A(expr).subs(_n, passo * k + j)), k, oo)
            a = sy(att.replace('+oo', 'oo'))
            if not (l == a or _sp.simplify(l - a) == 0): return False
        return True
    return prova
def CS(g, liv, tex, expr, classe, attese=None, passo=2, nota=None, formula=True):
    if classe == 3: prova = estratte(expr, attese, passo); r = nota or r'\text{La successione è indeterminata}'
    else:
        ris = attese
        def prova():
            v = _sp.limit(A(expr), _n, oo); a = sy(ris.replace('+oo', 'oo'))
            return v == a or _sp.simplify(v - a) == 0
        r = r'\lim_{n \to +\infty} a_n = %s' % tx(ris)
    E(g, liv, r'$$a_n = %s$$' % tex, r, prova, [scelta('La successione', C4, C4[classe], fisso=True)], formule=[('successione', tex, expr, 'n')] if formula else None)
p = par('carattere-ed-estratte', 'Carattere di una successione e successioni estratte', ['carattere', 'successione-estratta', 'limite-delle-estratte'], scheda=7)
g = gruppo(p, 'Stabilire il carattere delle seguenti successioni.')
IND = lambda a, b: r'\text{La successione è indeterminata: } a_{2k} \to %s, \ a_{2k+1} \to %s' % (tx(a), tx(b))
CS(g, 1, r'(-1)^{n}', '(-1)**n', 3, ['1', '-1'], nota=IND('1', '-1'))
CS(g, 1, r'\frac{n^{2}+1}{n+3}', '(n**2+1)/(n+3)', 1, '+oo')
CS(g, 1, r'\frac{2n-1}{n+4}', '(2*n-1)/(n+4)', 0, '2')
CS(g, 1, r'3-n^{2}', '3-n**2', 2, '-oo')
CS(g, 1, r'(-1)^{n}\, \frac{2n}{n+1}', '(-1)**n*2*n/(n+1)', 3, ['2', '-2'], nota=IND('2', '-2'))
CS(g, 2, r'(-1)^{n}\, n', '(-1)**n*n', 3, ['+oo', '-oo'], nota=IND('+oo', '-oo'))
CS(g, 2, r'\frac{n+(-1)^{n}\, n}{n+1}', '(n+(-1)**n*n)/(n+1)', 3, ['2', '0'], nota=IND('2', '0'))
CS(g, 2, r'\ln\frac{1}{n}', 'log(1/n)', 2, '-oo')
CS(g, 2, r'n-\sqrt{n}', 'n-sqrt(n)', 1, '+oo')
CS(g, 2, r'\sqrt{n}-n', 'sqrt(n)-n', 2, '-oo')
CS(g, 2, r'\cos(n\pi)\, \frac{n^{2}}{n^{2}+1}', 'cos(n*pi)*n**2/(n**2+1)', 3, ['1', '-1'], nota=IND('1', '-1'))
CS(g, 2, r'\frac{2^{n}-3^{n}}{2^{n}+1}', '(2**n-3**n)/(2**n+1)', 2, '-oo')
CS(g, 3, r'\left( 1+\frac{(-1)^{n}}{n} \right)^{n}', '(1+(-1)**n/n)**n', 3, ['E', '1/E'], nota=IND('E', '1/E'))
CS(g, 3, r'n^{(-1)^{n}}', 'n**((-1)**n)', 3, ['+oo', '0'], nota=IND('+oo', '0'))
CS(g, 3, r'\sin\frac{n\pi}{2}', 'sin(n*pi/2)', 3, ['0', '1', '0', '-1'], passo=4, nota=r'\text{La successione è indeterminata: } a_{4k+1} \to 1, \ a_{4k+3} \to -1')
CS(g, 3, r'\frac{n\cos(n\pi)+1}{n+2}', '(n*cos(n*pi)+1)/(n+2)', 3, ['1', '-1'], nota=IND('1', '-1'))

# ───────── 9
def soglia(expr, l, eps, N):
    """N è il più grande n con |a_n − l| ≥ ε (0 se non ce ne sono): da N + 1 in poi la disuguaglianza vale."""
    def prova():
        a, lv, ev = interi(expr), float(_sp.N(sy(l))), float(_sp.N(sy(eps)))
        cattivi = [k for k in range(1, 20000) if abs(a(k) - lv) >= ev * (1 - 1e-12)]
        return (max(cattivi) if cattivi else 0) == N
    return prova
p = par('definizione-di-limite', 'Verifiche del limite con la definizione', ['limite-finito', 'limite-infinito'], scheda=1)
g = gruppo(p, r'La successione $a_n$ converge a $\ell$. Determinare il più piccolo numero naturale $N$ tale che $|a_n - \ell| < \varepsilon$ per ogni $n > N$.')
def SG(g, liv, tex, expr, l, eps, N):
    E(g, liv, r'$$a_n = %s, \qquad \ell = %s, \qquad \varepsilon = %s$$' % (tex, tx(l), tx(eps)), 'N = %d' % N, soglia(expr, l, eps, N), [num('$N$', str(N))], veri=[str(N)], formule=[('successione', tex, expr, 'n')])
SG(g, 1, r'\frac{1}{n}', '1/n', '0', '1/100', 100)
SG(g, 1, r'\frac{n+1}{n}', '(n+1)/n', '1', '1/50', 50)
SG(g, 1, r'\frac{1}{n^{2}}', '1/n**2', '0', '1/400', 20)
SG(g, 1, r'\frac{1}{\sqrt{n}}', '1/sqrt(n)', '0', '1/10', 100)
SG(g, 2, r'\frac{3n-1}{n+2}', '(3*n-1)/(n+2)', '3', '1/10', 68)
SG(g, 2, r'\frac{n}{2n+1}', 'n/(2*n+1)', '1/2', '1/100', 24)
SG(g, 2, r'\frac{n^{2}+1}{n^{2}}', '(n**2+1)/n**2', '1', '1/100', 10)
SG(g, 2, r'\frac{(-1)^{n}}{n}', '(-1)**n/n', '0', '1/20', 20)
SG(g, 2, r'\frac{4n+3}{2n-1}', '(4*n+3)/(2*n-1)', '2', '1/5', 13)
SG(g, 3, r'\frac{1}{2^{n}}', '1/2**n', '0', '1/1000', 9)
SG(g, 3, r'\frac{n^{2}}{n^{2}+4}', 'n**2/(n**2+4)', '1', '1/100', 19)
def soglia_inf(expr, M, N):
    def prova():
        a, Mv = interi(expr), float(_sp.N(sy(M)))
        cattivi = [k for k in range(1, 20000) if a(k) <= Mv * (1 + 1e-12)]
        return (max(cattivi) if cattivi else 0) == N
    return prova
g = gruppo(p, r'La successione $a_n$ diverge a $+\infty$. Determinare il più piccolo numero naturale $N$ tale che $a_n > M$ per ogni $n > N$.')
def SI(g, liv, tex, expr, M, N):
    E(g, liv, r'$$a_n = %s, \qquad M = %s$$' % (tex, tx(M)), 'N = %d' % N, soglia_inf(expr, M, N), [num('$N$', str(N))], veri=[str(N)], formule=[('successione', tex, expr, 'n')])
SI(g, 1, r'n^{2}', 'n**2', '100', 10)
SI(g, 2, r'\sqrt{n}', 'sqrt(n)', '30', 900)
SI(g, 2, r'2n+3', '2*n+3', '50', 23)
SI(g, 3, r'n^{2}-2n', 'n**2-2*n', '99', 11)

# ───────── 10
def estremi(expr, inf_, sup_):
    def prova():
        a = interi(expr); v = [a(k) for k in range(1, 4000)]
        l = _sp.limit(_sp.simplify(A(expr).subs(_n, 2 * _n)), _n, oo), _sp.limit(_sp.simplify(A(expr).subs(_n, 2 * _n + 1)), _n, oo)
        cand = v + [float(x) for x in l if x.is_finite]
        return abs(min(cand) - float(_sp.N(sy(inf_)))) < 1e-9 and abs(max(cand) - float(_sp.N(sy(sup_)))) < 1e-9
    return prova
p = par('monotonia-ed-estremi', 'Monotonia, estremo superiore ed estremo inferiore', ['successione-monotona', 'successioni-monotone', 'successione-limitata'], scheda=6)
g = gruppo(p, r"Determinare l'estremo inferiore e l'estremo superiore della successione, definita per $n \geq 1$.")
def ES(g, liv, tex, expr, inf_, sup_):
    E(g, liv, r'$$a_n = %s$$' % tex, r'\inf a_n = %s, \qquad \sup a_n = %s' % (tx(inf_), tx(sup_)), estremi(expr, inf_, sup_),
      [num('Estremo inferiore', tx(inf_)), num('Estremo superiore', tx(sup_))], veri=[inf_, sup_], formule=[('successione', tex, expr, 'n')])
ES(g, 1, r'\frac{1}{n}', '1/n', '0', '1')
ES(g, 1, r'\frac{n}{n+1}', 'n/(n+1)', '1/2', '1')
ES(g, 1, r'\frac{2n+1}{n}', '(2*n+1)/n', '2', '3')
ES(g, 1, r'\frac{1}{2^{n}}', '1/2**n', '0', '1/2')
ES(g, 2, r'\frac{(-1)^{n}}{n}', '(-1)**n/n', '-1', '1/2')
ES(g, 2, r'\frac{n-1}{n+1}', '(n-1)/(n+1)', '0', '1')
ES(g, 2, r'1+\frac{(-1)^{n}}{n}', '1+(-1)**n/n', '0', '3/2')
ES(g, 2, r'\frac{n}{n^{2}+1}', 'n/(n**2+1)', '0', '1/2')
ES(g, 2, r'\frac{3n+2}{n+1}', '(3*n+2)/(n+1)', '5/2', '3')
ES(g, 2, r'\frac{n+2}{2n-1}', '(n+2)/(2*n-1)', '1/2', '3')
ES(g, 3, r'(-1)^{n}\left( 1-\frac{1}{n} \right)', '(-1)**n*(1-1/n)', '-1', '1')
ES(g, 3, r'\cos(n\pi)+\frac{1}{n}', 'cos(n*pi)+1/n', '-1', '3/2')
ES(g, 3, r'\frac{(-1)^{n}\, n}{n+1}', '(-1)**n*n/(n+1)', '-1', '1')
MON = ['è crescente', 'è decrescente', 'non è monotona']
def monotonia(expr, classe):
    def prova():
        a = interi(expr); v = [a(k) for k in range(1, 500)]
        cres = all(y > x for x, y in zip(v, v[1:])); dec = all(y < x for x, y in zip(v, v[1:]))
        return (0 if cres else 1 if dec else 2) == classe
    return prova
g = gruppo(p, r'Stabilire se la successione, definita per $n \geq 1$, è strettamente crescente, strettamente decrescente oppure non è monotona.')
def MO(g, liv, tex, expr, classe, formula=True):
    E(g, liv, r'$$a_n = %s$$' % tex, r'\text{La successione %s}' % MON[classe], monotonia(expr, classe), [scelta('La successione', MON, MON[classe], fisso=True)], formule=[('successione', tex, expr, 'n')] if formula else None)
MO(g, 1, r'\frac{n}{n+1}', 'n/(n+1)', 0)
MO(g, 1, r'\frac{1}{n^{2}}', '1/n**2', 1)
MO(g, 1, r'\frac{(-1)^{n}}{n}', '(-1)**n/n', 2)
MO(g, 2, r'n^{2}-6n', 'n**2-6*n', 2)
MO(g, 2, r'\frac{n+1}{2n+3}', '(n+1)/(2*n+3)', 0)
MO(g, 2, r'\sqrt{n+1}-\sqrt{n}', 'sqrt(n+1)-sqrt(n)', 1)
MO(g, 2, r'n-\frac{1}{n}', 'n-1/n', 0)
MO(g, 3, r'\left( 1+\frac{1}{n} \right)^{n}', '(1+1/n)**n', 0)
MO(g, 3, r'n\, e^{-n}', 'n*exp(-n)', 1)
MO(g, 3, r'\frac{\ln n}{n}', 'log(n)/n', 2)
