# Eserciziario: Analisi 1 · Serie numeriche.
import mpmath as _mp
from attrezzi import *
from attrezzi import _sp, _x, _n

MATERIA, ARGOMENTO = 'analisi-1', 'serie'
PARAGRAFI = nuova_banca()
oo = _sp.oo
def A(expr): return _sp.sympify(expr, locals={'n': _n, 'x': _x, 'e': _sp.E, 'cbrt': _sp.cbrt})
def serie(tex, n0): return r'$$\sum_{n=%s}^{\infty} %s$$' % (n0, tex)

# ───────── somme
def somma(expr, n0, v, tol='1e-9'):
    def prova():
        _mp.mp.dps = 30
        return abs(_mp.nsum(_sp.lambdify(_n, A(expr), 'mpmath'), [n0, _mp.inf], method='r+s+e') - _mp.mpf(_sp.N(sy(v), 40))) < _mp.mpf(tol)
    return prova
def SO(g, liv, n0, tex, expr, ris, ris_tex=None, formula=True, tol='1e-9'):
    E(g, liv, serie(tex, n0), ris_tex or tx(ris), somma(expr, n0, ris, tol), [num('Somma della serie', ris_tex or tx(ris))], veri=[ris],
      formule=[('termine', tex, expr, 'n')] if formula else None)

p = par('serie-geometriche', 'Somme di serie geometriche', ['serie-geometrica'], scheda=1)
g = gruppo(p, 'Calcolare la somma delle seguenti serie.')
SO(g, 1, 0, r'\left( \frac{1}{2} \right)^{n}', '(1/2)**n', '2')
SO(g, 1, 0, r'\left( \frac{2}{3} \right)^{n}', '(2/3)**n', '3')
SO(g, 1, 1, r'\left( \frac{1}{4} \right)^{n}', '(1/4)**n', '1/3')
SO(g, 1, 0, r'\left( -\frac{1}{2} \right)^{n}', '(-1/2)**n', '2/3')
SO(g, 1, 0, r'\frac{3}{5^{n}}', '3/5**n', '15/4')
SO(g, 1, 1, r'\left( \frac{3}{4} \right)^{n}', '(3/4)**n', '3')
SO(g, 2, 0, r'\frac{2^{n}}{3^{n+1}}', '2**n/3**(n+1)', '1')
SO(g, 2, 1, r'\frac{(-1)^{n}}{3^{n}}', '(-1)**n/3**n', '-1/4')
SO(g, 2, 2, r'\left( \frac{1}{2} \right)^{n}', '(1/2)**n', '1/2')
SO(g, 2, 0, r'\frac{2^{n} + 1}{3^{n}}', '(2**n+1)/3**n', '9/2')
SO(g, 2, 0, r'\frac{3^{n}}{4^{n+2}}', '3**n/4**(n+2)', '1/4')
SO(g, 2, 1, r'\frac{2^{2n}}{5^{n}}', '2**(2*n)/5**n', '4')
SO(g, 2, 0, r'e^{-n}', 'exp(-n)', 'E/(E-1)', r'\frac{e}{e - 1}')
SO(g, 2, 3, r'\left( \frac{2}{3} \right)^{n}', '(2/3)**n', '8/9')
SO(g, 2, 1, r'\frac{5}{2^{n}}', '5/2**n', '5')
SO(g, 3, 0, r'\frac{2^{n} - 1}{4^{n}}', '(2**n-1)/4**n', '2/3')
SO(g, 3, 1, r'\frac{(-2)^{n}}{3^{n+1}}', '(-2)**n/3**(n+1)', '-2/15')
SO(g, 3, 0, r'\frac{3^{n} + (-2)^{n}}{6^{n}}', '(3**n+(-2)**n)/6**n', '11/4')
SO(g, 3, 2, r'\frac{3^{n}}{2^{2n-1}}', '3**n/2**(2*n-1)', '9/2')
SO(g, 3, 0, r'\left( \ln 2 \right)^{n}', 'log(2)**n', '1/(1-log(2))', r'\frac{1}{1 - \ln 2}')

