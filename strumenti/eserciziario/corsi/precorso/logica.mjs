// I risultati delle tavole si ottengono dalla stessa struttura con cui si scrive la traccia.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const otto = f => [[2,5],[3,2],[4,7],[5,4],[6,3],[7,9],[8,6],[9,8]].forEach(([a,b],i)=>f(a,b,i));
  const insieme = v => v.length ? T`\{${v.join(',')}\}` : T`\varnothing`;
  const interi = (a,b) => Array.from({length:b-a+1},(_,i)=>a+i);
  const vero = x => (x?['Vera','True','Verdadera']:['Falsa','False','Falsa']).map(t=>T`\text{${t}}`);
  const sign = a => a < 0 ? String(a) : '+' + a;
  const verita='Stabilire se la proposizione è vera o falsa.|Decide whether the statement is true or false.|Determinar si la proposición es verdadera o falsa.';
  const soluzioni=T`Determinare l’insieme di verità in $\mathbb R$.|Find the truth set in $\mathbb R$.|Determinar el conjunto de verdad en $\mathbb R$.`;

  parte('predicati','Proposizioni e insiemi di verità|Statements and truth sets|Proposiciones y conjuntos de verdad',['proposizioni','congiunzione-disgiunzione']);
  guida(verita,[T`(3^2<8)\lor (5\mid 35)`,T`3^2=9>8,\quad 35=5\cdot 7`,T`0\lor 1=1`],
    T`Il simbolo $\mid$ indica la divisibilità. La prima proposizione è falsa e la seconda è vera. Poiché per la disgiunzione basta un termine vero, la proposizione composta è vera. Qui $1$ indica vero e $0$ falso.|The symbol $\mid$ denotes divisibility. The first statement is false and the second is true. Since a disjunction needs just one true term, the compound statement is true. Here $1$ means true and $0$ means false.|El símbolo $\mid$ indica divisibilidad. La primera proposición es falsa y la segunda es verdadera. Como en una disyunción basta un término verdadero, la proposición compuesta es verdadera. Aquí $1$ indica verdadero y $0$ falso.`);
  guida(soluzioni,[T`(x^2\le 16)\land (2x+3>1)`,T`-4\le x\le4,\qquad x>-1`,T`[-4,4]\cap(-1,+\infty)=(-1,4]`],
    T`Le due condizioni devono valere insieme, quindi si intersecano gli insiemi delle soluzioni. La disuguaglianza stretta esclude $-1$, mentre il valore $4$ soddisfa entrambe le condizioni.|Both conditions must hold, so intersect the solution sets. The strict inequality excludes $-1$, while the value $4$ satisfies both conditions.|Las dos condiciones deben cumplirse a la vez, por lo que se intersecan los conjuntos de soluciones. La desigualdad estricta excluye $-1$, mientras que el valor $4$ satisface ambas condiciones.`);
  gruppo(verita);
  otto((a,b,i)=>{const d=a+[b,a,2*a,b,a,b,2*a,b][i], u=d%a===0, v=a*a<6*b, or=i%2===0;
    es(1,T`(${a}\mid ${d}) ${or?T`\lor`:T`\land`} (${a}^2<${6*b})`,vero(or?u||v:u&&v))});
  gruppo(T`Elencare gli interi $x$ dell’intervallo indicato che rendono vero il predicato.|List the integers $x$ in the given interval that make the predicate true.|Enumerar los enteros $x$ del intervalo indicado que hacen verdadero el predicado.`);
  otto((a,b,i)=>es(2,T`x\in[-${a},${b}],\quad (${a}\mid x)\lor(x^2=${b*b})`,insieme(interi(-a,b).filter(x=>x%a===0||x*x===b*b))));
  gruppo(soluzioni);
  otto((a,b,i)=>{
    const lato=(i%2?-1:1)*b, extra=i%4<2?0:1, r=a+b+extra;
    const sx=T`[${lato-r},-${a})`, dx=T`(${a},${lato+r}]`;
    es(3,T`(x^2>${a*a})\land(|x${sign(-lato)}|\le ${r})`,extra?T`${sx}\cup${dx}`:lato>0?dx:sx);
  });

  const P='p', Q='q', R='r';
  const not=x=>['!',x], and=(x,y)=>['&',x,y], or=(x,y)=>['|',x,y], imp=(x,y)=>['>',x,y], iff=(x,y)=>['=',x,y];
  const op={'!':T`\lnot`,'&':T`\land`,'|':T`\lor`,'>':T`\Rightarrow`,'=':T`\Leftrightarrow`};
  function scrivi(t,interno=false){
    if(typeof t==='string')return t;
    const [s,u,v]=t;
    if(s==='!')return T`\lnot ${scrivi(u,true)}`;
    const r=T`${scrivi(u,true)} ${op[s]} ${scrivi(v,true)}`;
    return interno?'('+r+')':r;
  }
  function valuta(t,dati){
    if(typeof t==='string')return dati[t];
    const [s,u,v]=t, x=valuta(u,dati);
    if(s==='!')return !x;
    const y=valuta(v,dati);
    return s==='&'?x&&y:s==='|'?x||y:s==='>'?!x||y:x===y;
  }
  const due=[[true,true],[true,false],[false,true],[false,false]];
  const tre=due.flatMap(([p,q])=>[true,false].map(r=>({p,q,r})));
  const base=[
    and(not(P),not(Q)),or(P,not(Q)),iff(P,not(Q)),imp(not(Q),P),
    not(iff(Q,not(P))),imp(P,not(Q)),and(or(P,Q),not(Q)),iff(imp(P,Q),Q)
  ];
  const composte=[
    imp(and(P,Q),R), and(or(P,Q),not(R)), or(imp(P,Q),and(Q,R)), iff(P,or(Q,R)),
    not(imp(P,and(Q,not(R)))),imp(or(P,not(Q)),iff(P,R)),iff(and(P,R),or(not(Q),P)),and(iff(P,Q),iff(Q,R))
  ];
  const avanzate=[
    imp(and(imp(P,Q),imp(Q,R)),imp(P,R)),iff(imp(P,or(Q,R)),and(imp(P,Q),imp(P,R))),
    and(imp(P,Q),not(imp(P,or(Q,R)))),imp(iff(P,not(R)),iff(not(P),R)),
    iff(imp(P,imp(Q,R)),imp(and(P,Q),R)),and(imp(P,R),and(P,not(R))),
    iff(imp(and(P,Q),R),or(not(P),and(Q,R))),and(iff(P,Q),not(iff(Q,R)))
  ];
  parte('tavole','Tavole di verità e classificazione|Truth tables and classification|Tablas de verdad y clasificación',['negazione','congiunzione-disgiunzione','implicazione']);
  const tavola=T`Scrivere i valori nell’ordine $(p,q)=(1,1),(1,0),(0,1),(0,0)$, con $1$ per vero e $0$ per falso.|Write the values in the order $(p,q)=(1,1),(1,0),(0,1),(0,0)$, with $1$ for true and $0$ for false.|Escribir los valores en el orden $(p,q)=(1,1),(1,0),(0,1),(0,0)$, con $1$ para verdadero y $0$ para falso.`;
  guida(tavola,[T`(p\lor q)\Rightarrow q`,T`p\lor q\ \colon (1,1,1,0)`,T`q\ \colon (1,0,1,0)`,T`(1,0,1,1)`],
    T`L’implicazione è falsa soltanto nella seconda riga, dove la premessa è vera e la conclusione è falsa. Nell’ultima riga la premessa è falsa, quindi l’implicazione è vera.|The implication is false only in the second row, where the premise is true and the conclusion false. In the last row the premise is false, so the implication is true.|La implicación es falsa solo en la segunda fila, donde la premisa es verdadera y la conclusión falsa. En la última fila la premisa es falsa, por lo que la implicación es verdadera.`);
  const conta=T`Contare le terne di valori di verità di $p,q,r$ che rendono vera la formula.|Count the truth assignments to $p,q,r$ that make the formula true.|Contar las ternas de valores de verdad de $p,q,r$ que hacen verdadera la fórmula.`;
  guida(conta,[T`p\land(q\lor r)`,T`p=1,\quad(q,r)\ne(0,0)`,T`1\cdot(4-1)=3`],
    T`La congiunzione impone il valore di $p$. Per le altre due lettere si scarta la sola coppia che rende falsa la disgiunzione.|The conjunction fixes the value of $p$. For the other two letters, exclude the only pair that makes the disjunction false.|La conjunción fija el valor de $p$. Para las otras dos letras se descarta la única pareja que hace falsa la disyunción.`);
  gruppo(tavola);
  for(const t of base)es(1,scrivi(t),'('+due.map(([p,q])=>Number(valuta(t,{p,q}))).join(',')+')');
  gruppo(conta);
  for(const t of composte)es(2,scrivi(t),tre.filter(v=>valuta(t,v)).length);
  gruppo('Stabilire se la formula è sempre vera, sempre falsa o contingente.|Determine whether the formula is always true, always false or contingent.|Determinar si la fórmula es siempre verdadera, siempre falsa o contingente.');
  for(const t of avanzate){
    const c=tre.filter(v=>valuta(t,v)).length;
    es(3,scrivi(t),(c===8?['Sempre vera','Always true','Siempre verdadera']:c===0?['Sempre falsa','Always false','Siempre falsa']:['Contingente','Contingent','Contingente']).map(s=>T`\text{${s}}`));
  }

  parte('negazioni','Negazioni e leggi di De Morgan|Negation and De Morgan’s laws|Negación y leyes de De Morgan',['negazione','leggi-di-de-morgan','negazione-dell-implicazione']);
  const nega=T`Scrivere la negazione portando ogni $\lnot$ sulle singole lettere e togliendo le implicazioni.|Write the negation with each $\lnot$ applied to a single letter and eliminate implications.|Escribir la negación aplicando cada $\lnot$ a una sola letra y eliminando las implicaciones.`;
  guida(nega,[T`(p\lor\lnot q)\Rightarrow r`,T`\lnot[(p\lor\lnot q)\Rightarrow r]`,T`\equiv(p\lor\lnot q)\land\lnot r`],
    T`Si nega l’implicazione imponendo la verità di tutta la premessa e la falsità della conclusione. La disgiunzione della premessa conserva quindi entrambi i termini.|Negate the implication by requiring the entire premise to be true and the conclusion false. Both terms of the disjunction in the premise are therefore preserved.|Para negar la implicación se exige que toda la premisa sea verdadera y la conclusión falsa. Por tanto, se conservan ambos términos de la disyunción de la premisa.`);
  const dis='Negare la condizione e scrivere il risultato come intervallo reale.|Negate the condition and express the result as a real interval.|Negar la condición y expresar el resultado como intervalo real.';
  guida(dis,[T`(x\le-6)\lor(2x>9)`,T`(x>-6)\land(2x\le 9)`,T`x\in\left(-6,\frac92\right]`],
    T`Per la legge di De Morgan si nega ciascuna disuguaglianza e si richiedono entrambe le condizioni. Il valore $-6$ è escluso perché soddisfa la proposizione di partenza.|By De Morgan’s law, negate each inequality and require both conditions. The value $-6$ is excluded because it satisfies the original statement.|Por la ley de De Morgan se niega cada desigualdad y se exigen ambas condiciones. El valor $-6$ queda excluido porque satisface la proposición original.`);
  gruppo(dis);
  otto((a,b,i)=>es(1,T`(x${i%2?'<':T`\le`}-${a})\lor(x${i%3?T`\ge`:'>'}${b})`,T`${i%2?'[':'('}-${a},${b}${i%3?')':']'}`));
  function normale(t,neg=true){
    if(typeof t==='string')return neg?not(t):t;
    const [s,x,y]=t;
    if(s==='!')return normale(x,!neg);
    if(s==='>')return normale(or(not(x),y),neg);
    return ((s==='&')!==neg?and:or)(normale(x,neg),normale(y,neg));
  }
  gruppo(nega);
  const coppie=[and(P,Q),or(P,not(Q)),imp(not(P),Q),imp(P,not(Q)),and(not(P),not(Q)),or(not(P),Q),imp(Q,not(P)),not(and(P,not(Q)))];
  coppie.forEach((t,i)=>{const q=[or,and,imp][i%3](t,i%2?not(R):R); es(2,scrivi(q),scrivi(normale(q)))});
  coppie.forEach((t,i)=>{const q=imp([and,or][i%2](R,t),[imp,or,and][i%3](not(R),coppie[(i+3)%8]));es(3,scrivi(q),scrivi(normale(q)))});

  parte('implicazioni','Inversa, contronominale e controesempi|Converse, contrapositive and counterexamples|Recíproca, contrarrecíproca y contraejemplos',['implicazione','inversa-contronominale','negazione-dell-implicazione']);
  const contra='Scrivere prima l’inversa e poi la contronominale.|Write the converse first and then the contrapositive.|Escribir primero la recíproca y luego la contrarrecíproca.';
  guida(contra,[T`x<-6\Rightarrow x^2>25`,T`x^2>25\Rightarrow x<-6`,T`x^2\le25\Rightarrow x\ge -6`],
    T`Per l’inversa si scambiano premessa e conclusione. Per la contronominale si negano anche entrambe. In particolare la negazione di una disuguaglianza stretta comprende l’uguaglianza.|For the converse, exchange premise and conclusion. For the contrapositive, negate both as well. In particular, the negation of a strict inequality includes equality.|Para la recíproca se intercambian la premisa y la conclusión. Para la contrarrecíproca también se niegan ambas. En particular, la negación de una desigualdad estricta incluye la igualdad.`);
  const falsi=T`Trovare tutti i controesempi reali all’implicazione.|Find all real counterexamples to the implication.|Hallar todos los contraejemplos reales de la implicación.`;
  guida(falsi,[T`x^2<25\Rightarrow x\le 3`,T`(x^2<25)\land(x>3)`,T`(-5,5)\cap(3,+\infty)=(3,5)`],
    T`Un controesempio soddisfa la premessa e rende falsa la conclusione. Il primo intervallo proviene dal vincolo sul quadrato, il secondo dalla negazione della conclusione.|A counterexample satisfies the premise and makes the conclusion false. The first interval comes from the bound on the square, the second from negating the conclusion.|Un contraejemplo satisface la premisa y hace falsa la conclusión. El primer intervalo procede de la cota sobre el cuadrado y el segundo de negar la conclusión.`);
  gruppo(contra);
  otto((a,b,i)=>{const x=i%2?T`|x|<${a}`:T`x\ge ${a}`, nx=i%2?T`|x|\ge ${a}`:T`x<${a}`;
    es(1,T`${x}\Rightarrow x^2\le ${b}`,T`\begin{gathered}x^2\le ${b}\Rightarrow ${x}\\x^2>${b}\Rightarrow ${nx}\end{gathered}`)});
  gruppo(falsi);
  otto((a,b,i)=>es(2,T`x^2\le ${(a+b)**2}\Rightarrow x${i%2?T`\ge -${a}`:T`<${a}`}`,i%2?T`[-${a+b},-${a})`:T`[${a},${a+b}]`));
  gruppo(T`Per quali valori reali di $k$ l’implicazione è vera per ogni $x$ reale?|For which real values of $k$ does the implication hold for every real $x$?|¿Para qué valores reales de $k$ se cumple la implicación para todo $x$ real?`);
  otto((a,b,i)=>es(3,T`|x-${a}|${i%2?'<':T`\le`}${b}\Rightarrow x^2<k`,T`k${i%2?T`\ge`:'>'}${(a+b)**2}`));


  parte('condizioni','Condizioni necessarie e sufficienti|Necessary and sufficient conditions|Condiciones necesarias y suficientes',['necessaria-sufficiente','implicazione']);
  const cond=T`Stabilire se $P$ è necessaria, sufficiente, entrambe o nessuna delle due per $Q$.|Determine whether $P$ is necessary, sufficient, both or neither for $Q$.|Determinar si $P$ es necesaria, suficiente, ambas o ninguna de las dos para $Q$.`;
  const rel=(s,n)=>(s?n?['Necessaria e sufficiente','Necessary and sufficient','Necesaria y suficiente']:['Solo sufficiente','Sufficient only','Solo suficiente']:n?['Solo necessaria','Necessary only','Solo necesaria']:['Né necessaria né sufficiente','Neither necessary nor sufficient','Ni necesaria ni suficiente']).map(x=>T`\text{${x}}`);
  guida(cond,[T`P\colon x\in[-1,2],\quad Q\colon |x|\le2`,T`[-1,2]\subsetneq[-2,2]`,T`P\Rightarrow Q,\quad -2\in[-2,2]\setminus[-1,2]`],
    T`Ogni valore che soddisfa $P$ soddisfa $Q$. Il valore $-2$ verifica soltanto la seconda condizione, quindi $P$ è sufficiente e non necessaria.|Every value satisfying $P$ satisfies $Q$. The value $-2$ satisfies only the second condition, so $P$ is sufficient but not necessary.|Todo valor que satisface $P$ satisface $Q$. El valor $-2$ cumple solo la segunda condición, por lo que $P$ es suficiente y no necesaria.`);
  guida(cond,[T`P\colon 10\mid n,\quad Q\colon 15\mid n,\quad n\in\mathbb Z`,T`10\mid10,\quad15\nmid10`,T`15\mid15,\quad10\nmid15`],
    T`Il primo esempio smentisce $P\Rightarrow Q$, il secondo smentisce $Q\Rightarrow P$. La condizione è quindi né necessaria né sufficiente.|The first example disproves $P\Rightarrow Q$ and the second disproves $Q\Rightarrow P$. The condition is therefore neither necessary nor sufficient.|El primer ejemplo refuta $P\Rightarrow Q$ y el segundo refuta $Q\Rightarrow P$. Por tanto, la condición no es necesaria ni suficiente.`);
  gruppo(cond);
  for(const [a,b] of [[6,2],[4,20],[8,12],[13,13],[25,10],[14,7],[3,12],[18,30]])
    es(1,T`n\in\mathbb Z,\quad P\colon ${a}\mid n,\quad Q\colon ${b}\mid n`,rel(a%b===0,b%a===0));
  otto((a,b,i)=>{const r=[a+b,b,2,a+b+1][i%4];
    es(2,T`x\in\mathbb R,\quad P\colon |x-${a}|\le ${b},\quad Q\colon x^2\le ${r*r}`,rel(a+b<=r,a+r<=b))});
  otto((a,b,i)=>{
    const [u,v]=[[a,b],[a,-b],[-a,b],[-a,-b]][i%4];
    const e=(x,y)=>T`(x${sign(-x)})(x${sign(-y)})`;
    const eq=i<4?'=':T`\ne`;
    const co=i<4?T`\ge`:T`\le`;
    // P è l'insieme dei due zeri oppure il suo complementare. Q è formato da due semirette o da un intervallo.
    const d=[2,3,6,4,2,7,5,9][i];
    const re=i<4?rel(Math.abs(u)>=d&&Math.abs(v)>=d,false):rel(false,Math.abs(u)>d&&Math.abs(v)>d);
    es(3,T`x\in\mathbb R,\quad P\colon ${e(u,v)}${eq}0,\quad Q\colon |x|${co}${d}`,re);
  });

  parte('quantificatori','Quantificatori e ordine delle scelte|Quantifiers and order of choices|Cuantificadores y orden de elección',['quantificatori','negazione-dei-quantificatori']);
  const negQ='Negare la proposizione senza usare una negazione esterna.|Negate the statement without using an outer negation.|Negar la proposición sin usar una negación exterior.';
  guida(negQ,[T`\forall x\in\mathbb R\ \exists n\in\mathbb Z:\ n>x^2`,T`\exists x\in\mathbb R\ \forall n\in\mathbb Z:\ \lnot(n>x^2)`,T`\exists x\in\mathbb R\ \forall n\in\mathbb Z:\ n\le x^2`],
    T`Ogni quantificatore cambia tipo e mantiene la propria posizione. La negazione afferma quindi che esiste un valore fissato di $x$ per il quale tutti gli interi sono al più $x^2$.|Each quantifier changes type and keeps its position. The negation therefore says that there is a fixed value of $x$ for which every integer is at most $x^2$.|Cada cuantificador cambia de tipo y conserva su posición. La negación afirma por tanto que existe un valor fijo de $x$ para el cual todos los enteros son a lo sumo $x^2$.`);
  guida(verita,[T`\exists y\in\mathbb R\ \forall x\in\mathbb R:\ y\ge x+6`,T`x=y-5\ \Longrightarrow\ x+6=y+1`,T`y<y+1`],
    T`La scelta di $y$ precede quella di $x$. Per ogni candidato si può quindi scegliere un valore che rende falsa la disuguaglianza. La proposizione è falsa.|The choice of $y$ precedes that of $x$. For every candidate one can therefore choose a value that makes the inequality false. The statement is false.|La elección de $y$ precede a la de $x$. Para cada candidato se puede elegir un valor que hace falsa la desigualdad. La proposición es falsa.`);
  gruppo(verita);
  otto((a,b,i)=>{
    const tutti=i%2===0;
    const q=tutti?T`\forall`:T`\exists`;
    const dati=interi(-2,3).map(x=>Math.abs(x-a)<=b);
    es(1,T`${q} x\in\{-2,-1,0,1,2,3\}:\ |x-${a}|\le ${b}`,vero(tutti?dati.every(Boolean):dati.some(Boolean)));
  });
  gruppo(negQ);
  otto((a,b,i)=>{
    const [q,nq]=i%2?[T`\forall`,T`\exists`]:[T`\exists`,T`\forall`];
    const cond=T`${a}x-y^2`;
    es(2,T`${q} x\in\mathbb R\ ${nq} y\in\mathbb Z:\ ${cond}${i%3?T`\ge`:'<'} ${b}`,T`${nq} x\in\mathbb R\ ${q} y\in\mathbb Z:\ ${cond}${i%3?'<':T`\ge`} ${b}`);
  });
  gruppo(verita);
  otto((a,b,i)=>{
    const tutti=i%2===0;
    const ordine=tutti?T`\forall x\in\mathbb R\ \exists y\in\mathbb R`:T`\exists y\in\mathbb R\ \forall x\in\mathbb R`;
    const positive=i%4<2;
    const v=positive?T`${a}x^2+y\ge ${b}`:T`|y-${a}x|\le ${b}`;
    es(3,T`${ordine}:\ ${v}`,vero(positive||tutti));
  });

  parte('parametri','Proposizioni con un parametro|Statements with a parameter|Proposiciones con un parámetro',['quantificatori','negazione-dei-quantificatori','necessaria-sufficiente']);
  const param=T`Trovare tutti i valori di $k\in\mathbb R$ che rendono vera la proposizione.|Find all values of $k\in\mathbb R$ that make the statement true.|Hallar todos los valores de $k\in\mathbb R$ que hacen verdadera la proposición.`;
  guida(param,[T`\forall x\in(-1,4):\ 3x+2<k`,T`-1<3x+2<14`,T`\sup_{-1<x<4}(3x+2)=14`,T`k\ge14`],
    T`La funzione è crescente e il suo estremo superiore non è raggiunto. Perciò anche $k=14$ soddisfa la richiesta, mentre ogni valore inferiore viene superato vicino all’estremo destro.|The function is increasing and its supremum is not attained. Thus $k=14$ also works, while any smaller value is exceeded near the right endpoint.|La función es creciente y no alcanza su supremo. Por tanto, también sirve $k=14$, mientras que cualquier valor inferior se supera cerca del extremo derecho.`);
  guida(param,[T`\exists x\in\mathbb R:\ x^2+6x+k<0`,T`x^2+6x+k=(x+3)^2+k-9`,T`\min_{x\in\mathbb R}(x^2+6x+k)=k-9`,T`k<9`],
    T`Il quadrato è non negativo e si annulla per $x=-3$. Esiste quindi un valore che rende negativa l’espressione esattamente quando il minimo è negativo.|The square is nonnegative and vanishes at $x=-3$. Thus a value making the expression negative exists exactly when the minimum is negative.|El cuadrado es no negativo y se anula en $x=-3$. Por tanto, existe un valor que hace negativa la expresión exactamente cuando el mínimo es negativo.`);
  gruppo(param);
  otto((a,b,i)=>es(1,T`\forall x\in[0,${b}${i%2?')':']'}:\ ${a}x+1<k`,T`k${i%2?T`\ge`:'>'}${a*b+1}`));
  otto((a,b,i)=>es(2,T`${i%2?T`\forall`:T`\exists`} x\in\mathbb R:\ x^2-${2*a}x+${b}k${i%2?'>':T`\le`}0`,T`k${i%2?'>':T`\le`}\frac{${a*a}}{${b}}`));
  otto((a,b,i)=>{const r=a+b;es(3,T`\exists x\in[-${r},${r}]\ \forall y\in[-${b},${a}]:\ |x-y|${i%2?'<':T`\le `}k`,T`k${i%2?'>':T`\ge`}\frac{${r}}2`)});

  parte('prove','Dimostrazioni e confutazioni|Proofs and refutations|Demostraciones y refutaciones',['dimostrazione-diretta','dimostrazione-per-contronominale','dimostrazione-per-assurdo']);
  const fatt=T`Per una dimostrazione diretta, scrivere l’espressione come un multiplo esplicito di $m$ con $n\in\mathbb Z$.|For a direct proof, write the expression as an explicit multiple of $m$ for $n\in\mathbb Z$.|Para una demostración directa, escribir la expresión como múltiplo explícito de $m$ con $n\in\mathbb Z$.`;
  guida(fatt,[T`(5n-3)(5n+3)+9,\quad m=25`,T`=25n^2-9+9`,T`=25n^2`],
    T`La differenza di quadrati cancella il termine costante aggiunto. Il fattore $n^2$ è intero, perciò l’espressione è divisibile per $25$.|The difference of squares cancels the added constant. The factor $n^2$ is an integer, so the expression is divisible by $25$.|La diferencia de cuadrados cancela la constante añadida. El factor $n^2$ es entero, por lo que la expresión es divisible por $25$.`);
  const assurdo=T`Si supponga per assurdo che $r$ sia razionale. Isolare la radice irrazionale come espressione razionale di $r$.|Suppose for contradiction that $r$ is rational. Isolate the irrational square root as a rational expression in $r$.|Suponer por reducción al absurdo que $r$ es racional. Aislar la raíz irracional como expresión racional de $r$.`;
  guida(assurdo,[T`r=\frac{4+\sqrt7}{3-\sqrt7}`,T`3r-r\sqrt7=4+\sqrt7`,T`(r+1)\sqrt7=3r-4`,T`\sqrt7=\frac{3r-4}{r+1}`],
    T`Il valore $r=-1$ darebbe $-3=4$, quindi si può dividere. Se $r$ fosse razionale, anche il quoziente sarebbe razionale. Ciò contraddice l’irrazionalità di $\sqrt7$.|The value $r=-1$ would give $-3=4$, so division is valid. If $r$ were rational, the quotient would also be rational. This contradicts the irrationality of $\sqrt7$.|El valor $r=-1$ daría $-3=4$, así que se puede dividir. Si $r$ fuera racional, el cociente también lo sería. Esto contradice la irracionalidad de $\sqrt7$.`);
  gruppo(fatt);
  otto((a,b,i)=>es(1,i%2?T`(${a}n+${b})^2-${b*b},\quad m=${a}`:T`(${a}n-${b})(${a}n+${b})+${b*b},\quad m=${a*a}`,i%2?T`${a}n(${a}n+${2*b})`:T`${a*a}n^2`));
  gruppo(T`Scrivere la contronominale e indicare il minimo dell’espressione quadratica quando si nega la tesi, con $x\in\mathbb R$.|Write the contrapositive and give the minimum of the quadratic expression when the conclusion is negated, for $x\in\mathbb R$.|Escribir la contrarrecíproca e indicar el mínimo de la expresión cuadrática cuando se niega la conclusión, con $x\in\mathbb R$.`);
  otto((a,b,i)=>{
    const f=T`x^2${sign(i%2?a:-a)}x+${b}`;
    es(2,T`${f}<0\Rightarrow x${i%2?'<':'>'}0`,T`\begin{gathered}x${i%2?T`\ge`:T`\le`}0\Rightarrow ${f}\ge0\\\min=${b}\end{gathered}`);
  });
  gruppo(assurdo);
  otto((a,b,i)=>{const k=[2,3,5,7,11,13,17,19][i];es(3,T`r=\frac{${a}+\sqrt{${k}}}{${b}-\sqrt{${k}}}`,T`\sqrt{${k}}=\frac{${b}r-${a}}{r+1}`)});
}
