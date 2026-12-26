# Eserciziario: Analisi 1 · Equazioni differenziali.
# L'equazione e la soluzione si scrivono una volta sola, in LaTeX: il controllo le legge così come sono mostrate,
# sostituisce la soluzione nell'equazione e verifica le condizioni iniziali e il numero di costanti indipendenti.
import re
import mpmath as mp
import sympy as sp
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application
from attrezzi import *

MATERIA, ARGOMENTO = 'analisi-1', 'equazioni-differenziali'
PARAGRAFI = nuova_banca()
y, c, C1, C2, C3, Yp, Ypp, Yppp = sp.symbols('y c C1 C2 C3 Yp Ypp Yppp')
x = sp.Symbol('x', real=True)
LOC = dict(x=x, y=y, c=c, C1=C1, C2=C2, C3=C3, Yp=Yp, Ypp=Ypp, Yppp=Yppp, e=sp.E, pi=sp.pi, ln=sp.log, arctan=sp.atan, exp=sp.exp, sin=sp.sin, cos=sp.cos, tan=sp.tan, sqrt=sp.sqrt, Abs=sp.Abs)
FUN = r'sin|cos|tan|ln|arctan'
def leggi(tex):
    """Legge una formula scritta in LaTeX (nella scrittura usata in questa banca) e la restituisce come espressione di sympy."""
    t = tex.replace(r'\left', '').replace(r'\right', '').replace(r'\,', ' ').replace(r'\cdot', '*').replace(r'\pi', ' pi ')
    t = t.replace("y'''", ' Yppp ').replace("y''", ' Ypp ').replace("y'", ' Yp ')
    t = re.sub(r'c_\{?(\d)\}?', r' C\1 ', t)
    for _ in range(8):
        t = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t)
        t = re.sub(r'\\sqrt\{([^{}]*)\}', r' sqrt(\1)', t)
        t = re.sub(r'(?<![a-zA-Z])e\^\{([^{}]*)\}', r' exp(\1)', t)
        t = re.sub(r'\^\{([^{}]*)\}', r'**(\1)', t)
    t = re.sub(r'\\(%s)\s*(\d*[xy])(?![\w(*])' % FUN, r' \1(\2) ', t)
    t = re.sub(r'\|([^|]*)\|', r'(Abs(\1))', t)
    t = re.sub(r'\\(%s)\s*(?=\()' % FUN, r' \1', t)
    if '\\' in t or '{' in t: raise ValueError('non letto: %s → %s' % (tex, t))
    return parse_expr(t, local_dict=LOC, transformations=standard_transformations + (implicit_multiplication_application,)).xreplace({sp.Symbol('x'): x})
COST = {c: mp.mpf('0.7'), C1: mp.mpf('0.6'), C2: mp.mpf('-1.3'), C3: mp.mpf('0.45')}
PUNTI = [mp.mpf(v) for v in ('0.31', '0.58', '0.83', '1.12')]
def residuo(ode_tex, sol):
    s, d = ode_tex.split('=')
    R = leggi(s) - leggi(d)
    return R.subs({Yppp: sp.diff(sol, x, 3), Ypp: sp.diff(sol, x, 2), Yp: sp.diff(sol, x)}).subs(y, sol)
def nullo(expr, cost=COST):
    f = sp.lambdify((x, c, C1, C2, C3), expr, [{'DiracDelta': lambda *a: 0}, 'mpmath']); mp.mp.dps = 30   # la delta nasce derivando due volte un valore assoluto: nei punti di prova vale 0
    try: return all(abs(f(t, cost[c], cost[C1], cost[C2], cost[C3])) < mp.mpf('1e-18') for t in PUNTI)
    finally: mp.mp.dps = 15
def indipendenti(sol, quante):
    ks = sorted(sol.free_symbols & {c, C1, C2, C3}, key=str)
    if len(ks) != quante: return False
    if not ks: return True
    M = mp.matrix([[sp.lambdify((x, c, C1, C2, C3), sp.diff(sol, k), 'mpmath')(t, COST[c], COST[C1], COST[C2], COST[C3]) for k in ks] for t in PUNTI[:len(ks)]])
    return abs(mp.det(M)) > mp.mpf('1e-9')
