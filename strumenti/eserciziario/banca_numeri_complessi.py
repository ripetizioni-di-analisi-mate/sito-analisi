# Eserciziario: Analisi 1 · Numeri complessi.
import re as _re
import mpmath as _mp
from attrezzi import *
from attrezzi import _sp, _x

MATERIA, ARGOMENTO = 'analisi-1', 'numeri-complessi'
PARAGRAFI = nuova_banca()
I = _sp.I
_z = _sp.symbols('z')
_X, _Y = _sp.symbols('X Y', real=True)
def C(expr): return _sp.sympify(expr, locals={'I': I, 'i': I, 'z': _z, 'e': _sp.E, 'conj': _sp.conjugate})
def tz(w):
    """LaTeX di un numero complesso in forma algebrica a + ib."""
    w = _sp.nsimplify(_sp.simplify(_sp.expand_complex(w))) if not isinstance(w, str) else C(w)
    a, b = _sp.simplify(_sp.re(w)), _sp.simplify(_sp.im(w))
    if b == 0: return tx(a)
    m = abs(b)
    im = 'i' if m == 1 else (r'i%s' % tx(m) if tx(m).startswith(r'\sqrt') else '%si' % tx(m) if not _re.search(r'\\sqrt', tx(m)) or tx(m).startswith(r'\frac') else r'%s\,i' % tx(m))
    if a == 0: return ('-' if b < 0 else '') + im
    return '%s %s %s' % (tx(a), '-' if b < 0 else '+', im)
def tex2py(t):
    """Traduce in Python le formule in i scritte in LaTeX in questa banca (frazioni, potenze, radici, prodotti sottintesi)."""
    t = t.replace(r'\left', '').replace(r'\right', '').replace(r'\,', ' ').replace(r'\cdot', '*')
    for _ in range(6):
        t = _re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t)
        t = _re.sub(r'\\sqrt\{([^{}]*)\}', r'sqrt(\1)', t)
        t = _re.sub(r'\\overline\{([^{}]*)\}', r'conj(\1)', t)
        t = _re.sub(r'\^\{([^{}]*)\}', r'**(\1)', t)
    t = _re.sub(r'\^(\d)', r'**\1', t).replace(' ', '')
    t = _re.sub(r'(?<=[0-9)iz])(?=[(iz]|sqrt|conj)', '*', t)   # 2i, 3(…), )(, i sqrt
    t = _re.sub(r'(?<=[)i])(?=\d)', '*', t)
    return t
def stessa(tex, expr):
    try: return abs(complex(_sp.N(C(tex2py(tex)))) - complex(_sp.N(C(expr)))) < 1e-9
    except Exception: return False
MALE = []
def controlla(tex, expr):
    if not stessa(tex, expr): MALE.append((tex, tex2py(tex), expr))

# ───────── 1
p = par('operazioni', 'Operazioni in forma algebrica', ['numero-complesso', 'operazioni', 'coniugato'], scheda=1)
def OP(g, liv, tex, expr):
    controlla(tex, expr); w = _sp.simplify(_sp.expand_complex(C(expr)))
    a, b = _sp.re(w), _sp.im(w)
    E(g, liv, '$$%s$$' % tex, tz(w), lambda: stessa(tex, expr), [num('Parte reale', tx(a)), num('Parte immaginaria', tx(b))], veri=[str(a), str(b)])
