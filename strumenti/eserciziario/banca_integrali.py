# Eserciziario: Analisi 1 · Calcolo integrale.
# Ogni esercizio ha il testo in LaTeX e il risultato dichiarato; verifica.py ricalcola tutto da zero.
import mpmath as _mp
from attrezzi import *
from attrezzi import _sp, _x

MATERIA, ARGOMENTO = 'analisi-1', 'integrali'
PARAGRAFI = nuova_banca()

INDEF = 'Calcolare i seguenti integrali indefiniti.'
DEF = 'Calcolare i seguenti integrali definiti.'

def _n(t): return _mp.mpf(_sp.N(sy(t), 40))
def _quad(f, a, b, tagli=()):
    """Integrale numerico di f (sintassi sympy) fra a e b; tagli = punti interni in cui f non è regolare."""
    _mp.mp.dps = 30
    return _mp.quad(_sp.lambdify(_x, sy(f), 'mpmath'), [_n(t) for t in (a, *tagli, b)])
def definito(f, a, b, v, tagli=()):
    def prova(): return abs(_quad(f, a, b, tagli) - _n(v)) < _mp.mpf('1e-12')
    return prova
def DF(g, liv, f_tex, a_tex, b_tex, f, a, b, ris_tex, ris, tagli=(), traccia=None):
    """Integrale definito: il valore dichiarato si confronta con l'integrale numerico."""
    E(g, liv, r'$$\int_{%s}^{%s} %s \, dx$$' % (a_tex, b_tex, f_tex), ris_tex, definito(f, a, b, ris, tagli),
      [num("Valore dell'integrale", ris_tex)], veri=[ris], formule=[('integranda', traccia or f_tex, f)])

# ───────────────────────── 1. Integrali immediati
p = par('integrali-immediati', 'Integrali immediati', ['primitiva', 'integrali-elementari'], scheda=1)
g = gruppo(p, INDEF)
P(g, 1, r'\left( x^{4} - 3x^{2} + 2 \right)', r'\frac{x^{5}}{5} - x^{3} + 2x', 'x**4-3*x**2+2', 'x**5/5-x**3+2*x')
P(g, 1, r'\frac{1}{x^{3}}', r'-\frac{1}{2x^{2}}', '1/x**3', '-1/(2*x**2)')
P(g, 1, r'\sqrt{x}', r'\frac{2}{3}x\sqrt{x}', 'sqrt(x)', '2*x*sqrt(x)/3')
P(g, 1, r'\left( 3e^{x} - 2\sin x \right)', r'3e^{x} + 2\cos x', '3*exp(x)-2*sin(x)', '3*exp(x)+2*cos(x)')
P(g, 1, r'\frac{5}{x}', r'5\ln|x|', '5/x', '5*log(Abs(x))')
P(g, 1, r'\left( \cos x + \frac{1}{\cos^{2} x} \right)', r'\sin x + \tan x', 'cos(x)+1/cos(x)**2', 'sin(x)+tan(x)')
P(g, 1, r'(x + 1)^{2}', r'\frac{x^{3}}{3} + x^{2} + x', '(x+1)**2', 'x**3/3+x**2+x')
P(g, 2, r'\frac{x^{2} + 1}{x}', r'\frac{x^{2}}{2} + \ln|x|', '(x**2+1)/x', 'x**2/2+log(Abs(x))')
P(g, 2, r'\left( \frac{1}{\sqrt{x}} + \sqrt[3]{x} \right)', r'2\sqrt{x} + \frac{3}{4}x\sqrt[3]{x}', '1/sqrt(x)+cbrt(x)', '2*sqrt(x)+3*x*cbrt(x)/4')
P(g, 2, r'\frac{\left( \sqrt{x} + 1 \right)^{2}}{x}', r'x + 4\sqrt{x} + \ln x', '(sqrt(x)+1)**2/x', 'x+4*sqrt(x)+log(x)')
P(g, 2, r'2^{x}', r'\frac{2^{x}}{\ln 2}', '2**x', '2**x/log(2)')
P(g, 2, r'\left( \frac{1}{1 + x^{2}} + \frac{1}{\sqrt{1 - x^{2}}} \right)', r'\arctan x + \arcsin x', '1/(1+x**2)+1/sqrt(1-x**2)', 'atan(x)+asin(x)')
P(g, 2, r'\frac{x^{3} - 8}{x - 2}', r'\frac{x^{3}}{3} + x^{2} + 4x', '(x**3-8)/(x-2)', 'x**3/3+x**2+4*x')
P(g, 2, r'\tan^{2} x', r'\tan x - x', 'tan(x)**2', 'tan(x)-x')
P(g, 2, r'\frac{e^{2x} - 1}{e^{x} + 1}', r'e^{x} - x', '(exp(2*x)-1)/(exp(x)+1)', 'exp(x)-x')
P(g, 3, r'\frac{x^{2}}{1 + x^{2}}', r'x - \arctan x', 'x**2/(1+x**2)', 'x-atan(x)')
P(g, 3, r'\frac{1}{\sin^{2} x \cos^{2} x}', r'\tan x - \frac{1}{\tan x}', '1/(sin(x)**2*cos(x)**2)', 'tan(x)-1/tan(x)')
P(g, 3, r'\frac{(1 - x)^{2}}{x\sqrt{x}}', r'-\frac{2}{\sqrt{x}} - 4\sqrt{x} + \frac{2}{3}x\sqrt{x}', '(1-x)**2/(x*sqrt(x))', '-2/sqrt(x)-4*sqrt(x)+2*x*sqrt(x)/3')
P(g, 3, r'\frac{\cos(2x)}{\cos x - \sin x}', r'\sin x - \cos x', 'cos(2*x)/(cos(x)-sin(x))', 'sin(x)-cos(x)')