def segni(tex): return [tex.replace(r'\pm', '+'), tex.replace(r'\pm', '-')] if r'\pm' in tex else [tex]
def GEN(g, liv, ode, sol, ordine=1, anche=()):
    """Integrale generale: y = sol (con c, oppure c_1, c_2…); anche = soluzioni costanti che non rientrano nella famiglia."""
    def prova():
        return all(nullo(residuo(ode, leggi(s))) and indipendenti(leggi(s), ordine) for s in segni(sol)) and all(nullo(residuo(ode, leggi(a))) for a in anche)
    ris = 'y = ' + sol + ''.join(r' \quad \text{oppure} \quad y = ' + a for a in anche)
    E(g, liv, '$$%s$$' % ode, ris, prova)
def CAU(g, liv, ode, cond, sol):
    """Problema di Cauchy: cond = elenco di condizioni scritte in LaTeX («y(0) = 3», «y'(0) = 1»)."""
    def prova():
        S = leggi(sol)
        if S.free_symbols - {x} or not nullo(residuo(ode, S)): return False
        for k in cond:
            m = re.match(r"^y('*)\((.*)\) = (.*)$", k); ordine = len(m.group(1)); p = leggi(m.group(2)); v = leggi(m.group(3))
            if abs(sp.N(sp.diff(S, x, ordine).subs(x, p) - v, 30)) > 1e-18: return False
        return True
    E(g, liv, r'$$\begin{cases} %s \\[4pt] %s \end{cases}$$' % (ode, r' \\[4pt] '.join(cond)), 'y = ' + sol, prova)

# ───────── 1
p = par('variabili-separabili', 'Equazioni a variabili separabili', ['equazione-differenziale', 'integrale-generale', 'variabili-separabili', 'metodo-di-separazione'], scheda=1)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni a variabili separabili ($c$ indica una costante reale arbitraria).")
for liv, ode, sol, anche in [
 (1, r"y' = -xy", r'c\,e^{-\frac{x^{2}}{2}}', ()), (1, r"y' = -3y", r'c\,e^{-3x}', ()), (1, r"y' = \frac{y}{x}", r'c\,x', ()), (1, r"y' = x^{2}y", r'c\,e^{\frac{x^{3}}{3}}', ()),
 (1, r"y' = y\sin x", r'c\,e^{-\cos x}', ()), (1, r"y' = \frac{2y}{x}", r'c\,x^{2}', ()),
 (2, r"y' = e^{2x - y}", r'\ln\left( \frac{e^{2x}}{2} + c \right)', ()), (2, r"y' = -y^{2}", r'\frac{1}{x + c}', ('0',)), (2, r"y' = \left( 1 + y^{2} \right)\cos x", r'\tan\left( \sin x + c \right)', ()),
 (2, r"y' = \frac{1 + y}{x}", r'c\,x - 1', ()), (2, r"y' = y\ln x", r'c\,e^{x\ln x - x}', ()), (2, r"y' = x\,e^{-y}", r'\ln\left( \frac{x^{2}}{2} + c \right)', ()),
 (2, r"y' = \frac{y - 1}{x^{2}}", r'1 + c\,e^{-\frac{1}{x}}', ()), (2, r"y' = 1 + y^{2}", r'\tan(x + c)', ()), (2, r"\left( 1 + x^{2} \right)y' = y", r'c\,e^{\arctan x}', ()),
 (3, r"y' = y^{2}\cos x", r'-\frac{1}{\sin x + c}', ('0',)), (3, r"y' = e^{y}", r'-\ln(c - x)', ()), (3, r"y' = x\left( y^{2} - 1 \right)", r'\frac{1 + c\,e^{x^{2}}}{1 - c\,e^{x^{2}}}', ('-1',)),
 (3, r"y' = y(1 - y)", r'\frac{1}{1 + c\,e^{-x}}', ('0',)), (3, r"x\,y' = y\ln y", r'e^{c\,x}', ()),
]: GEN(g, liv, ode, sol, 1, anche)