g = gruppo(p, 'Scrivere in forma algebrica i seguenti numeri complessi.')
for liv, tex, expr in [
 (1, r'(2 + 3i) + (1 - 5i)', '(2+3*I)+(1-5*I)'), (1, r'(4 - i) - (2 + 3i)', '(4-I)-(2+3*I)'), (1, r'(1 + 2i)(3 - i)', '(1+2*I)*(3-I)'),
 (1, r'(2 - 3i)^{2}', '(2-3*I)**2'), (1, r'(1 + i)(1 - i)', '(1+I)*(1-I)'), (1, r'3i(2 - i)', '3*I*(2-I)'), (1, r'(1 + i)^{2}', '(1+I)**2'), (1, r'i^{7}', 'I**7'),
 (2, r'\frac{2 + i}{1 - i}', '(2+I)/(1-I)'), (2, r'\frac{1}{3 + 4i}', '1/(3+4*I)'), (2, r'\frac{1 - 2i}{2 + i}', '(1-2*I)/(2+I)'), (2, r'\frac{3 + i}{1 + 2i}', '(3+I)/(1+2*I)'),
 (2, r'(1 + i)^{3}', '(1+I)**3'), (2, r'(2 - i)(1 + i)(1 - i)', '(2-I)*(1+I)*(1-I)'), (2, r'i^{2026}', 'I**2026'), (2, r'(1 + 2i)^{2} - (1 - 2i)^{2}', '(1+2*I)**2-(1-2*I)**2'),
 (2, r'\frac{5}{2 - i} + i', '5/(2-I)+I'), (2, r'\frac{2 + 3i}{3 - 2i}', '(2+3*I)/(3-2*I)'), (2, r'\frac{1}{i} + \frac{1}{1 + i}', '1/I+1/(1+I)'),
 (3, r'\frac{(1 + i)^{4}}{(1 - i)^{2}}', '(1+I)**4/(1-I)**2'), (3, r'\left( \frac{1 + i}{1 - i} \right)^{5}', '((1+I)/(1-I))**5'), (3, r'\left( \sqrt{3} + i \right)\left( 1 - i\sqrt{3} \right)', '(sqrt(3)+I)*(1-I*sqrt(3))'),
 (3, r'\frac{(2 + i)^{2}}{3 - 4i}', '(2+I)**2/(3-4*I)'), (3, r'i + i^{2} + i^{3} + i^{4} + i^{5}', 'I+I**2+I**3+I**4+I**5'), (3, r'(1 - i)^{3}(1 + i)', '(1-I)**3*(1+I)'), (3, r'\frac{1}{1 + i} + \frac{1}{1 - i}', '1/(1+I)+1/(1-I)'),
]: OP(g, liv, tex, expr)

# ───────── 2
p = par('modulo-e-coniugato', 'Modulo, coniugato, parte reale e parte immaginaria', ['parte-reale-immaginaria', 'coniugato', 'modulo'], scheda=1)
g = gruppo(p, 'Calcolare le seguenti quantità.')
def MC(g, liv, tipo, tex, expr):
    controlla(tex, expr); w = C(expr)
    v = _sp.simplify({'mod': _sp.Abs(w), 're': _sp.re(_sp.expand_complex(w)), 'im': _sp.im(_sp.expand_complex(w)), 'prod': _sp.expand(w * _sp.conjugate(w))}[tipo])
    scritto = {'mod': r'\left| %s \right|', 're': r'\operatorname{Re}\left( %s \right)', 'im': r'\operatorname{Im}\left( %s \right)', 'prod': r'z\,\overline{z}, \qquad z = %s'}[tipo] % tex
    E(g, liv, '$$%s$$' % scritto, tx(v), lambda: stessa(tex, expr), [num('Valore', tx(v))], veri=[str(v)])
for liv, tipo, tex, expr in [
 (1, 'mod', r'3 - 4i', '3-4*I'), (1, 'mod', r'1 + i', '1+I'), (1, 'mod', r'-2i', '-2*I'), (1, 'mod', r'\sqrt{3} - i', 'sqrt(3)-I'), (1, 're', r'i(3 - 2i)', 'I*(3-2*I)'),
 (1, 'im', r'(1 + 2i)^{2}', '(1+2*I)**2'), (1, 'prod', r'2 - 5i', '2-5*I'),
 (2, 'mod', r'(1 + i)(2 - i)', '(1+I)*(2-I)'), (2, 'mod', r'\frac{3 + 4i}{1 - i}', '(3+4*I)/(1-I)'), (2, 'mod', r'\frac{1}{2 + i}', '1/(2+I)'), (2, 're', r'\frac{2 + i}{1 + i}', '(2+I)/(1+I)'),
 (2, 'im', r'\frac{1}{1 - i}', '1/(1-I)'), (2, 'im', r'\frac{2 - i}{i}', '(2-I)/I'), (2, 're', r'(1 + i)^{4}', '(1+I)**4'),
 (3, 'mod', r'(1 + i)^{6}', '(1+I)**6'), (3, 'mod', r'(2 - i)^{3}', '(2-I)**3'), (3, 'im', r'\frac{(1 + i)^{2}}{1 - i}', '(1+I)**2/(1-I)'), (3, 're', r'\frac{1 + i\sqrt{3}}{1 - i\sqrt{3}}', '(1+I*sqrt(3))/(1-I*sqrt(3))'),
]: MC(g, liv, tipo, tex, expr)

