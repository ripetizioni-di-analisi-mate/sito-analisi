# Eserciziario: Analisi 1 · Studio di funzione.
# Ogni risultato è ricavato con sympy dalla funzione dichiarata e poi ricontrollato per via numerica (campioni, scansione su griglia),
# senza passare dalle derivate simboliche.
import mpmath as mp
from sympy.calculus.util import continuous_domain
from attrezzi import *
from attrezzi import _sp, _x

MATERIA, ARGOMENTO = 'analisi-1', 'studio-di-funzione'
PARAGRAFI = nuova_banca()
X, oo, FS, Iv, Un = _x, _sp.oo, _sp.FiniteSet, _sp.Interval, _sp.Union

# Scrittura dei valori: i termini positivi di una somma vanno per primi (e − 1, non −1 + e), √e al posto di e^(1/2), ln² 2 al posto di (ln 2)².
import re, attrezzi
_tx0 = attrezzi.tx
def _ritocca(t):
    t = re.sub(r'\\ln (\d+)\^\{(\d+)\}', r'\\ln^{\2} \1', t)
    t = t.replace(r'e^{\frac{1}{2}}', r'\sqrt{e}').replace(r'e^{- \frac{1}{2}}', r'\frac{1}{\sqrt{e}}')
    return t
def tx(v):
    if isinstance(v, str) and v.strip() in ('+oo', 'oo', '-oo'): return _tx0(v)
    e = sy(v) if isinstance(v, str) else v
    if isinstance(e, _sp.Add) and not e.free_symbols:
        pos = [t for t in e.as_ordered_terms() if not t.could_extract_minus_sign()]; neg = [t for t in e.as_ordered_terms() if t.could_extract_minus_sign()]
        if pos and neg: return _ritocca(' + '.join(_tx0(t) for t in pos) + ''.join(' - ' + _tx0(-t) for t in neg))
    return _ritocca(_tx0(e))
attrezzi.tx = tx
A, B = -12, 12   # finestra dei controlli numerici

def nf(f): return _sp.lambdify(X, f, 'mpmath')
def vl(fn, t):
    try:
        v = fn(mp.mpf(t))
        if isinstance(v, mp.mpc):
            if abs(v.imag) > mp.mpf('1e-18'): return None
            v = v.real
        return v if mp.isfinite(v) else None
    except Exception: return None
def pezzi(S): return [P for P in (S.args if isinstance(S, Un) else [S]) if isinstance(P, Iv)]
def interno(S): return Un(*[Iv.open(P.start, P.end) for P in pezzi(S)])
def dominio(f, su=None):
    D = continuous_domain(f, X, _sp.S.Reals)
    return D.intersect(su) if su is not None else D
def campione(P):
    a, b = P.start, P.end
    if a == -oo and b == oo: return _sp.Rational(37, 100)
    return b - 1 if a == -oo else a + 1 if b == oo else (a + b) / 2
def zeri(g, D, manuali=None):
    if manuali is not None: return [sy(z) for z in manuali]
    Z = _sp.solveset(g, X, D)
    if isinstance(Z, FS): return sorted(Z, key=float)
    if Z == _sp.S.EmptySet: return []
    raise ValueError('zeri non calcolati per %s: indicarli a mano' % g)
def positiva(g, D, rotture):
    """Parte di D in cui g > 0: il segno è costante fra due punti di rottura consecutivi e si legge in un punto interno."""
    gn = nf(g); out = _sp.S.EmptySet
    for P in pezzi(interno(D) - FS(*rotture)):
        v = vl(gn, _sp.N(campione(P), 30))
        if v is not None and v > 0: out = Un(out, Iv.open(P.start, P.end))
    return out
def salda(S, punti, D):
    """Aggiunge a S i punti isolati di D che hanno S da entrambe le parti (una derivata nulla in un punto non interrompe la monotonia)."""
    for z in punti:
        if D.contains(z) == True and any(P.end == z for P in pezzi(S)) and any(P.start == z for P in pezzi(S)): S = Un(S, FS(z))
    return S
def bordi(*insiemi):
    out = set()
    for S in insiemi:
        for P in (S.args if isinstance(S, Un) else [S]):
            if isinstance(P, Iv): out |= {float(v) for v in (P.start, P.end) if v not in (oo, -oo)}
            elif isinstance(P, FS): out |= {float(v) for v in P}
    return out
def dentro(S, t):
    return any((float(P.start) if P.start != -oo else -1e300) < t < (float(P.end) if P.end != oo else 1e300) for P in pezzi(S)) or any(isinstance(P, FS) and any(abs(float(v) - t) < 1e-12 for v in P) for P in (S.args if isinstance(S, Un) else [S]))
def campioni(D, altri=(), n=480, a=None, b=None):
    a = A if a is None else a; b = B if b is None else b; vietati = bordi(D, *altri)
    for i in range(n):
        t = a + (b - a) * (i + 0.37) / n
        if all(abs(t - v) > 0.012 for v in vietati): yield t
