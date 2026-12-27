# Eserciziario: Analisi 2 · Disequazioni grafiche.
from attrezzi2 import *
import math
MATERIA, ARGOMENTO = 'analisi-2', 'disequazioni-grafiche'
PARAGRAFI = nuova_banca()
GR = [(i * .173 + .0071, j * .191 - .0113) for i in range(-40, 41) for j in range(-40, 41)]
def pred(s):
    f = eval('lambda x, y: ' + s, {'abs': abs, 'sqrt': lambda q: math.sqrt(q) if q >= 0 else math.nan, 'log': lambda q: math.log(q) if q > 0 else math.nan, 'exp': math.exp, 'pi': math.pi, 'sin': math.sin})
    def h(a, b):
        try: return bool(f(a, b))
        except (ZeroDivisionError, OverflowError): return False
    return h
def uguali(a, b): A, B = pred(a), pred(b); return all(A(*q) == B(*q) for q in GR) and any(A(*q) for q in GR)
def dtex(s):
    """'x**2 + y <= 3' oppure 'a and b' → LaTeX."""
    out = []
    for c in s.split(' and '):
        pz = re.split(r' (<=|>=|<|>) ', c); out.append(''.join((' %s ' % {'<=': r'\leq', '>=': r'\geq', '<': '<', '>': '>'}[q]) if q in ('<=', '>=', '<', '>') else tex(q.replace('abs(', 'Abs(')) for q in pz))
    return out
def sis(s): c = dtex(s); return c[0] if len(c) == 1 else r'\begin{cases} %s \end{cases}' % r' \\[4pt] '.join(c)
def insieme(s): return r',\ '.join(dtex(s))
def pun(P): return r',\ '.join(vet(*q) for q in P)

p = par('semipiani-e-strisce', 'Semipiani e strisce', ['semipiano', 'striscia', 'frontiera-e-simboli', 'variabile-isolata'], scheda=1)
g = gruppo(p, r'Scrivere la disequazione isolando $y$ (oppure $x$, se $y$ non compare) e stabilire se la retta di frontiera è compresa nell\'insieme delle soluzioni.')
def SE(liv, d, sol, nome): inc = '=' in d; E(g, liv, '$$%s$$' % sis(d), r'%s, \qquad \text{%s, frontiera %s}' % (insieme(sol), nome, 'compresa' if inc else 'esclusa'), lambda: uguali(d, sol) and ('=' in sol) == inc)
for a in [(1, '2*x + y - 3 <= 0', 'y <= -2*x + 3', 'semipiano inferiore'), (1, 'x - y < 0', 'y > x', 'semipiano superiore'), (1, '3*x - y + 1 >= 0', 'y <= 3*x + 1', 'semipiano inferiore'), (1, 'x + 2*y > 4', 'y > -x/2 + 2', 'semipiano superiore'), (1, '2*x - 6 >= 0', 'x >= 3', 'semipiano destro'), (1, '4 - 2*y > 0', 'y < 2', 'semipiano inferiore'), (2, '3*x - 2*y <= 6', 'y >= 3*x/2 - 3', 'semipiano superiore'), (2, '5 - x - 3*y < 1', 'y > -x/3 + 4/3', 'semipiano superiore'), (2, 'x/2 - y/3 > 1', 'y < 3*x/2 - 3', 'semipiano inferiore'), (2, '2*(x - y) >= 3*x + 1', 'y <= -x/2 - 1/2', 'semipiano inferiore')]: SE(*a)
g = gruppo(p, r'Scrivere la striscia nella forma $a \leq x \leq b$, $a \leq y \leq b$ oppure $y$ compresa fra due rette parallele.')
for a in [(1, 'abs(x) <= 2', '-2 <= x <= 2'), (1, 'abs(y - 1) < 3', '-2 < y < 4'), (2, 'abs(x + y) <= 1', '-x - 1 <= y <= -x + 1'), (2, 'abs(y - 2*x) < 2', '2*x - 2 < y < 2*x + 2'), (2, 'x**2 - 5*x + 4 <= 0', '1 <= x <= 4'), (2, 'y**2 - y < 2', '-1 < y < 2'), (3, '(x - y)**2 <= 9', 'x - 3 <= y <= x + 3'), (3, '1 <= 2*x - y <= 5', '2*x - 5 <= y <= 2*x - 1')]: E(g, a[0], '$$%s$$' % sis(a[1]), insieme(a[2]), (lambda d, s: lambda: uguali(d, s))(a[1], a[2]))