# ───────── 3
p = par('forma-trigonometrica', 'Forma trigonometrica ed esponenziale', ['piano-di-gauss', 'forma-trigonometrica', 'forma-esponenziale'], scheda=2)
g = gruppo(p, r"Scrivere in forma trigonometrica i seguenti numeri complessi, con l'argomento $\theta \in (-\pi, \pi]$.")
def TR(g, liv, tex, expr):
    controlla(tex, expr); w = _sp.simplify(_sp.expand_complex(C(expr))); rho = _sp.simplify(_sp.Abs(w)); th = _sp.simplify(_sp.arg(w))
    ang = lambda f: r'%s %s' % (f, tx(th)) if th >= 0 and r'\frac' not in tx(th) else r'%s\left( %s \right)' % (f, tx(th)) if th < 0 else r'%s %s' % (f, tx(th))
    r = r'%s\left( %s + i %s \right)' % ('' if rho == 1 else tx(rho), ang(r'\cos'), ang(r'\sin'))
    def prova(): return abs(complex(_sp.N(rho * (_sp.cos(th) + I * _sp.sin(th)))) - complex(_sp.N(C(expr)))) < 1e-12 and -_sp.pi < th <= _sp.pi and stessa(tex, expr)
    E(g, liv, '$$z = %s$$' % tex, 'z = ' + r, prova, [num('Modulo', tx(rho)), num(r'Argomento $\theta$', tx(th))], veri=[str(rho), str(th)])
for liv, tex, expr in [
 (1, r'2i', '2*I'), (1, r'-3', '-3'), (1, r'1 + i', '1+I'), (1, r'1 - i', '1-I'), (1, r'\sqrt{3} + i', 'sqrt(3)+I'), (1, r'-4i', '-4*I'),
 (2, r'-1 + i', '-1+I'), (2, r'1 - i\sqrt{3}', '1-I*sqrt(3)'), (2, r'-\sqrt{3} + i', '-sqrt(3)+I'), (2, r'3 + 3i', '3+3*I'), (2, r'2 - 2i', '2-2*I'), (2, r'\sqrt{2} - i\sqrt{2}', 'sqrt(2)-I*sqrt(2)'),
 (2, r'-2 - 2i\sqrt{3}', '-2-2*I*sqrt(3)'), (3, r'\frac{1 + i}{1 - i}', '(1+I)/(1-I)'), (3, r'i(1 + i)', 'I*(1+I)'), (3, r'\frac{1}{1 + i}', '1/(1+I)'), (3, r'\left( \sqrt{3} - i \right)^{2}', '(sqrt(3)-I)**2'),
]: TR(g, liv, tex, expr)

# ───────── 4
p = par('potenze', 'Potenze con la formula di De Moivre', ['de-moivre', 'prodotto-quoziente-trigonometrico'], scheda=3)
g = gruppo(p, 'Calcolare le seguenti potenze e scrivere il risultato in forma algebrica.')
for liv, tex, expr in [
 (1, r'(1 + i)^{6}', '(1+I)**6'), (1, r'(1 - i)^{12}', '(1-I)**12'), (1, r'\left( \sqrt{3} + i \right)^{3}', '(sqrt(3)+I)**3'), (1, r'(-1 + i)^{4}', '(-1+I)**4'),
 (2, r'\left( 1 + i\sqrt{3} \right)^{6}', '(1+I*sqrt(3))**6'), (2, r'\left( \sqrt{3} - i \right)^{9}', '(sqrt(3)-I)**9'), (2, r'\left( 1 - i\sqrt{3} \right)^{4}', '(1-I*sqrt(3))**4'), (2, r'(2 + 2i)^{5}', '(2+2*I)**5'),
 (2, r'\left( \sqrt{2} + i\sqrt{2} \right)^{6}', '(sqrt(2)+I*sqrt(2))**6'), (2, r'(-1 - i)^{6}', '(-1-I)**6'), (2, r'\left( \frac{1 - i}{1 + i} \right)^{7}', '((1-I)/(1+I))**7'),
 (3, r'\left( \frac{1 + i}{\sqrt{2}} \right)^{20}', '((1+I)/sqrt(2))**20'), (3, r'\left( -\sqrt{3} + i \right)^{5}', '(-sqrt(3)+I)**5'), (3, r'\left( \frac{1}{2} + \frac{\sqrt{3}}{2}i \right)^{10}', '(1/2+sqrt(3)/2*I)**10'),
 (3, r'\frac{(1 + i)^{10}}{\left( \sqrt{3} + i \right)^{3}}', '(1+I)**10/(sqrt(3)+I)**3'),
]: OP(g, liv, tex, expr)

