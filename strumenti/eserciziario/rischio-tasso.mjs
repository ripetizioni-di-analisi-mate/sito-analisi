// Durate in anni, importi in euro. Le percentuali diventano frazioni soltanto nel calcolo.
// Il segno del valore viene conservato anche per perdite, vendite e spostamenti di curva.
const T=String.raw;
const num=x=>String(Number(x.toPrecision(12))).replace('.','{,}');
export function rischio({gruppo,es,guida}){
  const d=(nome,x)=>[nome,typeof x==='string'?x.split(' ').map(Number):x];
  const nome=k=>k.replace(/^[%€]/,'');
  const emissione=(out,x)=>{
    if(!Number.isFinite(x)) throw Error('Valore non finito per '+out);
    const perc=out.startsWith('%'),euro=out.startsWith('€');
    const y=perc?100*x:x, m=euro?100:10000;
    const z=Math.sign(y)*Math.round(Math.abs(y)*m+1e-8)/m;
    const cifre=euro?z.toFixed(2).replace('.','{,}'):num(z);
    return nome(out)+(Math.abs(y-z)<1e-9?'=':T`\simeq `)+cifre+(perc?T`\%`:euro?T`\,\mathrm{euro}`:'');
  };
  const cont=testo=>richiesta=>richiesta.split('|').map((x,i)=>testo.split('|')[i]+' '+x);
  function s(liv,testo,cols,out,calcolo,formula,legge,spiega){
    const pre=['Importi in euro, tempi in anni. ','Amounts in euros, times in years. ','Importes en euros y plazos en años. '];
    const domanda=(Array.isArray(testo)?testo:testo.split('|')).map((x,i)=>pre[i]+x);
    const nomi=cols.map(([k,a])=>{
      if(a.length!==7||a.some(x=>!Number.isFinite(x)))throw Error('Dati incompleti per '+k);
      return nome(k);
    });
    gruppo(domanda);
    for(let n=0;n<(spiega?7:6);n++){
      const arg=cols.map(([k,a])=>k.startsWith('%')?a[n]/100:a[n]);
      const elementi=cols.map(([k,a],i)=>nomi[i]+'='+num(a[n])+(k.startsWith('%')?T`\%`:''));
      const righe=[];
      for(let j=0;j<elementi.length;j+=2)righe.push(elementi.slice(j,j+2).join(T`,\quad `));
      const traccia=righe.length===1?righe[0]:T`\begin{gathered}${righe.join(T`\\`)}\end{gathered}`;
      const r=emissione(out,calcolo(...arg));
      if(n<6) es(liv,traccia,r);
      else {
        const passo=v=>nome(out)+'='+formula.replace(/@(\d)/g,(_,j)=>v[j-1]);
        guida(domanda,[...righe,legge,passo(nomi),passo(arg.map(x=>x<0?'('+num(x)+')':num(x))),r],spiega);
      }
    }
  }
  return {d,cont,s};
}