# ───────────────────────── 2. Integrali quasi immediati
p = par('quasi-immediati', 'Integrali quasi immediati', ['integrali-quasi-immediati', 'integrali-elementari'], scheda=1)
g = gruppo(p, INDEF)
P(g, 1, r'\cos(3x)', r'\frac{\sin(3x)}{3}', 'cos(3*x)', 'sin(3*x)/3')
P(g, 1, r'e^{-2x}', r'-\frac{e^{-2x}}{2}', 'exp(-2*x)', '-exp(-2*x)/2')
P(g, 1, r'(2x + 1)^{4}', r'\frac{(2x + 1)^{5}}{10}', '(2*x+1)**4', '(2*x+1)**5/10')
P(g, 1, r'\frac{1}{3x + 2}', r'\frac{\ln|3x + 2|}{3}', '1/(3*x+2)', 'log(Abs(3*x+2))/3')
P(g, 1, r'\frac{2x}{x^{2} + 1}', r'\ln\left( x^{2} + 1 \right)', '2*x/(x**2+1)', 'log(x**2+1)')
P(g, 1, r'\sin x \cos x', r'\frac{\sin^{2} x}{2}', 'sin(x)*cos(x)', 'sin(x)**2/2')
P(g, 1, r'\sqrt{2x + 1}', r'\frac{(2x + 1)\sqrt{2x + 1}}{3}', 'sqrt(2*x+1)', '(2*x+1)*sqrt(2*x+1)/3')
P(g, 2, r'x\sqrt{x^{2} + 1}', r'\frac{\left( x^{2} + 1 \right)\sqrt{x^{2} + 1}}{3}', 'x*sqrt(x**2+1)', '(x**2+1)*sqrt(x**2+1)/3')
P(g, 2, r'x^{2} e^{x^{3}}', r'\frac{e^{x^{3}}}{3}', 'x**2*exp(x**3)', 'exp(x**3)/3')
P(g, 2, r'\frac{\ln x}{x}', r'\frac{\ln^{2} x}{2}', 'log(x)/x', 'log(x)**2/2')
P(g, 2, r'\frac{\cos x}{1 + \sin x}', r'\ln(1 + \sin x)', 'cos(x)/(1+sin(x))', 'log(1+sin(x))')
P(g, 2, r'\tan x', r'-\ln|\cos x|', 'tan(x)', '-log(Abs(cos(x)))')
P(g, 2, r'\frac{e^{x}}{e^{x} + 1}', r'\ln\left( e^{x} + 1 \right)', 'exp(x)/(exp(x)+1)', 'log(exp(x)+1)')
P(g, 2, r'\frac{1}{x \ln x}', r'\ln|\ln x|', '1/(x*log(x))', 'log(Abs(log(x)))')
P(g, 2, r'\frac{x}{1 + x^{4}}', r'\frac{\arctan\left( x^{2} \right)}{2}', 'x/(1+x**4)', 'atan(x**2)/2')
P(g, 2, r'\frac{\sin x}{\cos^{2} x}', r'\frac{1}{\cos x}', 'sin(x)/cos(x)**2', '1/cos(x)')
P(g, 2, r'\frac{1}{4 + x^{2}}', r'\frac{1}{2}\arctan\frac{x}{2}', '1/(4+x**2)', 'atan(x/2)/2')
P(g, 3, r'\frac{1}{\sqrt{9 - x^{2}}}', r'\arcsin\frac{x}{3}', '1/sqrt(9-x**2)', 'asin(x/3)')
P(g, 3, r'\frac{x}{\sqrt{1 - x^{4}}}', r'\frac{\arcsin\left( x^{2} \right)}{2}', 'x/sqrt(1-x**4)', 'asin(x**2)/2')
P(g, 3, r'\frac{1}{x\left( 1 + \ln^{2} x \right)}', r'\arctan(\ln x)', '1/(x*(1+log(x)**2))', 'atan(log(x))')
P(g, 3, r'\frac{e^{x}}{\sqrt{1 - e^{2x}}}', r'\arcsin\left( e^{x} \right)', 'exp(x)/sqrt(1-exp(2*x))', 'asin(exp(x))')
P(g, 3, r'\frac{\cos(\ln x)}{x}', r'\sin(\ln x)', 'cos(log(x))/x', 'sin(log(x))')
P(g, 3, r'\frac{1}{\sqrt{x}\left( 1 + \sqrt{x} \right)}', r'2\ln\left( 1 + \sqrt{x} \right)', '1/(sqrt(x)*(1+sqrt(x)))', '2*log(1+sqrt(x))')

# ───────────────────────── 3. Integrazione per parti
p = par('per-parti', 'Integrazione per parti', ['per-parti'], scheda=2)
g = gruppo(p, INDEF)
P(g, 1, r'x \sin x', r'\sin x - x\cos x', 'x*sin(x)', 'sin(x)-x*cos(x)')
P(g, 1, r'x\, e^{2x}', r'\frac{(2x - 1)\, e^{2x}}{4}', 'x*exp(2*x)', '(2*x-1)*exp(2*x)/4')
P(g, 1, r'\ln x', r'x\ln x - x', 'log(x)', 'x*log(x)-x')
P(g, 1, r'x\, e^{-x}', r'-(x + 1)\, e^{-x}', 'x*exp(-x)', '-(x+1)*exp(-x)')
P(g, 1, r'(x + 1)\cos x', r'(x + 1)\sin x + \cos x', '(x+1)*cos(x)', '(x+1)*sin(x)+cos(x)')
P(g, 2, r'x^{2} e^{x}', r'\left( x^{2} - 2x + 2 \right) e^{x}', 'x**2*exp(x)', '(x**2-2*x+2)*exp(x)')
P(g, 2, r'x^{2} \ln x', r'\frac{x^{3}\ln x}{3} - \frac{x^{3}}{9}', 'x**2*log(x)', 'x**3*log(x)/3-x**3/9')
P(g, 2, r'x\cos(2x)', r'\frac{x\sin(2x)}{2} + \frac{\cos(2x)}{4}', 'x*cos(2*x)', 'x*sin(2*x)/2+cos(2*x)/4')
P(g, 2, r'\frac{\ln x}{x^{2}}', r'-\frac{\ln x + 1}{x}', 'log(x)/x**2', '-(log(x)+1)/x')
P(g, 2, r'\sqrt{x}\,\ln x', r'\frac{2}{3}x\sqrt{x}\,\ln x - \frac{4}{9}x\sqrt{x}', 'sqrt(x)*log(x)', '2*x*sqrt(x)*log(x)/3-4*x*sqrt(x)/9')
P(g, 2, r'x^{2}\sin x', r'-x^{2}\cos x + 2x\sin x + 2\cos x', 'x**2*sin(x)', '-x**2*cos(x)+2*x*sin(x)+2*cos(x)')
P(g, 2, r'\arcsin x', r'x\arcsin x + \sqrt{1 - x^{2}}', 'asin(x)', 'x*asin(x)+sqrt(1-x**2)')
P(g, 2, r'x\arctan x', r'\frac{\left( x^{2} + 1 \right)\arctan x}{2} - \frac{x}{2}', 'x*atan(x)', '(x**2+1)*atan(x)/2-x/2')
P(g, 3, r'\ln^{2} x', r'x\ln^{2} x - 2x\ln x + 2x', 'log(x)**2', 'x*log(x)**2-2*x*log(x)+2*x')
P(g, 3, r'e^{x}\cos x', r'\frac{e^{x}\left( \sin x + \cos x \right)}{2}', 'exp(x)*cos(x)', 'exp(x)*(sin(x)+cos(x))/2')
P(g, 3, r'e^{2x}\sin x', r'\frac{e^{2x}\left( 2\sin x - \cos x \right)}{5}', 'exp(2*x)*sin(x)', 'exp(2*x)*(2*sin(x)-cos(x))/5')
P(g, 3, r'\frac{x}{\cos^{2} x}', r'x\tan x + \ln|\cos x|', 'x/cos(x)**2', 'x*tan(x)+log(Abs(cos(x)))')
P(g, 3, r'\ln\left( x^{2} + 1 \right)', r'x\ln\left( x^{2} + 1 \right) - 2x + 2\arctan x', 'log(x**2+1)', 'x*log(x**2+1)-2*x+2*atan(x)')
P(g, 3, r'x^{3} e^{x^{2}}', r'\frac{\left( x^{2} - 1 \right) e^{x^{2}}}{2}', 'x**3*exp(x**2)', '(x**2-1)*exp(x**2)/2')

