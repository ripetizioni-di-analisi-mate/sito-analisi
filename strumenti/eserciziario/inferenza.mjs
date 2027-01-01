// Ogni riga è un caso distinto. In presenza di una spiegazione l'ultima riga
// è riservata alla guida, con la stessa regola di calcolo delle altre.
export function inferenza({gruppo,es,guida}) {
 const T=String.raw
 const dec=x=>String(x).replace('.','{,}')
 const racchiudi=x=>x<0?'('+dec(x)+')':dec(x)
 const righe=a=>a.length===1?a[0]:T`\begin{gathered}${a.join(T`\\`)}\end{gathered}`
 function risposta(k,x){
   if(typeof x==='string'||(Array.isArray(x)&&x.every(v=>typeof v==='string')))return x
   const v=[x].flat()
   if(!v.every(Number.isFinite))throw Error(k)
   const r=v.map(y=>Math.sign(y)*Math.round(Math.abs(y)*1e4+1e-8)/1e4)
   const rel=r.every((y,i)=>Math.abs(y-v[i])<1e-11)?'=':T`\simeq `
   if(k.startsWith('[')){
     if(r.length!==2||r[1]<r[0])throw Error(k)
     return k.slice(1,-1)+rel+'['+r.map(dec).join(T`;\,`)+']'
   }
   if(k.split(' ').length!==v.length)throw Error(k)
   return righe(k.split(' ').map((u,i)=>u+(Math.abs(r[i]-v[i])<1e-11?'=':rel)+dec(r[i])))
 }
 function s(l,t,nomi,casi,k,f,passi,nota) {
   const a=nomi.split(' '), dati=casi.split(';').map(r=>r.trim().split(/\s+/).map(Number))
   if(dati.length!==(nota?7:6))throw Error(nomi)
   gruppo(t)
   for(const [j,row] of dati.entries()){
     if(!row.every(Number.isFinite)||row.length!==a.length)throw Error(nomi+' '+row)
     const d=[]
     for(let i=0;i<a.length;i+=3)d.push(a.slice(i,i+3).map((u,h)=>u+'='+dec(row[i+h])).join(T`,\quad `))
     const r=risposta(k,f(...row))
     if(j<6)es(l,righe(d),r)
     else {
       const p=passi.flatMap(v=>{
         const sostituisci=u=>v.replace(/@(\d)/g,(_,n)=>u[n-1])
         return v.includes('@')?[sostituisci(a),sostituisci(row.map(racchiudi))]:[v]
       })
       guida(t,[righe(d),...p,r],nota)
     }
   }
 }
 const intervallo=(c,h)=>[c-h,c+h]
 return {s,intervallo,risposta,dec,righe}
}
