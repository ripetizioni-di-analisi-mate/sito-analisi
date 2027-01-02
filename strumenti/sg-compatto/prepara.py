import json,os,re
R='/home/claude/sito-analisi/'; M=json.load(open(R+'.sg/rif/materie.json'))
fm=lambda s:re.sub(r'^---[\s\S]*?\n---\n','',s)
pul=lambda s:re.sub(r'\s+',' ',s).strip()
tot=0
for m in open('/home/claude/sg-pac/NUOVE').read().split():
    anc={};c=None
    for r in open(R+f'.sg/rif/ancore-{m}.txt'):
        r=r.rstrip('\n')
        if r.startswith('## '): c=r[3:]; anc[c]=[]
        elif r: anc[c].append(r.split('\t'))
    for a,t in M[m]['argomenti']:
        o=[f'MATERIA {m} ({M[m]["nome"]}) · CAPITOLO {a} ({t})','','== PARAGRAFI DELLA TEORIA (ancora | titolo | che cosa contiene)']
        th=fm(open(R+f'src/content/teoria/{m}/{a}.md').read()); parti=re.split(r'^## .+$',th,flags=re.M)[1:]
        for i,(x,y) in enumerate(anc[a]):
            tit=re.findall(r'^:{3,}(\w+)\{[^}]*?titolo="([^"]+)"',parti[i],re.M) if i<len(parti) else []
            o.append(f'{x} | {y} | '+'; '.join(f'{k} {v}' for k,v in tit)[:400])
        o+=['','== SCHEDE SVOLTE (numero | titolo | tracce)']
        d=R+f'src/content/svolti/{m}/{a}'
        for f in sorted((x for x in os.listdir(d) if x.endswith('.md')),key=lambda x:int(x[:-3])):
            s=open(f'{d}/{f}').read(); ti=re.search(r'^titolo:\s*(.+)$',s,re.M).group(1)
            tr=[pul(x)[:170] for x in re.split(r'^## .+$',fm(s),flags=re.M)[1:]]
            o.append(f'{f[:-3]} | {ti} | '+' // '.join(tr))
        o+=['','== DOMANDE (numero · testo · risposte, * = giusta · inizio della spiegazione)']
        d=R+f'src/content/domande/{m}/{a}'
        for n in sorted(int(x[:-3]) for x in os.listdir(d) if x.endswith('.md')):
            s=open(f'{d}/{n}.md').read(); g=int(re.search(r'^corretta:\s*(\d)',s,re.M).group(1))
            b=fm(s); corpo,_,sp=b.partition('\n## ')
            q=re.split(r'\n\s*\n?(?=- )',corpo,maxsplit=1); te=pul(q[0]) if not q[0].lstrip().startswith('- ') else ''
            op=[pul(x) for x in re.split(r'^- ',corpo[len(q[0]) if te else 0:],flags=re.M)[1:]]
            te=re.sub(r'::\w+\{[^}]*\}','[figura]',te)
            if len(te)<15:
                p=R+f'src/content/dafare/{m}/{a}/{n}.md'
                if os.path.exists(p): te=pul(re.split(r'^## ',fm(open(p).read()),flags=re.M)[0])[:700]
            if len(te)>900: te=te[:560]+' […] '+te[-330:]
            o.append(f'{n} · {te} · '+' | '.join(('*' if i+1==g else '')+x[:130] for i,x in enumerate(op))+' · '+pul(sp.partition("\n")[2])[:200])
        x='\n'.join(o)+'\n'; tot+=len(x); open(f'/home/claude/sg-pac/{m}__{a}.txt','w').write(x)
print(tot//1024,'KB in tutto')
