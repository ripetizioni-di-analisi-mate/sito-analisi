# Eserciziario: Analisi 1 · Calcolo differenziale e Taylor.
# Ogni esercizio ha il testo in LaTeX e il risultato dichiarato; verifica.py ricalcola tutto da zero.
from attrezzi import *
from attrezzi import _sp, _x

MATERIA, ARGOMENTO = 'analisi-1', 'derivate'
PARAGRAFI = nuova_banca()

DERIVA = 'Calcolare la derivata delle seguenti funzioni.'
LIMITI = 'Calcolare i seguenti limiti.'

# ───────────────────────── 1. Derivate delle funzioni elementari
p = par('derivate-elementari', 'Derivate delle funzioni elementari', ['derivate-elementari', 'regole-di-derivazione'])
g = gruppo(p, DERIVA)
D(g, 1, r'x^{5}', r'5x^{4}', 'x**5')
D(g, 1, r'3x^{4} - 2x^{2} + 7', r'12x^{3} - 4x', '3*x**4-2*x**2+7')
D(g, 1, r'\sqrt{x} + \frac{1}{x}', r'\frac{1}{2\sqrt{x}} - \frac{1}{x^{2}}', 'sqrt(x)+1/x')
D(g, 1, r'2\sin x - 3\cos x', r'2\cos x + 3\sin x', '2*sin(x)-3*cos(x)', d='2*cos(x)+3*sin(x)')
D(g, 1, r'e^{x} + \ln x', r'e^{x} + \frac{1}{x}', 'exp(x)+log(x)')
D(g, 1, r'\frac{x^{3}}{3} - \frac{x^{2}}{2} + x', r'x^{2} - x + 1', 'x**3/3-x**2/2+x')
D(g, 2, r'\sqrt[3]{x}', r'\frac{1}{3\sqrt[3]{x^{2}}}', 'cbrt(x)', d='1/(3*cbrt(x**2))')
D(g, 2, r'\frac{1}{x^{3}}', r'-\frac{3}{x^{4}}', '1/x**3')
D(g, 2, r'x\sqrt{x}', r'\frac{3}{2}\sqrt{x}', 'x*sqrt(x)')
D(g, 2, r'3^{x} - x^{3}', r'3^{x} \ln 3 - 3x^{2}', '3**x-x**3', d='3**x*log(3)-3*x**2')
D(g, 2, r'\tan x + \arctan x', r'\frac{1}{\cos^{2} x} + \frac{1}{1 + x^{2}}', 'tan(x)+atan(x)', d='1/cos(x)**2+1/(1+x**2)')
D(g, 2, r'\frac{5}{\sqrt{x}}', r'-\frac{5}{2x\sqrt{x}}', '5/sqrt(x)')
D(g, 3, r'\left( \sqrt{x} + 1 \right)^{2}', r'1 + \frac{1}{\sqrt{x}}', '(sqrt(x)+1)**2')
D(g, 3, r'\arcsin x + \arccos x', r'0', 'asin(x)+acos(x)', d='0')
D(g, 3, r'\frac{x^{3} - 2x}{x^{2}}', r'1 + \frac{2}{x^{2}}', '(x**3-2*x)/x**2')
D(g, 3, r'\ln\left( x^{3} \right)', r'\frac{3}{x}', 'log(x**3)')

# ───────────────────────── 2. Derivata di un prodotto
p = par('prodotto', 'Derivata di un prodotto', ['regole-di-derivazione', 'derivate-elementari'])
g = gruppo(p, DERIVA)
D(g, 1, r'x \sin x', r'\sin x + x \cos x', 'x*sin(x)', d='sin(x)+x*cos(x)')
D(g, 1, r'x^{2} e^{x}', r'x(x + 2) e^{x}', 'x**2*exp(x)', d='x*(x+2)*exp(x)')
D(g, 1, r'x \ln x', r'\ln x + 1', 'x*log(x)', d='log(x)+1')
D(g, 1, r'e^{x} \cos x', r'e^{x} \left( \cos x - \sin x \right)', 'exp(x)*cos(x)', d='exp(x)*(cos(x)-sin(x))')
D(g, 1, r'(x + 1)\left( x^{2} - 3 \right)', r'3x^{2} + 2x - 3', '(x+1)*(x**2-3)')
D(g, 2, r'x^{3} \ln x', r'x^{2} \left( 3 \ln x + 1 \right)', 'x**3*log(x)', d='x**2*(3*log(x)+1)')
D(g, 2, r'\sqrt{x} \, e^{x}', r'e^{x} \left( \sqrt{x} + \frac{1}{2\sqrt{x}} \right)', 'sqrt(x)*exp(x)', d='exp(x)*(sqrt(x)+1/(2*sqrt(x)))')
D(g, 2, r'\sin x \cos x', r'\cos^{2} x - \sin^{2} x', 'sin(x)*cos(x)', d='cos(x)**2-sin(x)**2')
D(g, 2, r'x \arctan x', r'\arctan x + \frac{x}{1 + x^{2}}', 'x*atan(x)', d='atan(x)+x/(1+x**2)')
D(g, 2, r'\left( x^{2} - 2x + 2 \right) e^{x}', r'x^{2} e^{x}', '(x**2-2*x+2)*exp(x)', d='x**2*exp(x)')
D(g, 2, r'x \cdot 2^{x}', r'2^{x} \left( 1 + x \ln 2 \right)', 'x*2**x', d='2**x*(1+x*log(2))')
D(g, 3, r'x \, e^{x} \sin x', r'e^{x} \left( \sin x + x \sin x + x \cos x \right)', 'x*exp(x)*sin(x)', d='exp(x)*(sin(x)+x*sin(x)+x*cos(x))')
D(g, 3, r'\ln x \, \sin x', r'\frac{\sin x}{x} + \ln x \cos x', 'log(x)*sin(x)', d='sin(x)/x+log(x)*cos(x)')
D(g, 3, r'x^{2} \ln x - \frac{x^{2}}{2}', r'2x \ln x', 'x**2*log(x)-x**2/2', d='2*x*log(x)')
D(g, 3, r'e^{x} \left( \sin x - \cos x \right)', r'2 e^{x} \sin x', 'exp(x)*(sin(x)-cos(x))', d='2*exp(x)*sin(x)')
D(g, 3, r'x \left( \ln x - 1 \right)', r'\ln x', 'x*(log(x)-1)', d='log(x)')

# ───────────────────────── 3. Derivata di un quoziente
p = par('quoziente', 'Derivata di un quoziente', ['regole-di-derivazione', 'derivate-elementari'])
g = gruppo(p, DERIVA)
D(g, 1, r'\frac{1}{x^{2} + 1}', r'-\frac{2x}{\left( x^{2} + 1 \right)^{2}}', '1/(x**2+1)')
D(g, 1, r'\frac{x}{x + 1}', r'\frac{1}{(x + 1)^{2}}', 'x/(x+1)')
D(g, 1, r'\frac{2x - 1}{x + 3}', r'\frac{7}{(x + 3)^{2}}', '(2*x-1)/(x+3)')
D(g, 1, r'\frac{\sin x}{x}', r'\frac{x \cos x - \sin x}{x^{2}}', 'sin(x)/x', d='(x*cos(x)-sin(x))/x**2')
D(g, 1, r'\frac{e^{x}}{x}', r'\frac{e^{x} (x - 1)}{x^{2}}', 'exp(x)/x', d='exp(x)*(x-1)/x**2')
D(g, 2, r'\frac{x^{2} - 1}{x^{2} + 1}', r'\frac{4x}{\left( x^{2} + 1 \right)^{2}}', '(x**2-1)/(x**2+1)')
D(g, 2, r'\frac{\ln x}{x}', r'\frac{1 - \ln x}{x^{2}}', 'log(x)/x', d='(1-log(x))/x**2')
D(g, 2, r'\frac{x^{2}}{x - 2}', r'\frac{x(x - 4)}{(x - 2)^{2}}', 'x**2/(x-2)', d='x*(x-4)/(x-2)**2')
D(g, 2, r'\frac{e^{x}}{e^{x} + 1}', r'\frac{e^{x}}{\left( e^{x} + 1 \right)^{2}}', 'exp(x)/(exp(x)+1)', d='exp(x)/(exp(x)+1)**2')
D(g, 2, r'\frac{\cos x}{1 + \sin x}', r'-\frac{1}{1 + \sin x}', 'cos(x)/(1+sin(x))', d='-1/(1+sin(x))')
D(g, 2, r'\frac{\sqrt{x}}{x + 1}', r'\frac{1 - x}{2\sqrt{x} \, (x + 1)^{2}}', 'sqrt(x)/(x+1)', d='(1-x)/(2*sqrt(x)*(x+1)**2)')
D(g, 3, r'\frac{x^{2} + x + 1}{x^{2} - x + 1}', r'\frac{2\left( 1 - x^{2} \right)}{\left( x^{2} - x + 1 \right)^{2}}', '(x**2+x+1)/(x**2-x+1)')
D(g, 3, r'\frac{\ln x}{1 + \ln x}', r'\frac{1}{x \left( 1 + \ln x \right)^{2}}', 'log(x)/(1+log(x))', d='1/(x*(1+log(x))**2)')
D(g, 3, r'\frac{\sin x - \cos x}{\sin x + \cos x}', r'\frac{2}{\left( \sin x + \cos x \right)^{2}}', '(sin(x)-cos(x))/(sin(x)+cos(x))', d='2/(sin(x)+cos(x))**2')
D(g, 3, r'\frac{x \, e^{x}}{x + 1}', r'\frac{e^{x} \left( x^{2} + x + 1 \right)}{(x + 1)^{2}}', 'x*exp(x)/(x+1)', d='exp(x)*(x**2+x+1)/(x+1)**2')
D(g, 3, r'\frac{1 - \cos x}{\sin x}', r'\frac{1}{1 + \cos x}', '(1-cos(x))/sin(x)', d='1/(1+cos(x))')