# ───────── 5
def elenco(sol): return r', \qquad '.join('z = ' + tz(s) for s in sol) if len(sol) <= 2 else righe(*[r', \qquad '.join('z = ' + tz(s) for s in sol[i:i + 2]) for i in range(0, len(sol), 2)])
def ordinate(sol): return sorted([_sp.simplify(_sp.expand_complex(C(s) if isinstance(s, str) else s)) for s in sol], key=lambda w: (-float(_sp.re(w)), -float(_sp.im(w))))
p = par('radici', 'Radici n-esime', ['radici-n-esime', 'radici-unita'], scheda=4)
def RD(g, liv, n, w_tex, w, sol):
    controlla(w_tex, w); S = ordinate(sol); nome = {2: 'le radici quadrate', 3: 'le radici cubiche', 4: 'le radici quarte', 6: 'le radici seste'}[n]
    def prova():
        v = [complex(_sp.N(s)) for s in S]; wv = complex(_sp.N(C(w)))
        return len(S) == n and all(abs(a ** n - wv) < 1e-9 for a in v) and all(abs(a - b) > 1e-6 for i, a in enumerate(v) for b in v[:i])
    E(g, liv, r'$$w = %s, \qquad n = %d$$' % (w_tex, n), elenco(S), prova)
g = gruppo(p, r'Determinare le radici $n$-esime del numero complesso $w$, cioè le soluzioni di $z^{n} = w$.')
R2, R3 = 'sqrt(2)', 'sqrt(3)'
RD(g, 1, 2, '-4', '-4', ['2*I', '-2*I'])
RD(g, 1, 2, '2i', '2*I', ['1+I', '-1-I'])
RD(g, 1, 2, '-2i', '-2*I', ['1-I', '-1+I'])
RD(g, 1, 3, '8', '8', ['2', '-1+I*sqrt(3)', '-1-I*sqrt(3)'])
RD(g, 1, 4, '16', '16', ['2', '-2', '2*I', '-2*I'])
RD(g, 2, 2, '3 + 4i', '3+4*I', ['2+I', '-2-I'])
RD(g, 2, 2, '-5 + 12i', '-5+12*I', ['2+3*I', '-2-3*I'])
RD(g, 2, 2, 'i', 'I', ['sqrt(2)/2+I*sqrt(2)/2', '-sqrt(2)/2-I*sqrt(2)/2'])
RD(g, 2, 3, '-1', '-1', ['-1', '1/2+I*sqrt(3)/2', '1/2-I*sqrt(3)/2'])
RD(g, 2, 3, '8i', '8*I', ['sqrt(3)+I', '-sqrt(3)+I', '-2*I'])
RD(g, 2, 4, '-4', '-4', ['1+I', '1-I', '-1+I', '-1-I'])
RD(g, 2, 3, '-8', '-8', ['-2', '1+I*sqrt(3)', '1-I*sqrt(3)'])
RD(g, 3, 2, '8 - 6i', '8-6*I', ['3-I', '-3+I'])
RD(g, 3, 2, '-3 - 4i', '-3-4*I', ['1-2*I', '-1+2*I'])
RD(g, 3, 4, '-1', '-1', ['sqrt(2)/2+I*sqrt(2)/2', 'sqrt(2)/2-I*sqrt(2)/2', '-sqrt(2)/2+I*sqrt(2)/2', '-sqrt(2)/2-I*sqrt(2)/2'])
RD(g, 3, 2, r'1 + i\sqrt{3}', '1+I*sqrt(3)', ['sqrt(6)/2+I*sqrt(2)/2', '-sqrt(6)/2-I*sqrt(2)/2'])
RD(g, 3, 6, '1', '1', ['1', '-1', '1/2+I*sqrt(3)/2', '1/2-I*sqrt(3)/2', '-1/2+I*sqrt(3)/2', '-1/2-I*sqrt(3)/2'])