p = par('serie-telescopiche', 'Somme di serie telescopiche', ['serie-telescopica'], scheda=2)
g = gruppo(p, 'Calcolare la somma delle seguenti serie.')
SO(g, 1, 1, r'\frac{1}{(n+1)(n+2)}', '1/((n+1)*(n+2))', '1/2')
SO(g, 1, 1, r'\left( \frac{1}{\sqrt{n}} - \frac{1}{\sqrt{n+1}} \right)', '1/sqrt(n)-1/sqrt(n+1)', '1')
SO(g, 1, 1, r'\left( \frac{1}{n^{2}} - \frac{1}{(n+1)^{2}} \right)', '1/n**2-1/(n+1)**2', '1')
SO(g, 1, 1, r'\frac{1}{(n+2)(n+3)}', '1/((n+2)*(n+3))', '1/3')
SO(g, 2, 1, r'\frac{3}{n(n+3)}', '3/(n*(n+3))', '11/6')
SO(g, 2, 1, r'\frac{1}{(3n-2)(3n+1)}', '1/((3*n-2)*(3*n+1))', '1/3')
SO(g, 2, 1, r'\left( e^{\frac{1}{n}} - e^{\frac{1}{n+1}} \right)', 'exp(1/n)-exp(1/(n+1))', 'E-1')
SO(g, 2, 1, r'\left( \arctan(n+1) - \arctan n \right)', 'atan(n+1)-atan(n)', 'pi/4')
SO(g, 2, 1, r'\frac{1}{n(n+4)}', '1/(n*(n+4))', '25/48')
SO(g, 3, 1, r'\ln \frac{(n+1)^{2}}{n(n+2)}', 'log((n+1)**2/(n*(n+2)))', 'log(2)')
SO(g, 3, 1, r'\frac{2n+1}{n^{2}(n+1)^{2}}', '(2*n+1)/(n**2*(n+1)**2)', '1')
SO(g, 3, 1, r'\frac{\sqrt{n+1} - \sqrt{n}}{\sqrt{n^{2}+n}}', '(sqrt(n+1)-sqrt(n))/sqrt(n**2+n)', '1')
SO(g, 3, 1, r'\frac{n}{(n+1)!}', 'n/factorial(n+1)', '1', formula=False)

# ───────── carattere
CD = ['converge', 'diverge']
def _num(f, k):
    _mp.mp.dps = 40
    return f(_mp.mpf(10) ** k)
def carattere(expr, n0, attesa, via):
    """via: ('nec', l) termine generale → l ≠ 0; ('p', p, c) a_n ~ c/n^p; ('rap', L) a_{n+1}/a_n → L; ('rad', L) radice n-esima → L;
    ('magg', b, p) 0 ≤ a_n ≤ b_n ~ c/n^p con p > 1; ('min', b) a_n ≥ b_n ≥ 0 con Σ b_n divergente (b_n = c/n)."""
    def prova():
        an = A(expr); t = via[0]
        if t == 'nec':
            l = sy(via[1]); f = _sp.lambdify(_n, an, 'mpmath')
            return (not attesa) and l != 0 and abs(_num(f, 8) - _mp.mpf(_sp.N(l, 40))) < abs(_num(f, 4) - _mp.mpf(_sp.N(l, 40))) + _mp.mpf('1e-30') and abs(_num(f, 8) - _mp.mpf(_sp.N(l, 40))) < 1e-3 if l.is_finite else (not attesa)
        if t == 'p':
            pp, c = sy(via[1]), sy(via[2]); f = _sp.lambdify(_n, an * _n ** pp, 'mpmath'); cv = _mp.mpf(_sp.N(c, 40))
            d = [abs(_num(f, k) - cv) for k in (4, 7, 10)]
            vicino = max(d) < _mp.mpf('1e-25') or (d[2] < d[1] < d[0] and d[2] < 1e-3 * abs(cv))
            return c != 0 and vicino and ((pp > 1) == attesa)
        if t in ('rap', 'rad'):
            L = sy(via[1])
            la = _sp.expand_log(_sp.log(an), force=True)
            h = (la.subs(_n, _n + 1) - la) if t == 'rap' else la / _n
            f = _sp.lambdify(_n, _sp.exp(h), 'mpmath')
            if L == oo: return (not attesa) and _num(f, 5) > _num(f, 3) > 10
            if L == 0: return attesa and _num(f, 12) < _num(f, 8) < _num(f, 5) < _num(f, 3) < 0.5 and _num(f, 12) < 0.05
            Lv = _mp.mpf(_sp.N(L, 40)); d = [abs(_num(f, k) - Lv) for k in (3, 5)]
            return L != 1 and d[1] < d[0] + _mp.mpf('1e-25') and d[1] < 1e-2 and ((L < 1) == attesa)
        b = A(via[1]); fa, fb = _sp.lambdify(_n, an, 'mpmath'), _sp.lambdify(_n, b, 'mpmath')
        pts = list(range(max(n0, 2), 400)) + [10 ** 4 + 7, 10 ** 6 + 3]
        if t == 'magg': return attesa and sy(via[2]) > 1 and all(0 <= fa(k) <= fb(k) * (1 + 1e-12) for k in pts)
        if t == 'min': return (not attesa) and all(fa(k) >= fb(k) * (1 - 1e-12) >= 0 for k in pts)
    return prova