p = par('sistemi-e-poligoni', 'Sistemi di disequazioni lineari e vertici', ['sistema-di-disequazioni', 'limitati-e-chiusi'], scheda=2)
g = gruppo(p, r'Il sistema rappresenta un poligono. Determinarne i vertici e l\'area.')
def PO(liv, d, V):
    V = [tuple(S(q) for q in w) for w in V]; A = abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(V, V[1:] + V[:1]))) / 2; k = pred(d); F = [(float(a), float(b)) for a, b in V]
    def dentro(a, b): return all((F[(i + 1) % len(F)][0] - F[i][0]) * (b - F[i][1]) - (F[(i + 1) % len(F)][1] - F[i][1]) * (a - F[i][0]) >= 0 for i in range(len(F)))
    E(g, liv, '$$%s$$' % sis(d), righe(pun(V), r'\text{Area} = ' + rx(A)), lambda: all(dentro(*q) == k(*q) for q in GR) and any(k(*q) for q in GR))
for a in [(1, 'x >= 0 and y >= 0 and x + y <= 3', [(0, 0), (3, 0), (0, 3)]), (1, 'y >= 0 and y <= x and x <= 2', [(0, 0), (2, 0), (2, 2)]), (1, '0 <= x <= 2 and -1 <= y <= 3', [(0, -1), (2, -1), (2, 3), (0, 3)]), (1, 'x >= 0 and y >= 2*x and y <= 4', [(0, 0), (2, 4), (0, 4)]), (2, 'y >= x and y <= 2*x and x <= 3', [(0, 0), (3, 3), (3, 6)]), (2, 'y >= 0 and x + y <= 4 and y <= x', [(0, 0), (4, 0), (2, 2)]), (2, 'x + y >= 1 and x + y <= 3 and x >= 0 and y >= 0', [(1, 0), (3, 0), (0, 3), (0, 1)]), (2, 'y >= -x and y <= x + 2 and x <= 1', [(-1, 1), (1, -1), (1, 3)]), (2, 'x - y <= 1 and x + y <= 3 and x >= 0', [(0, -1), (2, 1), (0, 3)]), (3, 'abs(x) + abs(y) <= 2', [(2, 0), (0, 2), (-2, 0), (0, -2)]), (3, 'abs(x + y) <= 1 and abs(x - y) <= 1', [(1, 0), (0, 1), (-1, 0), (0, -1)]), (3, 'abs(x) <= y and y <= 3', [(0, 0), (3, 3), (-3, 3)]), (3, '2*y >= x and y <= 2*x and x + y <= 3', [(0, 0), (2, 1), (1, 2)])]: PO(*a)

