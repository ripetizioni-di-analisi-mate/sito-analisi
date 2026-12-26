# Attrezzi comuni alle banche dell'Eserciziario (una banca per capitolo: banca_<capitolo>.py).
# Livelli: 1 base, 2 intermedio, 3 livello esame.
import sympy as _sp
_x = _sp.symbols('x', real=True)

_PARAGRAFI = None
def nuova_banca():
    global _PARAGRAFI
    _PARAGRAFI = []
    return _PARAGRAFI

def par(slug, titolo, teoria, scheda=None):
    p = dict(slug=slug, titolo=titolo, teoria=teoria, scheda=scheda, gruppi=[])
    _PARAGRAFI.append(p)
    return p

def gruppo(p, consegna):
    g = dict(consegna=consegna, esercizi=[])
    p['gruppi'].append(g)
    return g

def L(g, liv, tex, punto, ris, expr=None, confronto=None):
    """Limite: corpo in LaTeX, punto ('0', '0+', '+oo', 'pi/2-'…), risultato in sintassi sympy ('3/2', 'oo', 'E**2', 'NE')."""
    g['esercizi'].append(dict(tipo='limite', liv=liv, tex=tex, punto=punto, ris=ris, expr=expr, confronto=confronto))

def D(g, liv, f_tex, d_tex, f, d=None, ordine=1, nome="f'"):
    """Derivata: f(x) = f_tex, risultato f'(x) = d_tex. f è la funzione in sintassi sympy (la verità si ricava derivando f);
    d serve solo se il LaTeX del risultato non si legge da solo. ordine=2 per la derivata seconda (nome = "f''")."""
    g['esercizi'].append(dict(tipo='derivata', liv=liv, f_tex=f_tex, d_tex=d_tex, f=f, d=d, ordine=ordine, nome=nome))

def E(g, liv, testo, ris_tex, prova, chiave=None):
    """Esercizio generico: testo e risultato in Markdown/LaTeX, prova = funzione che ricalcola e restituisce True."""
    g['esercizi'].append(dict(tipo='generico', liv=liv, testo=testo, ris_tex=ris_tex, prova=prova, chiave=chiave))

# Caselle della chiave di correzione (formato di src/data/chiavi).
def eq(e, v): return dict(e=e, t='equazione', v=v)
def val(e, v): return dict(e=e, t='valori', v=v)
def num(e, v): return dict(e=e, t='numero', v=v)
def scelta(e, opzioni, v, fisso=False): return dict(e=e, t='scelta', opzioni=opzioni, v=v, **({'fisso': True} if fisso else {}))
def intv(e, v, var='x'): return dict(e=e, t='intervallo', v=v, var=var)
def fun(e, expr):
    """Casella «funzione»: expr in sintassi sympy; genera.py la scrive come la leggerebbe il correttore del sito."""
    return dict(e=e, t='funzione', expr=expr)

def sy(s, **extra):
    return _sp.sympify(s, locals={'x': _x, 'cbrt': _sp.cbrt, 'e': _sp.E, **extra})

def digitata(expr):
    """Espressione sympy scritta come la scriverebbe uno studente nella casella (sintassi letta da worker/valuta.mjs)."""
    t = _sp.sstr(expr)
    for a, b in (('**', '^'), ('log(', 'ln('), ('atan(', 'arctan('), ('asin(', 'arcsin('), ('acos(', 'arccos('), ('Abs(', 'abs('), ('E', 'e')):
        t = t.replace(a, b)
    return t
