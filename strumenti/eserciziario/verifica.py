# Ricalcolo indipendente: per i limiti, il LaTeX mostrato viene letto e trasformato in espressione,
# il limite si calcola con sympy e si controlla anche numericamente vicino al punto.
import sys, re, json, warnings
warnings.filterwarnings('ignore')
import sympy as sp, mpmath as mp
from sympy.parsing.latex import parse_latex
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import importlib
B = importlib.import_module(sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'banca_limiti')
x = sp.symbols('x', real=True)

def da_tex(tex):
    t = tex.strip()
    t = re.sub(r'^\\left\((.*)\\right\)$', r'\1', t) if t.count('\\left(') == 1 and t.startswith('\\left(') and t.endswith('\\right)') else t
    t = t.replace('\\dfrac', '\\frac').replace('\\,', ' ')
    e = parse_latex(t, backend='lark')
    subs = {s: (sp.E if s.name == 'e' else x) for s in e.free_symbols if s.name in ('e', 'x')}
    return e.subs(subs)

def punto(p):
    d = '+-'
    if p in ('+oo', '-oo'): return (sp.oo if p == '+oo' else -sp.oo), None
    if p.endswith('+') or (p.endswith('-') and len(p) > 1 and p != '-'): return sp.sympify(p[:-1]), p[-1]
    return sp.sympify(p), None

def numerico(e, a, d):
    f = sp.lambdify(x, e, 'mpmath')
    mp.mp.dps = 40
    out = []
    for h in (mp.mpf('1e-4'), mp.mpf('1e-6')):
        if a in (sp.oo, -sp.oo):
            # per esponenziali x grande basta poco; per radici serve x enorme: si provano entrambe le scale
            pts = [(1 if a == sp.oo else -1) * v for v in (mp.mpf(60), mp.mpf(1) / h)]
        else:
            av = mp.mpf(sp.N(a, 40))
            pts = [av + h] if d == '+' else [av - h] if d == '-' else [av + h, av - h]
        for t in pts:
            try: out.append(f(t))
            except Exception: out.append(None)
    return out

PUNTI_PROVA = [0.37, 0.83, 1.29, 1.87, 2.43, 3.19, -0.61, -1.17, -2.31, 0.21, 0.55]
def uguali(a, b):
    """Due espressioni coincidono in tutti i punti di prova in cui sono entrambe definite (almeno tre)."""
    buoni = 0
    for t in PUNTI_PROVA:
        try:
            va, vb = complex(sp.N(a.subs(x, t), 30)), complex(sp.N(b.subs(x, t), 30))
        except Exception: continue
        if abs(va.imag) > 1e-12 or abs(vb.imag) > 1e-12 or va != va or vb != vb: continue
        if abs(va.real - vb.real) > 1e-9 * max(1, abs(vb.real)): return False
        buoni += 1
    return buoni >= 3