# ───────── 2
p = par('cauchy-variabili-separabili', 'Problemi di Cauchy a variabili separabili', ['problema-di-cauchy', 'esistenza-unicita', 'metodo-di-separazione'], scheda=2)
g = gruppo(p, 'Risolvere i seguenti problemi di Cauchy.')
for liv, ode, cond, sol in [
 (1, r"y' = -2xy", 'y(0) = 2', r'2e^{-x^{2}}'), (1, r"y' = 4y", 'y(0) = 5', r'5e^{4x}'), (1, r"y' = 2y\cos 2x", 'y(0) = 1', r'e^{\sin 2x}'), (1, r"y' = \frac{y}{x}", 'y(1) = 3', r'3x'),
 (1, r"y' = -4x^{3}y", 'y(0) = 2', r'2e^{-x^{4}}'),
 (2, r"y' = -2y^{2}", 'y(0) = 1', r'\frac{1}{2x + 1}'), (2, r"y' = \frac{x}{y}", 'y(0) = 2', r'\sqrt{x^{2} + 4}'), (2, r"y' = -\frac{4x}{y}", 'y(0) = 2', r'2\sqrt{1 - x^{2}}'),
 (2, r"y' = e^{-y}", 'y(0) = 0', r'\ln(x + 1)'), (2, r"y' = 3x^{2}y^{2}", 'y(0) = 1', r'\frac{1}{1 - x^{3}}'), (2, r"y' = 1 + y^{2}", 'y(0) = 1', r'\tan\left( x + \frac{\pi}{4} \right)'),
 (2, r"y' = x(1 + y)", 'y(0) = 0', r'e^{\frac{x^{2}}{2}} - 1'),
 (3, r"y' = y^{2} - 1", 'y(0) = 0', r'\frac{1 - e^{2x}}{1 + e^{2x}}'), (3, r"y' = e^{x + y}", 'y(0) = 0', r'-\ln\left( 2 - e^{x} \right)'), (3, r"y' = \frac{2x}{1 + 2y}", 'y(0) = 0', r'\frac{\sqrt{1 + 4x^{2}} - 1}{2}'),
 (3, r"y' = y(1 - y)", r'y(0) = \frac{1}{2}', r'\frac{1}{1 + e^{-x}}'), (3, r"y' = \frac{\cos x}{y}", 'y(0) = 1', r'\sqrt{2\sin x + 1}'), (3, r"y' = y\ln y", 'y(0) = e', r'e^{e^{x}}'),
]: CAU(g, liv, ode, [cond], sol)

# ───────── 3
p = par('lineari-primo-ordine', 'Equazioni lineari del primo ordine', ['lineari-primo-ordine', 'fattore-integrante', 'struttura-primo-ordine'], scheda=3)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni lineari del primo ordine.")
for liv, ode, sol in [
 (1, r"y' + y = 3", r'3 + c\,e^{-x}'), (1, r"y' - 2y = 4", r'c\,e^{2x} - 2'), (1, r"y' = y + x", r'c\,e^{x} - x - 1'), (1, r"y' + y = e^{2x}", r'\frac{e^{2x}}{3} + c\,e^{-x}'),
 (1, r"y' - y = e^{2x}", r'e^{2x} + c\,e^{x}'),
 (2, r"y' + 3y = e^{-3x}", r'(x + c)\,e^{-3x}'), (2, r"y' - 2xy = x", r'c\,e^{x^{2}} - \frac{1}{2}'), (2, r"y' + \frac{y}{x} = x", r'\frac{x^{2}}{3} + \frac{c}{x}'), (2, r"y' - \frac{y}{x} = x^{3}", r'\frac{x^{4}}{3} + c\,x'),
 (2, r"y' + y = x\,e^{-x}", r'\left( \frac{x^{2}}{2} + c \right)e^{-x}'), (2, r"y' - 2y = x", r'c\,e^{2x} - \frac{x}{2} - \frac{1}{4}'), (2, r"y' + y = \sin x", r'\frac{\sin x - \cos x}{2} + c\,e^{-x}'),
 (2, r"x\,y' + 2y = 4x^{2}", r'x^{2} + \frac{c}{x^{2}}'), (2, r"y' - y = x\,e^{x}", r'\left( \frac{x^{2}}{2} + c \right)e^{x}'), (2, r"y' + y\cos x = \cos x", r'1 + c\,e^{-\sin x}'),
 (3, r"y' + y\tan x = \cos x", r'(x + c)\cos x'), (3, r"y' - 2xy = e^{x^{2}}", r'(x + c)\,e^{x^{2}}'), (3, r"y' + \frac{y}{x} = \frac{\cos x}{x}", r'\frac{\sin x + c}{x}'),
 (3, r"y' + 2y = e^{-2x}\cos x", r'(\sin x + c)\,e^{-2x}'), (3, r"y' - \frac{2y}{x} = x^{2}e^{x}", r'x^{2}\left( e^{x} + c \right)'),
]: GEN(g, liv, ode, sol)