p = par('prodotti-quozienti-moduli', 'Prodotti, quozienti e valori assoluti', ['prodotto-e-quoziente', 'segno-costante', 'valore-assoluto-nel-piano'], scheda=3)
g = gruppo(p, r'Scrivere l\'insieme delle soluzioni come unione di due sistemi.')
def PQ(liv, d, A, B): E(g, liv, '$$%s$$' % sis(d), r'%s \quad \text{oppure} \quad %s' % (sis(A), sis(B)), lambda: uguali(d, '(%s) or (%s)' % (A, B)) and ('=' in d) == ('=' in A))
for a in [(1, 'x*y > 0', 'x > 0 and y > 0', 'x < 0 and y < 0'), (1, 'x*(y - 1) < 0', 'x > 0 and y < 1', 'x < 0 and y > 1'), (1, '(x - 2)*(y + 1) >= 0', 'x >= 2 and y >= -1', 'x <= 2 and y <= -1'), (2, '(x - y)*(x + y) >= 0', 'y <= x and y >= -x', 'y >= x and y <= -x'), (2, 'y*(y - x) < 0', 'y > 0 and y < x', 'y < 0 and y > x'), (2, 'y/(x - 1) > 0', 'x > 1 and y > 0', 'x < 1 and y < 0'), (2, '(x + y - 1)/x < 0', 'x > 0 and y < -x + 1', 'x < 0 and y > -x + 1'), (2, 'x*(x**2 + y**2 - 4) <= 0', 'x >= 0 and x**2 + y**2 <= 4', 'x <= 0 and x**2 + y**2 >= 4'), (2, '(y - x**2)*(y - 1) < 0', 'y > x**2 and y < 1', 'y < x**2 and y > 1'), (3, 'x**2 - 3*x*y + 2*y**2 < 0', 'x > y and x < 2*y', 'x < y and x > 2*y'), (3, 'x**2*y - y**3 > 0', 'y > 0 and abs(x) > y', 'y < 0 and abs(x) < -y'), (3, 'x/y > 1', 'y > 0 and x > y', 'y < 0 and x < y'), (3, 'x*y > y', 'y > 0 and x > 1', 'y < 0 and x < 1')]: PQ(*a)
g = gruppo(p, r'Scrivere l\'insieme delle soluzioni senza il valore assoluto.')
for a in [(1, 'y >= abs(x)', 'y >= x and y >= -x'), (1, 'y < 2 - abs(x)', 'y < 2 - x and y < 2 + x'), (2, 'abs(x - 1) <= y', 'y >= x - 1 and y >= 1 - x'), (2, 'abs(x**2 + y**2 - 5) <= 4', '1 <= x**2 + y**2 <= 9'), (2, 'abs(y) <= x', '-x <= y <= x'), (3, 'abs(y - x**2) < 1', 'x**2 - 1 < y < x**2 + 1'), (3, 'abs(2*x + y) <= 3', '-2*x - 3 <= y <= -2*x + 3')]: E(g, a[0], '$$%s$$' % sis(a[1]), sis(a[2]), (lambda d, s: lambda: uguali(d, s))(a[1], a[2]))

p = par('cerchi-e-corone', 'Cerchi, regioni esterne e corone', ['cerchio-interno-esterno', 'centro-e-raggio', 'cerchi-degeneri', 'semicirconferenze'], scheda=8)
g = gruppo(p, r'Determinare il centro $C$ e il raggio $r$ della circonferenza di frontiera e stabilire se le soluzioni sono i punti interni o i punti esterni.')
def CE(liv, d, c, r):
    a, b, q = S(c[0]), S(c[1]), S(r); op = re.search(r'<=|>=|<|>', d).group(0); eqv = '(x - (%s))**2 + (y - (%s))**2 %s %s' % (a, b, op, q ** 2); inn = '<' in op
    def prova():   # la disuguaglianza equivalente, eventualmente con il verso scambiato
        return uguali(d, eqv) if inn == VERSO(d, a, b) else uguali(d, eqv.replace(op, {'<': '>', '>': '<', '<=': '>=', '>=': '<='}[op]))
    interno = pred(d)(float(a) + 1e-3, float(b) + 1e-3)
    E(g, liv, '$$%s$$' % sis(d), r'C = %s, \qquad r = %s, \qquad \text{punti %s, circonferenza %s}' % (vet(a, b), rx(q), 'interni' if interno else 'esterni', 'compresa' if '=' in op else 'esclusa'), lambda: uguali(d, '(x - (%s))**2 + (y - (%s))**2 %s %s' % (float(a), float(b), ('<' if interno else '>') + ('=' if '=' in op else ''), float(q) ** 2)))