# ───────── 6
p = par('equazioni-algebriche', 'Equazioni algebriche in campo complesso', ['equazioni-secondo-grado', 'equazioni-in-c', 'teorema-fondamentale-algebra', 'radici-coniugate'], scheda=5)
def tex_pol(tex): return tex
def EQ(g, liv, tex, pol):
    lhs = tex.split('=')[0]; controlla(lhs.replace('z', 't'), pol.replace('z', 't')) if False else None
    S = ordinate(list(_sp.roots(_sp.Poly(C(pol), _z)).keys()))
    def prova():
        P = _sp.lambdify(_z, C(pol), 'mpmath'); L = _sp.lambdify(_z, C(tex2py(lhs)), 'mpmath'); _mp.mp.dps = 25
        return all(abs(P(_mp.mpc(complex(_sp.N(s))))) < 1e-9 for s in S) and all(abs(P(u) - L(u)) < 1e-9 for u in (_mp.mpc(0.3, 1.7), _mp.mpc(-1.1, 0.4)))
    E(g, liv, '$$%s$$' % tex, elenco(S), prova)
g = gruppo(p, r'Risolvere in $\mathbb{C}$ le seguenti equazioni.')
for liv, tex, pol in [
 (1, r'z^{2} + 9 = 0', 'z**2+9'), (1, r'z^{2} + 2z + 5 = 0', 'z**2+2*z+5'), (1, r'z^{2} - 6z + 10 = 0', 'z**2-6*z+10'), (1, r'z^{2} + 4z + 8 = 0', 'z**2+4*z+8'), (1, r'z^{3} + z = 0', 'z**3+z'),
 (2, r'z^{2} + z + 1 = 0', 'z**2+z+1'), (2, r'4z^{2} + 4z + 5 = 0', '4*z**2+4*z+5'), (2, r'z^{2} - 2z + 4 = 0', 'z**2-2*z+4'), (2, r'3z^{2} - 2z + 1 = 0', '3*z**2-2*z+1'),
 (2, r'z^{4} + 5z^{2} + 4 = 0', 'z**4+5*z**2+4'), (2, r'z^{4} - z^{2} - 12 = 0', 'z**4-z**2-12'), (2, r'z^{3} - 2z^{2} + 2z = 0', 'z**3-2*z**2+2*z'),
 (3, r'z^{2} + 2iz - 5 = 0', 'z**2+2*I*z-5'), (3, r'z^{2} - (1 + i)z + i = 0', 'z**2-(1+I)*z+I'), (3, r'z^{2} - 2iz - 1 = 0', 'z**2-2*I*z-1'), (3, r'z^{2} + (2 - 2i)z - 2i = 0', 'z**2+(2-2*I)*z-2*I'),
]: EQ(g, liv, tex, pol)
g = gruppo(p, 'Determinare tutte le radici complesse dei seguenti polinomi.')
def PL(g, liv, tex, pol): EQ(g, liv, tex + ' = 0', pol)
PARAGRAFI[-1]['gruppi'][-1]['consegna'] = r'Determinare tutte le soluzioni complesse delle seguenti equazioni, a coefficienti reali.'
for liv, tex, pol in [
 (1, r'z^{3} - z^{2} + 4z - 4', 'z**3-z**2+4*z-4'), (1, r'z^{3} + z^{2} + z + 1', 'z**3+z**2+z+1'), (1, r'z^{4} - 1', 'z**4-1'),
 (2, r'z^{3} - 3z^{2} + 4z - 2', 'z**3-3*z**2+4*z-2'), (2, r'z^{3} - 5z^{2} + 9z - 5', 'z**3-5*z**2+9*z-5'), (2, r'z^{4} + 2z^{2} + 1', 'z**4+2*z**2+1'),
 (3, r'z^{4} - 2z^{3} + 2z^{2} - 2z + 1', 'z**4-2*z**3+2*z**2-2*z+1'), (3, r'z^{4} - 2z^{3} + 3z^{2} - 2z + 2', 'z**4-2*z**3+3*z**2-2*z+2'),
]: PL(g, liv, tex, pol)

