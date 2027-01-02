const t = String.raw;
export const lingue = s => {
  const v=s.split('|').map(x=>x.trim());
  if(![4,5].includes(v.length) || v.some(x=>!x)) throw Error('Traduzioni incomplete: '+s);
  return v;
};
export const coppie = s => {
  const v=lingue(s).map(x=>x.split('~').map(y=>y.trim()));
  if(v.some(x=>x.length!==2 || !x[1])) throw Error('Risposta mancante: '+s);
  return [v.map(x=>x[0]),v.map(x=>x[1])];
};

// La banca rende tracce e risposte come formule. Si spezza solo fra parole
// e si mantiene lo stesso numero di righe in tutte le edizioni.
export function righe(testi) {
  if(typeof testi==='string')testi=lingue(testi);
  function dividi(s,n) {
    const parole=s.replaceAll('\u202f','\u00a0').replaceAll(/„([^“]*)“/g,'“$1”').replaceAll('«','“').replaceAll('»','”').split(' '), parti=[];
    while(n>1){
      let r=parole.shift();
      const obiettivo=(r.length+1+parole.join(' ').length)/n;
      while(parole.length>=n && r.length+1+parole[0].length/2<obiettivo) r+=' '+parole.shift();
      parti.push(r);
      n--;
    }
    parti.push(parole.join(' '));
    return parti;
  }
  // Conserva l’impaginazione delle quattro lingue originali.
  const originali=testi.slice(0,4);
  let n=1, blocchi;
  do {
    blocchi=originali.map(s=>dividi(s,n));
    if(blocchi.flat().every(s=>s.length<=31) || originali.some(s=>s.split(' ').length===n))break;
    n++;
  } while(true);
  if(testi.length===5) blocchi.push(dividi(testi[4],n));
  return blocchi.map(r=>{
    const f=r.map(s=>t`\text{${s.replaceAll('%',t`\%`)}}`);
    return f.length===1 ? f[0] : t`\begin{gathered}${f.join(t`\\`)}\end{gathered}`;
  });
}

// Nelle tracce A il numero seleziona uno dei cinque periodi del brano.
// Nelle tracce B i segni indicano parafrasi, deduzione, contraddizione o
// informazione assente. Le cifre rinviano ai periodi che giustificano l’esito.
const istruzioni = lingue('Per A scegli uno dei cinque periodi. Per B classifica la frase come esplicita, deducibile da più periodi, contraddetta o non determinabile.|For A choose one of the five sentences. For B classify the statement as explicit, inferred from several sentences, contradicted or undetermined.|En A elige una de las cinco oraciones. En B clasifica la afirmación como explícita, deducible de varias oraciones, contradicha o indeterminada.|Wähle bei A einen der fünf Sätze. Ordne bei B die Aussage ein als ausdrücklich genannt, aus mehreren Sätzen ableitbar, widerlegt oder offen.|Pour A, choisir une des cinq phrases. Pour B, préciser si l’affirmation est explicite, déductible de plusieurs phrases, contredite ou indéterminée.');
const verdetti = {
  '=':lingue('Esplicita|Explicit|Explícita|Ausdrücklich|Explicite'),
  '+':lingue('Deducibile|Inferred|Deducible|Ableitbar|Déductible'),
  '-':lingue('Contraddetta|Contradicted|Contradicha|Widerlegt|Contredite'),
  '?':lingue('Non determinabile|Undetermined|Indeterminada|Offen|Indéterminée')
};
export function lettura({gruppo,es,guida}) {
  return function brano(testo,domande,prova,indizi,spiegazione) {
    const periodi=lingue(testo).map(s=>s.split('/').map((x,i)=>'('+(i+1)+') '+x.trim()));
    if(periodi.some(v=>v.length!==5)||domande.length!==8||indizi.length<2)throw Error('Struttura del brano');
    const passi=periodi.map(v=>v.join(' '));
    gruppo(passi.map((s,i)=>s+' '+istruzioni[i]));
    for(const [j,[codice,s]] of domande.entries()){
      const livello=[1,1,2,2,1,2,3,3][j];
      const prefisso=j<4?'A. ':'B. ';
      let q,a;
      if(j<4){
        if(!Number.isInteger(codice)||codice<1||codice>5)throw Error('Periodo mancante');
        q=lingue(s);
        a=periodi.map(v=>v[codice-1]);
      }else{
        if(!/^(?:=[1-5]|\+[1-5]{2,5}|-[1-5]{1,5}|\?)$/.test(codice))throw Error('Prova mancante');
        const v=verdetti[codice[0]];
        const [frase,motivo]=codice==='?' ? coppie(s) : [lingue(s),v.map(()=>[...codice.slice(1)].map(n=>'('+n+')').join(' '))];
        q=frase;
        a=motivo.map((x,i)=>v[i]+' · '+x);
      }
      es(livello,righe(q.map(x=>prefisso+x)),righe(a));
    }
    const [q,a]=coppie(prova);
    guida(passi.map((s,i)=>s+' '+q[i]),[...indizi.map(n=>righe(periodi.map(v=>v[n-1]))),righe(a)],spiegazione);
  };
}