def nota(attesa, via):
    t = via[0]; esito = r'\text{La serie converge, perché } ' if attesa else r'\text{La serie diverge, perché } '
    if t == 'nec': return esito + (r'a_n \to %s \neq 0' % tx(via[1]) if sy(via[1]).is_finite else r'a_n \to +\infty')
    if t == 'p':
        c, pp = sy(via[2]), sy(via[1]); pot = 'n' if pp == 1 else r'\sqrt{n}' if pp == _sp.Rational(1, 2) else 'n^{%s}' % tx(pp)
        fr = (r'\frac{%s}{%s}' % (tx(c.p) if c.is_Rational else tx(c), pot if not (c.is_Rational and c.q != 1) else '%s%s' % (c.q, pot))) if c > 0 else r'-\frac{%s}{%s}' % (tx(-c.p) if c.is_Rational else tx(-c), pot if not (c.is_Rational and c.q != 1) else '%s%s' % (c.q, pot))
        return esito + r'a_n \sim ' + fr
    if t == 'rap': return esito + r'\frac{a_{n+1}}{a_n} \to %s %s 1' % (tx(via[1]), '<' if attesa else '>')
    if t == 'rad': return esito + r'\sqrt[n]{a_n} \to %s %s 1' % (tx(via[1]), '<' if attesa else '>')
    if t == 'magg': return esito + r'0 \leq a_n \leq %s' % via[3]
    if t == 'min': return esito + r'a_n \geq %s' % via[2]
def CA(g, liv, n0, tex, expr, attesa, via, formula=True):
    E(g, liv, serie(tex, n0), nota(attesa, via), carattere(expr, n0, attesa, via), [scelta('La serie', CD, CD[0] if attesa else CD[1], fisso=True)],
      formule=[('termine', tex, expr, 'n')] if formula else None)

CAR = 'Stabilire il carattere delle seguenti serie.'
p = par('confronto', 'Condizione necessaria e confronto asintotico', ['condizione-necessaria', 'serie-armonica-generalizzata', 'confronto-asintotico', 'criterio-del-confronto'], scheda=3)
g = gruppo(p, 'Stabilire il carattere delle seguenti serie con la condizione necessaria o con la serie armonica generalizzata.')
CA(g, 1, 1, r'\frac{n}{n+1}', 'n/(n+1)', False, ('nec', '1'))
CA(g, 1, 1, r'\left( 1 + \frac{1}{n} \right)^{n}', '(1+1/n)**n', False, ('nec', 'E'))
CA(g, 1, 1, r'\cos \frac{1}{n}', 'cos(1/n)', False, ('nec', '1'))
CA(g, 1, 1, r'\frac{n^{2}+1}{2n^{2}+3}', '(n**2+1)/(2*n**2+3)', False, ('nec', '1/2'))
CA(g, 1, 1, r'\arctan n', 'atan(n)', False, ('nec', 'pi/2'))
CA(g, 1, 1, r'\frac{1}{n\sqrt{n}}', '1/(n*sqrt(n))', True, ('p', '3/2', '1'))
CA(g, 1, 1, r'\frac{1}{\sqrt[3]{n^{2}}}', '1/cbrt(n**2)', False, ('p', '2/3', '1'))
CA(g, 1, 1, r'\frac{3}{n^{4}}', '3/n**4', True, ('p', '4', '3'))
CA(g, 2, 1, r'n \sin \frac{1}{n}', 'n*sin(1/n)', False, ('nec', '1'))
CA(g, 2, 1, r'\sqrt[n]{2}', '2**(1/n)', False, ('nec', '1'))
CA(g, 2, 1, r'\left( 1 - \frac{1}{n} \right)^{n}', '(1-1/n)**n', False, ('nec', '1/E'))
CA(g, 2, 2, r'\frac{n}{\ln n}', 'n/log(n)', False, ('nec', 'oo'))
g = gruppo(p, 'Stabilire il carattere delle seguenti serie con il confronto o con il confronto asintotico.')
CA(g, 1, 1, r'\frac{n+1}{n^{3}+2}', '(n+1)/(n**3+2)', True, ('p', '2', '1'))
CA(g, 1, 1, r'\frac{2n+3}{n^{2}+1}', '(2*n+3)/(n**2+1)', False, ('p', '1', '2'))
CA(g, 1, 1, r'\frac{\sqrt{n}}{n^{2}+1}', 'sqrt(n)/(n**2+1)', True, ('p', '3/2', '1'))
CA(g, 1, 1, r'\frac{n^{2}+1}{n^{3}+n+1}', '(n**2+1)/(n**3+n+1)', False, ('p', '1', '1'))
CA(g, 1, 1, r'\frac{1}{\sqrt{n^{2}+1}}', '1/sqrt(n**2+1)', False, ('p', '1', '1'))
CA(g, 2, 1, r'\frac{1}{\sqrt{n^{3}+n}}', '1/sqrt(n**3+n)', True, ('p', '3/2', '1'))
CA(g, 2, 1, r'\sin \frac{1}{n^{2}}', 'sin(1/n**2)', True, ('p', '2', '1'))
CA(g, 2, 1, r'\tan \frac{1}{n}', 'tan(1/n)', False, ('p', '1', '1'))
CA(g, 2, 1, r'\ln\left( 1 + \frac{1}{n} \right)', 'log(1+1/n)', False, ('p', '1', '1'))
CA(g, 2, 1, r'\left( 1 - \cos \frac{1}{\sqrt{n}} \right)', '1-cos(1/sqrt(n))', False, ('p', '1', '1/2'))
CA(g, 2, 1, r'\left( e^{\frac{1}{n^{2}}} - 1 \right)', 'exp(1/n**2)-1', True, ('p', '2', '1'))
CA(g, 2, 1, r'\frac{1}{n} \sin \frac{1}{n}', 'sin(1/n)/n', True, ('p', '2', '1'))
CA(g, 2, 1, r'\left( \sqrt{n+1} - \sqrt{n} \right)', 'sqrt(n+1)-sqrt(n)', False, ('p', '1/2', '1/2'))
CA(g, 2, 1, r'\frac{n + \ln n}{n^{3} - n + 1}', '(n+log(n))/(n**3-n+1)', True, ('p', '2', '1'))
CA(g, 2, 1, r'\sin^{2} \frac{1}{n}', 'sin(1/n)**2', True, ('p', '2', '1'))
CA(g, 2, 1, r'\frac{\arctan n}{n^{2}}', 'atan(n)/n**2', True, ('p', '2', 'pi/2'))
CA(g, 2, 1, r'\frac{2 + \sin n}{n^{2}}', '(2+sin(n))/n**2', True, ('magg', '3/n**2', '2', r'\frac{3}{n^{2}}'))
CA(g, 2, 1, r'\frac{2 + \cos n}{n}', '(2+cos(n))/n', False, ('min', '1/n', r'\frac{1}{n}'))
CA(g, 3, 1, r'\left( \sqrt{n^{2}+1} - n \right)', 'sqrt(n**2+1)-n', False, ('p', '1', '1/2'))
CA(g, 3, 1, r'n \left( 1 - \cos \frac{1}{n} \right)', 'n*(1-cos(1/n))', False, ('p', '1', '1/2'))
CA(g, 3, 1, r'\left( \frac{1}{n} - \sin \frac{1}{n} \right)', '1/n-sin(1/n)', True, ('p', '3', '1/6'))
CA(g, 3, 1, r'\left( \frac{1}{n} - \ln\left( 1 + \frac{1}{n} \right) \right)', '1/n-log(1+1/n)', True, ('p', '2', '1/2'))
CA(g, 3, 1, r'\left( e^{\frac{1}{n}} - 1 \right)^{2}', '(exp(1/n)-1)**2', True, ('p', '2', '1'))
CA(g, 3, 1, r'\frac{1}{n\sqrt[n]{n}}', '1/(n*n**(1/n))', False, ('p', '1', '1'))