def coincide(S, D, giudizio, **kw):
    """S è proprio l'insieme dei punti di D in cui il giudizio numerico è vero (campioni lontani dai bordi)."""
    for t in campioni(D, [S], **kw):
        if dentro(D, t) and giudizio(t) != dentro(S, t): return False
    return True
def dominio_giusto(f, D):
    fn = nf(f)
    return all((vl(fn, t) is not None) == dentro(D, t) for t in campioni(D))
def griglia(f, D, passo=0.002, a=None, b=None):
    a = A if a is None else a; b = B if b is None else b; fn = nf(f); vietati = bordi(D); n = int(round((b - a) / passo)); out = []
    for i in range(n + 1):
        t = a + i * passo
        out.append((t, vl(fn, t) if dentro(D, t) and all(abs(t - v) > 0.004 for v in vietati) else None))
    return out
def gruppi_vicini(ts, soglia=0.02):
    out = []
    for t in ts:
        if out and t - out[-1][-1] < soglia: out[-1].append(t)
        else: out.append([t])
    return [sum(g) / len(g) for g in out]
def estremi_numerici(G):
    mx, mn = [], []
    for i in range(1, len(G) - 1):
        a, b, c = G[i - 1][1], G[i][1], G[i + 1][1]
        if None in (a, b, c): continue
        if b > a and b >= c: mx.append(G[i][0])
        if b < a and b <= c: mn.append(G[i][0])
    return gruppi_vicini(mx), gruppi_vicini(mn)
def flessi_numerici(G):
    out = []; prima = None
    for i in range(1, len(G) - 1):
        a, b, c = G[i - 1][1], G[i][1], G[i + 1][1]
        if None in (a, b, c): prima = None; continue
        d = a - 2 * b + c; s = 1 if d > 0 else -1 if d < 0 else 0
        if s and prima and s != prima: out.append(G[i][0])
        if s: prima = s
    return gruppi_vicini(out)
def stessi(numerici, dichiarati, tol=0.006):
    d = sorted(float(v) for v in dichiarati)
    return len(numerici) == len(d) and all(abs(a - b) < tol for a, b in zip(sorted(numerici), d))

def intervalli_tex(S): return r', \quad '.join(tx_insieme(P) for P in sorted(pezzi(S), key=lambda P: float(P.start) if P.start != -oo else -1e300)) if S != _sp.S.EmptySet else r'\text{nessun intervallo}'
def punto_tex(f, x0): return r'\left( %s, %s \right)' % (tx(x0), tx(_sp.simplify(f.subs(X, x0))))
def testo_f(tex, su=None, nome='f(x)'):
    return '$$%s = %s%s$$' % (nome, tex, '' if su is None else r', \qquad x \in %s' % tx_insieme(su))
def formula_f(tex, expr): return [('funzione', tex, expr)]

# ── estremi relativi e flessi
def estremi(f, D, z=None, angoli=()):
    f1 = _sp.diff(f, X); cand = [c for c in zeri(f1, interno(D), z) + [sy(a) for a in angoli]]; fn = nf(f); mx, mn = [], []
    for c in sorted(set(cand), key=float):
        h = mp.mpf('1e-4'); a, b, m = vl(fn, _sp.N(c, 30) - h), vl(fn, _sp.N(c, 30) + h), vl(fn, _sp.N(c, 30))
        if None in (a, b, m): continue
        if m > a and m > b: mx.append(c)
        if m < a and m < b: mn.append(c)
    return mx, mn
def estremi_tex(f, mx, mn):
    pz = []
    if mx: pz.append(r'\text{%s: } %s' % ('massimo relativo' if len(mx) == 1 else 'massimi relativi', r',\ '.join(punto_tex(f, c) for c in mx)))
    if mn: pz.append(r'\text{%s: } %s' % ('minimo relativo' if len(mn) == 1 else 'minimi relativi', r',\ '.join(punto_tex(f, c) for c in mn)))
    return righe(*pz) if len(pz) > 1 else pz[0] if pz else r'\text{nessun punto di massimo o di minimo relativo}'
def estremi_righe(f, mx, mn):
    pz = []
    if mx: pz.append(r'\text{%s: } %s' % ('Massimo relativo' if len(mx) == 1 else 'Massimi relativi', r',\ '.join(punto_tex(f, c) for c in mx)))
    if mn: pz.append(r'\text{%s: } %s' % ('Minimo relativo' if len(mn) == 1 else 'Minimi relativi', r',\ '.join(punto_tex(f, c) for c in mn)))
    return pz or [r'\text{Massimi e minimi relativi: nessuno}']
def convessita(f, D, z=None, rotture=()):
    f2 = _sp.simplify(_sp.diff(f, X, 2)); Z = zeri(f2, interno(D), z); R = Z + [sy(r) for r in rotture]
    C = positiva(f2, D, R); fl = []
    for c in Z:
        if (any(P.end == c for P in pezzi(C)) != any(P.start == c for P in pezzi(C))) and D.contains(c) == True: fl.append(c)
    return C, sorted(fl, key=float)
