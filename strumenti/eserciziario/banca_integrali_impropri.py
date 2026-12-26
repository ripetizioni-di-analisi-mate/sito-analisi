# Eserciziario: Analisi 1 · Integrali impropri.
import mpmath as _mp
from attrezzi import *
from attrezzi import _sp, _x

MATERIA, ARGOMENTO = 'analisi-1', 'integrali-impropri'
PARAGRAFI = nuova_banca()
oo = _sp.oo
_a = _sp.symbols('a', real=True)
def F(f, **k): return _sp.sympify(f, locals={'x': _x, 'e': _sp.E, 'cbrt': _sp.cbrt, 'a': _a, **k})
def _e(t): return _mp.inf if t in ('+oo', 'oo') else -_mp.inf if t == '-oo' else _mp.mpf(_sp.N(sy(t), 40))
def integrale(tex, a_tex, b_tex): return r'$$\int_{%s}^{%s} %s \, dx$$' % (a_tex, b_tex, tex)

# ───────── valori
def valore(f, a, b, v, tagli=()):
    def prova():
        _mp.mp.dps = 30
        if abs(_mp.quad(_sp.lambdify(_x, F(f), 'mpmath'), [_e(a), *[_e(t) for t in tagli], _e(b)]) - _e(v)) < _mp.mpf('1e-10'): return True
        # integrali che la quadratura numerica approssima male (decadimento logaritmico, singolarità forti): calcolo esatto
        est = lambda t: oo if t in ('+oo', 'oo') else -oo if t == '-oo' else sy(t)
        return _sp.simplify(_sp.integrate(F(f), (_x, est(a), est(b))) - sy(v)) == 0
    return prova
def VI(g, liv, tex, a_tex, b_tex, f, a, b, ris, ris_tex=None, tagli=()):
    E(g, liv, integrale(tex, a_tex, b_tex), ris_tex or tx(ris), valore(f, a, b, ris, tagli), [num("Valore dell'integrale", ris_tex or tx(ris))], veri=[ris], formule=[('integranda', tex, f)])
INF = r'+\infty'
p = par('intervalli-illimitati', 'Integrali su intervalli illimitati', ['integrale-su-intervallo-illimitato'], scheda=1)
g = gruppo(p, 'Calcolare i seguenti integrali impropri.')
VI(g, 1, r'\frac{1}{x^{2}}', '1', INF, '1/x**2', '1', 'oo', '1')
VI(g, 1, r'e^{-x}', '1', INF, 'exp(-x)', '1', 'oo', '1/E', r'\frac{1}{e}')
VI(g, 1, r'\frac{1}{x\sqrt{x}}', '1', INF, '1/(x*sqrt(x))', '1', 'oo', '2')
VI(g, 1, r'\frac{1}{x^{2}}', '2', INF, '1/x**2', '2', 'oo', '1/2')
VI(g, 1, r'e^{x}', r'-\infty', '0', 'exp(x)', '-oo', '0', '1')
VI(g, 1, r'\frac{1}{(1 + x)^{2}}', '0', INF, '1/(1+x)**2', '0', 'oo', '1')
VI(g, 1, r'\frac{1}{x^{5}}', '1', INF, '1/x**5', '1', 'oo', '1/4')
VI(g, 2, r'x\, e^{-x}', '0', INF, 'x*exp(-x)', '0', 'oo', '1')
VI(g, 2, r'\frac{1}{x^{2} + 4}', '0', INF, '1/(x**2+4)', '0', 'oo', 'pi/4')
VI(g, 2, r'\frac{1}{x(x + 1)}', '1', INF, '1/(x*(x+1))', '1', 'oo', 'log(2)')
VI(g, 2, r'e^{-x}\sin x', '0', INF, 'exp(-x)*sin(x)', '0', 'oo', '1/2')
VI(g, 2, r'\frac{\ln x}{x^{2}}', '1', INF, 'log(x)/x**2', '1', 'oo', '1')
VI(g, 2, r'\frac{1}{x\ln^{2} x}', 'e', INF, '1/(x*log(x)**2)', 'E', 'oo', '1')
VI(g, 2, r'\frac{x}{\left( 1 + x^{2} \right)^{2}}', '0', INF, 'x/(1+x**2)**2', '0', 'oo', '1/2')
VI(g, 2, r'\frac{1}{x^{2} + 2x + 2}', r'-\infty', INF, '1/(x**2+2*x+2)', '-oo', 'oo', 'pi')
VI(g, 2, r'e^{-\sqrt{x}}', '0', INF, 'exp(-sqrt(x))', '0', 'oo', '2')
VI(g, 2, r'\frac{1}{x^{2} - 1}', '2', INF, '1/(x**2-1)', '2', 'oo', 'log(3)/2', r'\frac{\ln 3}{2}')
VI(g, 3, r'x^{3} e^{-x^{2}}', '0', INF, 'x**3*exp(-x**2)', '0', 'oo', '1/2')
VI(g, 3, r'\frac{1}{e^{x} + 1}', '0', INF, '1/(exp(x)+1)', '0', 'oo', 'log(2)')
VI(g, 3, r'\frac{\arctan x}{x^{2}}', '1', INF, 'atan(x)/x**2', '1', 'oo', 'pi/4+log(2)/2', r'\frac{\pi}{4} + \frac{\ln 2}{2}')
VI(g, 3, r'e^{-2x}\cos x', '0', INF, 'exp(-2*x)*cos(x)', '0', 'oo', '2/5')
VI(g, 3, r'\frac{1}{x^{2}(x + 1)}', '1', INF, '1/(x**2*(x+1))', '1', 'oo', '1-log(2)', r'1 - \ln 2')
VI(g, 3, r'e^{-|x|}', r'-\infty', INF, 'exp(-Abs(x))', '-oo', 'oo', '2', tagli=('0',))