p = par('criterio-del-rapporto', 'Criterio del rapporto', ['criterio-del-rapporto'], scheda=4)
g = gruppo(p, CAR)
CA(g, 1, 1, r'\frac{2^{n}}{n!}', '2**n/factorial(n)', True, ('rap', '0'), formula=False)
CA(g, 1, 1, r'\frac{n}{2^{n}}', 'n/2**n', True, ('rap', '1/2'))
CA(g, 1, 1, r'\frac{n^{2}}{2^{n}}', 'n**2/2**n', True, ('rap', '1/2'))
CA(g, 1, 1, r'\frac{3^{n}}{n^{2}}', '3**n/n**2', False, ('rap', '3'))
CA(g, 1, 1, r'\frac{n!}{2^{n}}', 'factorial(n)/2**n', False, ('rap', 'oo'), formula=False)
CA(g, 1, 1, r'\frac{n+1}{n!}', '(n+1)/factorial(n)', True, ('rap', '0'), formula=False)
CA(g, 2, 1, r'\frac{n!}{(2n)!}', 'factorial(n)/factorial(2*n)', True, ('rap', '0'), formula=False)
CA(g, 2, 1, r'\frac{n^{3}}{e^{n}}', 'n**3/exp(n)', True, ('rap', '1/E'))
CA(g, 2, 1, r'\frac{n\, 3^{n}}{4^{n}}', 'n*3**n/4**n', True, ('rap', '3/4'))
CA(g, 2, 1, r'\frac{4^{n}}{n\, 3^{n}}', '4**n/(n*3**n)', False, ('rap', '4/3'))
CA(g, 2, 1, r'\frac{n^{10}}{2^{n}}', 'n**10/2**n', True, ('rap', '1/2'))
CA(g, 2, 1, r'\frac{e^{n}}{n^{5}}', 'exp(n)/n**5', False, ('rap', 'E'))
CA(g, 3, 1, r'\frac{2^{n}\, n!}{n^{n}}', '2**n*factorial(n)/n**n', True, ('rap', '2/E'), formula=False)
CA(g, 3, 1, r'\frac{3^{n}\, n!}{n^{n}}', '3**n*factorial(n)/n**n', False, ('rap', '3/E'), formula=False)
CA(g, 3, 1, r'\frac{n^{n}}{(2n)!}', 'n**n/factorial(2*n)', True, ('rap', '0'), formula=False)
CA(g, 3, 1, r'\frac{(2n)!}{(n!)^{2}\, 3^{n}}', 'factorial(2*n)/(factorial(n)**2*3**n)', False, ('rap', '4/3'), formula=False)