# ───────────────────────── 4. Integrazione per sostituzione
p = par('per-sostituzione', 'Integrazione per sostituzione', ['per-sostituzione'], scheda=3)
g = gruppo(p, INDEF)
P(g, 1, r'\frac{x}{\sqrt{2x + 1}}', r'\frac{(x - 1)\sqrt{2x + 1}}{3}', 'x/sqrt(2*x+1)', '(x-1)*sqrt(2*x+1)/3')
P(g, 1, r'e^{x}\sqrt{e^{x} + 1}', r'\frac{2}{3}\left( e^{x} + 1 \right)\sqrt{e^{x} + 1}', 'exp(x)*sqrt(exp(x)+1)', '2*(exp(x)+1)*sqrt(exp(x)+1)/3')
P(g, 1, r'\frac{1}{x\ln^{2} x}', r'-\frac{1}{\ln x}', '1/(x*log(x)**2)', '-1/log(x)')
P(g, 1, r'\frac{\cos\sqrt{x}}{\sqrt{x}}', r'2\sin\sqrt{x}', 'cos(sqrt(x))/sqrt(x)', '2*sin(sqrt(x))')
P(g, 2, r'x\sqrt{x - 1}', r'\frac{2}{5}(x - 1)^{2}\sqrt{x - 1} + \frac{2}{3}(x - 1)\sqrt{x - 1}', 'x*sqrt(x-1)', '2*(x-1)**2*sqrt(x-1)/5+2*(x-1)*sqrt(x-1)/3')
P(g, 2, r'\frac{\sqrt{x}}{1 + x}', r'2\sqrt{x} - 2\arctan\sqrt{x}', 'sqrt(x)/(1+x)', '2*sqrt(x)-2*atan(sqrt(x))')
P(g, 2, r'\frac{1}{e^{x} + 1}', r'x - \ln\left( e^{x} + 1 \right)', '1/(exp(x)+1)', 'x-log(exp(x)+1)')
P(g, 2, r'\frac{e^{3x}}{e^{2x} + 1}', r'e^{x} - \arctan\left( e^{x} \right)', 'exp(3*x)/(exp(2*x)+1)', 'exp(x)-atan(exp(x))')
P(g, 2, r'e^{\sqrt{x}}', r'2\left( \sqrt{x} - 1 \right) e^{\sqrt{x}}', 'exp(sqrt(x))', '2*(sqrt(x)-1)*exp(sqrt(x))')
P(g, 2, r'\frac{1}{x\sqrt{x - 1}}', r'2\arctan\sqrt{x - 1}', '1/(x*sqrt(x-1))', '2*atan(sqrt(x-1))')
P(g, 2, r'\frac{\ln x}{x\left( 1 + \ln x \right)}', r'\ln x - \ln|1 + \ln x|', 'log(x)/(x*(1+log(x)))', 'log(x)-log(Abs(1+log(x)))')
P(g, 2, r'x(2x + 1)^{5}', r'\frac{(2x + 1)^{7}}{28} - \frac{(2x + 1)^{6}}{24}', 'x*(2*x+1)**5', '(2*x+1)**7/28-(2*x+1)**6/24')
P(g, 3, r'\sin\sqrt{x}', r'2\sin\sqrt{x} - 2\sqrt{x}\cos\sqrt{x}', 'sin(sqrt(x))', '2*sin(sqrt(x))-2*sqrt(x)*cos(sqrt(x))')
P(g, 3, r'x^{3}\sqrt{1 + x^{2}}', r'\frac{\left( 1 + x^{2} \right)^{2}\sqrt{1 + x^{2}}}{5} - \frac{\left( 1 + x^{2} \right)\sqrt{1 + x^{2}}}{3}', 'x**3*sqrt(1+x**2)', '(1+x**2)**2*sqrt(1+x**2)/5-(1+x**2)*sqrt(1+x**2)/3')
P(g, 3, r'\frac{1}{\sqrt{e^{x} - 1}}', r'2\arctan\sqrt{e^{x} - 1}', '1/sqrt(exp(x)-1)', '2*atan(sqrt(exp(x)-1))')
P(g, 3, r'\sqrt{4 - x^{2}}', r'\frac{x\sqrt{4 - x^{2}}}{2} + 2\arcsin\frac{x}{2}', 'sqrt(4-x**2)', 'x*sqrt(4-x**2)/2+2*asin(x/2)')
P(g, 3, r'\frac{x^{2}}{\sqrt{1 - x^{2}}}', r'\frac{\arcsin x}{2} - \frac{x\sqrt{1 - x^{2}}}{2}', 'x**2/sqrt(1-x**2)', 'asin(x)/2-x*sqrt(1-x**2)/2')
P(g, 3, r'x^{5} e^{x^{3}}', r'\frac{\left( x^{3} - 1 \right) e^{x^{3}}}{3}', 'x**5*exp(x**3)', '(x**3-1)*exp(x**3)/3')