# ───────────────────────── 4. Derivata della funzione composta
p = par('composta', 'Derivata della funzione composta', ['derivata-della-composta', 'derivate-elementari'], scheda=2)
g = gruppo(p, DERIVA)
D(g, 1, r'\sin 3x', r'3 \cos 3x', 'sin(3*x)', d='3*cos(3*x)')
D(g, 1, r'e^{2x}', r'2 e^{2x}', 'exp(2*x)', d='2*exp(2*x)')
D(g, 1, r'(2x + 1)^{5}', r'10 (2x + 1)^{4}', '(2*x+1)**5')
D(g, 1, r'\ln(3x + 1)', r'\frac{3}{3x + 1}', 'log(3*x+1)')
D(g, 1, r'\cos\left( x^{2} \right)', r'-2x \sin\left( x^{2} \right)', 'cos(x**2)', d='-2*x*sin(x**2)')
D(g, 1, r'\sqrt{x^{2} + 1}', r'\frac{x}{\sqrt{x^{2} + 1}}', 'sqrt(x**2+1)')
D(g, 2, r'e^{-x^{2}}', r'-2x \, e^{-x^{2}}', 'exp(-x**2)', d='-2*x*exp(-x**2)')
D(g, 2, r'\ln\left( x^{2} + x + 1 \right)', r'\frac{2x + 1}{x^{2} + x + 1}', 'log(x**2+x+1)')
D(g, 2, r'\sin^{2} x', r'2 \sin x \cos x', 'sin(x)**2', d='2*sin(x)*cos(x)')
D(g, 2, r'\left( x^{3} - 2x \right)^{4}', r'4 \left( 3x^{2} - 2 \right) \left( x^{3} - 2x \right)^{3}', '(x**3-2*x)**4', d='4*(3*x**2-2)*(x**3-2*x)**3')
D(g, 2, r'\arctan 2x', r'\frac{2}{1 + 4x^{2}}', 'atan(2*x)', d='2/(1+4*x**2)')
D(g, 2, r'\ln(\cos x)', r'-\tan x', 'log(cos(x))', d='-tan(x)')
D(g, 2, r'e^{\sin x}', r'\cos x \, e^{\sin x}', 'exp(sin(x))', d='cos(x)*exp(sin(x))')
D(g, 2, r'\tan\left( x^{2} \right)', r'\frac{2x}{\cos^{2}\left( x^{2} \right)}', 'tan(x**2)', d='2*x/cos(x**2)**2')
D(g, 2, r'\sqrt{\ln x}', r'\frac{1}{2x\sqrt{\ln x}}', 'sqrt(log(x))', d='1/(2*x*sqrt(log(x)))')
D(g, 3, r'\ln(\ln x)', r'\frac{1}{x \ln x}', 'log(log(x))', d='1/(x*log(x))')
D(g, 3, r'\sin\left( e^{2x} \right)', r'2 e^{2x} \cos\left( e^{2x} \right)', 'sin(exp(2*x))', d='2*exp(2*x)*cos(exp(2*x))')
D(g, 3, r'e^{\sqrt{x}}', r'\frac{e^{\sqrt{x}}}{2\sqrt{x}}', 'exp(sqrt(x))', d='exp(sqrt(x))/(2*sqrt(x))')
D(g, 3, r'\cos^{3} 2x', r'-6 \cos^{2} 2x \, \sin 2x', 'cos(2*x)**3', d='-6*cos(2*x)**2*sin(2*x)')
D(g, 3, r'\ln\left( x + \sqrt{x^{2} + 1} \right)', r'\frac{1}{\sqrt{x^{2} + 1}}', 'log(x+sqrt(x**2+1))')
D(g, 3, r'\arctan \frac{1}{x}', r'-\frac{1}{1 + x^{2}}', 'atan(1/x)', d='-1/(1+x**2)')
D(g, 3, r'\arcsin \frac{x}{2}', r'\frac{1}{\sqrt{4 - x^{2}}}', 'asin(x/2)', d='1/sqrt(4-x**2)')

# ───────────────────────── 5. Derivate con più regole
p = par('piu-regole', 'Derivate con più regole', ['regole-di-derivazione', 'derivata-della-composta'])
g = gruppo(p, DERIVA)
D(g, 2, r'x^{2} e^{-x}', r'x(2 - x) e^{-x}', 'x**2*exp(-x)', d='x*(2-x)*exp(-x)')
D(g, 2, r'x\sqrt{1 + x^{2}}', r'\frac{1 + 2x^{2}}{\sqrt{1 + x^{2}}}', 'x*sqrt(1+x**2)')
D(g, 2, r'e^{x} \sin 2x', r'e^{x} \left( \sin 2x + 2 \cos 2x \right)', 'exp(x)*sin(2*x)', d='exp(x)*(sin(2*x)+2*cos(2*x))')
D(g, 2, r'x^{2} \ln(2x)', r'x \left( 2 \ln(2x) + 1 \right)', 'x**2*log(2*x)', d='x*(2*log(2*x)+1)')
D(g, 2, r'\left( \frac{x}{x + 1} \right)^{3}', r'\frac{3x^{2}}{(x + 1)^{4}}', '(x/(x+1))**3')
D(g, 2, r'x \sin \frac{1}{x}', r'\sin \frac{1}{x} - \frac{1}{x} \cos \frac{1}{x}', 'x*sin(1/x)', d='sin(1/x)-cos(1/x)/x')
D(g, 2, r'\ln \frac{1 + x}{1 - x}', r'\frac{2}{1 - x^{2}}', 'log((1+x)/(1-x))', d='2/(1-x**2)')
D(g, 2, r'\frac{e^{2x}}{x^{2} + 1}', r'\frac{2 e^{2x} \left( x^{2} - x + 1 \right)}{\left( x^{2} + 1 \right)^{2}}', 'exp(2*x)/(x**2+1)', d='2*exp(2*x)*(x**2-x+1)/(x**2+1)**2')
D(g, 3, r'x^{x}', r'x^{x} \left( \ln x + 1 \right)', 'x**x', d='x**x*(log(x)+1)')
D(g, 3, r'x^{\sin x}', r'x^{\sin x} \left( \cos x \ln x + \frac{\sin x}{x} \right)', 'x**sin(x)', d='x**sin(x)*(cos(x)*log(x)+sin(x)/x)')
D(g, 3, r'\left( 1 + x^{2} \right)^{x}', r'\left( 1 + x^{2} \right)^{x} \left[ \ln\left( 1 + x^{2} \right) + \frac{2x^{2}}{1 + x^{2}} \right]', '(1+x**2)**x', d='(1+x**2)**x*(log(1+x**2)+2*x**2/(1+x**2))')
D(g, 3, r'x^{\frac{1}{x}}', r'x^{\frac{1}{x}} \cdot \frac{1 - \ln x}{x^{2}}', 'x**(1/x)', d='x**(1/x)*(1-log(x))/x**2')
D(g, 3, r'x \arcsin x + \sqrt{1 - x^{2}}', r'\arcsin x', 'x*asin(x)+sqrt(1-x**2)', d='asin(x)')
D(g, 3, r'e^{-x} \left( x^{2} + 2x + 2 \right)', r'-x^{2} e^{-x}', 'exp(-x)*(x**2+2*x+2)', d='-x**2*exp(-x)')
D(g, 3, r'\left( x^{2} + 1 \right) \arctan x - x', r'2x \arctan x', '(x**2+1)*atan(x)-x', d='2*x*atan(x)')
D(g, 3, r'\sin x \, e^{\cos x}', r'e^{\cos x} \left( \cos x - \sin^{2} x \right)', 'sin(x)*exp(cos(x))', d='exp(cos(x))*(cos(x)-sin(x)**2)')