p = par('funzioni-illimitate', 'Integrali di funzioni illimitate', ['integrale-di-funzione-illimitata'], scheda=2)
g = gruppo(p, 'Calcolare i seguenti integrali impropri.')
VI(g, 1, r'\frac{1}{\sqrt[3]{x}}', '0', '1', '1/cbrt(x)', '0', '1', '3/2')
VI(g, 1, r'\frac{1}{\sqrt{x}}', '0', '4', '1/sqrt(x)', '0', '4', '4')
VI(g, 1, r'\frac{1}{\sqrt{x - 1}}', '1', '2', '1/sqrt(x-1)', '1', '2', '2')
VI(g, 1, r'\frac{1}{\sqrt[3]{x}}', '0', '8', '1/cbrt(x)', '0', '8', '6')
VI(g, 1, r'\frac{1}{\sqrt[4]{x^{3}}}', '0', '1', 'x**(-Rational(3,4))', '0', '1', '4')
VI(g, 2, r'x\ln x', '0', '1', 'x*log(x)', '0', '1', '-1/4')
VI(g, 2, r'\frac{1}{\sqrt{1 - x^{2}}}', '0', '1', '1/sqrt(1-x**2)', '0', '1', 'pi/2')
VI(g, 2, r'\frac{x}{\sqrt{1 - x^{2}}}', '0', '1', 'x/sqrt(1-x**2)', '0', '1', '1')
VI(g, 2, r'\ln x', '0', 'e', 'log(x)', '0', 'E', '0')
VI(g, 2, r'\frac{\ln x}{\sqrt{x}}', '0', '1', 'log(x)/sqrt(x)', '0', '1', '-4')
VI(g, 2, r'\frac{1}{\sqrt{5 - x}}', '1', '5', '1/sqrt(5-x)', '1', '5', '4')
VI(g, 2, r'\frac{\cos x}{\sqrt{\sin x}}', '0', r'\frac{\pi}{2}', 'cos(x)/sqrt(sin(x))', '0', 'pi/2', '2')
VI(g, 2, r'\frac{e^{\sqrt{x}}}{\sqrt{x}}', '0', '1', 'exp(sqrt(x))/sqrt(x)', '0', '1', '2*E-2', '2e - 2')
VI(g, 3, r'\ln^{2} x', '0', '1', 'log(x)**2', '0', '1', '2')
VI(g, 3, r'\frac{1}{\sqrt{x(1 - x)}}', '0', '1', '1/sqrt(x*(1-x))', '0', '1', 'pi')
VI(g, 3, r'\frac{\arcsin x}{\sqrt{1 - x^{2}}}', '0', '1', 'asin(x)/sqrt(1-x**2)', '0', '1', 'pi**2/8')
VI(g, 3, r'\frac{1}{\sqrt{1 - x^{2}}}', '-1', '1', '1/sqrt(1-x**2)', '-1', '1', 'pi')
VI(g, 3, r'\ln(1 - x)', '0', '1', 'log(1-x)', '0', '1', '-1')
VI(g, 3, r'\frac{x}{\sqrt{x^{2} - 1}}', '1', '2', 'x/sqrt(x**2-1)', '1', '2', 'sqrt(3)')

