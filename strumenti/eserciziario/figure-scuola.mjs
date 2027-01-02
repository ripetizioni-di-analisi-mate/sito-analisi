import {inferenza} from './inferenza.mjs'

// Il disegno comune mostra la posizione dei punti. Le misure sono quelle di ogni traccia.
export function geometria(b){
 const {s,righe,dec}=inferenza(b),T=String.raw
 function figura(didascalia,linee,etichette,extra={}){
   const [it,en,es,de,fr]=didascalia.split('|')
   if(!it||!en||!es)throw Error(didascalia)
   return {linee,etichette,riferimento:0,etichetteGrandi:1,...extra,
     ...(de ? {titoloDe:de+' · Nicht maßstabsgetreu'} : {}),
     ...(fr ? {titoloFr:fr+' · Figure non à l’échelle'} : {}),
     titolo:it+' · Figura non in scala',titoloEn:en+' · Not to scale',titoloEs:es+' · Figura sin escala'}
 }
 function serie(fig,l,t,nomi,casi,k,f,passi,nota){
   b.schema(fig)
   const unita={a:T`^\circ`,l:T`\,\mathrm{cm}`,s:T`\,\mathrm{cm}^2`,m:T`\,\mathrm{m}`,q:T`\,\mathrm{m}^2`,v:T`\,\mathrm{cm}^3`,n:''}
   s(l,t,nomi,casi,'',(...x)=>{
     const valori=[f(...x)].flat(),nomi=k.split(' ')
     if(valori.length!==nomi.length)throw Error(k)
     return righe(valori.map((v,i)=>{
       if(!Object.hasOwn(unita,nomi[i][0]))throw Error(k)
       // Le espressioni esatte (radici e multipli di pi greco) non vanno arrotondate.
       if(typeof v==='string'&&v.trim())return nomi[i].slice(1)+'='+v+unita[nomi[i][0]]
       if(!Number.isFinite(v)||Math.abs(v*1000-Math.round(v*1000))>1e-8||v<=0)throw Error(k+' '+x+' '+v)
       return nomi[i].slice(1)+'='+dec(Math.round(v*1000)/1000)+unita[nomi[i][0]]
     }))
   },passi,nota)
 }
 return {figura,serie}
}
