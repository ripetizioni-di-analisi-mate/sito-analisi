# Verifica, generazione, doppioni e campione di una banca di Analisi 2: bash prova2.sh calcolo_differenziale [passo]
c=${1//_/-}
timeout 1700 python3 verifica.py banca2_$1 2>&1 | grep -E "problemi|ERRORE|Error" | tail -16 | cut -c1-230
python3 genera.py banca2_$1 2>&1 | tail -1
python3 doppioni.py analisi-2 $c
python3 - $c ${2:-5} <<'PY'
import json, sys
d=json.load(open('../../src/data/eserciziario/analisi-2/%s.json'%sys.argv[1])); k=int(sys.argv[2])
pu=lambda s: s.replace(r'\displaystyle ','').replace(r'\left','').replace(r'\right','').replace(r'\begin{array}{l}','').replace(r'\end{array}','').replace(r'\\[7pt]','¦').replace(r'\qquad','')
for p in d['paragrafi']:
    es=[e for g in p['gruppi'] for e in g['esercizi']]; print('##',p['slug'],len(es))
    for e in es[::k]: print(e['n'], pu(e['t'].replace('$$',''))[:130],'→',pu(e['r'])[:170])
PY