# ───────── carattere
CD = ['converge', 'diverge']
def _vals(f, dove, ks):
    """Valori di f avvicinandosi al punto critico: dove = 'oo' oppure (a, lato) con lato ±1."""
    _mp.mp.dps = 60
    if dove == 'oo': return [f(_mp.mpf(10) ** k) for k in ks]
    a, lato = dove; return [f(_e(a) + lato * _mp.mpf(10) ** (-k)) for k in ks]
def ordine(f, dove, via):
    """True se l'integrale converge nel punto critico, secondo il confronto dichiarato; None se il confronto non regge.
    via: ('p', p, c) f ~ c/x^p (oppure c/|x-a|^p); ('log', beta, c) f ~ c/(x ln^beta x) all'infinito; ('piccolo', q) f·x^q → 0 (|x-a|^q);
    ('grande', q) f·x^q → +∞; ('limitata',) f ha limite finito nel punto."""
    ff = F(f); var = _x if dove == 'oo' else _sp.Abs(_x - sy(dove[0]))
    inf = dove == 'oo'; t = via[0]
    if t == 'p':
        pp, c = sy(via[1]), sy(via[2]); h = _sp.lambdify(_x, ff * var ** pp, 'mpmath'); cv = _mp.mpf(_sp.N(c, 50))
        d = [abs(v - cv) for v in _vals(h, dove, (4, 8, 12))]
        if not (c != 0 and (max(d) < _mp.mpf('1e-30') or (d[2] < d[1] < d[0] and d[2] < 1e-3 * abs(cv)))): return None
        return bool(pp > 1) if inf else bool(pp < 1)
    if t == 'log':
        b, c = sy(via[1]), sy(via[2]); h = _sp.lambdify(_x, ff * var * _sp.Abs(_sp.log(var)) ** b, 'mpmath'); cv = _mp.mpf(_sp.N(c, 50))
        d = [abs(v - cv) for v in _vals(h, dove, (30, 90, 270))]
        if not (max(d) < _mp.mpf('1e-30') or (d[2] < d[1] < d[0] and d[2] < 2e-2 * abs(cv))): return None
        return bool(b > 1)
    if t in ('piccolo', 'grande'):
        q = sy(via[1]); h = _sp.lambdify(_x, _sp.Abs(ff) * var ** q, 'mpmath'); v = _vals(h, dove, (6, 12, 24, 48))
        if t == 'piccolo': return True if (v[3] < v[2] < v[1] < v[0] and v[3] < 1e-3 and (q > 1 if inf else q < 1)) else None
        return False if (v[3] > v[2] > v[1] > v[0] and v[3] > 20 and (q <= 1 if inf else q >= 1)) else None
    if t in ('magg', 'min'):
        # |f| ≤ g (integrale di g convergente) oppure f ≥ g ≥ 0 (integrale di g divergente), nei punti provati vicino al punto critico
        h, gg = _sp.lambdify(_x, ff, 'mpmath'), _sp.lambdify(_x, F(via[1]), 'mpmath'); _mp.mp.dps = 30
        pts = [_mp.mpf(10) ** (k / _mp.mpf(7)) + _mp.mpf(k) / 13 for k in range(1, 60)] if inf else [_e(dove[0]) + dove[1] * _mp.mpf(10) ** (-k / _mp.mpf(5)) for k in range(1, 60)]
        esito = ordine(via[1], dove, ('p', via[2], via[3]))
        if t == 'magg': return True if esito is True and all(abs(h(u)) <= gg(u) * (1 + 1e-12) for u in pts) else None
        return False if esito is False and all(h(u) >= gg(u) * (1 - 1e-12) >= 0 for u in pts) else None
    if t == 'limitata':
        h = _sp.lambdify(_x, ff, 'mpmath'); v = _vals(h, dove, (6, 12, 24))
        return True if (not inf and abs(v[2] - v[1]) < abs(v[1] - v[0]) + _mp.mpf('1e-40') and abs(v[2]) < 1e6) else None
def carattere(f, punti, attesa):
    def prova():
        esiti = [ordine(f, dove, via) for dove, via in punti]
        return None not in esiti and all(esiti) == attesa
    return prova
