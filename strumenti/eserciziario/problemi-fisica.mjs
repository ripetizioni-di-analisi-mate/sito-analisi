// I dati della traccia e quelli sostituiti nella formula provengono dalla stessa riga.
// Ogni serie ha sei tracce. L'eventuale settima riga è riservata alla guida svolta.
const T=String.raw;
// Costanti nelle formule. Per l’acqua gamma è espresso in kN/m³, rho in kg/m³ e nu in m²/s.
const costanti={
  gamma:[T`\gamma`,T`9{,}81`],
  rho:[T`\rho`,'1000'],
  nu:[T`\nu`,T`10^{-6}`],
  k:['k',T`8{,}99\cdot10^{9}`],
  eps:[T`\varepsilon_0`,T`8{,}85\cdot10^{-12}`],
  mu:[T`\mu_0`,T`4\pi\cdot10^{-7}`],
  e:['e',T`1{,}60\cdot10^{-19}`],
  me:['m_e',T`9{,}11\cdot10^{-31}`],
  c:['c',T`3{,}00\cdot10^{8}`],
};
const espandi=(formula,numerica)=>formula.replace(/@([a-z]+)/g,(_,k)=>{
  if(!Object.hasOwn(costanti,k))throw Error('Costante non prevista: '+k);
  return numerica?'('+costanti[k][1]+')':costanti[k][0];
});
const numero=(x,ris=false)=>{
  if(!Number.isFinite(x)) throw Error('Grandezza non finita');
  if(!x)return '0';
  if(x<0)return '-'+numero(-x,ris);
  const a=Number(x.toPrecision(ris?3:12));
  if(a<0.001||a>=10000){
    const [m,e]=a.toExponential().split('e');
    return T`${m.replace('.','{,}')}\cdot10^{${Number(e)}}`;
  }
  return String(a).replace('.','{,}');
};
const unita=u=>u?u==='°'?T`^\circ`:T`\,\mathrm{${u}}`:'';
const righe=xs=>xs.length===1?xs[0]:T`\begin{gathered}${xs.join(T`\\`)}\end{gathered}`;
const coppie=xs=>xs.length<3?xs:[xs.slice(0,2).join(T`,\quad `),xs.slice(2).join(T`,\quad `)];
export function problemi({guida,gruppo,es}, formato = {}){
  // Ogni colonna dei dati è una serie di sette misure, una per riga.
  const col=(s,f=1)=>s.split(' ').map(x=>Number((Number(x)*f).toPrecision(12)));
  const serie=(liv,testo,campi,uscita,calcolo,legge,formula,nota)=>{
    const [simbolo,u]=uscita.split(':');
    const dati=campi.map(([campo,x])=>{
      const [nome,un]=campo.split(':');
      if(!nome||x.length!==7)throw Error('Dati incompleti per '+campo);
      return {nome,un,x};
    });
    const letterale=(nota||formato.risposta)
      ? espandi(formula,false).replaceAll('9{,}81',' g ').replaceAll('6{,}67\\cdot10^{-11}',' G ').replace(/@(\d)/g,(_,n)=>dati[n-1].nome)
      : null;
    gruppo(testo);
    for(let i=0;i<6+(nota?1:0);i++){
      const valori=dati.map(d=>d.x[i]);
      const valore=calcolo(...valori);
      const risultato=formato.risposta
        ? formato.risposta(simbolo,letterale,valore,unita(u),i<6)
        : simbolo+(Number(valore.toPrecision(3))===Number(valore.toPrecision(12))?'=':T`\simeq `)+numero(valore,true)+unita(u);
      const elementi=dati.map(({nome,un},j)=>nome+'='+numero(valori[j])+unita(un));
      const linee=elementi.length<3?[elementi.join(T`,\quad `)]:coppie(elementi);
      if(i<6)es(liv,righe(linee),risultato);
      else {
        const numerica=espandi(formula,true).replace(/@(\d)/g,(_,n)=>{
          const x=valori[n-1],s=numero(x);
          if(dati[n-1].un==="°")return s+unita("°");
          return x<0||s.includes('cdot')?'('+s+')':s;
        });
        // Il simbolo di grado compare sugli angoli forniti e sul valore finale.
        // Non va aggiunto una seconda volta a un angolo o all'inversa trigonometrica.
        const sostituzione=simbolo+'='+numerica+(u==='°'?'':unita(u));
        guida(testo,[...linee,legge,simbolo+'='+letterale,sostituzione,risultato],nota);
      }
    }
  };
  return {serie,col};
}