# ── asintoti
def retta_tex(m, q):
    if m == 0: return 'y = ' + tx(q)
    mx = 'x' if m == 1 else '-x' if m == -1 else tx(m) + 'x'
    if q == 0: return 'y = ' + mx
    t = tx(q); return 'y = %s %s %s' % (mx, '-' if t.startswith('-') else '+', t.lstrip('-'))
def asintoti(f, D):
    vert = []
    for a in sorted({v for P in pezzi(D) for v in (P.start, P.end) if v not in (oo, -oo)}, key=float):
        if D.contains(a) == True: continue
        lati = [l for l, ok in (('-', any(P.end == a for P in pezzi(D))), ('+', any(P.start == a for P in pezzi(D)))) if ok]
        if any(_sp.limit(f, X, a, l) in (oo, -oo) for l in lati): vert.append(a)
    lat = {}
    for verso in (oo, -oo):
        if (D.sup if verso == oo else D.inf) != verso: continue
        m = _sp.limit(f / X, X, verso)
        if m.is_finite and not m.has(_sp.AccumBounds):
            q = _sp.limit(f - m * X, X, verso)
            if q.is_finite and not q.has(_sp.AccumBounds): lat[verso] = (_sp.simplify(m), _sp.simplify(q))
    return vert, lat
def asintoti_tex(vert, lat):
    pz = ['x = ' + tx(a) for a in vert]
    if oo in lat and -oo in lat and lat[oo] == lat[-oo]: pz.append(retta_tex(*lat[oo]))
    else:
        for verso, nome in ((oo, r'+\infty'), (-oo, r'-\infty')):
            if verso in lat: pz.append(r'%s \ \ (x \to %s)' % (retta_tex(*lat[verso]), nome))
    return r', \qquad '.join(pz) if pz else r'\text{nessun asintoto}'
def asintoti_giusti(f, D, vert, lat):
    mp.mp.dps = 40; fn = nf(f)
    try:
        for a in vert:
            esplode = False
            for s in (1, -1):
                if not dentro(D, float(a) + s * 1e-9): continue
                v = [abs(vl(fn, _sp.N(a, 40) + s * mp.mpf(10) ** -k)) for k in (4, 8, 16)]
                esplode = esplode or (v[0] < v[1] < v[2] and v[2] > 10)
            if not esplode: return False
        for verso in (oo, -oo):
            if (D.sup if verso == oo else D.inf) != verso: continue
            s = 1 if verso == oo else -1; xs = [s * mp.mpf(10) ** k for k in (3, 5, 7)]
            if verso in lat:
                m, q = (mp.mpf(_sp.N(v, 40)) for v in lat[verso]); d = [abs(vl(fn, t) - m * t - q) for t in xs]
                if not (d[2] <= d[1] <= d[0] and d[2] < mp.mpf('1e-3')): return False
            else:   # nessun asintoto: f/x non si stabilizza, oppure f − m x non ha limite finito
                r = [vl(fn, t) / t for t in xs]
                if abs(r[2] - r[1]) < abs(r[1]) * mp.mpf('1e-3') + mp.mpf('1e-6'):
                    m = r[2]; d = [abs(vl(fn, t) - m * t) for t in xs[:2]] + [abs(vl(fn, xs[2]) - r[1] * xs[2])]
                    if not d[1] > d[0]: return False
        return True
    finally: mp.mp.dps = 15

# ───────── 1 · Dominio e segno
p = par('dominio-e-segno', 'Dominio e segno', ['schema-dello-studio', 'tabella-dei-segni'], scheda=1)
g = gruppo(p, 'Determinare il dominio della funzione e stabilire per quali valori di $x$ la funzione è positiva.')
def DS(g, liv, tex, expr, z=None):
    f = sy(expr); D = dominio(f); S = positiva(f, D, zeri(f, D, z)); fn = nf(f)
    ris = r'D = %s, \qquad f(x) > 0 \iff x \in %s' % (tx_insieme(D), tx_insieme(S))
    E(g, liv, testo_f(tex), ris, lambda: dominio_giusto(f, D) and coincide(S, D, lambda t: vl(fn, t) > 0), formule=formula_f(tex, expr))