def pot(base, pp):
    pp = sy(pp)
    return base if pp == 1 else r'\sqrt{%s}' % base if pp == _sp.Rational(1, 2) else '%s^{%s}' % (('(%s)' % base) if len(base) > 1 else base, tx(pp))
def fraz(c, den):
    c = sy(c); s = '-' if c < 0 else ''; c = abs(c)
    if c.is_Rational: return s + r'\frac{%s}{%s}' % (c.p, den if c.q == 1 else '%s%s' % (c.q, den))
    return s + r'\frac{%s}{%s}' % (tx(c), den)
def motivo(dove, via):
    base = 'x' if dove == 'oo' else ('x' if sy(dove[0]) == 0 else ('x - %s' % tx(dove[0]) if dove[1] > 0 else '%s - x' % tx(dove[0])))
    verso = r'x \to +\infty' if dove == 'oo' else r'x \to %s^{%s}' % (tx(dove[0]), '+' if dove[1] > 0 else '-')
    t = via[0]
    if t == 'p': return r'f(x) \sim %s \text{ per } %s' % (fraz(via[2], pot(base, via[1])), verso)
    if t == 'log': return r'f(x) \sim %s \text{ per } %s' % (fraz(via[2], 'x' + ('' if sy(via[1]) == 0 else r'\ln x' if sy(via[1]) == 1 else r'\sqrt{\ln x}' if sy(via[1]) == _sp.Rational(1, 2) else r'\ln^{%s} x' % tx(via[1]))), verso)
    if t == 'piccolo': return r'%s\, f(x) \to 0 \text{ per } %s' % (pot(base, via[1]), verso)
    if t == 'grande': return r'%s\, |f(x)| \to +\infty \text{ per } %s' % (pot(base, via[1]), verso)
    if t == 'magg': return r'|f(x)| \leq %s' % via[4]
    if t == 'min': return r'f(x) \geq %s' % via[4]
    return r'f \text{ ha limite finito per } %s' % verso
def CI(g, liv, tex, a_tex, b_tex, f, punti, attesa, nota=None):
    r = nota or (r'\text{L’integrale %s: } ' % ('converge' if attesa else 'diverge') + r', \qquad '.join(motivo(d, v) for d, v in punti if attesa or ordine(f, d, v) is False))
    E(g, liv, integrale(tex, a_tex, b_tex), r, carattere(f, punti, attesa), [scelta("L'integrale", CD, CD[0] if attesa else CD[1], fisso=True)], formule=[('integranda', tex, f)])