VERSO = lambda *a: True
for a in [(1, 'x**2 + y**2 < 9', (0, 0), 3), (1, 'x**2 + y**2 >= 5', (0, 0), 'sqrt(5)'), (1, '(x - 1)**2 + (y + 2)**2 <= 4', (1, -2), 2), (1, 'x**2 + y**2 - 2*x <= 0', (1, 0), 1), (1, 'x**2 + y**2 + 4*y > 0', (0, -2), 2), (2, 'x**2 + y**2 - 4*x + 2*y <= 4', (2, -1), 3), (2, 'x**2 + y**2 + 6*x - 2*y + 6 < 0', (-3, 1), 2), (2, 'x**2 + y**2 >= 2*x + 2*y', (1, 1), 'sqrt(2)'), (2, '2*x**2 + 2*y**2 <= 8', (0, 0), 2), (2, '4 - x**2 - y**2 < 0', (0, 0), 2), (3, 'x**2 + y**2 - x + y <= 1/2', ('1/2', '-1/2'), 1), (3, '3*x**2 + 3*y**2 - 6*x + 12*y + 3 > 0', (1, -2), 2), (3, '2*x - x**2 - y**2 >= -3', (1, 0), 2)]: CE(*a)
g = gruppo(p, r'Calcolare l\'area della regione.')
def AC(liv, d, A):
    k = pred(d); n_ = 1400; h = 12 / n_
    E(g, liv, '$$%s$$' % sis(d), r'\text{Area} = ' + rx(S(A)), lambda: abs(sum(k(-6 + (i + .5) * h, -6 + (j + .5) * h) for i in range(n_) for j in range(n_)) * h * h - float(S(A))) < .02 * (1 + float(S(A)) * .1))
for a in [(1, '1 <= x**2 + y**2 <= 4', '3*pi'), (1, 'x**2 + y**2 <= 9 and y >= 0', '9*pi/2'), (2, 'x**2 + y**2 <= 16 and x >= 0 and y >= 0', '4*pi'), (2, 'x**2 + y**2 <= 2 and y >= abs(x)', 'pi/2'), (2, '4 <= x**2 + y**2 <= 16 and y >= x', '6*pi'), (3, 'x**2 + y**2 <= 4 and x**2 + y**2 >= 2*x', '3*pi'), (3, 'x**2 + y**2 <= 4 and x + y >= 2', 'pi - 2'), (3, 'x**2 + y**2 <= 8 and abs(y) <= x', '2*pi')]: AC(*a)

p = par('parabole', 'Parabole con asse verticale e orizzontale', ['parabola-asse-verticale', 'parabola-asse-orizzontale', 'parabola-traslata'], scheda=6)
g = gruppo(p, r'Determinare il vertice $V$ della parabola di frontiera e descrivere la posizione delle soluzioni rispetto alla parabola.')
def PA(liv, d, sol, V, dove):
    def prova():
        a, b = (float(S(q)) for q in V); vert = sol.startswith('y'); k = pred(d); q = pred(sol); s = sol.split(' ', 2)[2]; F = sp.lambdify((x,) if vert else (y,), S(s), 'math'); c = a if vert else b; return uguali(d, sol) and abs(F(c) - (b if vert else a)) < 1e-9 and abs(F(c + .5) - F(c - .5)) < 1e-9
    E(g, liv, '$$%s$$' % sis(d), righe(insieme(sol), r'V = %s, \qquad \text{%s, frontiera %s}' % (vet(*V), dove, 'compresa' if '=' in d else 'esclusa')), prova)