for liv, tex, expr, z in [
 (1, r'\frac{x - 2}{x + 3}', '(x-2)/(x+3)', None), (1, r'x^{3} - 4x', 'x**3-4*x', None), (1, r'\frac{x^{2} - 9}{x}', '(x**2-9)/x', None), (1, r'\ln(x - 1)', 'log(x-1)', None),
 (1, r'\sqrt{x + 4}', 'sqrt(x+4)', None), (1, r'e^{x} - 1', 'exp(x)-1', None),
 (2, r'\frac{x^{2} - 5x + 6}{x^{2} - 1}', '(x**2-5*x+6)/(x**2-1)', None), (2, r'\ln\left( x^{2} - 3 \right)', 'log(x**2-3)', None), (2, r'(x - 1)e^{x}', '(x-1)*exp(x)', None),
 (2, r'\frac{\ln x}{x - 2}', 'log(x)/(x-2)', ['1']), (2, r'\sqrt{x^{2} - 4x}', 'sqrt(x**2-4*x)', None), (2, r'\frac{e^{x} - 2}{x}', '(exp(x)-2)/x', ['log(2)']),
 (3, r'\ln\frac{x + 1}{x - 2}', 'log((x+1)/(x-2))', []), (3, r'\left( x^{2} - 1 \right)\ln x', '(x**2-1)*log(x)', ['1']), (3, r'\frac{\sqrt{x + 2} - x}{x - 1}', '(sqrt(x+2)-x)/(x-1)', ['2']),
 (3, r'e^{2x} - 3e^{x} + 2', 'exp(2*x)-3*exp(x)+2', ['0', 'log(2)']), (3, r'\arctan x - \frac{\pi}{4}', 'atan(x)-pi/4', ['1']), (3, r'\frac{1 - \ln x}{x^{2}}', '(1-log(x))/x**2', ['E']),
]: DS(g, liv, tex, expr, z)

# ───────── 2 · Asintoti
p = par('asintoti', 'Asintoti', ['schema-dello-studio', 'grafico-qualitativo'], scheda=1)
g = gruppo(p, 'Determinare gli asintoti verticali, orizzontali e obliqui della funzione.')
def AS(g, liv, tex, expr):
    f = sy(expr); D = dominio(f); vert, lat = asintoti(f, D)
    E(g, liv, testo_f(tex), asintoti_tex(vert, lat), lambda: dominio_giusto(f, D) and asintoti_giusti(f, D, vert, lat), formule=formula_f(tex, expr))
for liv, tex, expr in [
 (1, r'\frac{2x + 1}{x - 3}', '(2*x+1)/(x-3)'), (1, r'\frac{x^{2} + 1}{x^{2} - 4}', '(x**2+1)/(x**2-4)'), (1, r'\frac{1}{x^{2} + 1}', '1/(x**2+1)'),
 (1, r'\frac{x^{2} - 2x + 3}{x + 1}', '(x**2-2*x+3)/(x+1)'), (1, r'e^{-x} + 2', 'exp(-x)+2'), (1, r'\ln(x + 2)', 'log(x+2)'),
 (2, r'\frac{x^{3}}{x^{2} - 1}', 'x**3/(x**2-1)'), (2, r'\frac{2x^{2} - x}{x + 2}', '(2*x**2-x)/(x+2)'), (2, r'\sqrt{x^{2} + 1}', 'sqrt(x**2+1)'), (2, r'\frac{e^{x}}{e^{x} - 1}', 'exp(x)/(exp(x)-1)'),
 (2, r'x + \frac{1}{x^{2}}', 'x+1/x**2'), (2, r'\arctan x + \frac{1}{x}', 'atan(x)+1/x'), (2, r'\frac{3x^{2} + 2}{x^{2} + x - 2}', '(3*x**2+2)/(x**2+x-2)'),
 (3, r'\frac{\ln x}{x - 1}', 'log(x)/(x-1)'), (3, r'\sqrt{x^{2} + 2x}', 'sqrt(x**2+2*x)'), (3, r'(x - 1)e^{\frac{1}{x}}', '(x-1)*exp(1/x)'), (3, r'x + \arctan x', 'x+atan(x)'),
 (3, r'\frac{x^{2}}{\sqrt{x^{2} - 1}}', 'x**2/sqrt(x**2-1)'), (3, r'\ln\left( e^{x} + 1 \right)', 'log(exp(x)+1)'), (3, r'\frac{x}{\ln x}', 'x/log(x)'), (3, r'x\ln\left( 1 + \frac{1}{x} \right)', 'x*log(1+1/x)'),
]: AS(g, liv, tex, expr)

# ───────── 3 · Monotonia
p = par('monotonia', 'Intervalli di monotonia', ['test-di-monotonia', 'punti-stazionari'], scheda=1)
g = gruppo(p, 'Determinare gli intervalli in cui la funzione è crescente.')
def tra(a, b, aperto=False): return (Iv.open if aperto else Iv)(sy(a), sy(b))
def MO(g, liv, tex, expr, z=None, rotture=(), su=None):
    f = sy(expr); D = dominio(f, su); f1 = _sp.diff(f, X); Z = zeri(f1, interno(D), z); R = Z + [sy(r) for r in rotture]
    S = salda(positiva(f1, D, R), R, D); fn = nf(f)
    def prova():
        a, b = (float(su.start), float(su.end)) if su is not None else (None, None)
        return coincide(interno(S), D, lambda t: mp.diff(fn, t) > 0, a=a, b=b)
    E(g, liv, testo_f(tex, su), intervalli_tex(S), prova, formule=formula_f(tex, expr))