p = par('criterio-della-radice', 'Criterio della radice', ['criterio-della-radice'], scheda=5)
g = gruppo(p, CAR)
CA(g, 1, 1, r'\left( \frac{1}{3} + \frac{1}{n} \right)^{n}', '(1/3+1/n)**n', True, ('rad', '1/3'))
CA(g, 1, 1, r'\left( \frac{n+1}{2n} \right)^{n}', '((n+1)/(2*n))**n', True, ('rad', '1/2'))
CA(g, 1, 1, r'\left( \frac{3n+1}{2n+5} \right)^{n}', '((3*n+1)/(2*n+5))**n', False, ('rad', '3/2'))
CA(g, 1, 1, r'\left( \frac{2n^{2}+1}{3n^{2}+n} \right)^{n}', '((2*n**2+1)/(3*n**2+n))**n', True, ('rad', '2/3'))
CA(g, 1, 1, r'\frac{2^{n}}{n^{n}}', '2**n/n**n', True, ('rad', '0'))
CA(g, 2, 1, r'\left( \frac{n}{n+1} \right)^{n^{2}}', '(n/(n+1))**(n**2)', True, ('rad', '1/E'))
CA(g, 2, 1, r'\frac{1}{3^{n}} \left( 1 + \frac{1}{n} \right)^{n^{2}}', '(1+1/n)**(n**2)/3**n', True, ('rad', 'E/3'))
CA(g, 2, 1, r'\frac{n^{n}}{3^{n^{2}}}', 'n**n/3**(n**2)', True, ('rad', '0'))
CA(g, 2, 2, r'\frac{1}{(\ln n)^{n}}', '1/log(n)**n', True, ('rad', '0'))
CA(g, 2, 3, r'\left( 1 - \frac{2}{n} \right)^{n^{2}}', '(1-2/n)**(n**2)', True, ('rad', 'exp(-2)'))
CA(g, 3, 1, r'\frac{(\arctan n)^{n}}{2^{n}}', 'atan(n)**n/2**n', True, ('rad', 'pi/4'))
CA(g, 3, 1, r'\frac{1}{4^{n}} \left( \frac{n+2}{n+1} \right)^{n^{2}}', '((n+2)/(n+1))**(n**2)/4**n', True, ('rad', 'E/4'))
CA(g, 3, 1, r'3^{n} \left( \frac{n}{n+1} \right)^{n^{2}}', '3**n*(n/(n+1))**(n**2)', False, ('rad', '3/E'))

# ───────── serie a segni alterni
ALT = ['converge assolutamente', 'converge semplicemente, non assolutamente', 'non converge']
def alterna(b, n0, classe, via):
    """b = |a_n|. classe 0, 1, 2 come in ALT. via: ('p', p, c) b ~ c/n^p; ('rap', L); ('lenta',) b ≥ 1/n definitivamente; ('nec', l)."""
    def prova():
        bn = A(b); f = _sp.lambdify(_n, bn, 'mpmath')
        decresce = all(f(k + 1) < f(k) for k in range(max(n0, 30), 600)) and _num(f, 9) < _num(f, 6) < _num(f, 3)
        nullo = _num(f, 12) < 0.05 and _num(f, 12) < _num(f, 6)
        if via[0] == 'nec': return classe == 2 and carattere(b, n0, False, via)()
        if via[0] == 'rap': return classe == 0 and carattere(b, n0, True, via)()
        if via[0] == 'p':
            ass = sy(via[1]) > 1
            return carattere(b, n0, ass, via)() and (classe == 0 if ass else classe == 1 and decresce and nullo)
        if via[0] == 'lenta': return classe == 1 and decresce and nullo and all(f(k) >= 1 / _mp.mpf(k) for k in (50, 500, 10 ** 5, 10 ** 8))
        if via[0] == 'magg': return classe == 0 and carattere(b, n0, True, via)()
    return prova
def nota_alt(classe, via):
    if classe == 2: return r'\text{La serie non converge, perché } |a_n| \to %s \neq 0' % tx(via[1])
    if classe == 0: return r'\text{La serie converge assolutamente}'
    return r'\text{La serie converge per il criterio di Leibniz; la serie dei valori assoluti diverge}'