def oo_(*via): return [('oo', via)]
def z(*via, a='0', lato=1): return [((a, lato), via)]
CAR = 'Stabilire il carattere dei seguenti integrali impropri.'
p = par('carattere-all-infinito', "Carattere di integrali su intervalli illimitati", ['integrali-campione', 'criterio-del-confronto', 'confronto-asintotico', 'campione-logaritmico'], scheda=3)
g = gruppo(p, CAR)
CI(g, 1, r'\frac{1}{x^{2} + 1}', '1', INF, '1/(x**2+1)', oo_('p', '2', '1'), True)
CI(g, 1, r'\frac{1}{\sqrt{x}}', '1', INF, '1/sqrt(x)', oo_('p', '1/2', '1'), False)
CI(g, 1, r'\frac{x}{x^{2} + 1}', '1', INF, 'x/(x**2+1)', oo_('p', '1', '1'), False)
CI(g, 1, r'\frac{1}{x^{3} + 1}', '1', INF, '1/(x**3+1)', oo_('p', '3', '1'), True)
CI(g, 1, r'\frac{2x + 1}{x^{2} + 3}', '1', INF, '(2*x+1)/(x**2+3)', oo_('p', '1', '2'), False)
CI(g, 1, r'\frac{\sqrt{x}}{x^{2} + 1}', '1', INF, 'sqrt(x)/(x**2+1)', oo_('p', '3/2', '1'), True)
CI(g, 1, r'\frac{1}{\sqrt[3]{x^{2} + 1}}', '1', INF, '1/cbrt(x**2+1)', oo_('p', '2/3', '1'), False)
CI(g, 2, r'\frac{x^{2}}{x^{4} + 1}', '1', INF, 'x**2/(x**4+1)', oo_('p', '2', '1'), True)
CI(g, 2, r'\frac{1}{\sqrt{x^{3} + 1}}', '1', INF, '1/sqrt(x**3+1)', oo_('p', '3/2', '1'), True)
CI(g, 2, r'\sin\frac{1}{x}', '1', INF, 'sin(1/x)', oo_('p', '1', '1'), False)
CI(g, 2, r'\left( 1 - \cos\frac{1}{x} \right)', '1', INF, '1-cos(1/x)', oo_('p', '2', '1/2'), True)
CI(g, 2, r'\ln\left( 1 + \frac{1}{x^{2}} \right)', '1', INF, 'log(1+1/x**2)', oo_('p', '2', '1'), True)
CI(g, 2, r'\frac{\arctan x}{x}', '1', INF, 'atan(x)/x', oo_('p', '1', 'pi/2'), False)
CI(g, 2, r'\arctan\frac{1}{x}', '1', INF, 'atan(1/x)', oo_('p', '1', '1'), False)
CI(g, 2, r'\frac{e^{\frac{1}{x}} - 1}{x}', '1', INF, '(exp(1/x)-1)/x', oo_('p', '2', '1'), True)
CI(g, 2, r'\left( \sqrt{x + 1} - \sqrt{x} \right)', '1', INF, 'sqrt(x+1)-sqrt(x)', oo_('p', '1/2', '1/2'), False)
CI(g, 2, r'x\, e^{-x}', '1', INF, 'x*exp(-x)', oo_('piccolo', '2'), True)
CI(g, 2, r'e^{-x^{2}}', '1', INF, 'exp(-x**2)', oo_('piccolo', '2'), True)
CI(g, 2, r'\frac{1}{x\ln x}', '2', INF, '1/(x*log(x))', oo_('log', '1', '1'), False)
CI(g, 2, r'\frac{1}{x\ln^{2} x}', '2', INF, '1/(x*log(x)**2)', oo_('log', '2', '1'), True)
CI(g, 2, r'\frac{\sin x}{x\sqrt{x}}', '1', INF, 'sin(x)/(x*sqrt(x))', oo_('magg', '1/(x*sqrt(x))', '3/2', '1', r'\frac{1}{x\sqrt{x}}'), True, nota=r'\text{L’integrale converge assolutamente: } |f(x)| \leq \frac{1}{x\sqrt{x}}')
CI(g, 2, r'\frac{\cos\left( x^{2} \right)}{x^{2}}', '1', INF, 'cos(x**2)/x**2', oo_('magg', '1/x**2', '2', '1', r'\frac{1}{x^{2}}'), True, nota=r'\text{L’integrale converge assolutamente: } |f(x)| \leq \frac{1}{x^{2}}')
CI(g, 3, r'\left( \sqrt{x^{2} + 1} - x \right)', '1', INF, 'sqrt(x**2+1)-x', oo_('p', '1', '1/2'), False)
CI(g, 3, r'\left( \frac{1}{x} - \sin\frac{1}{x} \right)', '1', INF, '1/x-sin(1/x)', oo_('p', '3', '1/6'), True)
CI(g, 3, r'x^{10} e^{-x}', '1', INF, 'x**10*exp(-x)', oo_('piccolo', '2'), True)
CI(g, 3, r'\frac{1}{x\sqrt{\ln x}}', '2', INF, '1/(x*sqrt(log(x)))', oo_('log', '1/2', '1'), False)
CI(g, 3, r'\frac{\ln x}{x^{2}}', '1', INF, 'log(x)/x**2', oo_('piccolo', '3/2'), True)
CI(g, 3, r'\frac{\ln x}{x}', '1', INF, 'log(x)/x', oo_('grande', '1'), False)
CI(g, 3, r'\left( \frac{\pi}{2} - \arctan x \right)', '1', INF, 'pi/2-atan(x)', oo_('p', '1', '1'), False)
CI(g, 3, r'\frac{2 + \sin x}{x}', '1', INF, '(2+sin(x))/x', oo_('min', '1/x', '1', '1', r'\frac{1}{x}'), False, nota=r'\text{L’integrale diverge: } f(x) \geq \frac{1}{x}')