for liv, tex, expr, z, kw in [
 (1, r'x^{3} - 3x', 'x**3-3*x', None, {}), (1, r'x^{2} - 4x + 1', 'x**2-4*x+1', None, {}), (1, r'2x^{3} - 3x^{2} - 12x', '2*x**3-3*x**2-12*x', None, {}), (1, r'x^{4} - 2x^{2}', 'x**4-2*x**2', None, {}),
 (1, r'e^{x} - x', 'exp(x)-x', ['0'], {}), (1, r'x^{2} - 2\ln x', 'x**2-2*log(x)', None, {}),
 (2, r'\frac{x^{2} + 1}{x - 1}', '(x**2+1)/(x-1)', None, {}), (2, r'\frac{x^{2}}{x^{2} + 3}', 'x**2/(x**2+3)', None, {}), (2, r'\left( x^{2} - 3 \right)e^{x}', '(x**2-3)*exp(x)', ['-3', '1'], {}),
 (2, r'\frac{\ln x}{x^{2}}', 'log(x)/x**2', ['sqrt(E)'], {}), (2, r'x\sqrt{4 - x}', 'x*sqrt(4-x)', ['8/3'], {}), (2, r'\frac{e^{x}}{x}', 'exp(x)/x', ['1'], {}), (2, r'x^{3}e^{-x}', 'x**3*exp(-x)', ['0', '3'], {}),
 (2, r'\sqrt{x^{2} - 2x + 5}', 'sqrt(x**2-2*x+5)', ['1'], {}),
 (3, r'\arctan x - \frac{1}{2}\ln\left( 1 + x^{2} \right)', 'atan(x)-log(1+x**2)/2', ['1'], {}), (3, r'x^{2}e^{-x^{2}}', 'x**2*exp(-x**2)', ['-1', '0', '1'], {}), (3, r'\frac{x}{\ln x}', 'x/log(x)', ['E'], {}),
 (3, r'\ln x - \arctan x', 'log(x)-atan(x)', [], {}), (3, r'x - 2\sin x', 'x-2*sin(x)', ['pi/3', '5*pi/3'], dict(su=tra('0', '2*pi'))), (3, r'|x|\,(x - 2)', 'Abs(x)*(x-2)', ['1'], dict(rotture=['0'])),
]: MO(g, liv, tex, expr, z, **kw)

# ───────── 4 · Massimi e minimi relativi
p = par('massimi-e-minimi-relativi', 'Massimi e minimi relativi', ['punti-stazionari', 'massimi-minimi-relativi', 'criterio-derivata-prima', 'criterio-derivata-seconda'], scheda=1)
g = gruppo(p, 'Determinare i punti di massimo relativo e di minimo relativo della funzione, con i corrispondenti valori.')
def MR(g, liv, tex, expr, z=None, angoli=(), su=None):
    f = sy(expr); D = dominio(f, su); mx, mn = estremi(f, D, z, angoli)
    def prova():
        a, b = (float(su.start), float(su.end)) if su is not None else (None, None)
        nx, nn = estremi_numerici(griglia(f, D, a=a, b=b)); return stessi(nx, mx) and stessi(nn, mn)
    E(g, liv, testo_f(tex, su), estremi_tex(f, mx, mn), prova, formule=formula_f(tex, expr))
for liv, tex, expr, z, kw in [
 (1, r'x^{3} - 12x', 'x**3-12*x', None, {}), (1, r'x^{4} - 8x^{2}', 'x**4-8*x**2', None, {}), (1, r'x^{3} - 3x^{2} + 4', 'x**3-3*x**2+4', None, {}), (1, r'2x^{3} + 3x^{2} - 36x', '2*x**3+3*x**2-36*x', None, {}),
 (1, r'x^{5} - 5x', 'x**5-5*x', ['-1', '1'], {}), (1, r'(x - 2)e^{x}', '(x-2)*exp(x)', ['1'], {}), (1, r'x^{2} + \frac{16}{x}', 'x**2+16/x', ['2'], {}),
 (2, r'\frac{x^{2} + 3}{x - 1}', '(x**2+3)/(x-1)', None, {}), (2, r'\frac{x}{x^{2} + 9}', 'x/(x**2+9)', None, {}), (2, r'\frac{\ln x}{\sqrt{x}}', 'log(x)/sqrt(x)', ['E**2'], {}), (2, r'x^{3}e^{-x}', 'x**3*exp(-x)', ['0', '3'], {}),
 (2, r'e^{2x} - 4e^{x}', 'exp(2*x)-4*exp(x)', ['log(2)'], {}), (2, r'3x^{4} - 4x^{3} - 12x^{2}', '3*x**4-4*x**3-12*x**2', None, {}), (2, r'x\,e^{-\frac{x^{2}}{2}}', 'x*exp(-x**2/2)', ['-1', '1'], {}), (2, r'\frac{e^{x}}{x^{2}}', 'exp(x)/x**2', ['2'], {}),
 (3, r'x\ln^{2} x', 'x*log(x)**2', ['exp(-2)', '1'], {}), (3, r'\frac{x^{3}}{x^{2} - 3}', 'x**3/(x**2-3)', ['-3', '0', '3'], {}), (3, r'\left| x^{2} - 2x - 3 \right|', 'Abs(x**2-2*x-3)', ['1'], dict(angoli=['-1', '3'])),
 (3, r'2\arctan x - \ln\left( 1 + x^{2} \right)', '2*atan(x)-log(1+x**2)', ['1'], {}), (3, r'\sin x - \frac{x}{2}', 'sin(x)-x/2', ['pi/3', '5*pi/3'], dict(su=tra('0', '2*pi', True))),
]: MR(g, liv, tex, expr, z, **kw)