def AL(g, liv, n0, tex, expr, b, classe, via, formula=True):
    E(g, liv, serie(tex, n0), nota_alt(classe, via), alterna(b, n0, classe, via), [scelta('La serie', ALT, ALT[classe], fisso=True)],
      formule=[('termine', tex, expr, 'n')] if formula else None)
p = par('segni-alterni', 'Serie a segni alterni e convergenza assoluta', ['criterio-di-leibniz', 'convergenza-assoluta'], scheda=6)
g = gruppo(p, 'Stabilire se la serie converge assolutamente, converge semplicemente oppure non converge.')
AL(g, 1, 1, r'\frac{(-1)^{n}}{n}', '(-1)**n/n', '1/n', 1, ('p', '1', '1'))
AL(g, 1, 1, r'\frac{(-1)^{n}}{n^{2}}', '(-1)**n/n**2', '1/n**2', 0, ('p', '2', '1'))
AL(g, 1, 1, r'(-1)^{n}\, \frac{n}{n+1}', '(-1)**n*n/(n+1)', 'n/(n+1)', 2, ('nec', '1'))
AL(g, 1, 1, r'\frac{(-1)^{n}}{n\sqrt{n}}', '(-1)**n/(n*sqrt(n))', '1/(n*sqrt(n))', 0, ('p', '3/2', '1'))
AL(g, 1, 1, r'\frac{(-1)^{n}}{\sqrt[3]{n}}', '(-1)**n/cbrt(n)', '1/cbrt(n)', 1, ('p', '1/3', '1'))
AL(g, 1, 1, r'\frac{(-1)^{n}}{n^{2}+1}', '(-1)**n/(n**2+1)', '1/(n**2+1)', 0, ('p', '2', '1'))
AL(g, 1, 1, r'\frac{(-1)^{n}}{n!}', '(-1)**n/factorial(n)', '1/factorial(n)', 0, ('rap', '0'), formula=False)
AL(g, 2, 2, r'\frac{(-1)^{n}}{\ln n}', '(-1)**n/log(n)', '1/log(n)', 1, ('lenta',))
AL(g, 2, 1, r'(-1)^{n} \sin \frac{1}{n}', '(-1)**n*sin(1/n)', 'sin(1/n)', 1, ('p', '1', '1'))
AL(g, 2, 1, r'(-1)^{n} \left( 1 - \cos \frac{1}{n} \right)', '(-1)**n*(1-cos(1/n))', '1-cos(1/n)', 0, ('p', '2', '1/2'))
AL(g, 2, 1, r'(-1)^{n} \ln\left( 1 + \frac{1}{n} \right)', '(-1)**n*log(1+1/n)', 'log(1+1/n)', 1, ('p', '1', '1'))
AL(g, 2, 1, r'(-1)^{n}\, \frac{\sqrt{n}}{n+1}', '(-1)**n*sqrt(n)/(n+1)', 'sqrt(n)/(n+1)', 1, ('p', '1/2', '1'))
AL(g, 2, 1, r'(-1)^{n}\, \frac{n}{2^{n}}', '(-1)**n*n/2**n', 'n/2**n', 0, ('rap', '1/2'))
AL(g, 2, 1, r'(-1)^{n} \sqrt[n]{n}', '(-1)**n*n**(1/n)', 'n**(1/n)', 2, ('nec', '1'))
AL(g, 2, 1, r'(-1)^{n} \arctan \frac{1}{n}', '(-1)**n*atan(1/n)', 'atan(1/n)', 1, ('p', '1', '1'))
AL(g, 3, 1, r'(-1)^{n} \left( \sqrt{n+1} - \sqrt{n} \right)', '(-1)**n*(sqrt(n+1)-sqrt(n))', 'sqrt(n+1)-sqrt(n)', 1, ('p', '1/2', '1/2'))
AL(g, 3, 1, r'\frac{\cos(n\pi)}{\sqrt{n+1}}', 'cos(n*pi)/sqrt(n+1)', '1/sqrt(n+1)', 1, ('p', '1/2', '1'))
AL(g, 3, 1, r'(-1)^{n}\, \frac{n^{2}}{n^{3}+1}', '(-1)**n*n**2/(n**3+1)', 'n**2/(n**3+1)', 1, ('p', '1', '1'))
AL(g, 3, 1, r'\frac{\sin n}{n^{2}}', 'sin(n)/n**2', 'Abs(sin(n))/n**2', 0, ('magg', '1/n**2', '2', ''))

# ───────── serie con parametro
def parametro(cond, S, dominio=_sp.S.Reals):
    """L'insieme S (sympy) è l'insieme delle soluzioni reali della condizione di convergenza."""
    def prova(): return _sp.solveset(cond, _x, dominio) == S
    return prova
