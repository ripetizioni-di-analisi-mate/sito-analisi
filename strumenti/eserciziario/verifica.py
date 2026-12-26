# Ricalcolo indipendente: per i limiti, il LaTeX mostrato viene letto e trasformato in espressione,
# il limite si calcola con sympy e si controlla anche numericamente vicino al punto.
import sys, re, json, warnings
warnings.filterwarnings('ignore')
import sympy as sp, mpmath as mp
from sympy.parsing.latex import parse_latex
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import banca_limiti as B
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

err = 0; tot = 0; letti = 0
for P in B.PARAGRAFI:
    for G in P['gruppi']:
        for ex in G['esercizi']:
            tot += 1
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
print(f'esercizi {tot}, limiti letti dal LaTeX {letti}, problemi {err}')
for P in B.PARAGRAFI:
    n = sum(len(G['esercizi']) for G in P['gruppi'])
    liv = [sum(1 for G in P['gruppi'] for e in G['esercizi'] if e['liv'] == k) for k in (1, 2, 3)]
    print(f"{P['slug']:28s} {n:3d}  base {liv[0]} · intermedio {liv[1]} · esame {liv[2]}")