# ───────── 5 · Massimi e minimi assoluti
p = par('massimi-e-minimi-assoluti', 'Massimi e minimi assoluti su un intervallo', ['massimi-minimi-assoluti', 'punti-stazionari'], scheda=1)
g = gruppo(p, "Determinare il massimo e il minimo assoluti della funzione nell'intervallo indicato.")
def MA(g, liv, tex, expr, a, b, z=None, angoli=()):
    f = sy(expr); su = tra(a, b); f1 = _sp.diff(f, X); cand = sorted(set([su.start, su.end] + zeri(f1, Iv.open(su.start, su.end), z) + [sy(c) for c in angoli]), key=float)
    val = {c: _sp.simplify(f.subs(X, c)) for c in cand}; fl = {c: float(_sp.N(v, 30)) for c, v in val.items()}; M, m = max(fl.values()), min(fl.values())
    PM = [c for c in cand if abs(fl[c] - M) < 1e-12]; Pm = [c for c in cand if abs(fl[c] - m) < 1e-12]
    dove = lambda P: r' \text{ e } '.join('x = ' + tx(c) for c in P)
    ris = righe(r'\max f = %s \ \text{ in } %s' % (tx(val[PM[0]]), dove(PM)), r'\min f = %s \ \text{ in } %s' % (tx(val[Pm[0]]), dove(Pm)))
    def prova():
        G = [(t, v) for t, v in griglia(f, su, passo=(float(su.end) - float(su.start)) / 40000, a=float(su.start), b=float(su.end)) if v is not None]
        fn = nf(f); G += [(float(c), vl(fn, _sp.N(c, 30))) for c in (su.start, su.end)]
        gM, gm = max(v for _, v in G), min(v for _, v in G)
        vicino = lambda P, estremo: all(any(abs(t - float(c)) < 0.01 and abs(v - estremo) < 1e-5 for t, v in G) for c in P)
        altrove = lambda P, estremo: not any(abs(v - estremo) < 1e-7 and all(abs(t - float(c)) > 0.05 for c in P) for t, v in G)
        return abs(gM - M) < 1e-6 and abs(gm - m) < 1e-6 and vicino(PM, gM) and vicino(Pm, gm) and altrove(PM, gM) and altrove(Pm, gm)
    E(g, liv, testo_f(tex, su), ris, prova, formule=formula_f(tex, expr))
for liv, tex, expr, a, b, z, kw in [
 (1, r'x^{3} - 3x', 'x**3-3*x', '0', '2', None, {}), (1, r'x^{2} - 4x + 3', 'x**2-4*x+3', '0', '3', None, {}), (1, r'x^{4} - 2x^{2}', 'x**4-2*x**2', '-2', '1', None, {}),
 (1, r'2x^{3} - 9x^{2} + 12x', '2*x**3-9*x**2+12*x', '0', '3', None, {}), (1, r'x + \frac{1}{x}', 'x+1/x', '1/2', '3', None, {}), (1, r'e^{x} - x', 'exp(x)-x', '-1', '1', ['0'], {}),
 (2, r'\left( x^{2} - 3 \right)e^{x}', '(x**2-3)*exp(x)', '-4', '2', ['-3', '1'], {}), (2, r'x - 2\sqrt{x}', 'x-2*sqrt(x)', '0', '4', ['1'], {}), (2, r'x - \ln x', 'x-log(x)', '1/E', 'E', ['1'], {}),
 (2, r'x\sqrt{4 - x^{2}}', 'x*sqrt(4-x**2)', '-2', '2', ['-sqrt(2)', 'sqrt(2)'], {}), (2, r'\sin x - \cos x', 'sin(x)-cos(x)', '0', 'pi', ['3*pi/4'], {}), (2, r'\frac{x}{x^{2} + 4}', 'x/(x**2+4)', '-1', '4', None, {}),
 (3, r'\left| x^{2} - 4 \right|', 'Abs(x**2-4)', '-3', '1', ['0'], dict(angoli=['-2'])), (3, r'x\ln x - x', 'x*log(x)-x', '1/E', 'E**2', ['1'], {}), (3, r'2\arctan x - x', '2*atan(x)-x', '0', 'sqrt(3)', ['1'], {}),
 (3, r'x\,e^{-x^{2}}', 'x*exp(-x**2)', '0', '2', ['sqrt(2)/2'], {}), (3, r'\sin^{2} x + \cos x', 'sin(x)**2+cos(x)', '0', 'pi', ['pi/3'], {}),
]: MA(g, liv, tex, expr, a, b, z, **kw)