# ───────── 4
p = par('cauchy-lineari', 'Problemi di Cauchy lineari del primo ordine', ['problema-di-cauchy', 'lineari-primo-ordine', 'fattore-integrante'], scheda=4)
g = gruppo(p, 'Risolvere i seguenti problemi di Cauchy.')
for liv, ode, cond, sol in [
 (1, r"y' + y = 2", 'y(0) = 0', r'2 - 2e^{-x}'), (1, r"y' - y = 1", 'y(0) = 1', r'2e^{x} - 1'), (1, r"y' + 2y = 6", 'y(0) = 5', r'3 + 2e^{-2x}'), (1, r"y' = 2y + e^{x}", 'y(0) = 0', r'e^{2x} - e^{x}'),
 (2, r"y' + y = x", 'y(0) = 1', r'x - 1 + 2e^{-x}'), (2, r"y' - y = e^{x}", 'y(0) = 2', r'(x + 2)\,e^{x}'), (2, r"y' + \frac{y}{x} = 3x", 'y(1) = 2', r'x^{2} + \frac{1}{x}'),
 (2, r"y' - \frac{y}{x} = x", 'y(1) = 0', r'x^{2} - x'), (2, r"y' + 2xy = 4x", 'y(0) = 3', r'2 + e^{-x^{2}}'), (2, r"y' + y = \cos x", 'y(0) = 0', r'\frac{\cos x + \sin x - e^{-x}}{2}'),
 (3, r"y' - \frac{2y}{x} = x^{3}", 'y(1) = 1', r'\frac{x^{4} + x^{2}}{2}'), (3, r"y' + y\tan x = \frac{1}{\cos x}", 'y(0) = 2', r'\sin x + 2\cos x'), (3, r"y' + \frac{y}{x} = e^{x}", 'y(1) = 0', r'\frac{(x - 1)\,e^{x}}{x}'),
 (3, r"y' - y = x\,e^{2x}", 'y(0) = 0', r'(x - 1)\,e^{2x} + e^{x}'), (3, r"y' = \frac{y}{x} + x\cos x", r'y(\pi) = 0', r'x\sin x'),
]: CAU(g, liv, ode, [cond], sol)

# ───────── 5
p = par('bernoulli', 'Equazioni di Bernoulli', ['bernoulli', 'lineari-primo-ordine'], scheda=5)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni di Bernoulli.")
for liv, ode, sol, anche in [
 (2, r"y' + 2y = y^{2}", r'\frac{2}{1 + c\,e^{2x}}', ('0',)), (2, r"y' - y = x\,y^{2}", r'\frac{1}{1 - x + c\,e^{-x}}', ('0',)), (2, r"y' + 2y = e^{x}y^{2}", r'\frac{1}{e^{x} + c\,e^{2x}}', ('0',)),
 (2, r"y' - \frac{y}{x} = -\frac{y^{2}}{x}", r'\frac{x}{x + c}', ('0',)),
 (3, r"y' + \frac{y}{x} = y^{2}", r'\frac{1}{x(c - \ln x)}', ('0',)), (3, r"y' = y - y^{3}", r'\pm\frac{1}{\sqrt{1 + c\,e^{-2x}}}', ('0',)), (3, r"y' + y = x\,y^{3}", r'\pm\frac{1}{\sqrt{x + \frac{1}{2} + c\,e^{2x}}}', ('0',)),
 (3, r"y' = \frac{y}{x} + \frac{x}{y}", r'\pm x\sqrt{2\ln x + c}', ()), (3, r"x\,y' + y = y^{2}\ln x", r'\frac{1}{\ln x + 1 + c\,x}', ('0',)),
]: GEN(g, liv, ode, sol, 1, anche)