# ───────────────────────── 5. Integrali di funzioni razionali
p = par('funzioni-razionali', 'Integrali di funzioni razionali', ['funzioni-razionali'], scheda=4)
g = gruppo(p, INDEF)
P(g, 1, r'\frac{x + 1}{x - 1}', r'x + 2\ln|x - 1|', '(x+1)/(x-1)', 'x+2*log(Abs(x-1))')
P(g, 1, r'\frac{1}{(x + 2)^{2}}', r'-\frac{1}{x + 2}', '1/(x+2)**2', '-1/(x+2)')
P(g, 1, r'\frac{x}{x + 1}', r'x - \ln|x + 1|', 'x/(x+1)', 'x-log(Abs(x+1))')
P(g, 1, r'\frac{2x + 1}{x^{2} + x - 2}', r'\ln\left| x^{2} + x - 2 \right|', '(2*x+1)/(x**2+x-2)', 'log(Abs(x**2+x-2))')
P(g, 1, r'\frac{1}{x^{2} - 1}', r'\frac{1}{2}\ln|x - 1| - \frac{1}{2}\ln|x + 1|', '1/(x**2-1)', 'log(Abs(x-1))/2-log(Abs(x+1))/2')
P(g, 2, r'\frac{1}{x^{2} - 5x + 6}', r'\ln|x - 3| - \ln|x - 2|', '1/(x**2-5*x+6)', 'log(Abs(x-3))-log(Abs(x-2))')
P(g, 2, r'\frac{3x + 1}{x^{2} - x - 6}', r'2\ln|x - 3| + \ln|x + 2|', '(3*x+1)/(x**2-x-6)', '2*log(Abs(x-3))+log(Abs(x+2))')
P(g, 2, r'\frac{1}{x^{2} + 2x + 2}', r'\arctan(x + 1)', '1/(x**2+2*x+2)', 'atan(x+1)')
P(g, 2, r'\frac{1}{4x^{2} + 1}', r'\frac{\arctan(2x)}{2}', '1/(4*x**2+1)', 'atan(2*x)/2')
P(g, 2, r'\frac{x^{2}}{x^{2} - 4}', r'x + \ln|x - 2| - \ln|x + 2|', 'x**2/(x**2-4)', 'x+log(Abs(x-2))-log(Abs(x+2))')
P(g, 2, r'\frac{x^{3}}{x - 1}', r'\frac{x^{3}}{3} + \frac{x^{2}}{2} + x + \ln|x - 1|', 'x**3/(x-1)', 'x**3/3+x**2/2+x+log(Abs(x-1))')
P(g, 2, r'\frac{x + 1}{x^{2} + 1}', r'\frac{\ln\left( x^{2} + 1 \right)}{2} + \arctan x', '(x+1)/(x**2+1)', 'log(x**2+1)/2+atan(x)')
P(g, 2, r'\frac{x}{(x + 1)^{2}}', r'\ln|x + 1| + \frac{1}{x + 1}', 'x/(x+1)**2', 'log(Abs(x+1))+1/(x+1)')
P(g, 2, r'\frac{1}{x(x + 1)}', r'\ln|x| - \ln|x + 1|', '1/(x*(x+1))', 'log(Abs(x))-log(Abs(x+1))')
P(g, 2, r'\frac{2x - 1}{(x - 1)^{2}}', r'2\ln|x - 1| - \frac{1}{x - 1}', '(2*x-1)/(x-1)**2', '2*log(Abs(x-1))-1/(x-1)')
P(g, 3, r'\frac{1}{x^{3} + x}', r'\ln|x| - \frac{\ln\left( x^{2} + 1 \right)}{2}', '1/(x**3+x)', 'log(Abs(x))-log(x**2+1)/2')
P(g, 3, r'\frac{x + 4}{x^{2} + 4x + 5}', r'\frac{\ln\left( x^{2} + 4x + 5 \right)}{2} + 2\arctan(x + 2)', '(x+4)/(x**2+4*x+5)', 'log(x**2+4*x+5)/2+2*atan(x+2)')
P(g, 3, r'\frac{1}{x^{2}(x + 1)}', r'\ln|x + 1| - \ln|x| - \frac{1}{x}', '1/(x**2*(x+1))', 'log(Abs(x+1))-log(Abs(x))-1/x')
P(g, 3, r'\frac{x^{2} + x + 1}{x^{3} - x}', r'\frac{3}{2}\ln|x - 1| + \frac{1}{2}\ln|x + 1| - \ln|x|', '(x**2+x+1)/(x**3-x)', '3*log(Abs(x-1))/2+log(Abs(x+1))/2-log(Abs(x))')
P(g, 3, r'\frac{x}{x^{2} + 2x + 5}', r'\frac{\ln\left( x^{2} + 2x + 5 \right)}{2} - \frac{1}{2}\arctan\frac{x + 1}{2}', 'x/(x**2+2*x+5)', 'log(x**2+2*x+5)/2-atan((x+1)/2)/2')
P(g, 3, r'\frac{x^{4}}{x^{2} + 1}', r'\frac{x^{3}}{3} - x + \arctan x', 'x**4/(x**2+1)', 'x**3/3-x+atan(x)')
P(g, 3, r'\frac{1}{x^{4} - 1}', r'\frac{1}{4}\ln|x - 1| - \frac{1}{4}\ln|x + 1| - \frac{\arctan x}{2}', '1/(x**4-1)', 'log(Abs(x-1))/4-log(Abs(x+1))/4-atan(x)/2')

# ───────────────────────── 6. Integrali di funzioni goniometriche
p = par('funzioni-goniometriche', 'Integrali di funzioni goniometriche', ['integrali-quasi-immediati', 'per-sostituzione'])
g = gruppo(p, INDEF)
P(g, 1, r'\sin^{2} x', r'\frac{x}{2} - \frac{\sin(2x)}{4}', 'sin(x)**2', 'x/2-sin(2*x)/4')
P(g, 1, r'\cos^{2} x', r'\frac{x}{2} + \frac{\sin(2x)}{4}', 'cos(x)**2', 'x/2+sin(2*x)/4')
P(g, 1, r'\sin^{2} x \cos x', r'\frac{\sin^{3} x}{3}', 'sin(x)**2*cos(x)', 'sin(x)**3/3')
P(g, 1, r'\frac{\sin x}{1 + \cos x}', r'-\ln(1 + \cos x)', 'sin(x)/(1+cos(x))', '-log(1+cos(x))')
P(g, 2, r'\sin^{3} x', r'\frac{\cos^{3} x}{3} - \cos x', 'sin(x)**3', 'cos(x)**3/3-cos(x)')
P(g, 2, r'\cos^{3} x', r'\sin x - \frac{\sin^{3} x}{3}', 'cos(x)**3', 'sin(x)-sin(x)**3/3')
P(g, 2, r'\sin(3x)\cos x', r'-\frac{\cos(4x)}{8} - \frac{\cos(2x)}{4}', 'sin(3*x)*cos(x)', '-cos(4*x)/8-cos(2*x)/4')
P(g, 2, r'\sin^{2} x \cos^{2} x', r'\frac{x}{8} - \frac{\sin(4x)}{32}', 'sin(x)**2*cos(x)**2', 'x/8-sin(4*x)/32')
P(g, 2, r'\frac{\cos x}{1 + \sin^{2} x}', r'\arctan(\sin x)', 'cos(x)/(1+sin(x)**2)', 'atan(sin(x))')
P(g, 2, r'\frac{\sin(2x)}{1 + \sin^{2} x}', r'\ln\left( 1 + \sin^{2} x \right)', 'sin(2*x)/(1+sin(x)**2)', 'log(1+sin(x)**2)')
P(g, 3, r'\sin^{3} x \cos^{2} x', r'\frac{\cos^{5} x}{5} - \frac{\cos^{3} x}{3}', 'sin(x)**3*cos(x)**2', 'cos(x)**5/5-cos(x)**3/3')
P(g, 3, r'\cos^{4} x', r'\frac{3x}{8} + \frac{\sin(2x)}{4} + \frac{\sin(4x)}{32}', 'cos(x)**4', '3*x/8+sin(2*x)/4+sin(4*x)/32')
P(g, 3, r'\tan^{3} x', r'\frac{\tan^{2} x}{2} + \ln|\cos x|', 'tan(x)**3', 'tan(x)**2/2+log(Abs(cos(x)))')
P(g, 3, r'\frac{1}{1 + \cos x}', r'\tan\frac{x}{2}', '1/(1+cos(x))', 'tan(x/2)')
P(g, 3, r'\frac{1}{\sin x}', r'\ln\left| \tan\frac{x}{2} \right|', '1/sin(x)', 'log(Abs(tan(x/2)))')

