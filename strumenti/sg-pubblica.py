# Studio guidato di una materia nuova in tutte le lingue, dai file degli agenti (02/01/2027).
# Ingresso: /home/claude/sg-esiti/<materia>__<capitolo>.json (abilità con i nomi nelle lingue, livelli, paragrafi, schede;
#   istruzioni in istruzioni-agenti/brief-studio-guidato-compatto.md) e /home/claude/sg-pac/basi/<materia>.txt:
#   una riga per capitolo, «capitolo: indice=base,base; …». Una base è «3» (stesso capitolo), «capitolo#3» (stessa materia)
#   oppure «materia/capitolo#3»; del nome del capitolo bastano le prime lettere, se non ci sono dubbi.
# Passi: scrive /home/claude/sg-classi, lancia sg-unisci.py e studio-guidato-rimandi.mjs, poi i cataloghi en, de, es (e fr se c'è).
# Uso, dalla radice del repository: python3 strumenti/sg-pubblica.py <materia …>
import json, os, re, subprocess, sys
E, C = '/home/claude/sg-esiti', '/home/claude/sg-classi'
os.makedirs(C, exist_ok=True)
M = json.load(open('.sg/rif/materie.json'))
VECCHIE = json.load(open('src/data/studio-guidato-livelli.json'))['abilita']
mat = sys.argv[1:]
esiti = {f'{m}/{a}': json.load(open(f'{E}/{m}__{a}.json')) for m in mat for a, _ in M[m]['argomenti']}
quante = {k: len(v) for k, v in VECCHIE.items()} | {k: len(v['abilita']) for k, v in esiti.items()}

def capitolo(m, x, dove):
    tutti = [k.split('/')[1] for k in quante if k.startswith(m + '/')]
    if x in tutti: return x
    c = [a for a in tutti if a.startswith(x)]
    assert len(c) == 1, f'{dove}: «{m}/{x}» → {c}'
    return c[0]

basi = {}
for m in mat:
    ordine = [a for a, _ in M[m]['argomenti']]
    for r in open(f'/home/claude/sg-pac/basi/{m}.txt'):
        r = r.strip()
        if not r or r.startswith('//'): continue
        a, resto = r.split(':', 1); a = capitolo(m, a.strip(), r)
        for v in filter(None, (x.strip() for x in resto.split(';'))):
            i, bb = v.split('='); out = []
            for b in filter(None, (x.strip() for x in bb.split(','))):
                if '#' not in b: mm, aa, j = m, a, b
                else:
                    k, j = b.split('#'); mm, aa = k.split('/') if '/' in k else (m, k); aa = capitolo(mm, aa, r)
                assert int(j) < quante[f'{mm}/{aa}'] and (mm, aa, j) != (m, a, i), f'{a}: {v}'
                if mm == m: assert ordine.index(aa) <= ordine.index(a), f'{a}: {v} è in un capitolo successivo'
                out.append(f'{mm}/{aa}#{j}')
            basi[f'{m}/{a}#{i}'] = out
    manca = [f'{a}#{i}' for a in ordine for i in range(quante[f'{m}/{a}']) if f'{m}/{a}#{i}' not in basi]
    assert not manca, f'{m}: senza riga delle basi {manca}'
for k in basi:  # niente giri
    visti, fila = set(), list(basi[k])
    while fila:
        x = fila.pop(); assert x != k, f'giro su {k}'
        if x not in visti: visti.add(x); fila += basi.get(x, [])

for k, d in esiti.items():
    m, a = k.split('/'); nomi = [x['it'] for x in d['abilita']]
    assert len(set(nomi)) == len(nomi), k
    json.dump({'materia': m, 'argomento': a, 'abilita': nomi,
               'domande': {f'{a}/{n}': {'livello': v[0], 'abilita': nomi[v[1]]} for n, v in d['domande'].items()},
               'rimandi': {x['it']: {'teoria': x['t'], 'schede': x['s'], 'basi': basi[f'{k}#{i}']} for i, x in enumerate(d['abilita'])}},
              open(f'{C}/{m}__{a}.json', 'w'), ensure_ascii=False)
subprocess.run(['python3', 'strumenti/sg-unisci.py', *mat], check=True)

# rimandi con i titoli: servono i paragrafi di tutte le materie classificate (sg-ancore.mjs li mette in .sg/dist)
subprocess.run(['node', 'strumenti/sg-ancore.mjs', *mat], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
vera = os.path.exists('dist')
if vera: os.rename('dist', '.sg/dist-vera')
os.symlink('.sg/dist', 'dist')
try: subprocess.run(['node', 'scripts/studio-guidato-rimandi.mjs'], check=True)
finally:
    os.remove('dist')
    if vera: os.rename('.sg/dist-vera', 'dist')
RIM = json.load(open('src/data/studio-guidato-rimandi.json'))

lingue = [l for l in ('en', 'de', 'es', 'fr') if os.path.isdir(f'src/content-{l}/studio-guidato')]
subprocess.run(['node', 'strumenti/sg-ancore-lingue.mjs', ','.join(lingue), *mat], check=True, stderr=subprocess.DEVNULL)
def par(f):
    o, c = {}, None
    for r in open(f):
        r = r.rstrip('\n')
        if r.startswith('## '): c = r[3:]; o[c] = []
        elif r: o[c].append(r.split('\t'))
    return o
def titolo(l, k, n):
    t = re.search(r'^titolo:\s*(.+)$', open(f'src/content-{l}/svolti/{k}/{n}.md').read(), re.M).group(1).strip()
    return json.loads(t) if t[0] == '"' else t.strip("'").replace("''", "'")
for l in lingue:
    f = f'src/content-{l}/studio-guidato/' + ('altre-materie.json' if l == 'es' else 'catalogo.json')
    d = json.load(open(f)) if os.path.exists(f) else {'abilita': {}, 'errori': {}, 'rimandi': {}}
    for m in mat:
        it, loc = par(f'.sg/rif/ancore-{m}.txt'), par(f'.sg/rif/ancore-{l}-{m}.txt')
        for a, _ in M[m]['argomenti']:
            k = f'{m}/{a}'
            assert len(it[a]) == len(loc[a]), (l, k, len(it[a]), len(loc[a]))
            pos = {x[0]: i for i, x in enumerate(it[a])}
            d['abilita'][k] = [x[l] for x in esiti[k]['abilita']]
            d['rimandi'][k] = [{'t': [{'id': loc[a][pos[t['id']]][0], 'titolo': loc[a][pos[t['id']]][1]} for t in r['t']],
                                's': [{'n': s['n'], 'titolo': titolo(l, k, s['n'])} for s in r['s']], 'b': r['b']} for r in RIM[k]]
    open(f, 'w').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
    print(l, f, len(d['abilita']), 'capitoli')
