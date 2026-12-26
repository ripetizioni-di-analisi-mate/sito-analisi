# Scrive i dati dell'eserciziario per il sito: src/data/eserciziario/analisi-1/limiti.json
import sys, json, re, warnings
warnings.filterwarnings('ignore')
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import sympy as sp
import banca_limiti as B

RIS = {  # risultati non razionali: scrittura da manuale
 'oo': r'+\infty', '-oo': r'-\infty', 'E': 'e', 'E**2': 'e^{2}', 'E**3': 'e^{3}', '1/E': r'\frac{1}{e}', 'sqrt(E)': r'\sqrt{e}',
 'E**(-6)': 'e^{-6}', 'E**(-3)': 'e^{-3}', 'E**(-2)': 'e^{-2}', 'log(2)': r'\ln 2', 'log(3)-log(2)': r'\ln \frac{3}{2}',
 'sqrt(3)/6': r'\frac{\sqrt{3}}{6}', 'sqrt(2)/2': r'\frac{\sqrt{2}}{2}', '-pi/2': r'-\frac{\pi}{2}', '-pi': r'-\pi',
}
CHIAVE = {'log(3)-log(2)': r'\ln 3 - \ln 2'}  # forma letta dal correttore
def ris_tex(r):
    if r in RIS: return RIS[r]
    q = sp.Rational(r)
    if q.q == 1: return str(q.p)
    return ('-' if q < 0 else '') + r'\frac{%d}{%d}' % (abs(q.p), q.q)

PUNTI = {'+oo': r'+\infty', '-oo': r'-\infty', 'pi': r'\pi', 'pi/2': r'\frac{\pi}{2}'}
def punto_tex(p):
    lato = ''
    if p not in PUNTI and p[-1] in '+-' and len(p) > 1: lato, p = '^{%s}' % p[-1], p[:-1]
    return PUNTI.get(p, p) + lato

NE = ['esiste finito', r'vale $+\infty$', r'vale $-\infty$', 'non esiste']
NOTE_NE = {
 r'\frac{|x|}{x}': r'\text{Il limite non esiste: il limite destro vale } 1 \text{ e il limite sinistro vale } -1',
 r'\sin \frac{1}{x}': r'\text{Il limite non esiste}',
}
out = []; n = 0
for P in B.PARAGRAFI:
    gruppi = []
    for G in P['gruppi']:
        es = []
        for ex in G['esercizi']:
            n += 1
            if ex['tipo'] == 'limite':
                lim = r'\lim_{x \to %s} %s' % (punto_tex(ex['punto']), ex['tex'])
                v = dict(n=n, l=ex['liv'], t='$$%s$$' % lim)
                if ex['ris'] == 'NE':
                    v['r'] = NOTE_NE[ex['tex']]
                    v['chiave'] = dict(campi=[dict(e='Il limite', t='scelta', opzioni=NE, v='non esiste', fisso=True)])
                else:
                    v['r'] = ris_tex(ex['ris'])
                    v['chiave'] = dict(campi=[dict(e='Valore del limite', t='numero', v=CHIAVE.get(ex['ris'], v['r']))])
            else:
                v = dict(n=n, l=ex['liv'], t=ex['testo'], r=ex['ris_tex'])
                if ex['chiave']:
                    c = ex['chiave'] if isinstance(ex['chiave'], list) else [dict(e='Risultato', **ex['chiave'])]
                    v['chiave'] = dict(campi=c)
            es.append(v)
        gruppi.append(dict(consegna=G['consegna'], esercizi=es))
    out.append(dict(slug=P['slug'], titolo=P['titolo'], teoria=P['teoria'], scheda=P['scheda'], gruppi=gruppi))
dest = __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), '..', '..', 'src', 'data', 'eserciziario', 'analisi-1', 'limiti.json')
import os; os.makedirs(os.path.dirname(dest), exist_ok=True)
json.dump(dict(paragrafi=out), open(dest, 'w'), ensure_ascii=False, indent=1)
print('esercizi con risultato:', n)