# ───────────────────────── 7. Integrali definiti
p = par('integrali-definiti', 'Integrali definiti', ['formula-fondamentale', 'integrali-elementari'])
g = gruppo(p, DEF)
DF(g, 1, r'\left( 3x^{2} - 2x + 1 \right)', '0', '2', '3*x**2-2*x+1', '0', '2', '6', '6')
DF(g, 1, r'\sqrt{x}', '1', '4', 'sqrt(x)', '1', '4', r'\frac{14}{3}', '14/3')
DF(g, 1, r'\sin x', '0', r'\pi', 'sin(x)', '0', 'pi', '2', '2')
DF(g, 1, r'e^{2x}', '0', '1', 'exp(2*x)', '0', '1', r'\frac{e^{2} - 1}{2}', '(E**2-1)/2')
DF(g, 1, r'\frac{1}{x}', '1', 'e', '1/x', '1', 'E', '1', '1')
DF(g, 1, r'\frac{1}{1 + x^{2}}', '0', '1', '1/(1+x**2)', '0', '1', r'\frac{\pi}{4}', 'pi/4')
DF(g, 1, r'\left( x + \frac{1}{x^{2}} \right)', '1', '2', 'x+1/x**2', '1', '2', '2', '2')
DF(g, 2, r'\frac{1}{\cos^{2} x}', '0', r'\frac{\pi}{4}', '1/cos(x)**2', '0', 'pi/4', '1', '1')
DF(g, 2, r'\frac{x}{x^{2} + 1}', '0', '1', 'x/(x**2+1)', '0', '1', r'\frac{\ln 2}{2}', 'log(2)/2')
DF(g, 2, r'\sin x \cos x', '0', r'\frac{\pi}{2}', 'sin(x)*cos(x)', '0', 'pi/2', r'\frac{1}{2}', '1/2')
DF(g, 2, r'x\sqrt{1 - x^{2}}', '0', '1', 'x*sqrt(1-x**2)', '0', '1', r'\frac{1}{3}', '1/3')
DF(g, 2, r'\frac{e^{x}}{e^{x} + 1}', '0', r'\ln 2', 'exp(x)/(exp(x)+1)', '0', 'log(2)', r'\ln\frac{3}{2}', 'log(3/2)')
DF(g, 2, r'\frac{1}{x(x + 1)}', '1', '2', '1/(x*(x+1))', '1', '2', r'\ln\frac{4}{3}', 'log(4/3)')
DF(g, 2, r'\frac{1}{\sqrt{1 - x^{2}}}', '0', r'\frac{1}{2}', '1/sqrt(1-x**2)', '0', '1/2', r'\frac{\pi}{6}', 'pi/6')
DF(g, 2, r'\cos^{2} x', '0', r'\frac{\pi}{2}', 'cos(x)**2', '0', 'pi/2', r'\frac{\pi}{4}', 'pi/4')
DF(g, 2, r'\frac{x}{\sqrt{x^{2} + 1}}', '0', r'\sqrt{3}', 'x/sqrt(x**2+1)', '0', 'sqrt(3)', '1', '1')
DF(g, 2, r'\frac{\ln x}{x}', '1', r'e^{2}', 'log(x)/x', '1', 'E**2', '2', '2')
DF(g, 2, r'\frac{1}{x^{2} + 4}', '0', '2', '1/(x**2+4)', '0', '2', r'\frac{\pi}{8}', 'pi/8')
DF(g, 3, r'\frac{x^{2}}{1 + x^{2}}', '0', '1', 'x**2/(1+x**2)', '0', '1', r'1 - \frac{\pi}{4}', '1-pi/4')
DF(g, 3, r'\tan x', '0', r'\frac{\pi}{3}', 'tan(x)', '0', 'pi/3', r'\ln 2', 'log(2)')
DF(g, 3, r'\frac{1}{x^{2} + 4x + 3}', '0', '1', '1/(x**2+4*x+3)', '0', '1', r'\frac{1}{2}\ln\frac{3}{2}', 'log(3/2)/2')
DF(g, 3, r'\sin^{3} x', '0', r'\pi', 'sin(x)**3', '0', 'pi', r'\frac{4}{3}', '4/3')

# ───────────────────────── 8. Integrali definiti per parti e per sostituzione
p = par('definiti-parti-sostituzione', 'Integrali definiti per parti e per sostituzione', ['per-parti', 'per-sostituzione', 'formula-fondamentale'], scheda=5)
g = gruppo(p, DEF)
DF(g, 1, r'x\, e^{x}', '0', '1', 'x*exp(x)', '0', '1', '1', '1')
DF(g, 1, r'\ln x', '1', 'e', 'log(x)', '1', 'E', '1', '1')
DF(g, 1, r'x\sin x', '0', r'\pi', 'x*sin(x)', '0', 'pi', r'\pi', 'pi')
DF(g, 2, r'x\cos x', '0', r'\frac{\pi}{2}', 'x*cos(x)', '0', 'pi/2', r'\frac{\pi}{2} - 1', 'pi/2-1')
DF(g, 2, r'x\ln x', '1', 'e', 'x*log(x)', '1', 'E', r'\frac{e^{2} + 1}{4}', '(E**2+1)/4')
DF(g, 2, r'x\, e^{-x}', '0', '1', 'x*exp(-x)', '0', '1', r'1 - \frac{2}{e}', '1-2/E')
DF(g, 2, r'x^{2} e^{x}', '0', '1', 'x**2*exp(x)', '0', '1', 'e - 2', 'E-2')
DF(g, 2, r'\frac{e^{\sqrt{x}}}{\sqrt{x}}', '1', '4', 'exp(sqrt(x))/sqrt(x)', '1', '4', r'2e^{2} - 2e', '2*E**2-2*E')
DF(g, 2, r'x\sqrt{x + 1}', '0', '3', 'x*sqrt(x+1)', '0', '3', r'\frac{116}{15}', '116/15')
DF(g, 2, r'\sqrt{4 - x^{2}}', '0', '2', 'sqrt(4-x**2)', '0', '2', r'\pi', 'pi')
DF(g, 3, r'\arctan x', '0', '1', 'atan(x)', '0', '1', r'\frac{\pi}{4} - \frac{\ln 2}{2}', 'pi/4-log(2)/2')
DF(g, 3, r'\ln^{2} x', '1', 'e', 'log(x)**2', '1', 'E', 'e - 2', 'E-2')
DF(g, 3, r'e^{x}\sin x', '0', r'\pi', 'exp(x)*sin(x)', '0', 'pi', r'\frac{e^{\pi} + 1}{2}', '(exp(pi)+1)/2')
DF(g, 3, r'\frac{\sqrt{x}}{1 + x}', '0', '4', 'sqrt(x)/(1+x)', '0', '4', r'4 - 2\arctan 2', '4-2*atan(2)')
DF(g, 3, r'\sqrt{e^{x} - 1}', '0', r'\ln 2', 'sqrt(exp(x)-1)', '0', 'log(2)', r'2 - \frac{\pi}{2}', '2-pi/2')
DF(g, 3, r'\frac{1}{e^{x} + 1}', '0', '1', '1/(exp(x)+1)', '0', '1', r'1 + \ln 2 - \ln(e + 1)', '1+log(2)-log(E+1)')
DF(g, 3, r'\sin\sqrt{x}', '0', r'\frac{\pi^{2}}{4}', 'sin(sqrt(x))', '0', 'pi**2/4', '2', '2')