def PA(g, liv, n0, tex, cond, nota_tex, dominio=_sp.S.Reals):
    S = _sp.solveset(cond, _x, dominio)
    assert isinstance(S, (_sp.Interval, _sp.Union)) or S == _sp.S.Reals, (tex, S)
    E(g, liv, serie(tex, n0), tx_insieme(S), parametro(cond, S, dominio), [ins('Valori di $x$ per cui la serie converge', S)], veri=[pezzi_insieme(S)])
GE = lambda q: _sp.Abs(sy(q)) < 1
AR = lambda pp: sy(pp) > 1
p = par('serie-con-parametro', 'Serie con parametro', ['serie-geometrica', 'serie-armonica-generalizzata'], scheda=7)
g = gruppo(p, r'Determinare i valori del parametro reale $x$ per cui la serie converge.')
PA(g, 1, 0, r'\frac{x^{n}}{3^{n}}', GE('x/3'), '')
PA(g, 1, 0, r'(2x)^{n}', GE('2*x'), '')
PA(g, 1, 0, r'(x - 2)^{n}', GE('x-2'), '')
PA(g, 1, 0, r'(2x - 1)^{n}', GE('2*x-1'), '')
PA(g, 1, 1, r'\frac{1}{n^{2x}}', AR('2*x'), '')
PA(g, 1, 1, r'\frac{1}{\left( \sqrt{n} \right)^{x}}', AR('x/2'), '')
PA(g, 2, 0, r'\left( x^{2} - 1 \right)^{n}', GE('x**2-1'), '')
PA(g, 2, 0, r'(\ln x)^{n}', GE('log(x)'), '', _sp.Interval.open(0, oo))
PA(g, 2, 0, r'e^{nx}', sy('exp(x)') < 1, '')
PA(g, 2, 0, r'\frac{1}{(1 + x)^{n}}', _sp.Abs(1 + _x) > 1, '')
PA(g, 2, 0, r'\left( \frac{2}{x} \right)^{n}', _sp.Abs(_x) > 2, '')
PA(g, 2, 1, r'\frac{1}{n^{x^{2}}}', AR('x**2'), '')
PA(g, 2, 1, r'\frac{n^{x}}{n^{2}+1}', AR('2-x'), '')
PA(g, 2, 1, r'\frac{1}{n^{x^{2}-3}}', AR('x**2-3'), '')
PA(g, 2, 1, r'\frac{1}{n^{\ln x}}', sy('log(x)') > 1, '', _sp.Interval.open(0, oo))
PA(g, 3, 0, r'\left( \frac{x - 1}{x + 1} \right)^{n}', GE('(x-1)/(x+1)'), '')
PA(g, 3, 0, r'\left( 3 - x^{2} \right)^{n}', GE('3-x**2'), '')
PA(g, 3, 1, r'\frac{n^{2x}}{n^{3}+1}', AR('3-2*x'), '')
PA(g, 3, 1, r'\frac{1}{n^{|x-1|}}', _sp.Abs(_x - 1) > 1, '')

# ───────── serie di potenze
def potenze(a, n0, x0, R, sx, dx):
    """Raggio R dal rapporto |a_n / a_{n+1}|; sx, dx = la serie converge nell'estremo sinistro e destro."""
    def prova():
        an = A(a)
        if sy(R) == oo:
            return carattere('Abs(%s)' % a, n0, True, ('rap', '0'))()   # |a_{n+1}/a_n| → 0
        la = _sp.expand_log(_sp.log(_sp.Abs(an)), force=True); f = _sp.lambdify(_n, _sp.exp(la - la.subs(_n, _n + 1)), 'mpmath')
        Rv = _mp.mpf(_sp.N(sy(R), 40))
        if not (abs(_num(f, 6) - Rv) < abs(_num(f, 3) - Rv) + _mp.mpf('1e-25') and abs(_num(f, 6) - Rv) < 1e-3): return False
        for segno, attesa in ((-1, sx), (1, dx)):
            if bool(_sp.Sum(an * (segno * sy(R)) ** _n, (_n, n0, oo)).is_convergent()) != attesa: return False
        return True
    return prova
def PO(g, liv, n0, tex, a, x0, R, sx, dx, formula_n=None):
    Rs, c = sy(R), sy(x0)
    S = _sp.S.Reals if Rs == oo else _sp.Interval(c - Rs, c + Rs, left_open=not sx, right_open=not dx)
    E(g, liv, serie(tex, n0), r'R = %s, \qquad %s' % (tx(R), tx_insieme(S)), potenze(a, n0, x0, R, sx, dx),
      [num('Raggio di convergenza', tx(R)), ins('Insieme di convergenza', S)], veri=[R, pezzi_insieme(S)])