# ───────── 6 · Convessità e flessi
p = par('convessita-e-flessi', 'Convessità e punti di flesso', ['convessita', 'convessita-derivata-seconda', 'punti-di-flesso', 'flessi-derivata-seconda'], scheda=1)
g = gruppo(p, 'Determinare gli intervalli in cui la funzione è convessa e i punti di flesso.')
def flessi_tex(f, fl): return r'\text{%s: } %s' % ('flesso' if len(fl) == 1 else 'flessi', r',\ '.join(punto_tex(f, c) for c in fl)) if fl else r'\text{nessun punto di flesso}'
def CV(g, liv, tex, expr, z=None, su=None):
    f = sy(expr); D = dominio(f, su); C, fl = convessita(f, D, z); fn = nf(f)
    ris = righe(r'\text{convessa in: } %s' % intervalli_tex(C), flessi_tex(f, fl))
    def prova():
        a, b = (float(su.start), float(su.end)) if su is not None else (None, None)
        return coincide(C, D, lambda t: mp.diff(fn, t, 2) > 0, a=a, b=b) and stessi(flessi_numerici(griglia(f, D, a=a, b=b)), fl)
    E(g, liv, testo_f(tex, su), ris, prova, formule=formula_f(tex, expr))
for liv, tex, expr, z, kw in [
 (1, r'x^{3} - 3x^{2}', 'x**3-3*x**2', None, {}), (1, r'x^{4} - 6x^{2}', 'x**4-6*x**2', None, {}), (1, r'x^{3} + 3x^{2} + 1', 'x**3+3*x**2+1', None, {}), (1, r'\frac{1}{x}', '1/x', None, {}),
 (1, r'\arctan x', 'atan(x)', ['0'], {}), (1, r'x^{4} + 2x^{3} - 12x^{2}', 'x**4+2*x**3-12*x**2', None, {}),
 (2, r'e^{x} - x^{2}', 'exp(x)-x**2', ['log(2)'], {}), (2, r'\ln x + x^{2}', 'log(x)+x**2', ['sqrt(2)/2'], {}), (2, r'x^{5} - 10x^{3}', 'x**5-10*x**3', None, {}), (2, r'x\,e^{x}', 'x*exp(x)', ['-2'], {}),
 (2, r'\frac{1}{x^{2} + 3}', '1/(x**2+3)', None, {}), (2, r'\ln^{2} x', 'log(x)**2', ['E'], {}), (2, r'x + \sin x', 'x+sin(x)', ['pi'], dict(su=tra('0', '2*pi', True))), (2, r'x^{2} - \frac{1}{x}', 'x**2-1/x', ['1'], {}),
 (3, r'\frac{x^{3}}{x^{2} + 3}', 'x**3/(x**2+3)', ['-3', '0', '3'], {}), (3, r'\left( x^{2} + 1 \right)e^{-x}', '(x**2+1)*exp(-x)', ['1', '3'], {}), (3, r'\ln\left( x^{2} - 2x + 2 \right)', 'log(x**2-2*x+2)', ['0', '2'], {}),
 (3, r'e^{\frac{1}{x}}', 'exp(1/x)', ['-1/2'], {}), (3, r'\sin^{2} x', 'sin(x)**2', ['pi/4', '3*pi/4'], dict(su=tra('0', 'pi', True))),
]: CV(g, liv, tex, expr, z, **kw)

# ───────── 7 · Numero di soluzioni
p = par('numero-di-soluzioni', "Numero di soluzioni di un'equazione", ['test-di-monotonia', 'massimi-minimi-relativi', 'grafico-qualitativo'], scheda=1)
g = gruppo(p, "Determinare il numero di soluzioni reali dell'equazione, studiando una funzione opportuna.")
def NS(g, liv, tex, sin, des, n):
    f = sy(sin) - sy(des); D = dominio(f)
    def prova():
        fn = nf(f); conta = 0; prima = None
        for i in range(160001):
            t = -40 + i * 0.0005
            v = vl(fn, t) if dentro(D, t) else None
            if v is None: prima = None; continue
            s = 1 if v > 0 else -1
            if prima and s != prima: conta += 1
            prima = s
        return conta == n
    pezzi_tex = tex.split(' = ')
    E(g, liv, '$$%s$$' % tex, r'\text{%d %s}' % (n, 'soluzione' if n == 1 else 'soluzioni'), prova, formule=[('primo membro', pezzi_tex[0], sin), ('secondo membro', pezzi_tex[1], des)])