SO, ST, DX, SX = 'punti al di sopra', 'punti al di sotto', 'punti a destra', 'punti a sinistra'
for a in [(1, 'y - x**2 >= 0', 'y >= x**2', (0, 0), SO), (1, 'x**2 + y < 4', 'y < 4 - x**2', (0, 4), ST), (1, 'y - x**2 + 2*x > 0', 'y > x**2 - 2*x', (1, -1), SO), (1, '2*x - y**2 >= 0', 'x >= y**2/2', (0, 0), DX), (1, 'x + y**2 < 1', 'x < 1 - y**2', (1, 0), SX), (2, 'x**2 - 4*x + 3 <= y', 'y >= x**2 - 4*x + 3', (2, -1), SO), (2, '2*y <= x**2 + 2', 'y <= x**2/2 + 1', (0, 1), ST), (2, 'y**2 - 2*y <= x', 'x >= y**2 - 2*y', (-1, 1), DX), (2, '6*x - x**2 - y > 5', 'y < 6*x - x**2 - 5', (3, 4), ST), (2, 'x + y**2 + 4*y >= 0', 'x >= -y**2 - 4*y', (4, -2), DX), (3, 'x**2 + x - 2*y < 0', 'y > x**2/2 + x/2', ('-1/2', '-1/8'), SO), (3, 'y**2 + y - x > 2', 'x < y**2 + y - 2', ('-9/4', '-1/2'), SX)]: PA(*a)
g = gruppo(p, r'La regione è compresa fra due curve. Determinare i punti di intersezione delle curve e calcolare l\'area della regione.')
def RE(liv, d, P, A): AC2(g, liv, d, P, A)
def AC2(g, liv, d, P, A):
    k = pred(d); n_ = 1500; h = 12 / n_; c = [re.split(r' (?:<=) ', q) for q in d.split(' and ')]; cur = []
    for q in c: cur += [S(a) - S(b) for a, b in zip(q, q[1:])]
    E(g, liv, '$$%s$$' % sis(d), righe(pun([tuple(map(S, q)) for q in P]), r'\text{Area} = ' + rx(S(A))), lambda: all(all(sp.simplify(q.subs({x: S(a), y: S(b)})) == 0 for q in cur) for a, b in P) and abs(sum(k(-6 + (i + .5) * h, -6 + (j + .5) * h) for i in range(n_) for j in range(n_)) * h * h - float(S(A))) < .03)
for a in [(1, 'x**2 <= y <= 1', [(-1, 1), (1, 1)], '4/3'), (1, 'x**2 <= y <= x', [(0, 0), (1, 1)], '1/6'), (2, 'x**2 - 1 <= y <= 1 - x**2', [(-1, 0), (1, 0)], '8/3'), (2, 'x**2 <= y <= x + 2', [(-1, 1), (2, 4)], '9/2'), (2, 'y**2 <= x <= 4', [(4, -2), (4, 2)], '32/3'), (2, 'y**2 <= x <= y + 2', [(1, -1), (4, 2)], '9/2'), (3, 'x**2 <= y <= 2*x - x**2', [(0, 0), (1, 1)], '1/3'), (3, 'y**2 - 2 <= x <= -y', [(2, -2), (-1, 1)], '9/2')]: RE(*a)

p = par('ellissi-e-iperboli', 'Ellissi e iperboli', ['ellisse-interno-esterno', 'iperbole-rami-orizzontali', 'iperbole-rami-verticali', 'iperbole-equilatera', 'forma-normale'], scheda=9)
g = gruppo(p, r'Determinare il centro e i semiassi $a$ (orizzontale) e $b$ (verticale) dell\'ellisse di frontiera e stabilire se le soluzioni sono i punti interni o i punti esterni.')
def EL(liv, d, c, a, b):
    c0, c1, A, B = (float(S(q)) for q in (*c, a, b)); interno = pred(d)(c0 + 1e-3, c1 + 1e-3); inc = '=' in d
    E(g, liv, '$$%s$$' % sis(d), righe(r'C = %s, \qquad a = %s, \qquad b = %s' % (vet(*map(S, c)), rx(S(a)), rx(S(b))), r'\text{punti %s, ellisse %s}' % ('interni' if interno else 'esterni', 'compresa' if inc else 'esclusa')), lambda: uguali(d, '((x - (%r))/%r)**2 + ((y - (%r))/%r)**2 %s 1' % (c0, A, c1, B, ('<' if interno else '>') + ('=' if inc else ''))))