p = par('serie-di-potenze', 'Serie di potenze', ['serie-di-potenze', 'raggio-di-convergenza', 'calcolo-del-raggio'], scheda=8)
g = gruppo(p, "Determinare il raggio di convergenza e l'insieme di convergenza delle seguenti serie di potenze.")
PO(g, 1, 1, r'\frac{x^{n}}{n}', '1/n', '0', '1', True, False)
PO(g, 1, 0, r'\frac{x^{n}}{n!}', '1/factorial(n)', '0', 'oo', False, False)
PO(g, 1, 1, r'n\, x^{n}', 'n', '0', '1', False, False)
PO(g, 1, 0, r'\frac{x^{n}}{n^{2}+1}', '1/(n**2+1)', '0', '1', True, True)
PO(g, 2, 1, r'\frac{x^{n}}{\sqrt{n}}', '1/sqrt(n)', '0', '1', True, False)
PO(g, 2, 1, r'\frac{2^{n} x^{n}}{n}', '2**n/n', '0', '1/2', True, False)
PO(g, 2, 1, r'\frac{x^{n}}{n^{2}\, 3^{n}}', '1/(n**2*3**n)', '0', '3', True, True)
PO(g, 2, 1, r'\frac{(x - 1)^{n}}{n^{2}}', '1/n**2', '1', '1', True, True)
PO(g, 2, 1, r'\frac{(x + 1)^{n}}{\sqrt{n}}', '1/sqrt(n)', '-1', '1', True, False)
PO(g, 2, 1, r'\frac{n^{2} x^{n}}{4^{n}}', 'n**2/4**n', '0', '4', False, False)
PO(g, 2, 0, r'\frac{x^{n}}{(2n)!}', '1/factorial(2*n)', '0', 'oo', False, False)
PO(g, 2, 1, r'\frac{(-1)^{n} x^{n}}{n}', '(-1)**n/n', '0', '1', False, True)
PO(g, 2, 0, r'\frac{(n+1)\, x^{n}}{2^{n}}', '(n+1)/2**n', '0', '2', False, False)
PO(g, 2, 1, r'\frac{x^{n}}{n^{n}}', '1/n**n', '0', 'oo', False, False)
PO(g, 3, 1, r'\frac{n\, x^{n}}{n^{2}+1}', 'n/(n**2+1)', '0', '1', True, False)
PO(g, 3, 1, r'\frac{(2x - 1)^{n}}{n}', '2**n/n', '1/2', '1/2', True, False)
PO(g, 3, 0, r'\frac{3^{n} (x - 2)^{n}}{n+1}', '3**n/(n+1)', '2', '1/3', True, False)

# ───────── somme con gli sviluppi di Taylor
p = par('somme-con-taylor', 'Somme con le serie di Taylor', ['serie-di-taylor', 'serie-di-potenze'])
g = gruppo(p, 'Calcolare la somma delle seguenti serie, riconoscendo lo sviluppo in serie di una funzione elementare.')
SO(g, 1, 0, r'\frac{1}{n!}', '1/factorial(n)', 'E', formula=False)
SO(g, 1, 0, r'\frac{2^{n}}{n!}', '2**n/factorial(n)', 'E**2', formula=False)
SO(g, 1, 0, r'\frac{(-1)^{n}}{n!}', '(-1)**n/factorial(n)', '1/E', r'\frac{1}{e}', formula=False)
SO(g, 1, 1, r'\frac{1}{n!}', '1/factorial(n)', 'E-1', formula=False)
SO(g, 2, 0, r'\frac{(\ln 2)^{n}}{n!}', 'log(2)**n/factorial(n)', '2', formula=False)
SO(g, 2, 1, r'\frac{(-1)^{n+1}}{n}', '(-1)**(n+1)/n', 'log(2)')
SO(g, 2, 0, r'\frac{(-1)^{n}}{2n+1}', '(-1)**n/(2*n+1)', 'pi/4')
SO(g, 2, 1, r'\frac{1}{n\, 2^{n}}', '1/(n*2**n)', 'log(2)')
SO(g, 2, 0, r'\frac{(-1)^{n}\, \pi^{2n}}{(2n)!}', '(-1)**n*pi**(2*n)/factorial(2*n)', '-1', formula=False)
SO(g, 2, 1, r'\frac{n}{n!}', 'n/factorial(n)', 'E', formula=False)
SO(g, 3, 0, r'\frac{(-1)^{n}}{(2n+1)!} \left( \frac{\pi}{2} \right)^{2n+1}', '(-1)**n*(pi/2)**(2*n+1)/factorial(2*n+1)', '1', formula=False)
SO(g, 3, 0, r'\frac{1}{(2n)!}', '1/factorial(2*n)', '(E+1/E)/2', r'\frac{e^{2} + 1}{2e}', formula=False)
SO(g, 3, 1, r'\frac{n}{2^{n}}', 'n/2**n', '2')
SO(g, 3, 0, r'\frac{n+1}{3^{n}}', '(n+1)/3**n', '9/4')