# ───────────────────────── 6. Derivata in un punto e retta tangente
def der_punto(f, x0, v):
    def prova():
        return _sp.simplify(_sp.diff(sy(f), _x).subs(_x, sy(x0)) - sy(v)) == 0
    return prova
def tangente(f, x0, m, q):
    def prova():
        ff = sy(f); a = sy(x0)
        return _sp.simplify(_sp.diff(ff, _x).subs(_x, a) - sy(m)) == 0 and _sp.simplify(ff.subs(_x, a) - sy(m) * a - sy(q)) == 0
    return prova
def tang_orizz(f, punti):
    def prova():
        sol = _sp.solveset(_sp.diff(sy(f), _x), _x, _sp.S.Reals)
        return sol == _sp.FiniteSet(*[sy(v) for v in punti])
    return prova
def tang_parallela(f, m, x0, dominio=_sp.S.Reals):
    def prova():
        sol = _sp.solveset(_sp.Eq(_sp.diff(sy(f), _x), sy(m)), _x, dominio)
        return sol == _sp.FiniteSet(sy(x0))
    return prova

p = par('tangente', 'Derivata in un punto e retta tangente', ['derivata', 'retta-tangente'], scheda=3)
g = gruppo(p, r"Calcolare la derivata della funzione nel punto $x_0$ indicato.")
def dp(g, liv, ftex, f, x0tex, x0, vtex, v):
    E(g, liv, r'$$f(x) = %s, \qquad x_0 = %s$$' % (ftex, x0tex), r"f'(x_0) = %s" % vtex, der_punto(f, x0, v), [num("$f'(x_0)$", vtex)], veri=[v])
dp(g, 1, r'x^{3} - 2x', 'x**3-2*x', '2', '2', '10', '10')
dp(g, 1, r'\sqrt{x}', 'sqrt(x)', '4', '4', r'\frac{1}{4}', '1/4')
dp(g, 1, r'e^{2x}', 'exp(2*x)', '0', '0', '2', '2')
dp(g, 1, r'\ln\left( x^{2} + 1 \right)', 'log(x**2+1)', '1', '1', '1', '1')
dp(g, 2, r'x \sin x', 'x*sin(x)', r'\pi', 'pi', r'-\pi', '-pi')
dp(g, 2, r'\frac{x - 1}{x + 1}', '(x-1)/(x+1)', '1', '1', r'\frac{1}{2}', '1/2')
dp(g, 2, r'\arctan\left( x^{2} \right)', 'atan(x**2)', '1', '1', '1', '1')
dp(g, 3, r'x^{x}', 'x**x', '1', '1', '1', '1')

g = gruppo(p, r"Scrivere l'equazione della retta tangente al grafico della funzione nel punto di ascissa $x_0$.")
def tg(g, liv, ftex, f, x0tex, x0, m, q, eqtex):
    E(g, liv, r'$$f(x) = %s, \qquad x_0 = %s$$' % (ftex, x0tex), eqtex, tangente(f, x0, m, q), [eq('Retta tangente', eqtex)])
tg(g, 1, r'x^{2}', 'x**2', '3', '3', '6', '-9', r'y = 6x - 9')
tg(g, 1, r'e^{x}', 'exp(x)', '0', '0', '1', '1', r'y = x + 1')
tg(g, 1, r'\sin x', 'sin(x)', '0', '0', '1', '0', r'y = x')
tg(g, 2, r'\frac{1}{x}', '1/x', '2', '2', '-1/4', '1', r'y = -\frac{1}{4}x + 1')
tg(g, 2, r'\sqrt{x}', 'sqrt(x)', '1', '1', '1/2', '1/2', r'y = \frac{1}{2}x + \frac{1}{2}')
tg(g, 2, r'x^{3} - 3x^{2} + 2', 'x**3-3*x**2+2', '1', '1', '-3', '3', r'y = -3x + 3')
tg(g, 3, r'\ln x', 'log(x)', 'e', 'E', '1/E', '0', r'y = \frac{x}{e}')
tg(g, 3, r'e^{-x^{2}}', 'exp(-x**2)', '1', '1', '-2/E', '3/E', r'y = -\frac{2}{e}x + \frac{3}{e}')

g = gruppo(p, 'Determinare le ascisse dei punti del grafico in cui la retta tangente è orizzontale.')
E(g, 2, r'$$f(x) = x^{3} - 12x$$', r'x = -2, \qquad x = 2', tang_orizz('x**3-12*x', ['-2', '2']), [val('Ascisse', ['-2', '2'])], veri=[['-2', '2']])
E(g, 2, r'$$f(x) = x + \frac{1}{x}$$', r'x = -1, \qquad x = 1', tang_orizz('x+1/x', ['-1', '1']), [val('Ascisse', ['-1', '1'])])
E(g, 3, r'$$f(x) = x^{2} e^{x}$$', r'x = -2, \qquad x = 0', tang_orizz('x**2*exp(x)', ['-2', '0']), [val('Ascisse', ['-2', '0'])])

g = gruppo(p, "Determinare l'ascissa del punto del grafico in cui la retta tangente è parallela alla retta assegnata.")
E(g, 2, r'$$f(x) = x^{2}, \qquad y = 4x + 1$$', r'x = 2', tang_parallela('x**2', '4', '2'), [num('Ascissa', '2')], veri=['2'])
E(g, 2, r'$$f(x) = \sqrt{x}, \qquad y = \frac{1}{4}x$$', r'x = 4', tang_parallela('sqrt(x)', '1/4', '4', _sp.Interval.open(0, _sp.oo)), [num('Ascissa', '4')], veri=['4'])
E(g, 3, r'$$f(x) = \ln x, \qquad y = 2x - 3$$', r'x = \frac{1}{2}', tang_parallela('log(x)', '2', '1/2', _sp.Interval.open(0, _sp.oo)), [num('Ascissa', r'\frac{1}{2}')], veri=['1/2'])

# ───────────────────────── 7. Derivabilità e punti di non derivabilità
TIPI = ['un punto angoloso', 'una cuspide', 'un flesso a tangente verticale']
def natura(f, x0, attesa):
    """Classifica dal limite destro e sinistro del rapporto incrementale."""
    def prova():
        radice = lambda t: _sp.sign(t) * _sp.Abs(t) ** _sp.Rational(1, 3)   # radice cubica reale anche per argomenti negativi
        ff = sy(f, cbrt=radice); a = sy(x0); h = _sp.symbols('h', positive=True)
        dx = _sp.limit((ff.subs(_x, a + h) - ff.subs(_x, a)) / h, h, 0, '+')
        sx = _sp.limit((ff.subs(_x, a - h) - ff.subs(_x, a)) / (-h), h, 0, '+')
        inf = lambda v: v in (_sp.oo, -_sp.oo)
        if inf(dx) and inf(sx): r = TIPI[2] if dx == sx else TIPI[1]
        elif dx != sx and not (inf(dx) and inf(sx)) and dx.is_real and sx.is_real or (inf(dx) != inf(sx)): r = TIPI[0]
        else: r = 'derivabile'
        return r == attesa
    return prova