for a in [(1, 'x**2/9 + y**2/4 <= 1', (0, 0), 3, 2), (1, 'x**2 + 4*y**2 < 4', (0, 0), 2, 1), (1, '9*x**2 + y**2 >= 9', (0, 0), 1, 3), (2, '4*x**2 + 9*y**2 <= 36', (0, 0), 3, 2), (2, '(x - 1)**2/4 + (y + 1)**2 > 1', (1, -1), 2, 1), (2, 'x**2 + 4*y**2 - 2*x <= 3', (1, 0), 2, 1), (2, '2*x**2 + y**2 < 4', (0, 0), 'sqrt(2)', 2), (3, '4*x**2 + y**2 - 8*x + 4*y + 4 <= 0', (1, -2), 1, 2), (3, 'x**2 + 9*y**2 + 4*x - 18*y + 4 < 0', (-2, 1), 3, 1), (3, '1 - x**2/4 - y**2/16 < 0', (0, 0), 2, 4)]: EL(*a)
g = gruppo(p, r'Determinare i vertici e gli asintoti dell\'iperbole di frontiera e stabilire se le soluzioni sono i punti compresi fra i due rami (regione che contiene il centro) o i punti delle altre due regioni.')
def IP(liv, d, V, as_, centro=(0, 0)):
    F = re.split(r' (?:<=|>=|<|>) ', d); f = S(F[0]) - S(F[1]); m = [S(q) for q in as_]; dentro = pred(d)(float(centro[0]) + 1e-3, float(centro[1]) + 1.7e-3); fv = mat_(f, x, y)
    def prova():
        if any(sp.simplify(f.subs({x: S(a), y: S(b)})) != 0 for a, b in V): return False
        for q in m:   # lontano dal centro la curva si avvicina alla retta: sulla retta f resta limitata
            s = sp.expand(f.subs(y, q)); 
            if s.has(x) and sp.degree(s, x) > 0: return False
        segno = fv(float(centro[0]), float(centro[1])); return dentro == ((segno < 0) == ('<' in d))
    E(g, liv, '$$%s$$' % sis(d), righe(r'\text{vertici } ' + pun([tuple(map(S, q)) for q in V]), r'\text{asintoti } ' + r',\ '.join('y = ' + rx(q) for q in m), r'\text{%s}' % ('punti compresi fra i due rami' if dentro else 'punti delle altre due regioni')), prova)
for a in [(1, 'x**2 - y**2 <= 1', [(-1, 0), (1, 0)], ('x', '-x')), (1, 'x**2 - y**2 > 4', [(-2, 0), (2, 0)], ('x', '-x')), (1, 'y**2 - x**2 >= 1', [(0, -1), (0, 1)], ('x', '-x')), (2, 'x**2/4 - y**2 < 1', [(-2, 0), (2, 0)], ('x/2', '-x/2')), (2, 'y**2/9 - x**2 <= 1', [(0, -3), (0, 3)], ('3*x', '-3*x')), (2, '4*x**2 - y**2 >= 4', [(-1, 0), (1, 0)], ('2*x', '-2*x')), (2, '9*y**2 - 4*x**2 < 36', [(0, -2), (0, 2)], ('2*x/3', '-2*x/3')), (3, 'x**2 - y**2 - 2*x < 0', [(0, 0), (2, 0)], ('x - 1', '1 - x'), (1, 0)), (3, 'x**2 - 4*y**2 + 8*y >= 8', [(-2, 1), (2, 1)], ('x/2 + 1', '1 - x/2'), (0, 1))]: IP(*a)

