import json,sys,re,collections
ko=0
for n in sys.argv[1:]:
    e=[]; P=open(f'/home/claude/sg-pac/{n}.txt').read(); a,b=P.split('== SCHEDE SVOLTE',1); b,c=b.split('== DOMANDE',1)
    anc={r.split(' | ')[0] for r in a.split('\n')[3:] if ' | ' in r}; sch={int(r.split(' | ')[0]) for r in b.split('\n')[1:] if re.match(r'\d+ \|',r)}
    num=[int(x) for x in re.findall(r'^(\d+) · ',c,re.M)]
    try: d=json.load(open(f'/home/claude/sg-esiti/{n}.json'))
    except Exception as x: print(n,'ERRORE',x); ko=1; continue
    A=d['abilita']; cnt=collections.Counter()
    if not 6<=len(A)<=8: e.append(f'{len(A)} abilità')
    if {int(k) for k in d['domande']}!=set(num): e.append(f"domande mancanti {sorted(set(num)-{int(k) for k in d['domande']})} in più {sorted({int(k) for k in d['domande']}-set(num))}")
    for k,v in d['domande'].items():
        if len(v)!=2 or v[0] not in(1,2,3) or not 0<=v[1]<len(A): e.append(f'domanda {k}: {v}')
        else: cnt[(v[1],v[0])]+=1
    for i,x in enumerate(A):
        for l in('it','en','es','de','fr'):
            if not x.get(l,'').strip() or '$' in x[l]: e.append(f'abilità {i}: nome {l}')
        if not 1<=len(x['t'])<=2 or not set(x['t'])<=anc: e.append(f"abilità {i}: ancore {x['t']}")
        if len(x['s'])>2 or not set(x['s'])<=sch: e.append(f"abilità {i}: schede {x['s']}")
        t=[cnt[(i,l)] for l in(1,2,3)]
        if sum(t)<6 or t[0]<2 or t[1]<2: e.append(f"abilità {i} «{x['it']}»: livelli {t}")
    print(n,'OK '+' '.join(f"{i}:{cnt[(i,1)]}/{cnt[(i,2)]}/{cnt[(i,3)]}" for i in range(len(A))) if not e else 'DA CORREGGERE: '+'; '.join(e)); ko|=bool(e)
sys.exit(ko)