# ───────── 6
p = par('secondo-ordine-omogenee', 'Equazioni lineari omogenee a coefficienti costanti', ['secondo-ordine-omogenea', 'equazione-caratteristica', 'spazio-delle-soluzioni', 'ordine-n'], scheda=6)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni lineari omogenee del secondo ordine ($c_1$ e $c_2$ indicano costanti reali arbitrarie).")
for liv, ode, sol in [
 (1, r"y'' - 5y' + 4y = 0", r'c_1 e^{x} + c_2 e^{4x}'), (1, r"y'' - y = 0", r'c_1 e^{x} + c_2 e^{-x}'), (1, r"y'' + y' - 6y = 0", r'c_1 e^{2x} + c_2 e^{-3x}'), (1, r"y'' - 4y' = 0", r'c_1 + c_2 e^{4x}'),
 (1, r"y'' + 4y = 0", r'c_1 \cos 2x + c_2 \sin 2x'), (1, r"y'' + 2y' + y = 0", r'\left( c_1 + c_2 x \right)e^{-x}'), (1, r"y'' + 5y' + 6y = 0", r'c_1 e^{-2x} + c_2 e^{-3x}'),
 (2, r"y'' + 4y' + 5y = 0", r'e^{-2x}\left( c_1 \cos x + c_2 \sin x \right)'), (2, r"y'' + 8y' + 16y = 0", r'\left( c_1 + c_2 x \right)e^{-4x}'), (2, r"y'' + 6y' + 9y = 0", r'\left( c_1 + c_2 x \right)e^{-3x}'),
 (2, r"y'' - 2y' + 2y = 0", r'e^{x}\left( c_1 \cos x + c_2 \sin x \right)'), (2, r"2y'' - 5y' + 2y = 0", r'c_1 e^{2x} + c_2 e^{\frac{x}{2}}'), (2, r"y'' + 9y = 0", r'c_1 \cos 3x + c_2 \sin 3x'),
 (2, r"y'' + 2y' = 0", r'c_1 + c_2 e^{-2x}'), (2, r"4y'' + y = 0", r'c_1 \cos\frac{x}{2} + c_2 \sin\frac{x}{2}'),
 (3, r"y'' - 2y' + 10y = 0", r'e^{x}\left( c_1 \cos 3x + c_2 \sin 3x \right)'), (3, r"y'' + y' + y = 0", r'e^{-\frac{x}{2}}\left( c_1 \cos\left( \frac{\sqrt{3}}{2}x \right) + c_2 \sin\left( \frac{\sqrt{3}}{2}x \right) \right)'),
 (3, r"4y'' - 4y' + y = 0", r'\left( c_1 + c_2 x \right)e^{\frac{x}{2}}'), (3, r"y'' + 4y' + 13y = 0", r'e^{-2x}\left( c_1 \cos 3x + c_2 \sin 3x \right)'), (3, r"y'' - 6y' + 13y = 0", r'e^{3x}\left( c_1 \cos 2x + c_2 \sin 2x \right)'),
]: GEN(g, liv, ode, sol, 2)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni lineari omogenee di ordine superiore al secondo.")
for liv, ode, sol, n in [
 (2, r"y''' - y' = 0", r'c_1 + c_2 e^{x} + c_3 e^{-x}', 3), (3, r"y''' - 3y'' + 3y' - y = 0", r'\left( c_1 + c_2 x + c_3 x^{2} \right)e^{x}', 3), (3, r"y''' + 4y' = 0", r'c_1 + c_2 \cos 2x + c_3 \sin 2x', 3),
]: GEN(g, liv, ode, sol, n)