for liv, tex, sin, des, n in [
 (1, r'x^{3} - 3x + 1 = 0', 'x**3-3*x+1', '0', 3), (1, r'x^{3} - 3x + 3 = 0', 'x**3-3*x+3', '0', 1), (1, r'x^{3} + x - 5 = 0', 'x**3+x-5', '0', 1), (1, r'x^{4} - 4x + 1 = 0', 'x**4-4*x+1', '0', 2),
 (1, r'e^{x} + x = 0', 'exp(x)+x', '0', 1),
 (2, r'e^{x} = x + 2', 'exp(x)', 'x+2', 2), (2, r'\ln x = x - 2', 'log(x)', 'x-2', 2), (2, r'x\,e^{x} = 1', 'x*exp(x)', '1', 1), (2, r'2x^{3} - 9x^{2} + 12x - 6 = 0', '2*x**3-9*x**2+12*x-6', '0', 1),
 (2, r'x^{5} - 5x + 2 = 0', 'x**5-5*x+2', '0', 3), (2, r'x^{4} - 2x^{2} + \frac{1}{2} = 0', 'x**4-2*x**2+1/2', '0', 4), (2, r'\ln x + x^{2} = 0', 'log(x)+x**2', '0', 1),
 (3, r'e^{x} = 3x', 'exp(x)', '3*x', 2), (3, r'x\ln x = -\frac{1}{4}', 'x*log(x)', '-1/4', 2), (3, r'\arctan x = \frac{x}{2}', 'atan(x)', 'x/2', 3), (3, r'e^{-x} = x^{2}', 'exp(-x)', 'x**2', 1),
 (3, r'\cos x = x', 'cos(x)', 'x', 1), (3, r'x^{2}e^{-x} = \frac{1}{2}', 'x**2*exp(-x)', '1/2', 3),
]: NS(g, liv, tex, sin, des, n)

# ───────── 8 · Studio completo
p = par('studio-completo', 'Studio completo', ['schema-dello-studio', 'grafico-qualitativo', 'tabella-dei-segni'], scheda=1)
g = gruppo(p, 'Studiare la funzione e tracciarne il grafico qualitativo. Nel risultato sono riportati il dominio, gli asintoti, i punti di massimo e di minimo relativo e i punti di flesso.')
def SC(g, liv, tex, expr, z1=None, z2=None):
    f = sy(expr); D = dominio(f); vert, lat = asintoti(f, D); mx, mn = estremi(f, D, z1); C, fl = convessita(f, D, z2)
    ris = righe(r'\text{Dominio: } ' + tx_insieme(D), r'\text{Asintoti: } ' + asintoti_tex(vert, lat).replace(r'\text{nessun asintoto}', r'\text{nessuno}'), *estremi_righe(f, mx, mn),
                (flessi_tex(f, fl).replace(r'\text{flesso: }', r'\text{Flesso: }').replace(r'\text{flessi: }', r'\text{Flessi: }') if fl else r'\text{Flessi: nessuno}'))
    def prova():
        G = griglia(f, D); nx, nn = estremi_numerici(G)
        return dominio_giusto(f, D) and asintoti_giusti(f, D, vert, lat) and stessi(nx, mx) and stessi(nn, mn) and stessi(flessi_numerici(G), fl)
    E(g, liv, testo_f(tex), ris, prova, formule=formula_f(tex, expr))
for liv, tex, expr, z1, z2 in [
 (1, r'x^{3} - 3x + 2', 'x**3-3*x+2', None, None), (1, r'x^{4} - 4x^{2}', 'x**4-4*x**2', None, None), (1, r'\frac{x^{2} - 4}{x^{2} - 1}', '(x**2-4)/(x**2-1)', None, []), (1, r'\frac{x}{x^{2} - 4}', 'x/(x**2-4)', [], ['0']),
 (1, r'\frac{x^{2} - 1}{x^{2} + 1}', '(x**2-1)/(x**2+1)', None, None),
 (2, r'\frac{x^{3}}{(x - 1)^{2}}', 'x**3/(x-1)**2', ['0', '3'], ['0']), (2, r'(x + 1)e^{-x}', '(x+1)*exp(-x)', ['0'], ['1']), (2, r'\frac{e^{x}}{x - 1}', 'exp(x)/(x-1)', ['2'], []),
 (2, r'\frac{1}{x} + \ln x', '1/x+log(x)', ['1'], ['2']), (2, r'\frac{x^{2} - 3x}{x + 1}', '(x**2-3*x)/(x+1)', None, []), (2, r'\frac{x}{\sqrt{x^{2} + 1}}', 'x/sqrt(x**2+1)', [], ['0']), (2, r'\frac{e^{x}}{1 + e^{x}}', 'exp(x)/(1+exp(x))', [], ['0']),
 (3, r'\frac{\ln x}{x^{2}}', 'log(x)/x**2', ['sqrt(E)'], ['exp(5/6)']), (3, r'x\,e^{-x^{2}}', 'x*exp(-x**2)', ['-sqrt(2)/2', 'sqrt(2)/2'], ['-sqrt(6)/2', '0', 'sqrt(6)/2']),
 (3, r'\arctan\frac{1}{x}', 'atan(1/x)', [], []), (3, r'x^{2}e^{\frac{1}{x}}', 'x**2*exp(1/x)', ['1/2'], []),
]: SC(g, liv, tex, expr, z1, z2)