p = par('riconoscere-le-coniche', 'Riconoscere la conica', ['riconoscere-la-conica', 'tabella-riassuntiva', 'cerchi-degeneri', 'iperboli-degeneri'], scheda=12)
g = gruppo(p, r'Riconoscere l\'insieme rappresentato dall\'equazione.')
def RI(liv, e, nome, forma=None):
    """forma: equazione equivalente (stessa conica a meno di una costante moltiplicativa)."""
    a, b = e.split(' = '); F = sp.Poly(sp.expand(S(a) - S(b)), x, y); c = lambda i, j: F.coeff_monomial(x ** i * y ** j); M = sp.Matrix([[c(2, 0), c(1, 1) / 2, c(1, 0) / 2], [c(1, 1) / 2, c(0, 2), c(0, 1) / 2], [c(1, 0) / 2, c(0, 1) / 2, c(0, 0)]]); d2, D3 = M[:2, :2].det(), M.det()
    def tipo():
        if D3 != 0:
            if d2 < 0: return 'iperbole'
            if d2 == 0: return 'parabola'
            if D3 * (M[0, 0] + M[1, 1]) > 0: return 'insieme vuoto'
            return 'circonferenza' if M[0, 0] == M[1, 1] and M[0, 1] == 0 else 'ellisse'
        return 'due rette incidenti' if d2 < 0 else 'un punto' if d2 > 0 else 'due rette parallele'
    r = r'\text{%s}' % nome
    if forma: s, t_ = forma.split(' = '); r = r'%s = %s, \qquad ' % (tex(s), tex(t_)) + r
    E(g, liv, '$$%s = %s$$' % (tex(a), tex(b)), r, lambda: nome.startswith(tipo()) and (not forma or sp.simplify(sp.expand(S(a) - S(b)) / sp.expand(S(s) - S(t_))).is_number))
for a in [(1, 'x**2 + y**2 - 6*x = 0', 'circonferenza', '(x - 3)**2 + y**2 = 9'), (1, 'x**2 + 9*y**2 = 9', 'ellisse', 'x**2/9 + y**2 = 1'), (1, 'x**2 - 4*y**2 = 4', 'iperbole', 'x**2/4 - y**2 = 1'), (1, 'x**2 - 2*x - y = 0', 'parabola', 'y = (x - 1)**2 - 1'), (1, 'x**2 - y**2 = 0', 'due rette incidenti', '(x - y)*(x + y) = 0'), (2, 'x**2 + y**2 + 2*x + 4*y + 5 = 0', 'un punto', '(x + 1)**2 + (y + 2)**2 = 0'), (2, 'x**2 + y**2 - 2*y + 3 = 0', 'insieme vuoto', 'x**2 + (y - 1)**2 = -2'), (2, 'x**2 + 4*y**2 - 4*x = 0', 'ellisse', '(x - 2)**2/4 + y**2 = 1'), (2, 'y**2 - 4*y - x + 3 = 0', 'parabola', 'x = (y - 2)**2 - 1'), (2, 'x**2 - y**2 + 2*y = 2', 'iperbole', 'x**2 - (y - 1)**2 = 1'), (2, 'x*y = 4', 'iperbole equilatera'), (2, 'x**2 - 4 = 0', 'due rette parallele', '(x - 2)*(x + 2) = 0'), (3, 'x**2 - y**2 - 4*x + 2*y + 3 = 0', 'due rette incidenti', '(x - 2)**2 = (y - 1)**2'), (3, '4*x**2 + y**2 - 8*x + 4 = 0', 'un punto', '4*(x - 1)**2 + y**2 = 0'), (3, 'x*y - x - y = 0', 'iperbole equilatera', '(x - 1)*(y - 1) = 1'), (3, 'x**2 + 2*x*y + y**2 = 9', 'due rette parallele', '(x + y - 3)*(x + y + 3) = 0')]: RI(*a)

p = par('logaritmi-esponenziali-radici', 'Disequazioni con logaritmi, esponenziali e radici', ['funzioni-monotone', 'regioni-con-grafici', 'procedimento'], scheda=13)
g = gruppo(p, r'Riscrivere la disequazione come sistema di disequazioni algebriche o con $y$ isolata.')
for a in [(1, 'log(x + y) >= 0', 'x + y >= 1'), (1, 'exp(x - y) < 1', 'y > x'), (1, 'exp(x**2 + y**2 - 1) <= 1', 'x**2 + y**2 <= 1'), (1, 'log(y) > x', 'y > exp(x)'), (1, 'sqrt(x + y) >= 0', 'x + y >= 0'), (2, 'log(x**2 + y**2) < 0', '0 < x**2 + y**2 < 1'), (2, 'log(y - x) <= 0', 'x < y <= x + 1'), (2, 'sqrt(y - x**2) <= 1', 'x**2 <= y <= x**2 + 1'), (2, 'sqrt(x**2 + y**2) < 3', 'x**2 + y**2 < 9'), (2, 'y <= sqrt(4 - x**2) and y >= 0', 'x**2 + y**2 <= 4 and y >= 0'), (2, 'exp(y) >= 2*exp(x)', 'y >= x + log(2)'), (3, 'sqrt(x*y) <= 1', '0 <= x*y <= 1'), (3, 'log(x*y) > 0', 'x*y > 1'), (3, 'y >= -sqrt(1 - x**2) and y <= 0', 'x**2 + y**2 <= 1 and y <= 0'), (3, 'sqrt(x - y) >= sqrt(x + y)', 'y <= 0 and y >= -x'), (3, 'log(x) + log(y) <= 0', 'x > 0 and y > 0 and x*y <= 1')]:
    E(g, a[0], '$$%s$$' % sis(a[1]), sis(a[2]), (lambda d, s: lambda: uguali(d, s))(a[1], a[2]))

