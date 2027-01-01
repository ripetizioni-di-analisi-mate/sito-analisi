// I testi e le opzioni da studiare restano in inglese in ogni edizione.
// In sorgente la prima opzione è la chiave. L'ordine varia prima della resa.
const t=String.raw
const unite=righe=>t`\begin{gathered}${righe.join(t`\\`)}\end{gathered}`
function componi(testo) {
 const righe=[]
 let riga=''
 for(const parola of testo.trim().split(/\s+/)){
  if(riga && riga.length+parola.length>30){righe.push(riga);riga=''}
  riga+=(riga?' ':'')+parola
 }
 if(riga)righe.push(riga)
 return righe.map(r=>t`\text{${r}}`)
}
const comandi=[
 'Scegli il completamento corretto.|Choose the correct completion.|Elige la opción correcta para completar la frase.|Wähle die richtige Ergänzung.',
 'Completa il testo con la forma adatta al contesto.|Complete the text with the form that fits the context.|Completa el texto con la forma adecuada al contexto.|Ergänze die zum Kontext passende Form.',
 'Leggi tutta la frase e scegli l’unica alternativa compatibile.|Read the whole sentence and choose the only option that fits.|Lee la oración completa y elige la única opción que encaja.|Lies den ganzen Satz und wähle die einzige passende Möglichkeit.'
]
const ordine=[[0,1,2],[1,2,0],[1,0,2],[2,1,0],[0,2,1],[2,0,1]]
export function inglese(b){
 const visti=new Set()
 return (slug,titolo,ancore,righe,nota1,nota3)=>{
  b.parte(slug,titolo,ancore.split(' '))
  const tutte=righe.trim().split('\n').map(s=>s.trim()).filter(Boolean)
  if(tutte.length!==26)throw Error(slug+' · attese 26 frasi, trovate '+tutte.length)
  for(const [j,l] of [1,2,3].entries()){
   const comando=comandi[j]
   b.gruppo(comando)
   const nota=l===1?nota1:l===3?nota3:null
   const casi=tutte.splice(0,nota?9:8)
   casi.forEach((s,i)=>{
    const m=/^([^\[\]]*)\[([^\[\]]+)\]([^\[\]]*)$/.exec(s)
    if(!m||/[#$%&_{}\\]/.test(s))throw Error('Frase non valida: '+s)
    const [,prima,opzioni,dopo]=m
    const frase=prima+'…'+dopo
    const scelte=opzioni.split('/').map(x=>x.trim())
    if(scelte.length!==3||!scelte.every(Boolean)||new Set(scelte).size!==3||visti.has(frase))throw Error(s)
    visti.add(frase)
    const seme=Array.from(frase).reduce((a,c)=>(a*31+c.codePointAt(0))%65521,0)
    const indici=ordine[seme%6]
    const lettera=k=>'ABC'[k]+') '
    const q=unite([...componi(frase),...indici.flatMap((n,k)=>componi(lettera(k)+scelte[n]))])
    const r=unite(componi(lettera(indici.indexOf(0))+scelte[0]))
    const finale=unite(componi(prima+scelte[0]+dopo))
    if(i===8)b.guida(comando,[q,r,finale],nota)
    else b.es(l,q,r)
   })
  }
 }
}
