import {geometria} from './figure-scuola.mjs'
const T=String.raw

export function coniche(b) {
 const {figura:F}=geometria(b)
 const p=(...v)=>`(${v.join(';')})`
 const P=(...r)=>r.filter(([n])=>n!==0).map(([n,x=''])=>(n<0?'-':'+')+(x&&Math.abs(n)===1?'':Math.abs(n))+x).join('').replace(/^\+/,'')||'0'
 const quad=(x,h=0)=>h?'('+P([1,x],[-h])+')^2':x+'^2'
 const gcd=(n,d)=>d?gcd(d,n%d):n
 const fr=(n,d)=>{
   if(!Number.isInteger(n)||!Number.isInteger(d)||!d)throw Error('Frazione '+n+'/'+d)
   const z=gcd(Math.abs(n),Math.abs(d))*Math.sign(d)
   return z===d?String(n/z):(n*z<0?'-':'')+T`\frac{${Math.abs(n/z)}}{${d/z}}`
 }
 const e=(a2,b2,h=0,k=0)=>T`\frac{${quad('x',h)}}{${a2}}+\frac{${quad('y',k)}}{${b2}}=1`
 const ip=(a2,b2,h=0,k=0,v=false)=>{
   const x=T`\frac{${quad('x',h)}}{${a2}}`, y=T`\frac{${quad('y',k)}}{${b2}}`
   return v?y+'-'+x+'=1':x+'-'+y+'=1'
 }
 const dati=(...v)=>v.join(T`,\quad `)
 const righe=(...v)=>T`\begin{gathered}${v.join(T`\\`)}\end{gathered}`
 const polilinea=(f,u,v,n=80)=>Array.from({length:n+1},(_,j)=>f(u+(v-u)*j/n).map(x=>Number(x.toFixed(4))).join(',')).join(' ')
 // Sei tracce per gruppo. Il settimo caso, se presente, è esclusivo della guida.
 function s(l,t,casi,f,passi,nota,fig){
   if(fig)b.schema(fig)
   b.gruppo(t)
   const righe=typeof casi==='string'?casi.split(';').map(r=>r.trim().split(/\s+/).map(Number)):casi
   if(righe.length!==(nota?7:6))throw Error(t)
   righe.forEach((v,j)=>{
     if(!v.every(Number.isFinite))throw Error(t)
     const [q,r]=f(...v)
     if(j<6)b.es(l,q,r)
     else b.guida(t,[q,...passi,r],nota)
   })
 }
 return {F,p,P,quad,fr,e,ip,dati,righe,polilinea,s}
}
