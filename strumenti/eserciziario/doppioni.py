# Segnala gli esercizi di un capitolo la cui traccia coincide con una formula già presente in «Esercizi svolti» o «Esercizi da fare»,
# e le tracce ripetute dentro lo stesso gruppo. Uso: python3 doppioni.py analisi-2 calcolo-differenziale
import sys, json, glob, re, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); m, c = sys.argv[1:3]
def pul(s):
    s = re.sub(r'\\(left|right|displaystyle|quad|qquad|,|;|!|big|Big)(?![a-z])', '', s).replace(r'\dfrac', r'\frac'); s = re.sub(r'\^\{(\w)\}', r'^\1', s)
    return re.sub(r'[\s.]', '', s)
testo = ''.join(pul(open(f).read()) for t in ('svolti', 'dafare') for f in glob.glob('%s/src/content/%s/%s/%s/*.md' % (R, t, m, c)))
d = json.load(open('%s/src/data/eserciziario/%s/%s.json' % (R, m, c))); n = 0
for p in d['paragrafi']:
    for g in p['gruppi']:
        visti = {}
        for e in g['esercizi']:
            q = pul(e['t'].replace('$', '')); corpo = q.split('=', 1)[-1] if q.startswith('f(') else q
            if q in visti: print('RIPETUTO', p['slug'], e['n'], visti[q])
            visti[q] = e['n']
            k = re.escape(q)
            if len(corpo) > 7 and re.search(k + r'(?![\^+\-\w\\])', testo): n += 1; print('già presente', p['slug'], e['n'], e['t'][:110])
print(c, 'tracce già presenti:', n)