# ───────────────────────── 9. Valore assoluto e simmetrie
p = par('valore-assoluto-e-simmetrie', 'Integrali con valore assoluto e simmetrie', ['proprieta-integrale', 'formula-fondamentale'], scheda=8)
g = gruppo(p, DEF)
DF(g, 1, r'|x - 1|', '-1', '3', 'Abs(x-1)', '-1', '3', '4', '4', tagli=('1',))
DF(g, 1, r'|x - 2|', '0', '3', 'Abs(x-2)', '0', '3', r'\frac{5}{2}', '5/2', tagli=('2',))
DF(g, 1, r'|\sin x|', '0', r'2\pi', 'Abs(sin(x))', '0', '2*pi', '4', '4', tagli=('pi',))
DF(g, 1, r'x\cos x', r'-\pi', r'\pi', 'x*cos(x)', '-pi', 'pi', '0', '0')
DF(g, 1, r'\left( x^{5} - 2x^{3} + 4 \right)', '-1', '1', 'x**5-2*x**3+4', '-1', '1', '8', '8')
DF(g, 2, r'\left| x^{2} - 4 \right|', '0', '3', 'Abs(x**2-4)', '0', '3', r'\frac{23}{3}', '23/3', tagli=('2',))
DF(g, 2, r'\left( x^{2}\sin x + \cos x \right)', r'-\frac{\pi}{2}', r'\frac{\pi}{2}', 'x**2*sin(x)+cos(x)', '-pi/2', 'pi/2', '2', '2')
DF(g, 2, r'\frac{\sin x}{1 + x^{2}}', '-1', '1', 'sin(x)/(1+x**2)', '-1', '1', '0', '0')
DF(g, 2, r'x\,|x|', '-1', '2', 'x*Abs(x)', '-1', '2', r'\frac{7}{3}', '7/3', tagli=('0',))
DF(g, 3, r'|x|\, e^{x}', '-1', '1', 'Abs(x)*exp(x)', '-1', '1', r'2 - \frac{2}{e}', '2-2/E', tagli=('0',))
DF(g, 3, r'|\ln x|', r'\frac{1}{e}', 'e', 'Abs(log(x))', '1/E', 'E', r'2 - \frac{2}{e}', '2-2/E', tagli=('1',))
DF(g, 3, r'\left| x^{2} + x \right|', '-2', '1', 'Abs(x**2+x)', '-2', '1', r'\frac{11}{6}', '11/6', tagli=('-1', '0'))
DF(g, 3, r'\left| e^{x} - 2 \right|', '0', '2', 'Abs(exp(x)-2)', '0', '2', r'e^{2} + 4\ln 2 - 7', 'E**2+4*log(2)-7', tagli=('log(2)',))
DF(g, 3, r'|\sin x - \cos x|', '0', r'\pi', 'Abs(sin(x)-cos(x))', '0', 'pi', r'2\sqrt{2}', '2*sqrt(2)', tagli=('pi/4',))

# ───────────────────────── 10. Aree
def area(f, h, a, b, v, tagli=(), chiusa=True):
    """Area fra y = f e y = h per a ≤ x ≤ b. chiusa=True: in a e in b le due curve si incontrano."""
    def prova():
        if chiusa and any(abs(_n(sy(f).subs(_x, sy(t)) - sy(h).subs(_x, sy(t)))) > _mp.mpf('1e-20') for t in (a, b)): return False
        return abs(_quad('Abs((%s)-(%s))' % (f, h), a, b, tagli) - _n(v)) < _mp.mpf('1e-12')
    return prova
p = par('aree', 'Aree di regioni piane', ['aree', 'formula-fondamentale'], scheda=6)
g = gruppo(p, 'Calcolare l\'area della regione limitata compresa tra le curve indicate.')
def AR(g, liv, testo, f, h, a, b, ris_tex, ris, tagli=(), chiusa=True):
    E(g, liv, '$$%s$$' % testo, ris_tex, area(f, h, a, b, ris, tagli, chiusa), [num('Area', ris_tex)], veri=[ris])
AR(g, 1, r'y = x^{2} - 4x, \qquad y = 0', 'x**2-4*x', '0', '0', '4', r'\frac{32}{3}', '32/3')
AR(g, 1, r'y = x^{2}, \qquad y = x', 'x**2', 'x', '0', '1', r'\frac{1}{6}', '1/6')
AR(g, 1, r'y = x^{2}, \qquad y = 2 - x^{2}', 'x**2', '2-x**2', '-1', '1', r'\frac{8}{3}', '8/3')
AR(g, 1, r'y = x^{2}, \qquad y = x + 2', 'x**2', 'x+2', '-1', '2', r'\frac{9}{2}', '9/2')
AR(g, 1, r'y = x^{2}, \qquad y = \sqrt{x}', 'x**2', 'sqrt(x)', '0', '1', r'\frac{1}{3}', '1/3')
AR(g, 2, r'y = \sqrt{x}, \qquad y = \frac{x}{2}', 'sqrt(x)', 'x/2', '0', '4', r'\frac{4}{3}', '4/3')
AR(g, 2, r'y = x^{3} - x, \qquad y = 0', 'x**3-x', '0', '-1', '1', r'\frac{1}{2}', '1/2', tagli=('0',))
AR(g, 2, r'y = x^{3}, \qquad y = 4x', 'x**3', '4*x', '-2', '2', '8', '8', tagli=('0',))
AR(g, 2, r'y = 6x - x^{2}, \qquad y = x^{2}', '6*x-x**2', 'x**2', '0', '3', '9', '9')
AR(g, 3, r'y = \frac{4}{x}, \qquad y = 5 - x', '4/x', '5-x', '1', '4', r'\frac{15}{2} - 8\ln 2', '15/2-8*log(2)')
AR(g, 3, r'y = |x|, \qquad y = 2 - x^{2}', 'Abs(x)', '2-x**2', '-1', '1', r'\frac{7}{3}', '7/3', tagli=('0',))
AR(g, 3, r'y = \sin x, \qquad y = \frac{2}{\pi}x, \qquad 0 \leq x \leq \frac{\pi}{2}', 'sin(x)', '2*x/pi', '0', 'pi/2', r'1 - \frac{\pi}{4}', '1-pi/4')