p = par('carattere-al-finito', 'Carattere di integrali di funzioni illimitate', ['integrali-campione', 'confronto-asintotico', 'ordine-di-infinitesimo'], scheda=4)
g = gruppo(p, CAR)
CI(g, 1, r'\frac{1}{x^{2}}', '0', '1', '1/x**2', z('p', '2', '1'), False)
CI(g, 1, r'\frac{1}{x\sqrt{x}}', '0', '1', '1/(x*sqrt(x))', z('p', '3/2', '1'), False)
CI(g, 1, r'\frac{1}{\sqrt[4]{x}}', '0', '1', 'x**(-Rational(1,4))', z('p', '1/4', '1'), True)
CI(g, 1, r'\frac{1}{\sqrt{x} + x}', '0', '1', '1/(sqrt(x)+x)', z('p', '1/2', '1'), True)
CI(g, 1, r'\frac{x + 1}{x}', '0', '1', '(x+1)/x', z('p', '1', '1'), False)
CI(g, 1, r'\frac{1}{\sin x}', '0', '1', '1/sin(x)', z('p', '1', '1'), False)
CI(g, 1, r'\frac{\cos x}{\sqrt{x}}', '0', '1', 'cos(x)/sqrt(x)', z('p', '1/2', '1'), True)
CI(g, 2, r'\frac{\sin x}{x\sqrt{x}}', '0', '1', 'sin(x)/(x*sqrt(x))', z('p', '1/2', '1'), True)
CI(g, 2, r'\frac{\ln(1 + x)}{x^{2}}', '0', '1', 'log(1+x)/x**2', z('p', '1', '1'), False)
CI(g, 2, r'\frac{\ln(1 + x)}{x\sqrt{x}}', '0', '1', 'log(1+x)/(x*sqrt(x))', z('p', '1/2', '1'), True)
CI(g, 2, r'\frac{1}{e^{x} - 1}', '0', '1', '1/(exp(x)-1)', z('p', '1', '1'), False)
CI(g, 2, r'\frac{1}{\sqrt{\sin x}}', '0', '1', '1/sqrt(sin(x))', z('p', '1/2', '1'), True)
CI(g, 2, r'\frac{1}{1 - \cos x}', '0', '1', '1/(1-cos(x))', z('p', '2', '2'), False)
CI(g, 2, r'\frac{\arctan x}{x^{2}\sqrt{x}}', '0', '1', 'atan(x)/(x**2*sqrt(x))', z('p', '3/2', '1'), False)
CI(g, 2, r'\frac{1}{x^{2} + \sqrt{x}}', '0', '1', '1/(x**2+sqrt(x))', z('p', '1/2', '1'), True)
CI(g, 2, r'\frac{1}{\sqrt[3]{(x - 1)^{2}}}', '1', '2', '(x-1)**(-Rational(2,3))', z('p', '2/3', '1', a='1'), True)
CI(g, 2, r'\frac{1}{(1 - x)^{2}}', '0', '1', '1/(1-x)**2', z('p', '2', '1', a='1', lato=-1), False)
CI(g, 2, r'\frac{1}{\sqrt{1 - x^{2}}}', '0', '1', '1/sqrt(1-x**2)', z('p', '1/2', 'sqrt(2)/2', a='1', lato=-1), True)
CI(g, 2, r'\frac{1}{\ln x}', '1', '2', '1/log(x)', z('p', '1', '1', a='1'), False)
CI(g, 2, r'\frac{1}{1 - x^{2}}', '0', '1', '1/(1-x**2)', z('p', '1', '1/2', a='1', lato=-1), False)
CI(g, 3, r'\frac{1 - \cos x}{x^{3}}', '0', '1', '(1-cos(x))/x**3', z('p', '1', '1/2'), False)
CI(g, 3, r'\frac{x - \sin x}{x^{4}}', '0', '1', '(x-sin(x))/x**4', z('p', '1', '1/6'), False)
CI(g, 3, r'\frac{x - \sin x}{x^{3}\sqrt{x}}', '0', '1', '(x-sin(x))/(x**3*sqrt(x))', z('p', '1/2', '1/6'), True)
CI(g, 3, r'\frac{1}{\sqrt{x}\left( e^{x} - 1 \right)}', '0', '1', '1/(sqrt(x)*(exp(x)-1))', z('p', '3/2', '1'), False)
CI(g, 3, r'\frac{\ln x}{\sqrt{x}}', '0', '1', 'log(x)/sqrt(x)', z('piccolo', '3/4'), True)
CI(g, 3, r'\tan x', '0', r'\frac{\pi}{2}', 'tan(x)', z('p', '1', '1', a='pi/2', lato=-1), False)
CI(g, 3, r'\frac{1}{\sqrt{1 - x^{3}}}', '0', '1', '1/sqrt(1-x**3)', z('p', '1/2', 'sqrt(3)/3', a='1', lato=-1), True)