p = par('domini-normali', 'Domini normali rispetto agli assi', ['dominio-normale-x', 'dominio-normale-y', 'scomposizione-di-una-regione'], scheda=4)
g = gruppo(p, r'Scrivere la regione come dominio normale rispetto all\'asse $x$ ($x$ compresa fra due numeri, $y$ fra due funzioni di $x$).')
def DN(liv, d, sol): E(g, liv, '$$%s$$' % sis(d), insieme(sol), lambda: uguali(d, sol))
for a in [(1, 'x >= 0 and y >= 0 and x + 2*y <= 4', '0 <= x <= 4 and 0 <= y <= 2 - x/2'), (1, 'y >= x**2 and y <= 4', '-2 <= x <= 2 and x**2 <= y <= 4'), (1, 'x**2 + y**2 <= 1 and y >= 0', '-1 <= x <= 1 and 0 <= y <= sqrt(1 - x**2)'), (2, 'y >= x**2 and y <= 2*x + 3', '-1 <= x <= 3 and x**2 <= y <= 2*x + 3'), (2, 'x**2 + y**2 <= 9 and x >= 0', '0 <= x <= 3 and -sqrt(9 - x**2) <= y <= sqrt(9 - x**2)'), (2, 'y**2 <= x and x <= 1', '0 <= x <= 1 and -sqrt(x) <= y <= sqrt(x)'), (2, 'x*y <= 1 and 1 <= x <= 3 and y >= 0', '1 <= x <= 3 and 0 <= y <= 1/x'), (3, 'x**2 + y**2 <= 2*x and y >= 0', '0 <= x <= 2 and 0 <= y <= sqrt(2*x - x**2)'), (3, 'x**2 + y**2 <= 2 and y >= x**2', '-1 <= x <= 1 and x**2 <= y <= sqrt(2 - x**2)')]: DN(*a)
g = gruppo(p, r'Scrivere la regione come dominio normale rispetto all\'asse $y$ ($y$ compresa fra due numeri, $x$ fra due funzioni di $y$).')
for a in [(1, 'y >= 0 and y <= x and x <= 3', '0 <= y <= 3 and y <= x <= 3'), (1, 'x >= y**2 and x <= 9', '-3 <= y <= 3 and y**2 <= x <= 9'), (2, 'x >= y**2 and x <= y + 6', '-2 <= y <= 3 and y**2 <= x <= y + 6'), (2, 'y >= x**2 and y <= 1 and x >= 0', '0 <= y <= 1 and 0 <= x <= sqrt(y)'), (2, 'x >= 0 and y >= x and y <= 2 - x', None), (2, 'y >= 0 and y <= log(x) and x <= exp(1)', '0 <= y <= 1 and exp(y) <= x <= exp(1)'), (3, 'x**2 + y**2 <= 4 and y >= 1', '1 <= y <= 2 and -sqrt(4 - y**2) <= x <= sqrt(4 - y**2)'), (3, 'x**2 + 4*y**2 <= 4 and x >= 0', '-1 <= y <= 1 and 0 <= x <= 2*sqrt(1 - y**2)')]:
    if a[2]: DN(a[0], a[1], a[2])