def cl(g, liv, ftex, f, x0tex, x0, attesa, nota):
    E(g, liv, r'$$f(x) = %s, \qquad x_0 = %s$$' % (ftex, x0tex), nota, natura(f, x0, attesa), [scelta('Il punto $x_0$ è', TIPI, attesa)])

p = par('derivabilita', 'Derivabilità e punti di non derivabilità', ['derivate-laterali', 'punti-di-non-derivabilita', 'derivabile-implica-continua'], scheda=4)
g = gruppo(p, r'La funzione è continua ma non derivabile nel punto $x_0$. Classificare il punto.')
cl(g, 1, r'|x - 2|', 'Abs(x-2)', '2', '2', TIPI[0], r"\text{punto angoloso: } f'_{-}(2) = -1, \ f'_{+}(2) = 1")
cl(g, 1, r'\sqrt[3]{x}', 'cbrt(x)', '0', '0', TIPI[2], r'\text{flesso a tangente verticale: il rapporto incrementale tende a } +\infty \text{ da entrambi i lati}')
cl(g, 1, r'\sqrt[3]{x^{2}}', 'cbrt(x**2)', '0', '0', TIPI[1], r'\text{cuspide: il rapporto incrementale tende a } +\infty \text{ da destra e a } -\infty \text{ da sinistra}')
cl(g, 2, r'\sqrt{|x|}', 'sqrt(Abs(x))', '0', '0', TIPI[1], r'\text{cuspide: il rapporto incrementale tende a } +\infty \text{ da destra e a } -\infty \text{ da sinistra}')
cl(g, 2, r'\left| x^{3} - x \right|', 'Abs(x**3-x)', '0', '0', TIPI[0], r"\text{punto angoloso: } f'_{-}(0) = -1, \ f'_{+}(0) = 1")
cl(g, 2, r'|\sin x|', 'Abs(sin(x))', '0', '0', TIPI[0], r"\text{punto angoloso: } f'_{-}(0) = -1, \ f'_{+}(0) = 1")
cl(g, 2, r'\sqrt[3]{x - 1} + x', 'cbrt(x-1)+x', '1', '1', TIPI[2], r'\text{flesso a tangente verticale: il rapporto incrementale tende a } +\infty \text{ da entrambi i lati}')
cl(g, 2, r'\sqrt[3]{(x - 2)^{2}} + 1', 'cbrt((x-2)**2)+1', '2', '2', TIPI[1], r'\text{cuspide: il rapporto incrementale tende a } +\infty \text{ da destra e a } -\infty \text{ da sinistra}')
cl(g, 2, r'|\ln x|', 'Abs(log(x))', '1', '1', TIPI[0], r"\text{punto angoloso: } f'_{-}(1) = -1, \ f'_{+}(1) = 1")
cl(g, 2, r'e^{|x|}', 'exp(Abs(x))', '0', '0', TIPI[0], r"\text{punto angoloso: } f'_{-}(0) = -1, \ f'_{+}(0) = 1")
cl(g, 3, r'\sqrt{1 - \cos x}', 'sqrt(1-cos(x))', '0', '0', TIPI[0], r"\text{punto angoloso: } f'_{-}(0) = -\frac{\sqrt{2}}{2}, \ f'_{+}(0) = \frac{\sqrt{2}}{2}")

SI_NO_D = ['è derivabile', 'non è derivabile']
def derivabile_in_zero(f, attesa):
    def prova():
        h = _sp.symbols('h', real=True)
        r = sy(f).subs(_x, h) / h   # f(0) = 0 in tutti gli esercizi del gruppo
        dx, sx = _sp.limit(r, h, 0, '+'), _sp.limit(r, h, 0, '-')
        ok = dx == sx and dx.is_finite and not isinstance(dx, _sp.AccumBounds)
        return bool(ok) == attesa
    return prova
g = gruppo(p, r'Stabilire se la funzione è derivabile in $x_0 = 0$.')
E(g, 2, r'$$f(x) = x \, |x|$$', r"\text{È derivabile: } f'(0) = 0", derivabile_in_zero('x*Abs(x)', True), [scelta('In $x_0 = 0$ la funzione', SI_NO_D, SI_NO_D[0])])
E(g, 3, r'$$f(x) = |x| \sin x$$', r"\text{È derivabile: } f'(0) = 0", derivabile_in_zero('Abs(x)*sin(x)', True), [scelta('In $x_0 = 0$ la funzione', SI_NO_D, SI_NO_D[0])])
E(g, 3, r'$$f(x) = \begin{cases} x \sin \dfrac{1}{x} & \text{se } x \neq 0 \\[8pt] 0 & \text{se } x = 0 \end{cases}$$', r'\text{Non è derivabile: il rapporto incrementale } \sin \frac{1}{h} \text{ non ha limite per } h \to 0', derivabile_in_zero('x*sin(1/x)', False), [scelta('In $x_0 = 0$ la funzione', SI_NO_D, SI_NO_D[1])])
E(g, 3, r'$$f(x) = \begin{cases} x^{2} \sin \dfrac{1}{x} & \text{se } x \neq 0 \\[8pt] 0 & \text{se } x = 0 \end{cases}$$', r"\text{È derivabile: } f'(0) = 0", derivabile_in_zero('x**2*sin(1/x)', True), [scelta('In $x_0 = 0$ la funzione', SI_NO_D, SI_NO_D[0])])

def raccordo(sx, dx, x0, a, b):
    """f = sx a sinistra di x0 e dx a destra: continuità e derivabilità in x0 danno a e b."""
    def prova():
        A, Bb = _sp.symbols('a b')
        s, d = sy(sx, a=A, b=Bb), sy(dx, a=A, b=Bb)
        p0 = sy(x0)
        sol = _sp.solve([_sp.Eq(s.subs(_x, p0), d.subs(_x, p0)), _sp.Eq(_sp.diff(s, _x).subs(_x, p0), _sp.diff(d, _x).subs(_x, p0))], [A, Bb], dict=True)
        return len(sol) == 1 and _sp.simplify(sol[0][A] - sy(a)) == 0 and _sp.simplify(sol[0][Bb] - sy(b)) == 0
    return prova
def caso(a, ca, b, cb):
    return r'$$f(x) = \begin{cases} %s & \text{se } %s \\[8pt] %s & \text{se } %s \end{cases}$$' % (a, ca, b, cb)
g = gruppo(p, r'Determinare i valori dei parametri reali $a$ e $b$ per cui la funzione è derivabile in $\mathbb{R}$.')
E(g, 2, caso(r'e^{x}', r'x \leq 0', r'ax + b', r'x > 0'), r'a = 1, \qquad b = 1', raccordo('exp(x)', 'a*x+b', '0', '1', '1'), [num('$a$', '1'), num('$b$', '1')], veri=['1', '1'])
E(g, 2, caso(r'x^{3}', r'x \leq 1', r'ax^{2} + b', r'x > 1'), r'a = \frac{3}{2}, \qquad b = -\frac{1}{2}', raccordo('x**3', 'a*x**2+b', '1', '3/2', '-1/2'), [num('$a$', r'\frac{3}{2}'), num('$b$', r'-\frac{1}{2}')], veri=['3/2', '-1/2'])
E(g, 2, caso(r'ax + b', r'x < 1', r'\ln x', r'x \geq 1'), r'a = 1, \qquad b = -1', raccordo('a*x+b', 'log(x)', '1', '1', '-1'), [num('$a$', '1'), num('$b$', '-1')], veri=['1', '-1'])
E(g, 3, caso(r'x^{2} + b', r'x < 1', r'a\sqrt{x}', r'x \geq 1'), r'a = 4, \qquad b = 3', raccordo('x**2+b', 'a*sqrt(x)', '1', '4', '3'), [num('$a$', '4'), num('$b$', '3')], veri=['4', '3'])
E(g, 3, caso(r'a \, e^{x} + b', r'x < 0', r'\cos x + 2x', r'x \geq 0'), r'a = 2, \qquad b = -1', raccordo('a*exp(x)+b', 'cos(x)+2*x', '0', '2', '-1'), [num('$a$', '2'), num('$b$', '-1')], veri=['2', '-1'])