# ───────── parametro
def con_parametro(f, dove, p_expr, c):
    """Per due valori del parametro, f ~ c/x^{p(a)} nel punto critico; la condizione di convergenza è p > 1 (infinito) o p < 1 (finito)."""
    def prova():
        for av in (_sp.Rational(7, 10), _sp.Rational(23, 10)):
            fa = str(F(f).subs(_a, av)); pa = F(p_expr).subs(_a, av); ca = F(c).subs(_a, av)
            if ordine(fa, dove, ('p', str(pa), str(ca))) is None: return False
        return True
    return prova
def PA(g, liv, tex, a_tex, b_tex, f, dove, p_expr, c='1', premessa=''):
    cond = (F(p_expr) > 1) if dove == 'oo' else (F(p_expr) < 1)
    S = _sp.solveset(cond, _a, _sp.S.Reals)
    assert isinstance(S, _sp.Interval), (tex, S)
    r = r'\alpha > %s' % tx(S.start) if S.end == oo else r'\alpha < %s' % tx(S.end)
    E(g, liv, integrale(tex, a_tex, b_tex), r, con_parametro(f, dove, p_expr, c), [ins(r'Valori di $\alpha$', S, var='x')], veri=[pezzi_insieme(S)])
PAR = r"Determinare i valori del parametro reale $\alpha$ per cui l'integrale converge."
p = par('parametro-all-infinito', 'Integrali con parametro su intervalli illimitati', ['integrali-campione', 'confronto-asintotico'], scheda=5)
g = gruppo(p, PAR)
PA(g, 1, r'\frac{1}{x^{2\alpha}}', '1', INF, '1/x**(2*a)', 'oo', '2*a')
PA(g, 1, r'\frac{x^{\alpha}}{1 + x^{3}}', '1', INF, 'x**a/(1+x**3)', 'oo', '3-a')
PA(g, 1, r'\frac{x^{2\alpha}}{x^{4} + 1}', '1', INF, 'x**(2*a)/(x**4+1)', 'oo', '4-2*a')
PA(g, 2, r'\frac{x^{\alpha}}{\sqrt{x^{5} + 1}}', '1', INF, 'x**a/sqrt(x**5+1)', 'oo', '5/2-a')
PA(g, 2, r'\frac{1}{x^{\alpha}\sqrt{x + 1}}', '1', INF, '1/(x**a*sqrt(x+1))', 'oo', 'a+1/2')
PA(g, 2, r'\frac{1}{x^{\alpha}} \sin\frac{1}{x}', '1', INF, 'sin(1/x)/x**a', 'oo', 'a+1')
PA(g, 2, r'x^{\alpha}\left( 1 - \cos\frac{1}{x} \right)', '1', INF, 'x**a*(1-cos(1/x))', 'oo', '2-a', '1/2')
PA(g, 2, r'\frac{\arctan x}{x^{\alpha}}', '1', INF, 'atan(x)/x**a', 'oo', 'a', 'pi/2')
PA(g, 3, r'x^{\alpha}\left( \sqrt{x^{2} + 1} - x \right)', '1', INF, 'x**a*(sqrt(x**2+1)-x)', 'oo', '1-a', '1/2')
PA(g, 3, r'x^{\alpha} \ln\left( 1 + \frac{1}{x^{2}} \right)', '1', INF, 'x**a*log(1+1/x**2)', 'oo', '2-a')
PA(g, 3, r'\frac{x^{\alpha}}{x^{2} + \sqrt{x}}', '1', INF, 'x**a/(x**2+sqrt(x))', 'oo', '2-a')
p = par('parametro-al-finito', 'Integrali con parametro e funzione illimitata', ['integrali-campione', 'confronto-asintotico', 'ordine-di-infinitesimo'], scheda=6)
g = gruppo(p, PAR)
Z = ('0', 1)
PA(g, 1, r'\frac{1}{x^{3\alpha}}', '0', '1', '1/x**(3*a)', Z, '3*a')
PA(g, 1, r'\frac{1}{x^{\alpha - 1}}', '0', '1', '1/x**(a-1)', Z, 'a-1')
PA(g, 1, r'\frac{1}{x^{\alpha}\sqrt{1 + x}}', '0', '1', '1/(x**a*sqrt(1+x))', Z, 'a')
PA(g, 2, r'\frac{\sin\left( x^{2} \right)}{x^{\alpha}}', '0', '1', 'sin(x**2)/x**a', Z, 'a-2')
PA(g, 2, r'\frac{\ln(1 + x)}{x^{\alpha}}', '0', '1', 'log(1+x)/x**a', Z, 'a-1')
PA(g, 2, r'\frac{e^{x^{2}} - 1}{x^{\alpha}}', '0', '1', '(exp(x**2)-1)/x**a', Z, 'a-2')
PA(g, 2, r'\frac{\sqrt{x}}{x^{\alpha}(1 + x)}', '0', '1', 'sqrt(x)/(x**a*(1+x))', Z, 'a-1/2')
PA(g, 2, r'\frac{x^{\alpha}}{\sqrt{x^{3} + x^{4}}}', '0', '1', 'x**a/sqrt(x**3+x**4)', Z, '3/2-a')
PA(g, 2, r'\frac{1}{(\sin x)^{\alpha}}', '0', '1', '1/sin(x)**a', Z, 'a')
PA(g, 3, r'\frac{x - \sin x}{x^{\alpha}}', '0', '1', '(x-sin(x))/x**a', Z, 'a-3', '1/6')
PA(g, 3, r'x^{\alpha} \ln(1 + x)', '0', '1', 'x**a*log(1+x)', Z, '-a-1')
PA(g, 3, r'\frac{(1 - \cos x)^{\alpha}}{x^{2}}', '0', '1', '(1-cos(x))**a/x**2', Z, '2-2*a', '2**(-a)')

