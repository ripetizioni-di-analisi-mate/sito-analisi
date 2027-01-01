import {coniche} from './coniche.mjs'
const T=String.raw

// Per i problemi del biennio si scelgono misure con risultati esatti.
// Per valori approssimati, intervalli e formule simboliche si scrive la formula per esteso.
export function fisica(b){
 const base=coniche(b),{s,dati,righe}=base
 function num(v){
   if(!Number.isFinite(v)||Math.abs(v-Number(v.toFixed(7)))>1e-10)throw Error('Indicare l’approssimazione per '+v)
   return String(Number(v.toFixed(7))).replace('.','{,}')
 }
 function misure(campi,...valori){
   const nomi=campi.split(' ')
   if(nomi.length!==valori.length)throw Error(campi)
   const termini=nomi.map((c,i)=>{
     const [q,u]=c.split(':')
     const un=u==='%'?T`\,\%`:u?T`\,\mathrm{${u}}`:''
     return q+'='+num(valori[i])+un
   })
   if(termini.length<3)return dati(...termini)
   const r=[]
   for(let j=0;j<termini.length;j+=2)r.push(dati(...termini.slice(j,j+2)))
   return righe(...r)
 }
 // Ogni riga contiene tutti i dati di una traccia. La settima è destinata all’esempio.
 function serie(l,t,ingresso,casi,uscita,calcolo,passi,nota,schema){
   s(l,t,casi,(...v)=>{
     const r=calcolo(...v)
     return [misure(ingresso,...v),uscita?misure(uscita,...[r].flat()):r]
   },passi,nota,schema)
 }
 return {...base,parte:b.parte,num,misure,serie}
}