# ───────────────────────── 8. Derivate successive
p = par('derivate-successive', 'Derivate successive', ['derivate-successive', 'regole-di-derivazione'])
g = gruppo(p, 'Calcolare la derivata seconda delle seguenti funzioni.')
def D2(g, liv, f_tex, d_tex, f, d=None): D(g, liv, f_tex, d_tex, f, d=d, ordine=2, nome="f''")
D2(g, 1, r'x^{4} - 3x^{2}', r'12x^{2} - 6', 'x**4-3*x**2')
D2(g, 1, r'\sin 2x', r'-4 \sin 2x', 'sin(2*x)', d='-4*sin(2*x)')
D2(g, 1, r'e^{3x}', r'9 e^{3x}', 'exp(3*x)', d='9*exp(3*x)')
D2(g, 1, r'\ln x', r'-\frac{1}{x^{2}}', 'log(x)')
D2(g, 2, r'x \, e^{x}', r'(x + 2) e^{x}', 'x*exp(x)', d='(x+2)*exp(x)')
D2(g, 2, r'e^{-x^{2}}', r'\left( 4x^{2} - 2 \right) e^{-x^{2}}', 'exp(-x**2)', d='(4*x**2-2)*exp(-x**2)')
D2(g, 2, r'x^{2} \ln x', r'2 \ln x + 3', 'x**2*log(x)', d='2*log(x)+3')
D2(g, 2, r'\arctan x', r'-\frac{2x}{\left( 1 + x^{2} \right)^{2}}', 'atan(x)')
D2(g, 3, r'\ln\left( 1 + x^{2} \right)', r'\frac{2\left( 1 - x^{2} \right)}{\left( 1 + x^{2} \right)^{2}}', 'log(1+x**2)')
D2(g, 3, r'\frac{x}{x^{2} + 1}', r'\frac{2x\left( x^{2} - 3 \right)}{\left( x^{2} + 1 \right)^{3}}', 'x/(x**2+1)', d='2*x*(x**2-3)/(x**2+1)**3')

def der_n(f, n, x0, v):
    def prova():
        return _sp.simplify(_sp.diff(sy(f), _x, n).subs(_x, sy(x0)) - sy(v)) == 0
    return prova
g = gruppo(p, 'Calcolare il valore della derivata indicata.')
def dn(g, liv, ftex, f, n, simbolo, x0, vtex, v):
    E(g, liv, r'$$f(x) = %s, \qquad %s$$' % (ftex, simbolo), r'%s = %s' % (simbolo, vtex), der_n(f, n, x0, v), [num('$%s$' % simbolo, vtex)], veri=[v])
dn(g, 1, r'x^{5}', 'x**5', 3, r"f'''(1)", '1', '60', '60')
dn(g, 2, r'\sin x', 'sin(x)', 7, r'f^{(7)}(0)', '0', '-1', '-1')
dn(g, 2, r'e^{2x}', 'exp(2*x)', 5, r'f^{(5)}(0)', '0', '32', '32')
dn(g, 2, r'\ln(1 + x)', 'log(1+x)', 3, r"f'''(0)", '0', '2', '2')
dn(g, 3, r'\frac{1}{1 - x}', '1/(1-x)', 4, r'f^{(4)}(0)', '0', '24', '24')
dn(g, 3, r'x \, e^{x}', 'x*exp(x)', 10, r'f^{(10)}(0)', '0', '10', '10')
dn(g, 3, r'x^{2} \sin x', 'x**2*sin(x)', 3, r"f'''(0)", '0', '6', '6')

# ───────────────────────── 9. Monotonia ed estremi locali
def crescente(f, insieme, dominio=_sp.S.Reals):
    def prova():
        sol = _sp.solveset(_sp.diff(sy(f), _x) > 0, _x, dominio)
        return sol == insieme
    return prova
Ia = _sp.Interval.open; oo = _sp.oo; U = _sp.Union
POS = Ia(0, oo)
p = par('monotonia-estremi', 'Monotonia ed estremi locali', ['monotonia-e-derivata', 'teorema-di-fermat', 'estremi-locali'], scheda=5)
g = gruppo(p, 'Determinare gli intervalli in cui la funzione è strettamente crescente.')
def cr(g, liv, ftex, f, ris_tex, ins_tex, insieme, dominio=_sp.S.Reals):
    E(g, liv, r'$$f(x) = %s$$' % ftex, ris_tex, crescente(f, insieme, dominio), [intv('Intervalli in cui $f$ è crescente', ins_tex)])
cr(g, 1, r'x^{2} - 4x', 'x**2-4*x', r'x > 2', r'(2, +\infty)', Ia(2, oo))
cr(g, 1, r'2x^{3} - 3x^{2}', '2*x**3-3*x**2', r'x < 0 \ \text{ oppure } \ x > 1', r'(-\infty, 0) \cup (1, +\infty)', U(Ia(-oo, 0), Ia(1, oo)))
cr(g, 1, r'e^{x} - x', 'exp(x)-x', r'x > 0', r'(0, +\infty)', Ia(0, oo))
cr(g, 2, r'\ln x - x', 'log(x)-x', r'0 < x < 1', r'(0, 1)', Ia(0, 1), POS)
cr(g, 2, r'\frac{x}{x^{2} + 1}', 'x/(x**2+1)', r'-1 < x < 1', r'(-1, 1)', Ia(-1, 1))
cr(g, 2, r'x \ln x', 'x*log(x)', r'x > \frac{1}{e}', r'\left( \frac{1}{e}, +\infty \right)', Ia(1/_sp.E, oo), POS)
cr(g, 2, r'x + \frac{1}{x}', 'x+1/x', r'x < -1 \ \text{ oppure } \ x > 1', r'(-\infty, -1) \cup (1, +\infty)', U(Ia(-oo, -1), Ia(1, oo)))
cr(g, 2, r'x^{4} - 2x^{2}', 'x**4-2*x**2', r'-1 < x < 0 \ \text{ oppure } \ x > 1', r'(-1, 0) \cup (1, +\infty)', U(Ia(-1, 0), Ia(1, oo)))
cr(g, 3, r'\frac{e^{x}}{x}', 'exp(x)/x', r'x > 1', r'(1, +\infty)', Ia(1, oo))
cr(g, 3, r'x - 2\arctan x', 'x-2*atan(x)', r'x < -1 \ \text{ oppure } \ x > 1', r'(-\infty, -1) \cup (1, +\infty)', U(Ia(-oo, -1), Ia(1, oo)))
cr(g, 3, r'\frac{\ln x}{x}', 'log(x)/x', r'0 < x < e', r'(0, e)', Ia(0, _sp.E), POS)

def estremi_locali(f, massimi, minimi, dominio=_sp.S.Reals):
    """Punti stazionari classificati con il segno della derivata a sinistra e a destra."""
    def prova():
        ff = sy(f); d = _sp.diff(ff, _x)
        staz = _sp.solveset(d, _x, dominio)
        if not isinstance(staz, _sp.FiniteSet): return False
        mx, mn = set(), set()
        for c in staz:
            s, dd = d.subs(_x, c - _sp.Rational(1, 1000)).evalf(), d.subs(_x, c + _sp.Rational(1, 1000)).evalf()
            if s > 0 and dd < 0: mx.add(c)
            if s < 0 and dd > 0: mn.add(c)
        uguale = lambda A, B: len(A) == len(B) and all(any(_sp.simplify(a - sy(b)) == 0 for a in A) for b in B)
        return uguale(mx, massimi) and uguale(mn, minimi)
    return prova
g = gruppo(p, 'Determinare i punti di massimo locale e i punti di minimo locale della funzione.')
def el(g, liv, ftex, f, mx, mn, ris_tex, mx_tex, mn_tex, dominio=_sp.S.Reals, coda=''):
    E(g, liv, r'$$f(x) = %s%s$$' % (ftex, coda), ris_tex, estremi_locali(f, mx, mn, dominio), [val('Punti di massimo locale', mx_tex), val('Punti di minimo locale', mn_tex)], veri=[mx, mn])