# ───────── due punti critici
p = par('due-punti-critici', 'Integrali con due punti critici', ['piu-punti-critici', 'confronto-asintotico'], scheda=7)
g = gruppo(p, CAR)
def DUE(g, liv, tex, f, v0, voo, attesa): CI(g, liv, tex, '0', INF, f, [(('0', 1), v0), ('oo', voo)], attesa)
DUE(g, 1, r'\frac{1}{x\left( 1 + x^{2} \right)}', '1/(x*(1+x**2))', ('p', '1', '1'), ('p', '3', '1'), False)
DUE(g, 1, r'\frac{e^{-x}}{x}', 'exp(-x)/x', ('p', '1', '1'), ('piccolo', '2'), False)
DUE(g, 2, r'\frac{1}{\sqrt{x}\left( 1 + x^{2} \right)}', '1/(sqrt(x)*(1+x**2))', ('p', '1/2', '1'), ('p', '5/2', '1'), True)
DUE(g, 2, r'\frac{1}{x^{2} + \sqrt{x}}', '1/(x**2+sqrt(x))', ('p', '1/2', '1'), ('p', '2', '1'), True)
DUE(g, 2, r'\frac{1}{\sqrt{x + x^{3}}}', '1/sqrt(x+x**3)', ('p', '1/2', '1'), ('p', '3/2', '1'), True)
DUE(g, 2, r'\frac{\arctan x}{x^{2}}', 'atan(x)/x**2', ('p', '1', '1'), ('p', '2', 'pi/2'), False)
DUE(g, 2, r'\frac{e^{-x}}{\sqrt{x}}', 'exp(-x)/sqrt(x)', ('p', '1/2', '1'), ('piccolo', '2'), True)
DUE(g, 2, r'\frac{\ln(1 + x)}{x^{2}}', 'log(1+x)/x**2', ('p', '1', '1'), ('piccolo', '3/2'), False)
DUE(g, 2, r'\frac{1}{\sqrt{x}(1 + x)^{2}}', '1/(sqrt(x)*(1+x)**2)', ('p', '1/2', '1'), ('p', '5/2', '1'), True)
DUE(g, 3, r'\frac{\arctan x}{x\sqrt{x}}', 'atan(x)/(x*sqrt(x))', ('p', '1/2', '1'), ('p', '3/2', 'pi/2'), True)
DUE(g, 3, r'\frac{1 - e^{-x}}{x^{2}}', '(1-exp(-x))/x**2', ('p', '1', '1'), ('p', '2', '1'), False)
DUE(g, 3, r'\frac{1 - e^{-x}}{x\sqrt{x}}', '(1-exp(-x))/(x*sqrt(x))', ('p', '1/2', '1'), ('p', '3/2', '1'), True)
DUE(g, 3, r'\frac{\ln(1 + x)}{x\sqrt{x}}', 'log(1+x)/(x*sqrt(x))', ('p', '1/2', '1'), ('piccolo', '5/4'), True)
DUE(g, 3, r'\frac{\sin^{2} x}{x^{2}}', 'sin(x)**2/x**2', ('limitata',), ('magg', '1/x**2', '2', '1', r'\frac{1}{x^{2}}'), True)