g = gruppo(p, 'Calcolare l\'area della regione delimitata dalle curve e dalle rette indicate.')
AR(g, 1, r'y = \frac{1}{x}, \qquad y = 0, \qquad x = 1, \qquad x = e', '1/x', '0', '1', 'E', '1', '1', chiusa=False)
AR(g, 2, r'y = e^{x}, \qquad y = e^{-x}, \qquad x = 1', 'exp(x)', 'exp(-x)', '0', '1', r'e + \frac{1}{e} - 2', 'E+1/E-2', chiusa=False)
AR(g, 2, r'y = \ln x, \qquad y = 0, \qquad x = e', 'log(x)', '0', '1', 'E', '1', '1', chiusa=False)
AR(g, 2, r'y = \frac{1}{1 + x^{2}}, \qquad y = 0, \qquad x = -1, \qquad x = 1', '1/(1+x**2)', '0', '-1', '1', r'\frac{\pi}{2}', 'pi/2', chiusa=False)
AR(g, 2, r'y = \sin x, \qquad y = \cos x, \qquad x = \frac{\pi}{4}, \qquad x = \frac{5\pi}{4}', 'sin(x)', 'cos(x)', 'pi/4', '5*pi/4', r'2\sqrt{2}', '2*sqrt(2)')

# ───────────────────────── 11. Media integrale
def media(f, a, b, v):
    def prova(): return abs(_quad(f, a, b) / (_n(b) - _n(a)) - _n(v)) < _mp.mpf('1e-12')
    return prova
p = par('media-integrale', 'Media integrale', ['teorema-della-media', 'formula-fondamentale'])
g = gruppo(p, "Calcolare la media integrale della funzione nell'intervallo indicato.")
def ME(g, liv, ftex, f, itex, a, b, ris_tex, ris):
    E(g, liv, r'$$f(x) = %s, \qquad %s$$' % (ftex, itex), ris_tex, media(f, a, b, ris), [num('Media integrale', ris_tex)], veri=[ris], formule=[('funzione', ftex, f)])
ME(g, 1, r'x^{2}', 'x**2', '[0, 3]', '0', '3', '3', '3')
ME(g, 1, r'\sin x', 'sin(x)', r'[0, \pi]', '0', 'pi', r'\frac{2}{\pi}', '2/pi')
ME(g, 1, r'\sqrt{x}', 'sqrt(x)', '[0, 4]', '0', '4', r'\frac{4}{3}', '4/3')
ME(g, 1, r'e^{x}', 'exp(x)', '[0, 2]', '0', '2', r'\frac{e^{2} - 1}{2}', '(E**2-1)/2')
ME(g, 2, r'\frac{1}{x}', '1/x', '[1, e]', '1', 'E', r'\frac{1}{e - 1}', '1/(E-1)')
ME(g, 2, r'\cos^{2} x', 'cos(x)**2', r'[0, \pi]', '0', 'pi', r'\frac{1}{2}', '1/2')
ME(g, 2, r'x\, e^{x}', 'x*exp(x)', '[0, 1]', '0', '1', '1', '1')
ME(g, 2, r'\frac{1}{1 + x^{2}}', '1/(1+x**2)', '[-1, 1]', '-1', '1', r'\frac{\pi}{4}', 'pi/4')
ME(g, 3, r'\ln x', 'log(x)', r'\left[ 1, e^{2} \right]', '1', 'E**2', r'\frac{e^{2} + 1}{e^{2} - 1}', '(E**2+1)/(E**2-1)')

def punto_media(f, a, b, c):
    """c è l'unico punto di [a, b] in cui f vale la media integrale."""
    def prova():
        ff = sy(f); m = _sp.integrate(ff, (_x, sy(a), sy(b))) / (sy(b) - sy(a))
        sol = _sp.solveset(_sp.Eq(ff, m), _x, _sp.Interval(sy(a), sy(b)))
        return isinstance(sol, _sp.FiniteSet) and len(sol) == 1 and _sp.simplify(list(sol)[0] - sy(c)) == 0
    return prova
g = gruppo(p, r"Determinare il punto $c$ dell'intervallo in cui la funzione assume il valore della sua media integrale.")
def PM(g, liv, ftex, f, itex, a, b, ctex, c):
    E(g, liv, r'$$f(x) = %s, \qquad %s$$' % (ftex, itex), 'c = ' + ctex, punto_media(f, a, b, c), [num('$c$', ctex)], veri=[c])
PM(g, 2, r'x^{2}', 'x**2', '[0, 3]', '0', '3', r'\sqrt{3}', 'sqrt(3)')
PM(g, 2, r'\sqrt{x}', 'sqrt(x)', '[0, 9]', '0', '9', '4', '4')
PM(g, 3, r'3x^{2} - 2x', '3*x**2-2*x', '[0, 2]', '0', '2', r'\frac{1 + \sqrt{7}}{3}', '(1+sqrt(7))/3')

# ───────────────────────── 12. Funzioni integrali
_t = _sp.symbols('t', real=True)
def der_integrale(h, a, b, d):
    """F(x) = integrale di h(t) fra a(x) e b(x): la derivata dichiarata d si confronta con la derivata numerica di F in tre punti."""
    def prova():
        _mp.mp.dps = 30
        hh = _sp.lambdify(_t, _sp.sympify(h, locals={'t': _t, 'e': _sp.E}), 'mpmath')
        aa, bb, dd = (_sp.lambdify(_x, sy(u), 'mpmath') for u in (a, b, d))
        F = lambda v: _mp.quad(hh, [aa(v), bb(v)])
        return all(abs(_mp.diff(F, v) - dd(v)) < _mp.mpf('1e-9') for v in (_mp.mpf('0.7'), _mp.mpf('1.3'), _mp.mpf('1.9')))
    return prova
p = par('funzioni-integrali', 'Funzioni integrali', ['funzione-integrale', 'teorema-fondamentale', 'estremi-variabili'], scheda=7)
g = gruppo(p, 'Calcolare la derivata delle seguenti funzioni integrali.')
def FI(g, liv, a_tex, b_tex, h_tex, h, a, b, d_tex, d):
    E(g, liv, r'$$F(x) = \int_{%s}^{%s} %s \, dt$$' % (a_tex, b_tex, h_tex), "F'(x) = " + d_tex, der_integrale(h, a, b, d), [fun("$F'(x)$", d)], formule=[('risultato', d_tex, d)])