el(g, 1, r'x^{3} - 6x^{2} + 9x', 'x**3-6*x**2+9*x', ['1'], ['3'], r'\text{massimo locale in } x = 1, \qquad \text{minimo locale in } x = 3', ['1'], ['3'])
el(g, 2, r'x^{4} - 8x^{2}', 'x**4-8*x**2', ['0'], ['-2', '2'], r'\text{massimo locale in } x = 0, \qquad \text{minimo locale in } x = -2 \text{ e in } x = 2', ['0'], ['-2', '2'])
el(g, 2, r'x \, e^{-\frac{x^{2}}{2}}', 'x*exp(-x**2/2)', ['1'], ['-1'], r'\text{massimo locale in } x = 1, \qquad \text{minimo locale in } x = -1', ['1'], ['-1'])
el(g, 2, r'x + \frac{4}{x}', 'x+4/x', ['-2'], ['2'], r'\text{massimo locale in } x = -2, \qquad \text{minimo locale in } x = 2', ['-2'], ['2'])
el(g, 3, r'\left( x^{2} - 3 \right) e^{x}', '(x**2-3)*exp(x)', ['-3'], ['1'], r'\text{massimo locale in } x = -3, \qquad \text{minimo locale in } x = 1', ['-3'], ['1'])
el(g, 3, r'\sin x + \cos x', 'sin(x)+cos(x)', ['pi/4'], ['5*pi/4'], r'\text{massimo locale in } x = \frac{\pi}{4}, \qquad \text{minimo locale in } x = \frac{5\pi}{4}', [r'\frac{\pi}{4}'], [r'\frac{5\pi}{4}'], Ia(0, 2 * _sp.pi), r', \qquad 0 < x < 2\pi')

def un_minimo(f, c, dominio):
    return estremi_locali(f, [], [c], dominio)
g = gruppo(p, 'La funzione ha un solo punto di estremo locale. Determinarlo e stabilirne la natura.')
NAT = ['un punto di massimo locale', 'un punto di minimo locale']
E(g, 3, r'$$f(x) = x^{2} \ln x$$', r'x = \frac{1}{\sqrt{e}}, \ \text{punto di minimo locale}', un_minimo('x**2*log(x)', 'exp(-1/2)', POS), [num('Punto di estremo', r'\frac{1}{\sqrt{e}}'), scelta('Il punto è', NAT, NAT[1])], veri=['exp(-1/2)', None])
E(g, 3, r'$$f(x) = \frac{\ln x}{x^{2}}$$', r'x = \sqrt{e}, \ \text{punto di massimo locale}', estremi_locali('log(x)/x**2', ['sqrt(E)'], [], POS), [num('Punto di estremo', r'\sqrt{e}'), scelta('Il punto è', NAT, NAT[0])], veri=['sqrt(E)', None])

# ───────────────────────── 10. Teoremi di Rolle e di Lagrange
SI_NO = ['sono soddisfatte', 'non sono soddisfatte']
def rolle(f, a, b, continua, derivabile, attesa):
    """Ipotesi di Rolle: continuità in [a,b] e derivabilità in (a,b) dichiarate, f(a) = f(b) ricalcolato."""
    def prova():
        ff = sy(f)
        uguali = _sp.simplify(ff.subs(_x, sy(a)) - ff.subs(_x, sy(b))) == 0 if continua else False
        return (continua and derivabile and bool(uguali)) == attesa
    return prova
p = par('rolle-lagrange', 'Teoremi di Rolle e di Lagrange', ['teorema-di-rolle', 'teorema-di-lagrange'], scheda=5)
g = gruppo(p, "Stabilire se le ipotesi del teorema di Rolle sono soddisfatte nell'intervallo indicato.")
def ro(g, liv, ftex, f, itex, a, b, cont, der, attesa, nota):
    E(g, liv, r'$$f(x) = %s, \qquad %s$$' % (ftex, itex), nota, rolle(f, a, b, cont, der, attesa), [scelta('Le ipotesi del teorema di Rolle', SI_NO, SI_NO[0] if attesa else SI_NO[1])])
ro(g, 1, r'x^{2} - 4x + 3', 'x**2-4*x+3', '[1, 3]', '1', '3', True, True, True, r'\text{Sono soddisfatte: } f \text{ è continua e derivabile e } f(1) = f(3) = 0')
ro(g, 1, r'|x|', 'Abs(x)', '[-1, 1]', '-1', '1', True, False, False, r'\text{Non sono soddisfatte: } f \text{ non è derivabile in } x = 0')
ro(g, 1, r'x^{3} - x', 'x**3-x', '[0, 1]', '0', '1', True, True, True, r'\text{Sono soddisfatte: } f \text{ è continua e derivabile e } f(0) = f(1) = 0')
ro(g, 1, r'\frac{1}{x^{2}}', '1/x**2', '[-1, 1]', '-1', '1', False, False, False, r'\text{Non sono soddisfatte: } f \text{ non è definita in } x = 0')
ro(g, 1, r'\cos x', 'cos(x)', r'\left[ -\frac{\pi}{2}, \frac{\pi}{2} \right]', '-pi/2', 'pi/2', True, True, True, r'\text{Sono soddisfatte: } f \text{ è continua e derivabile e } f\left( -\frac{\pi}{2} \right) = f\left( \frac{\pi}{2} \right) = 0')
ro(g, 2, r'x^{2}', 'x**2', '[0, 1]', '0', '1', True, True, False, r'\text{Non sono soddisfatte: } f(0) = 0 \neq f(1) = 1')
ro(g, 2, r'\sqrt[3]{x^{2}}', 'cbrt(x**2)', '[-1, 1]', '-1', '1', True, False, False, r'\text{Non sono soddisfatte: } f \text{ non è derivabile in } x = 0')
ro(g, 3, r'\sqrt{1 - x^{2}}', 'sqrt(1-x**2)', '[-1, 1]', '-1', '1', True, True, True, r'\text{Sono soddisfatte: } f \text{ è continua in } [-1, 1], \text{ derivabile in } (-1, 1) \text{ e } f(-1) = f(1) = 0')

def punto_rolle(f, a, b, c):
    def prova():
        ff = sy(f); A, Bb = sy(a), sy(b)
        if _sp.simplify(ff.subs(_x, A) - ff.subs(_x, Bb)) != 0: return False
        sol = _sp.solveset(_sp.diff(ff, _x), _x, _sp.Interval.open(A, Bb))
        return sol == _sp.FiniteSet(sy(c))
    return prova
g = gruppo(p, r"Le ipotesi del teorema di Rolle sono soddisfatte nell'intervallo indicato. Determinare il punto $c$ del teorema.")
def pr(g, liv, ftex, f, itex, a, b, ctex, c):
    E(g, liv, r'$$f(x) = %s, \qquad %s$$' % (ftex, itex), 'c = ' + ctex, punto_rolle(f, a, b, c), [num('$c$', ctex)], veri=[c])
pr(g, 1, r'x^{2} - 6x', 'x**2-6*x', '[1, 5]', '1', '5', '3', '3')
pr(g, 2, r'x^{3} - 3x', 'x**3-3*x', r'\left[ 0, \sqrt{3} \right]', '0', 'sqrt(3)', '1', '1')
pr(g, 2, r'\sin x', 'sin(x)', r'[0, \pi]', '0', 'pi', r'\frac{\pi}{2}', 'pi/2')

def punto_lagrange(f, a, b, c):
    def prova():
        ff = sy(f); A, Bb = sy(a), sy(b)
        m = (ff.subs(_x, Bb) - ff.subs(_x, A)) / (Bb - A)
        sol = _sp.solveset(_sp.Eq(_sp.diff(ff, _x), m), _x, _sp.Interval.open(A, Bb))
        return isinstance(sol, _sp.FiniteSet) and len(sol) == 1 and _sp.simplify(list(sol)[0] - sy(c)) == 0
    return prova
g = gruppo(p, r"Determinare il punto $c$ del teorema di Lagrange nell'intervallo indicato.")
def pl(g, liv, ftex, f, itex, a, b, ctex, c):
    E(g, liv, r'$$f(x) = %s, \qquad %s$$' % (ftex, itex), 'c = ' + ctex, punto_lagrange(f, a, b, c), [num('$c$', ctex)], veri=[c])