# ───────── 7
p = par('non-omogenee', 'Equazioni non omogenee: metodo di somiglianza', ['somiglianza', 'variazione-delle-costanti', 'equazione-caratteristica'], scheda=7)
g = gruppo(p, "Determinare l'integrale generale delle seguenti equazioni lineari non omogenee del secondo ordine.")
for liv, ode, sol in [
 (1, r"y'' - y = 2", r'c_1 e^{x} + c_2 e^{-x} - 2'), (1, r"y'' + y = x", r'c_1 \cos x + c_2 \sin x + x'), (1, r"y'' - 3y' + 2y = 4", r'c_1 e^{x} + c_2 e^{2x} + 2'), (1, r"y'' + 4y = 8x", r'c_1 \cos 2x + c_2 \sin 2x + 2x'),
 (1, r"y'' - y' - 2y = e^{3x}", r'c_1 e^{2x} + c_2 e^{-x} + \frac{e^{3x}}{4}'),
 (2, r"y'' - 4y' + 3y = e^{x}", r'c_1 e^{x} + c_2 e^{3x} - \frac{x\,e^{x}}{2}'), (2, r"y'' + y = e^{x}", r'c_1 \cos x + c_2 \sin x + \frac{e^{x}}{2}'), (2, r"y'' - 2y' + y = x", r'\left( c_1 + c_2 x \right)e^{x} + x + 2'),
 (2, r"y'' + y' = x", r'c_1 + c_2 e^{-x} + \frac{x^{2}}{2} - x'), (2, r"y'' - 4y = e^{2x}", r'c_1 e^{2x} + c_2 e^{-2x} + \frac{x\,e^{2x}}{4}'), (2, r"y'' + 4y = \sin x", r'c_1 \cos 2x + c_2 \sin 2x + \frac{\sin x}{3}'),
 (2, r"y'' - y = \cos x", r'c_1 e^{x} + c_2 e^{-x} - \frac{\cos x}{2}'), (2, r"y'' + 2y' + y = e^{-x}", r'\left( c_1 + c_2 x + \frac{x^{2}}{2} \right)e^{-x}'), (2, r"y'' - y' - 2y = 2x^{2}", r'c_1 e^{2x} + c_2 e^{-x} - x^{2} + x - \frac{3}{2}'),
 (2, r"y'' - 2y' + 5y = 5x", r'e^{x}\left( c_1 \cos 2x + c_2 \sin 2x \right) + x + \frac{2}{5}'),
 (3, r"y'' + y = \sin x", r'c_1 \cos x + c_2 \sin x - \frac{x\cos x}{2}'), (3, r"y'' + 4y = \cos 2x", r'c_1 \cos 2x + c_2 \sin 2x + \frac{x\sin 2x}{4}'), (3, r"y'' - 2y' + 2y = e^{x}", r'e^{x}\left( c_1 \cos x + c_2 \sin x + 1 \right)'),
 (3, r"y'' - y = x\,e^{x}", r'c_1 e^{x} + c_2 e^{-x} + \frac{x^{2} - x}{4}e^{x}'), (3, r"y'' + y' - 2y = 3e^{x} + 2", r'c_1 e^{x} + c_2 e^{-2x} + x\,e^{x} - 1'), (3, r"y'' + 2y' + 2y = \sin x", r'e^{-x}\left( c_1 \cos x + c_2 \sin x \right) + \frac{\sin x - 2\cos x}{5}'),
 (3, r"y'' - 4y' + 4y = e^{2x}", r'\left( c_1 + c_2 x + \frac{x^{2}}{2} \right)e^{2x}'), (3, r"y'' + y = \frac{1}{\cos x}", r'c_1 \cos x + c_2 \sin x + \cos x\ln|\cos x| + x\sin x'),
]: GEN(g, liv, ode, sol, 2)

# ───────── 8
p = par('cauchy-secondo-ordine', 'Problemi di Cauchy del secondo ordine', ['cauchy-secondo-ordine', 'equazione-caratteristica', 'somiglianza'], scheda=8)
g = gruppo(p, 'Risolvere i seguenti problemi di Cauchy.')
for liv, ode, c0, c1_, sol in [
 (1, r"y'' - y = 0", '2', '0', r'e^{x} + e^{-x}'), (1, r"y'' + 16y = 0", '1', '4', r'\cos 4x + \sin 4x'), (1, r"y'' - y' - 6y = 0", '0', '5', r'e^{3x} - e^{-2x}'), (1, r"y'' + 4y = 0", '0', '6', r'3\sin 2x'),
 (1, r"y'' - 4y' = 0", '1', '4', r'e^{4x}'),
 (2, r"y'' - 6y' + 9y = 0", '1', '5', r'(1 + 2x)\,e^{3x}'), (2, r"y'' - 2y' + 2y = 0", '1', '1', r'e^{x}\cos x'), (2, r"y'' + y' - 2y = 0", '3', '0', r'2e^{x} + e^{-2x}'), (2, r"y'' + 9y = 0", '2', '-3', r'2\cos 3x - \sin 3x'),
 (2, r"y'' - y = 1", '0', '0', r'\frac{e^{x} + e^{-x}}{2} - 1'), (2, r"y'' + y = x", '0', '0', r'x - \sin x'),
 (3, r"y'' - y' - 2y = e^{2x}", '0', '0', r'\frac{e^{-x} - e^{2x}}{9} + \frac{x\,e^{2x}}{3}'), (3, r"y'' + 4y = 4x", '1', '0', r'\cos 2x - \frac{\sin 2x}{2} + x'), (3, r"y'' + y = \sin x", '0', '1', r'\frac{3\sin x - x\cos x}{2}'),
 (3, r"y'' - 2y' + y = e^{x}", '1', '0', r'\left( 1 - x + \frac{x^{2}}{2} \right)e^{x}'), (3, r"y'' + 2y' + y = x", '0', '0', r'(x + 2)\,e^{-x} + x - 2'),
]: CAU(g, liv, ode, ['y(0) = ' + c0, "y'(0) = " + c1_], sol)