FI(g, 1, '0', 'x', r'\sqrt{1 + t^{2}}', 'sqrt(1+t**2)', '0', 'x', r'\sqrt{1 + x^{2}}', 'sqrt(1+x**2)')
FI(g, 1, '1', 'x', r'\frac{\ln t}{1 + t}', 'log(t)/(1+t)', '1', 'x', r'\frac{\ln x}{1 + x}', 'log(x)/(1+x)')
FI(g, 2, '0', '2x', r'\cos\left( t^{2} \right)', 'cos(t**2)', '0', '2*x', r'2\cos\left( 4x^{2} \right)', '2*cos(4*x**2)')
FI(g, 2, '0', 'x^{2}', r'\frac{\sin t}{1 + t}', 'sin(t)/(1+t)', '0', 'x**2', r'\frac{2x\sin\left( x^{2} \right)}{1 + x^{2}}', '2*x*sin(x**2)/(1+x**2)')
FI(g, 2, 'x', '1', r'e^{t^{2}}', 'exp(t**2)', 'x', '1', r'-e^{x^{2}}', '-exp(x**2)')
FI(g, 2, '0', r'\sin x', r'\sqrt{1 + t^{3}}', 'sqrt(1+t**3)', '0', 'sin(x)', r'\cos x\sqrt{1 + \sin^{3} x}', 'cos(x)*sqrt(1+sin(x)**3)')
FI(g, 2, '0', 'e^{x}', r'\frac{1}{1 + t^{2}}', '1/(1+t**2)', '0', 'exp(x)', r'\frac{e^{x}}{1 + e^{2x}}', 'exp(x)/(1+exp(2*x))')
FI(g, 3, 'x', '2x', r'e^{-t^{2}}', 'exp(-t**2)', 'x', '2*x', r'2e^{-4x^{2}} - e^{-x^{2}}', '2*exp(-4*x**2)-exp(-x**2)')
FI(g, 3, 'x^{2}', 'x^{3}', r'\ln\left( 1 + t^{2} \right)', 'log(1+t**2)', 'x**2', 'x**3', r'3x^{2}\ln\left( 1 + x^{6} \right) - 2x\ln\left( 1 + x^{4} \right)', '3*x**2*log(1+x**6)-2*x*log(1+x**4)')
FI(g, 3, '-x', 'x', r'\cos\left( t^{2} \right)', 'cos(t**2)', '-x', 'x', r'2\cos\left( x^{2} \right)', '2*cos(x**2)')

def lim_integrale(h, b, den, v):
    """Limite per x → 0 di (integrale di h fra 0 e b(x)) / den(x): lo sviluppo di h si integra termine a termine."""
    def prova():
        hh = _sp.sympify(h, locals={'t': _t, 'e': _sp.E})
        num_ = _sp.integrate(_sp.series(hh, _t, 0, 12).removeO(), (_t, 0, sy(b)))
        return _sp.simplify(_sp.limit(num_ / sy(den), _x, 0) - sy(v)) == 0
    return prova
g = gruppo(p, 'Calcolare i seguenti limiti.')
def LI(g, liv, b_tex, h_tex, den_tex, h, b, den, ris_tex, ris):
    E(g, liv, r'$$\lim_{x \to 0} \frac{\displaystyle\int_{0}^{%s} %s \, dt}{%s}$$' % (b_tex, h_tex, den_tex), ris_tex, lim_integrale(h, b, den, ris), [num('Valore del limite', ris_tex)], veri=[ris])
LI(g, 1, 'x', r'e^{t^{2}}', 'x', 'exp(t**2)', 'x', 'x', '1', '1')
LI(g, 2, 'x', r'(1 - \cos t)', r'x^{3}', '1-cos(t)', 'x', 'x**3', r'\frac{1}{6}', '1/6')
LI(g, 2, 'x', r'\arctan t', r'x^{2}', 'atan(t)', 'x', 'x**2', r'\frac{1}{2}', '1/2')
LI(g, 3, 'x^{2}', r'\sin t', r'x^{4}', 'sin(t)', 'x**2', 'x**4', r'\frac{1}{2}', '1/2')
LI(g, 3, 'x', r't\, e^{t}', r'1 - \cos x', 't*exp(t)', 'x', '1-cos(x)', '1', '1')
def lim_resto(v):
    def prova():
        num_ = _x - _sp.integrate(_sp.series(_sp.cos(_t**2), _t, 0, 14).removeO(), (_t, 0, _x))
        return _sp.simplify(_sp.limit(num_ / _x**5, _x, 0) - sy(v)) == 0
    return prova
E(g, 3, r'$$\lim_{x \to 0} \frac{x - \displaystyle\int_{0}^{x} \cos\left( t^{2} \right) dt}{x^{5}}$$', r'\frac{1}{10}', lim_resto('1/10'), [num('Valore del limite', r'\frac{1}{10}')], veri=['1/10'])

def estremi_F(h, massimi, minimi, dominio=_sp.S.Reals):
    """F(x) = integrale di h: F' = h. I punti in cui h cambia segno sono i punti di estremo di F."""
    def prova():
        d = sy(h); staz = _sp.solveset(d, _x, dominio)
        if not isinstance(staz, _sp.FiniteSet): return False
        mx, mn = set(), set()
        for c in staz:
            s, dd = d.subs(_x, c - _sp.Rational(1, 1000)).evalf(), d.subs(_x, c + _sp.Rational(1, 1000)).evalf()
            if s > 0 and dd < 0: mx.add(c)
            if s < 0 and dd > 0: mn.add(c)
        uguale = lambda A, B: len(A) == len(B) and all(any(_sp.simplify(a - sy(b)) == 0 for a in A) for b in B)
        return uguale(mx, massimi) and uguale(mn, minimi)
    return prova
g = gruppo(p, 'Determinare i punti di massimo locale e i punti di minimo locale della funzione integrale.')
E(g, 2, r'$$F(x) = \int_{0}^{x} \left( t^{2} - 4 \right) dt$$', r'\text{massimo locale in } x = -2, \qquad \text{minimo locale in } x = 2', estremi_F('x**2-4', ['-2'], ['2']), [val('Punti di massimo locale', ['-2']), val('Punti di minimo locale', ['2'])], veri=[['-2'], ['2']])
E(g, 3, r'$$F(x) = \int_{0}^{x} t\,(t - 3)\, e^{-t^{2}} \, dt$$', r'\text{massimo locale in } x = 0, \qquad \text{minimo locale in } x = 3', estremi_F('x*(x-3)*exp(-x**2)', ['0'], ['3']), [val('Punti di massimo locale', ['0']), val('Punti di minimo locale', ['3'])], veri=[['0'], ['3']])
NAT = ['un punto di massimo locale', 'un punto di minimo locale']
g = gruppo(p, 'La funzione integrale ha un solo punto di estremo locale. Determinarlo e stabilirne la natura.')
E(g, 2, r'$$F(x) = \int_{0}^{x} (t - 1)\, e^{t} \, dt$$', r'x = 1, \ \text{punto di minimo locale}', estremi_F('(x-1)*exp(x)', [], ['1']), [num('Punto di estremo', '1'), scelta('Il punto è', NAT, NAT[1])], veri=['1', None])
E(g, 3, r'$$F(x) = \int_{1}^{x} \frac{\ln t}{1 + t^{2}} \, dt, \qquad x > 0$$', r'x = 1, \ \text{punto di minimo locale}', estremi_F('log(x)/(1+x**2)', [], ['1'], _sp.Interval.open(0, _sp.oo)), [num('Punto di estremo', '1'), scelta('Il punto è', NAT, NAT[1])], veri=['1', None])
E(g, 3, r'$$F(x) = \int_{0}^{x} \frac{2 - t}{1 + t^{2}} \, dt$$', r'x = 2, \ \text{punto di massimo locale}', estremi_F('(2-x)/(1+x**2)', ['2'], []), [num('Punto di estremo', '2'), scelta('Il punto è', NAT, NAT[0])], veri=['2', None])