pl(g, 1, r'x^{2}', 'x**2', '[1, 3]', '1', '3', '2', '2')
pl(g, 2, r'x^{3}', 'x**3', '[0, 3]', '0', '3', r'\sqrt{3}', 'sqrt(3)')
pl(g, 2, r'\sqrt{x}', 'sqrt(x)', '[0, 4]', '0', '4', '1', '1')
pl(g, 2, r'\ln x', 'log(x)', '[1, e]', '1', 'E', 'e - 1', 'E-1')
pl(g, 3, r'\frac{1}{x}', '1/x', '[1, 2]', '1', '2', r'\sqrt{2}', 'sqrt(2)')
pl(g, 3, r'e^{x}', 'exp(x)', '[0, 1]', '0', '1', r'\ln(e - 1)', 'log(E-1)')
pl(g, 3, r'x^{3} - x', 'x**3-x', '[0, 2]', '0', '2', r'\frac{2\sqrt{3}}{3}', '2*sqrt(3)/3')

# ───────────────────────── 11. Teorema di de l'Hôpital
p = par('de-l-hopital', "Limiti con il teorema di de l'Hôpital", ['de-l-hopital'], scheda=6)
g = gruppo(p, LIMITI)
L(g, 1, r'\frac{e^{x} - 1 - x}{x^{2}}', '0', '1/2')
L(g, 1, r'\frac{e^{x} - e}{x^{2} - 1}', '1', 'E/2', expr='(exp(x)-E)/(x**2-1)')
L(g, 1, r'\frac{\ln x}{\sqrt{x}}', '+oo', '0')
L(g, 1, r'\frac{x^{2}}{e^{x}}', '+oo', '0')
L(g, 1, r'\frac{\ln(1 + x) - x}{x^{2}}', '0', '-1/2', expr='(log(1+x)-x)/x**2')
L(g, 2, r'\frac{\tan x - x}{x^{3}}', '0', '1/3', expr='(tan(x)-x)/x**3')
L(g, 2, r'\frac{e^{x} - 1 - \sin x}{x^{2}}', '0', '1/2', expr='(exp(x)-1-sin(x))/x**2')
L(g, 2, r'\frac{e^{x} - e^{-x} - 2x}{x^{3}}', '0', '1/3')
L(g, 2, r'\frac{x - \arctan x}{x^{3}}', '0', '1/3', expr='(x-atan(x))/x**3')
L(g, 2, r'\left( \frac{1}{x} - \frac{1}{\sin x} \right)', '0', '0')
L(g, 2, r'\frac{e^{x^{2}} - \cos x}{x^{2}}', '0', '3/2')
L(g, 2, r'\frac{1 - \sin x}{\cos x}', 'pi/2', '0')
L(g, 2, r'x \left( \frac{\pi}{2} - \arctan x \right)', '+oo', '1', expr='x*(pi/2-atan(x))')
L(g, 2, r'\frac{\ln^{2} x}{x}', '+oo', '0', expr='log(x)**2/x')
L(g, 3, r'\left( \frac{1}{x} - \frac{1}{e^{x} - 1} \right)', '0', '1/2')
L(g, 3, r'\left( \cos x \right)^{\frac{1}{x}}', '0', '1')
L(g, 3, r'x^{\sin x}', '0+', '1')
L(g, 3, r'\left( \frac{1}{\ln x} - \frac{1}{x - 1} \right)', '1', '1/2')
L(g, 3, r'\frac{\ln x}{\ln(\sin x)}', '0+', '1')

# ───────────────────────── 12. Polinomi di Taylor
def taylor(f, x0, n, pol):
    def prova():
        ff = sy(f); a = sy(x0)
        vero = sum(_sp.diff(ff, _x, k).subs(_x, a) / _sp.factorial(k) * (_x - a) ** k for k in range(n + 1))
        return _sp.simplify(_sp.expand(vero - sy(pol))) == 0
    return prova
p = par('polinomi-di-taylor', 'Polinomi di Taylor e di McLaurin', ['formula-di-taylor', 'sviluppi-di-mclaurin'], scheda=8)
g = gruppo(p, r"Scrivere il polinomio di McLaurin della funzione, dell'ordine $n$ indicato.")
def mc(g, liv, ftex, f, n, pol_tex, pol):
    E(g, liv, r'$$f(x) = %s, \qquad n = %d$$' % (ftex, n), r'T_{%d}(x) = %s' % (n, pol_tex), taylor(f, '0', n, pol), [fun('$T_{%d}(x)$' % n, pol)])
mc(g, 1, r'e^{2x}', 'exp(2*x)', 3, r'1 + 2x + 2x^{2} + \frac{4}{3}x^{3}', '1+2*x+2*x**2+4*x**3/3')
mc(g, 1, r'\sin 2x', 'sin(2*x)', 3, r'2x - \frac{4}{3}x^{3}', '2*x-4*x**3/3')
mc(g, 1, r'\ln(1 + 3x)', 'log(1+3*x)', 2, r'3x - \frac{9}{2}x^{2}', '3*x-9*x**2/2')
mc(g, 1, r'\cos 3x', 'cos(3*x)', 4, r'1 - \frac{9}{2}x^{2} + \frac{27}{8}x^{4}', '1-9*x**2/2+27*x**4/8')
mc(g, 1, r'\frac{1}{1 + x}', '1/(1+x)', 3, r'1 - x + x^{2} - x^{3}', '1-x+x**2-x**3')
mc(g, 2, r'\sqrt{1 + x}', 'sqrt(1+x)', 2, r'1 + \frac{x}{2} - \frac{x^{2}}{8}', '1+x/2-x**2/8')
mc(g, 2, r'x \, e^{x}', 'x*exp(x)', 3, r'x + x^{2} + \frac{x^{3}}{2}', 'x+x**2+x**3/2')
mc(g, 2, r'e^{x} \sin x', 'exp(x)*sin(x)', 3, r'x + x^{2} + \frac{x^{3}}{3}', 'x+x**2+x**3/3')
mc(g, 2, r'\ln\left( 1 + x^{2} \right)', 'log(1+x**2)', 4, r'x^{2} - \frac{x^{4}}{2}', 'x**2-x**4/2')
mc(g, 2, r'\cos\left( x^{2} \right)', 'cos(x**2)', 4, r'1 - \frac{x^{4}}{2}', '1-x**4/2')
mc(g, 2, r'\frac{1}{1 + x^{2}}', '1/(1+x**2)', 4, r'1 - x^{2} + x^{4}', '1-x**2+x**4')
mc(g, 3, r'\tan x', 'tan(x)', 3, r'x + \frac{x^{3}}{3}', 'x+x**3/3')
mc(g, 3, r'e^{\sin x}', 'exp(sin(x))', 3, r'1 + x + \frac{x^{2}}{2}', '1+x+x**2/2')
mc(g, 3, r'\ln(\cos x)', 'log(cos(x))', 4, r'-\frac{x^{2}}{2} - \frac{x^{4}}{12}', '-x**2/2-x**4/12')
mc(g, 3, r'\frac{\sin x}{1 - x}', 'sin(x)/(1-x)', 3, r'x + x^{2} + \frac{5}{6}x^{3}', 'x+x**2+5*x**3/6')

g = gruppo(p, r"Scrivere il polinomio di Taylor della funzione centrato in $x_0$, dell'ordine $n$ indicato.")
def ty(g, liv, ftex, f, x0tex, x0, n, pol_tex, pol):
    E(g, liv, r'$$f(x) = %s, \qquad x_0 = %s, \qquad n = %d$$' % (ftex, x0tex, n), r'T_{%d}(x) = %s' % (n, pol_tex), taylor(f, x0, n, pol), [fun('$T_{%d}(x)$' % n, pol)])