a_occhio = []
err = 0; tot = 0; letti = 0
for P in B.PARAGRAFI:
    for G in P['gruppi']:
        for ex in G['esercizi']:
            tot += 1
            if ex['tipo'] == 'derivata':
                # La verità è la derivata di f (sympy); il LaTeX della traccia e quello del risultato devono coincidere con essa.
                f = sp.sympify(ex['f'], locals={'x': x, 'cbrt': sp.cbrt, 'e': sp.E})
                vera = sp.diff(f, x, ex['ordine'])
                try:
                    ft = da_tex(ex['f_tex']); letti += 1
                    if not uguali(ft, f): err += 1; print('ERRORE traccia diversa dalla funzione', P['slug'], ex['f_tex'], '|', ex['f'])
                except Exception:
                    a_occhio.append(('traccia', P['slug'], ex['f_tex'], ex['f']))
                # Risultato: se è dichiarato anche in forma sympy (d=) conta quello; il LaTeX mostrato si prova comunque a leggere.
                if ex['d']:
                    d = sp.sympify(ex['d'], locals={'x': x, 'cbrt': sp.cbrt, 'e': sp.E})
                    if not uguali(d, vera): err += 1; print('ERRORE derivata', P['slug'], ex['f_tex'], '→ dichiarata', ex['d'], '| vera', vera)
                try:
                    dt = da_tex(ex['d_tex'])
                    if uguali(dt, vera): letti += 1
                    elif ex['d']: a_occhio.append(('risultato', P['slug'], ex['d_tex'], ex['d']))
                    else: err += 1; print('ERRORE derivata', P['slug'], ex['f_tex'], '→ dichiarata', ex['d_tex'], '| vera', vera)
                except Exception as er:
                    if ex['d']: a_occhio.append(('risultato', P['slug'], ex['d_tex'], ex['d']))
                    else: err += 1; print('RISULTATO NON LETTO', P['slug'], ex['d_tex'], str(er)[:60])
                continue
            if ex['tipo'] == 'primitiva':
                # La derivata della primitiva dichiarata deve coincidere con la funzione integranda.
                loc = {'x': x, 'cbrt': sp.cbrt, 'e': sp.E}
                f = sp.sympify(ex['f'], locals=loc); F = sp.sympify(ex['F'], locals=loc)
                if not uguali(sp.diff(F, x), f): err += 1; print('ERRORE primitiva', P['slug'], ex['f_tex'], '→', ex['F'])
                for nome, tex, vera in (('traccia', ex['f_tex'], f), ('risultato', ex['F_tex'], F)):
                    try:
                        if uguali(da_tex(tex), vera): letti += 1
                        else: a_occhio.append((nome, P['slug'], tex, str(vera)))
                    except Exception: a_occhio.append((nome, P['slug'], tex, str(vera)))
                continue
            if ex['tipo'] == 'generico':
                try: ok = ex['prova']()
                except Exception as e: ok = f'ECCEZIONE {e!r}'
                if ok is not True: err += 1; print('ERRORE generico', P['slug'], ex['testo'][:70], ok)
                continue
            a, d = punto(ex['punto'])
            if ex['expr']:
                e = sp.sympify(ex['expr'], locals={'x': x, 'cbrt': sp.cbrt})
            else:
                try: e = da_tex(ex['tex']); letti += 1
                except Exception as er:
                    err += 1; print('NON LETTO', P['slug'], ex['tex'], str(er)[:60]); continue
            ex['_e'] = e
            if ex['ris'] == 'NE':
                l1, l2 = sp.limit(e, x, a, '+'), sp.limit(e, x, a, '-')
                ok = isinstance(l1, sp.AccumBounds) or l1 != l2
                if not ok: err += 1; print('ERRORE NE', P['slug'], ex['tex'], l1, l2)
                continue
            att = sp.sympify(ex['ris'])
            try:
                if d: l = sp.limit(e, x, a, d)
                elif a in (sp.oo, -sp.oo): l = sp.limit(e, x, a)
                else:
                    l1, l2 = sp.limit(e, x, a, '+'), sp.limit(e, x, a, '-')
                    l = l1 if l1 == l2 or sp.simplify(l1 - l2) == 0 else sp.nan
            except Exception as er:
                l = None
            simb = bool(ex.get('confronto')) or l is not None and l is not sp.nan and (l == att or (att.is_finite and l.is_finite and sp.simplify(l - att) == 0))
            # controllo numerico
            vals = numerico(e, a, d)
            num_ok = None
            vv = [v for v in vals if v is not None]
            if vv:
                if att in (sp.oo, -sp.oo):
                    s = 1 if att == sp.oo else -1
                    num_ok = any(mp.re(v) * s > 50 for v in vv) and all(mp.re(v) * s > 0 for v in vv)
                else:
                    t = mp.mpf(sp.N(att, 30))
                    dist = [abs(v - t) for v in vals if v is not None]
                    # vicino al valore dichiarato, oppure (convergenza lenta) sempre più vicino andando verso il punto
                    num_ok = min(dist) < mp.mpf('2e-2') * max(1, abs(t)) or (len(dist) >= 2 and dist[-1] < dist[0] * mp.mpf('0.5'))
            if not simb or num_ok is False:
                err += 1; print('ERRORE', P['slug'], ex['tex'], '->', ex['punto'], 'dichiarato', ex['ris'], 'sympy', l, 'numerico', [mp.nstr(v, 6) if v is not None else None for v in vals])
if '--occhio' in sys.argv:
    for r in a_occhio: print('DA GUARDARE', *r)
print(f'esercizi {tot}, formule lette dal LaTeX {letti}, da guardare a occhio {len(a_occhio)}, problemi {err}')
for P in B.PARAGRAFI:
    n = sum(len(G['esercizi']) for G in P['gruppi'])
    liv = [sum(1 for G in P['gruppi'] for e in G['esercizi'] if e['liv'] == k) for k in (1, 2, 3)]
    print(f"{P['slug']:28s} {n:3d}  base {liv[0]} · intermedio {liv[1]} · esame {liv[2]}")