# ───────── 7
def con_coniugato(lhs, rhs, sol):
    """Equazione lhs = rhs con z = X + iY: le soluzioni del sistema (parte reale, parte immaginaria) sono quelle dichiarate."""
    def prova():
        w = _X + I * _Y; mod = _sp.sqrt(_X ** 2 + _Y ** 2)
        e = _sp.sympify(lhs, locals={'I': I, 'z': w, 'zb': _X - I * _Y, 'm': mod}) - _sp.sympify(rhs, locals={'I': I, 'z': w, 'zb': _X - I * _Y, 'm': mod})
        e = _sp.expand(e); re_, im_ = _sp.simplify(_sp.re(e)), _sp.simplify(_sp.im(e))
        trovate = {(_sp.simplify(d[_X]), _sp.simplify(d[_Y])) for d in _sp.solve([re_, im_], [_X, _Y], dict=True) if _X in d and _Y in d and d[_X].is_real and d[_Y].is_real}
        attese = {(_sp.simplify(_sp.re(s)), _sp.simplify(_sp.im(s))) for s in ordinate(sol)}
        return trovate == attese
    return prova
p = par('coniugato-e-modulo', 'Equazioni con il coniugato e con il modulo', ['equazioni-in-c', 'coniugato', 'modulo'], scheda=7)
g = gruppo(p, r'Risolvere in $\mathbb{C}$ le seguenti equazioni.')
def CQ(g, liv, tex, lhs, rhs, sol): E(g, liv, '$$%s$$' % tex, elenco(ordinate(sol)), con_coniugato(lhs, rhs, sol))
CQ(g, 1, r'2z + \overline{z} = 3 + 2i', '2*z+zb', '3+2*I', ['1+2*I'])
CQ(g, 1, r'z + 2\overline{z} = 6 - i', 'z+2*zb', '6-I', ['2+I'])
CQ(g, 1, r'3z - 2\overline{z} = 2 - 5i', '3*z-2*zb', '2-5*I', ['2-I'])
CQ(g, 2, r'|z|^{2} + z = 6 + 2i', 'm**2+z', '6+2*I', ['1+2*I', '-2+2*I'])
CQ(g, 2, r'z\,\overline{z} - 2\overline{z} = 3 - 4i', 'z*zb-2*zb', '3-4*I', ['1-2*I'])
CQ(g, 2, r'(1 + i)z + \overline{z} = 4 + 2i', '(1+I)*z+zb', '4+2*I', ['2'])
CQ(g, 2, r'z^{2} + \overline{z} = 0', 'z**2+zb', '0', ['0', '-1', '1/2+I*sqrt(3)/2', '1/2-I*sqrt(3)/2'])
CQ(g, 3, r'z + |z| = 2 + i', 'z+m', '2+I', ['3/4+I'])
CQ(g, 3, r'z^{2} + |z|^{2} = 2 + 2i', 'z**2+m**2', '2+2*I', ['1+I', '-1-I'])
CQ(g, 3, r'z^{3} = \overline{z}', 'z**3', 'zb', ['0', '1', '-1', 'I', '-I'])
CQ(g, 3, r'z^{2} - 2\overline{z} + 1 = 0', 'z**2-2*zb+1', '0', ['1', '-1+2*I', '-1-2*I'])

# ───────── 8
def luogo(lhs, rhs, punti, fuori):
    def prova():
        def diff(a, b):
            w = _sp.Float(a) + I * _sp.Float(b); mod = abs(w)
            loc = {'I': I, 'z': w, 'zb': _sp.conjugate(w), 'Abs': _sp.Abs, 're': _sp.re, 'im': _sp.im}
            return abs(complex(_sp.N(_sp.sympify(lhs, locals=loc) - _sp.sympify(rhs, locals=loc))))
        return all(diff(a, b) < 1e-9 for a, b in punti) and all(diff(a, b) > 1e-3 for a, b in fuori)
    return prova
p = par('luoghi-geometrici', 'Luoghi geometrici nel piano di Gauss', ['piano-di-gauss', 'modulo'], scheda=8)
import math
g = gruppo(p, r"L'equazione rappresenta una circonferenza nel piano di Gauss. Determinarne il centro e il raggio.")
def CR(g, liv, tex, lhs, rhs, xc, yc, r):
    a, b, rr = (float(_sp.N(sy(t))) for t in (xc, yc, r))
    pts = [(a + rr * math.cos(t), b + rr * math.sin(t)) for t in (0.3, 1.1, 2.0, 2.9, 4.2, 5.5)]
    E(g, liv, '$$%s$$' % tex, r'C = \left( %s, %s \right), \qquad r = %s' % (tx(xc), tx(yc), tx(r)), luogo(lhs, rhs, pts, [(a, b), (a + 2 * rr, b)]),
      [num('Ascissa del centro', tx(xc)), num('Ordinata del centro', tx(yc)), num('Raggio', tx(r))], veri=[xc, yc, r])