ty(g, 2, r'\ln x', 'log(x)', '1', '1', 3, r'(x - 1) - \frac{(x - 1)^{2}}{2} + \frac{(x - 1)^{3}}{3}', '(x-1)-(x-1)**2/2+(x-1)**3/3')
ty(g, 2, r'\sqrt{x}', 'sqrt(x)', '1', '1', 2, r'1 + \frac{x - 1}{2} - \frac{(x - 1)^{2}}{8}', '1+(x-1)/2-(x-1)**2/8')
ty(g, 2, r'e^{x}', 'exp(x)', '1', '1', 2, r'e + e(x - 1) + \frac{e}{2}(x - 1)^{2}', 'E+E*(x-1)+E*(x-1)**2/2')
ty(g, 2, r'\frac{1}{x}', '1/x', '1', '1', 3, r'1 - (x - 1) + (x - 1)^{2} - (x - 1)^{3}', '1-(x-1)+(x-1)**2-(x-1)**3')
ty(g, 3, r'\sin x', 'sin(x)', r'\frac{\pi}{2}', 'pi/2', 2, r'1 - \frac{1}{2}\left( x - \frac{\pi}{2} \right)^{2}', '1-(x-pi/2)**2/2')

# ───────────────────────── 13. Limiti con la formula di Taylor
p = par('limiti-con-taylor', 'Limiti con la formula di Taylor', ['formula-di-taylor', 'sviluppi-di-mclaurin', 'algebra-degli-o-piccolo'], scheda=7)
g = gruppo(p, LIMITI)
L(g, 1, r'\frac{e^{x} - 1 - x - \dfrac{x^{2}}{2}}{x^{3}}', '0', '1/6', expr='(exp(x)-1-x-x**2/2)/x**3')
L(g, 1, r'\frac{\cos x - 1 + \dfrac{x^{2}}{2}}{x^{4}}', '0', '1/24', expr='(cos(x)-1+x**2/2)/x**4')
L(g, 1, r'\frac{\sin x - x + \dfrac{x^{3}}{6}}{x^{5}}', '0', '1/120', expr='(sin(x)-x+x**3/6)/x**5')
L(g, 1, r'\frac{\ln(1 + x) - x + \dfrac{x^{2}}{2}}{x^{3}}', '0', '1/3', expr='(log(1+x)-x+x**2/2)/x**3')
L(g, 1, r'\frac{\arctan x - x}{x^{3}}', '0', '-1/3', expr='(atan(x)-x)/x**3')
L(g, 2, r'\frac{e^{x} - \cos x - x}{x^{2}}', '0', '1', expr='(exp(x)-cos(x)-x)/x**2')
L(g, 2, r'\frac{2x - \sin 2x}{x^{3}}', '0', '4/3', expr='(2*x-sin(2*x))/x**3')
L(g, 2, r'\frac{e^{x^{2}} - 1 - x^{2}}{x^{4}}', '0', '1/2')
L(g, 2, r'\frac{\sqrt{1 + x} - 1 - \dfrac{x}{2}}{x^{2}}', '0', '-1/8', expr='(sqrt(1+x)-1-x/2)/x**2')
L(g, 2, r'\frac{x - \sin x}{x - \tan x}', '0', '-1/2')
L(g, 2, r'\frac{\ln(1 + x) - x}{1 - \cos x}', '0', '-1', expr='(log(1+x)-x)/(1-cos(x))')
L(g, 2, r'\frac{e^{x} + e^{-x} - 2}{x^{2}}', '0', '1')
L(g, 2, r'\frac{1 - \cos\left( x^{2} \right)}{x^{2} \sin^{2} x}', '0', '1/2', expr='(1-cos(x**2))/(x**2*sin(x)**2)')
L(g, 3, r'\frac{e^{x} \sin x - x - x^{2}}{x^{3}}', '0', '1/3', expr='(exp(x)*sin(x)-x-x**2)/x**3')
L(g, 3, r'\frac{\cos x - \sqrt{1 - x^{2}}}{x^{4}}', '0', '1/6', expr='(cos(x)-sqrt(1-x**2))/x**4')
L(g, 3, r'\frac{\sin x - \arctan x}{x^{3}}', '0', '1/6', expr='(sin(x)-atan(x))/x**3')
L(g, 3, r'\frac{x \sin x - 2 + 2\cos x}{x^{4}}', '0', '-1/12', expr='(x*sin(x)-2+2*cos(x))/x**4')
L(g, 3, r'\frac{\ln(1 + x) - \sin x + \dfrac{x^{2}}{2}}{x^{3}}', '0', '1/2', expr='(log(1+x)-sin(x)+x**2/2)/x**3')
L(g, 3, r'\frac{e^{\sin x} - 1 - x}{x^{2}}', '0', '1/2')
L(g, 3, r'x^{2} \left( e^{\frac{1}{x}} - 1 - \frac{1}{x} \right)', '+oo', '1/2', expr='x**2*(exp(1/x)-1-1/x)')
L(g, 3, r'\left( \frac{1}{x^{2}} - \frac{1}{\sin^{2} x} \right)', '0', '-1/3', expr='1/x**2-1/sin(x)**2')

# ───────────────────────── 14. Massimo e minimo assoluti su un intervallo
def assoluti(f, a, b, mn, mx):
    def prova():
        ff = sy(f); I = _sp.Interval(sy(a), sy(b))
        return _sp.simplify(_sp.minimum(ff, _x, I) - sy(mn)) == 0 and _sp.simplify(_sp.maximum(ff, _x, I) - sy(mx)) == 0
    return prova
p = par('estremi-assoluti', 'Massimo e minimo assoluti su un intervallo', ['teorema-di-fermat', 'estremi-locali', 'monotonia-e-derivata'])
g = gruppo(p, "Determinare il minimo e il massimo assoluti della funzione nell'intervallo indicato.")
def ma(g, liv, ftex, f, itex, a, b, mn_tex, mn, mx_tex, mx):
    E(g, liv, r'$$f(x) = %s, \qquad %s$$' % (ftex, itex), r'\min f = %s, \qquad \max f = %s' % (mn_tex, mx_tex), assoluti(f, a, b, mn, mx), [num('Minimo', mn_tex), num('Massimo', mx_tex)], veri=[mn, mx])
ma(g, 1, r'x^{2} - 2x', 'x**2-2*x', '[0, 3]', '0', '3', '-1', '-1', '3', '3')
ma(g, 1, r'4x - x^{2}', '4*x-x**2', '[0, 3]', '0', '3', '0', '0', '4', '4')
ma(g, 2, r'x^{3} - 12x', 'x**3-12*x', '[0, 3]', '0', '3', '-16', '-16', '0', '0')
ma(g, 2, r'x + \frac{1}{x}', 'x+1/x', r'\left[ \frac{1}{2}, 3 \right]', '1/2', '3', '2', '2', r'\frac{10}{3}', '10/3')
ma(g, 2, r'x - \ln x', 'x-log(x)', r'\left[ \frac{1}{e}, e \right]', '1/E', 'E', '1', '1', 'e - 1', 'E-1')
ma(g, 2, r'\sin x + \cos x', 'sin(x)+cos(x)', r'[0, \pi]', '0', 'pi', '-1', '-1', r'\sqrt{2}', 'sqrt(2)')
ma(g, 2, r'x^{4} - 2x^{2}', 'x**4-2*x**2', '[-2, 1]', '-2', '1', '-1', '-1', '8', '8')
ma(g, 2, r'\frac{x}{x^{2} + 1}', 'x/(x**2+1)', '[0, 3]', '0', '3', '0', '0', r'\frac{1}{2}', '1/2')
ma(g, 3, r'x\sqrt{4 - x^{2}}', 'x*sqrt(4-x**2)', '[0, 2]', '0', '2', '0', '0', '2', '2')
ma(g, 3, r'x \ln x', 'x*log(x)', r'\left[ \frac{1}{e^{2}}, 1 \right]', 'exp(-2)', '1', r'-\frac{1}{e}', '-1/E', '0', '0')
ma(g, 3, r'\left| x^{2} - 1 \right|', 'Abs(x**2-1)', r'\left[ -2, \frac{1}{2} \right]', '-2', '1/2', '0', '0', '3', '3')
ma(g, 3, r'2\sin x + \sin 2x', '2*sin(x)+sin(2*x)', r'[0, \pi]', '0', 'pi', '0', '0', r'\frac{3\sqrt{3}}{2}', '3*sqrt(3)/2')
ma(g, 3, r'\arctan x - \frac{x}{2}', 'atan(x)-x/2', '[0, 2]', '0', '2', '0', '0', r'\frac{\pi}{4} - \frac{1}{2}', 'pi/4-1/2')