CR(g, 1, r'|z - 2| = 1', 'Abs(z-2)', '1', '2', '0', '1')
CR(g, 1, r'|z + i| = 2', 'Abs(z+I)', '2', '0', '-1', '2')
CR(g, 1, r'|z - 1 + 2i| = 3', 'Abs(z-1+2*I)', '3', '1', '-2', '3')
CR(g, 1, r'|z + 3 - i| = \sqrt{5}', 'Abs(z+3-I)', 'sqrt(5)', '-3', '1', 'sqrt(5)')
CR(g, 2, r'|2z - 4i| = 6', 'Abs(2*z-4*I)', '6', '0', '2', '3')
CR(g, 2, r'|\overline{z} - 1 - i| = 2', 'Abs(zb-1-I)', '2', '1', '-1', '2')
CR(g, 2, r'|z|^{2} + 2\operatorname{Re}(z) = 3', 'Abs(z)**2+2*re(z)', '3', '-1', '0', '2')
CR(g, 3, r'z\,\overline{z} - 2z - 2\overline{z} = 0', 'z*zb-2*z-2*zb', '0', '2', '0', '2')
CR(g, 3, r'z\,\overline{z} + i\left( z - \overline{z} \right) = 3', 'z*zb+I*(z-zb)', '3', '0', '1', '2')
CR(g, 3, r'|z - 1| = 2\,|z + 1|', 'Abs(z-1)', '2*Abs(z+1)', '-5/3', '0', '4/3')
g = gruppo(p, r"L'equazione rappresenta una retta nel piano di Gauss. Scriverne l'equazione cartesiana, con $z = x + iy$.")
def RT(g, liv, tex, lhs, rhs, eq_tex, punti, fuori):
    E(g, liv, '$$%s$$' % tex, eq_tex, luogo(lhs, rhs, punti, fuori), [eq('Equazione della retta', eq_tex)])
RT(g, 1, r'|z - 1| = |z + 1|', 'Abs(z-1)', 'Abs(z+1)', 'x = 0', [(0, 1), (0, -2.5), (0, 0.3)], [(1, 0), (-0.5, 2)])
RT(g, 1, r'|z - i| = |z + i|', 'Abs(z-I)', 'Abs(z+I)', 'y = 0', [(1, 0), (-2.5, 0), (0.3, 0)], [(0, 1), (2, -0.5)])
RT(g, 1, r'z + \overline{z} = 4', 'z+zb', '4', 'x = 2', [(2, 1), (2, -3), (2, 0.2)], [(1, 1), (3, 0)])
RT(g, 1, r'z - \overline{z} = 2i', 'z-zb', '2*I', 'y = 1', [(0, 1), (-3, 1), (2.2, 1)], [(1, 0), (0, 2)])
RT(g, 2, r'|z - 2| = |z - 2i|', 'Abs(z-2)', 'Abs(z-2*I)', 'y = x', [(1, 1), (-2, -2), (0.4, 0.4)], [(1, 0), (0, 2)])
RT(g, 2, r'|z| = |z - 2 - 2i|', 'Abs(z)', 'Abs(z-2-2*I)', 'y = -x + 2', [(0, 2), (2, 0), (1, 1), (3.5, -1.5)], [(0, 0), (2, 2)])
RT(g, 2, r'\operatorname{Re}\big( (1 + i)z \big) = 2', 're((1+I)*z)', '2', 'y = x - 2', [(2, 0), (0, -2), (3.5, 1.5)], [(0, 0), (1, 1)])
RT(g, 3, r'|z - 1| = |z - 3 + 2i|', 'Abs(z-1)', 'Abs(z-3+2*I)', 'y = x - 3', [(3, 0), (0, -3), (1.5, -1.5)], [(1, 0), (3, -2)])
RT(g, 3, r'\operatorname{Im}\big( (2 - i)z \big) = 4', 'im((2-I)*z)', '4', 'y = \\frac{1}{2}x + 2', [(0, 2), (2, 3), (-4, 0)], [(0, 0), (1, 1)])

if MALE:
    for m in MALE: print('FORMULA DIVERSA', m)
