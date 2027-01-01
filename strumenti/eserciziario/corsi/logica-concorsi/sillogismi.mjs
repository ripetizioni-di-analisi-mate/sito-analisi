import {coniche} from '../../coniche.mjs'

export default function(b){
 const {parte}=b,{righe:G,dati:D,F,polilinea}=coniche(b),T=String.raw
 const tri=f=>[0,1,2].map(f)
 const testo=(s,j)=>T`\text{${s.split('|')[j]}}`
 const insieme=v=>v.length?T`\{${v.join(',')}\}`:T`\varnothing`
 const numeri=r=>r.split(' ').map(Number)
 function serie(l,t,righe,crea,passi,nota){
  const dati=typeof righe==='string'?righe.split(';'):righe
  if(dati.length!==(nota?7:6))throw Error(t)
  b.gruppo(t)
  dati.forEach((v,i)=>{
   const [q,r]=crea(v,i)
   if(i<6)b.es(l,q,r)
   else b.guida(t,[q,...passi,r],nota)
  })
 }

 const vuoto=T`=\varnothing`,pieno=T`\ne\varnothing`
 const sub=(x,y)=>x+T`\subseteq `+y
 const cap=(x,y)=>x+T`\cap `+y
 const fuori=(x,y)=>x+T`\setminus `+y
 const forma=(k,x,y)=>({A:sub(x,y),E:cap(x,y)+vuoto,I:cap(x,y)+pieno,O:fuori(x,y)+pieno})[k]
 const neg=k=>({A:'O',E:'I',I:'E',O:'A'})[k]
 const fig=(tit,centri,etichette)=>b.schema(F(tit,centri.map(([x,y,r])=>polilinea(t=>[x+r*Math.cos(t),y+r*Math.sin(t)],0,2*Math.PI)).join(';'),etichette))
 const frasi={
 A:'Tutti gli # sono @|All # are @|Todos los # son @',
 E:'Nessun # è @|No # is @|Ningún # es @',
 I:'Alcuni # sono @|Some # are @|Algunos # son @',
 O:'Alcuni # non sono @|Some # are not @|Algunos # no son @',
 a:'Solo chi è @ può essere #|Only members of @ can be #|Solo los @ pueden ser #',
 e:'Non esistono # che siano @|There are no # that are @|No hay # que sean @',
 i:'Esiste un @ che è #|At least one @ belongs to #|Hay un @ que es #',
 o:'Non tutti gli # sono @|Not all # are @|No todos los # son @'
 }
 const frase=([k,x,y])=>tri(j=>testo(frasi[k].replaceAll('#',x).replaceAll('@',y),j))
 const codici=r=>[...r].map(Number)
 const casi=v=>v.split(' ').map(codici)
 const lista=(v,x='A',y='B')=>G(x+'='+insieme(v[0]),y+'='+insieme(v[1]))
 const match=([x,y])=>x.filter(k=>y.includes(k))
 const fuoriLista=([x,y])=>x.filter(k=>!y.includes(k))
 const ind=v=>insieme(v.flatMap((ok,i)=>ok?[i+1]:[]))
 const quad=(p,q)=>[Number(!q),Number(!p),Number(!!p),Number(!!q)]
 const vett=v=>'('+v.join(',')+')'

 parte('linguaggio','Le quattro forme e le loro equivalenze|The four forms and their equivalents|Las cuatro formas y sus equivalencias',['quantificatori','alcuni-in-senso-logico','forma-universale-affermativa','forma-universale-negativa','forma-particolare-affermativa','forma-particolare-negativa','frasi-equivalenti'])
 serie(1,T`Le lettere indicano gruppi di iscritti a corsi diversi. Traduci ciascuna frase usando inclusione, intersezione o differenza di insiemi. «Alcuni» significa almeno uno.|The letters denote groups of people enrolled on different courses. Translate each sentence using set inclusion, intersection or difference. “Some” means at least one.|Las letras indican grupos de inscritos en cursos distintos. Traduce cada frase con inclusión, intersección o diferencia de conjuntos. «Algunos» significa al menos uno.`,
 'AAB;ECD;IEF;OAG;AEO;EIL',v=>[frase(v),forma(...v)])
 serie(2,T`Ogni lettera indica una categoria di pratiche. Riscrivi il vincolo in simboli, facendo attenzione all’ordine delle categorie. Usa $\subseteq$ per l’inclusione.|Each letter denotes a category of files. Express the constraint in symbols, paying attention to the order of the categories. Use $\subseteq$ for inclusion.|Cada letra indica una categoría de expedientes. Escribe la condición en símbolos, cuidando el orden de las categorías. Usa $\subseteq$ para la inclusión.`,
 'aPD;eUR;iAG;oET;aCV;eFM;oIM',v=>[frase(v),forma(v[0].toUpperCase(),v[1],v[2])],
 [T`\neg(I\subseteq M)`,T`\exists x\ (x\in I\land x\notin M)`],
 T`Basta un fascicolo di $I$ fuori da $M$ per smentire l’inclusione. Può anche esserci un altro fascicolo in entrambi i gruppi. Ad esempio con $I=\{1,2\}$ e $M=\{2\}$ il testimone è il numero uno.|One file in $I$ outside $M$ suffices to refute inclusion. Another file may belong to both groups. For instance, with $I=\{1,2\}$ and $M=\{2\}$ file one is the witness.|Basta un expediente de $I$ fuera de $M$ para refutar la inclusión. Otro puede estar en ambos grupos. Por ejemplo, con $I=\{1,2\}$ y $M=\{2\}$ el testigo es el número uno.`)
 serie(2,T`$A$ e $B$ contengono i codici di chi lavora nei due turni. Elenca tutti i testimoni dell’affermazione «Alcuni del primo turno non fanno il secondo». Usa l’insieme vuoto se mancano.|$A$ and $B$ contain the IDs of workers on the two shifts. List all witnesses to “Some on the first shift do not work the second”. Use the empty set if none exist.|$A$ y $B$ contienen los códigos de quienes trabajan en dos turnos. Enumera todos los testigos de «Algunos del primer turno no hacen el segundo». Usa el conjunto vacío si no los hay.`,
 '124 1478;356 12356;1359 2468;23589 56789;45678 347;1679 127',s=>{
  const v=casi(s)
  return [lista(v),insieme(fuoriLista(v))]
 })
 serie(3,T`$S$ sono le segnalazioni e $V$ i casi verificati. Trova tutti i codici che dimostrano «Qualche segnalazione è verificata» e, separatamente, quelli che dimostrano «Qualche segnalazione non è verificata». Indica anche il numero minimo di casi distinti che dimostrano entrambe.|$S$ denotes reports and $V$ verified cases. List the IDs witnessing “Some reports are verified” and separately those witnessing “Some reports are unverified”. Also find the minimum number of distinct cases needed to establish both.|$S$ son los avisos y $V$ los casos verificados. Enumera los códigos que demuestran «Algún aviso está verificado» y por separado los que demuestran «Algún aviso no está verificado». Indica también el número mínimo de casos distintos que demuestran ambas frases.`,
 '136 123;2489 12679;34567 237;12478 46789;2568 28;1459 5679;13479 2378',s=>{
  const v=casi(s)
  return [lista(v,'S','V'),D(insieme(match(v)),insieme(fuoriLista(v)),'n_{\\min}=2')]
 },[T`S\cap V=\{3,7\}`,T`S\setminus V=\{1,4,9\}`,T`(S\cap V)\cap(S\setminus V)=\varnothing`],
 T`Dividi le segnalazioni in base alla verifica. I due gruppi sono disgiunti, quindi un solo caso non può dimostrare entrambe le affermazioni. Ne bastano due, ad esempio tre e quattro. I cinque codici ottenuti ricostruiscono esattamente $S$.|Split reports by verification status. The groups are disjoint, so one case cannot establish both claims. Two suffice, for example three and four. The five IDs found together give exactly $S$.|Separa los avisos según su verificación. Los grupos son disjuntos, así que un caso no puede demostrar ambas frases. Bastan dos, por ejemplo tres y cuatro. Los cinco códigos obtenidos reconstruyen exactamente $S$.`)


 parte('negare','Negare una frase quantificata|Negating a quantified statement|Negar una frase cuantificada',['negazione-quantificatori','alcuni-in-senso-logico','frasi-equivalenti'])
 serie(1,T`Nega la frase senza anteporre «è falso che». Scrivi il risultato con i simboli degli insiemi.|Negate the statement without prefixing “it is false that”. Give your answer in set notation.|Niega la frase sin anteponer «es falso que». Escribe el resultado con símbolos de conjuntos.`,
 'AIP;EMN;IAG;OEU;AOP;ITV',v=>[frase(v),forma(neg(v[0]),v[1],v[2])])
 serie(2,T`Nel registro $n$ è il numero totale di pratiche e $x$ il numero di pratiche urgenti. Nega la condizione indicata elencando tutti i possibili valori interi di $x$ che la smentiscono.|In a register $n$ is the total number of files and $x$ the number of urgent files. Negate the stated condition by listing all possible integer values of $x$ that refute it.|En el registro $n$ es el total de expedientes y $x$ el número de urgentes. Niega la condición indicada enumerando todos los valores enteros posibles de $x$ que la refutan.`,
 '4A;5E;7I;8O;6E;9A;6O',([n,k])=>{
  const cond={A:'x=n',E:'x=0',I:'x>0',O:'x<n'}
  return [D('n='+n,cond[k]),insieme(Array.from({length:+n+1},(_,x)=>x).filter(x=>!quad(x,n-x)['AEIO'.indexOf(k)]))]
 },[T`x\in\{0,1,2,3,4,5,6\}`,T`\neg(x<6)\ \Longleftrightarrow\ x\ge6`,T`x\le6`],
 T`«Almeno una pratica non è urgente» richiede meno di sei pratiche urgenti. La negazione impone almeno sei urgenze, e il totale ne consente esattamente sei. Con cinque urgenze la frase iniziale sarebbe ancora vera.|“Some files are not urgent” requires fewer than six urgent files. Its negation requires at least six and the total allows exactly six. With five urgent files the original statement would still be true.|«Algún expediente no es urgente» exige menos de seis urgentes. La negación exige al menos seis y el total permite exactamente seis. Con cinco urgentes la frase original seguiría siendo verdadera.`)
 serie(2,T`In un archivio le tre lettere denotano classi di documenti. Nega l’inclusione descrivendo con una sola differenza di insiemi la zona che deve contenere almeno un documento.|The three letters denote classes of documents in an archive. Negate the inclusion by using one set difference to describe the region that must contain at least one document.|Las tres letras denotan clases de documentos de un archivo. Niega la inclusión describiendo con una sola diferencia de conjuntos la región que debe contener al menos un documento.`,
 'SPR;ACD;MNL;RVT;UVS;FIG',([x,y,z],i)=>{
  const t='('+y+(i%2?T`\cup `:T`\cap `)+z+')'
  return [sub(x,t),fuori(x,t)+pieno]
 })
 serie(3,T`Ogni riga del registro è un candidato. Le colonne $S,O$ contengono $1$ per prova scritta o orale superata e $0$ per prova non superata. Elenca le righe che smentiscono la frase indicata, contando da uno.|Each row represents one candidate. Columns $S,O$ contain $1$ for a pass on the written or oral test respectively and $0$ for a fail. List the rows that refute the given statement, counting from one.|Cada fila corresponde a un aspirante. Las columnas $S,O$ contienen $1$ para prueba escrita u oral superada, respectivamente, y $0$ para suspenso. Enumera las filas que refutan la frase indicada, contando desde uno.`,
 '11 01 10 11;01 11 00 10;10 10 01 11;00 10 01 00;11 11 11 01;11 01 10 01;11 10 00 01',(s,i)=>{
  const v=s.split(' '),t=i%2?'Tutti superano almeno una|All pass at least one test|Todos superan al menos una':'Tutti superano entrambe|All pass both tests|Todos superan ambas pruebas'
  const tab=T`\begin{array}{cc}S&O\\${v.map(p=>p[0]+'&'+p[1]).join(T`\\`)}\end{array}`
  return [tri(j=>G(testo(t,j),tab)),ind(v.map(q=>i%2?q==='00':q!=='11'))]
 },[T`\neg(S\land O)\equiv\neg S\lor\neg O`,T`(1,0),\quad(0,0),\quad(0,1)`],
 T`Per negare «tutti» cerca almeno un candidato che non abbia superato entrambe le prove. Basta anche una sola insufficienza. Solo la prima riga registra due esiti positivi e le altre tre contengono almeno uno zero.|To negate “all”, find a candidate who did not pass both tests. Even one failed test suffices. Only the first row records two passes and each of the other three contains at least one zero.|Para negar «todos» busca algún aspirante que no haya aprobado ambas pruebas. Basta incluso un solo suspenso. Solo la primera fila contiene dos aprobados y las otras tres tienen al menos un cero.`)


 parte('quadrato','Quadrato logico e soggetto vuoto|Square of opposition and empty subjects|Cuadrado lógico y sujeto vacío',['quadrato-logico','vero-e-falso-nel-quadrato','categorie-non-vuote'])
 const nomi=T`Con $A,E,I,O$ indica nell’ordine «tutti», «nessuno», «alcuni», «alcuni non». |Use $A,E,I,O$ for “all”, “none”, “some”, “some not”, in that order. |Usa $A,E,I,O$ para «todos», «ninguno», «algunos», «algunos no», en ese orden. `.split('|')
 const pre=t=>nomi.map((v,i)=>v+t.split('|')[i])
 const stati=[quad(1,0),quad(0,1),quad(1,1)]
 const id=k=>'AEIO'.indexOf(k)
 serie(1,pre(T`Di $n$ iscritti $p$ sono presenti. Per le quattro frasi sulla presenza scrivi la quadrupla di verità con $1$ per vero e $0$ per falso.|Of $n$ registered people, $p$ are present. Give the truth values of the four attendance statements as a tuple, using $1$ for true and $0$ for false.|De $n$ inscritos hay $p$ presentes. Da la cuádrupla de valores de las cuatro frases sobre asistencia, con $1$ para verdadero y $0$ para falso.`),
 '18 18;27 0;11 9;32 32;16 3;45 0',s=>{
  const [n,p]=numeri(s)
  return [D('n='+n,'p='+p),vett(quad(p,n-p))]
 })
 serie(2,pre(T`La categoria soggetto non è vuota. Completa la quadrupla nell’ordine indicato usando $1$ per vero, $0$ per falso e $?$ per i valori indeterminati.|The subject category is nonempty. Complete the tuple in the given order, using $1$ for true, $0$ for false and $?$ for undetermined values.|La categoría sujeto no está vacía. Completa la cuádrupla en el orden indicado con $1$ para verdadero, $0$ para falso y $?$ para valores indeterminados.`),
 'A1;E0;I0;O1;A0;O0;I1',([k,t])=>{
  const poss=stati.filter(v=>v[id(k)]===+t)
  return [k+'='+t,vett(poss[0].map((x,i)=>poss.every(p=>p[i]===x)?x:'?'))]
 },[T`I=1\Rightarrow E=0`,T`(1,0,1,0),\qquad (0,0,1,1)`],
 T`«Alcuni» esclude «nessuno». Il testimone può essere l’unico elemento della categoria o può avere un compagno privo della proprietà. Le due quadruple mostrano perché la prima e l’ultima voce restano indeterminate.|“Some” rules out “none”. The witness may be the only member of the category or another member may lack the property. The two tuples show why the first and last entries remain undetermined.|«Algunos» descarta «ninguno». El testigo puede ser el único miembro de la categoría o puede existir otro sin la propiedad. Las dos cuádruplas muestran por qué la primera y la última casilla quedan indeterminadas.`)
 serie(2,pre(T`Il soggetto non è vuoto. Per le due forme date elenca i codici di verità possibili rispettando l’ordine. Usa $1$ per vero e $0$ per falso.|The subject is nonempty. List the possible two-digit truth codes in the order shown. Use $1$ for true and $0$ for false.|El sujeto no está vacío. Enumera los códigos de verdad posibles para las dos formas en el orden indicado. Usa $1$ para verdadero y $0$ para falso.`),
 'AE;IO;AO;EI;AI;EO',([x,y])=>[vett([x,y]),insieme([...new Set(stati.map(v=>''+v[id(x)]+v[id(y)]))].sort())])
 serie(3,pre(T`La categoria soggetto può essere vuota. Fra le schede date in ordine $(A,E,I,O)$ individua tutte e sole quelle che implicano che sia vuota. Scrivi gli indici a partire da uno. $1$ indica vero e $0$ falso.|The subject may be empty. Among the records in order $(A,E,I,O)$, identify all and only those forcing it to be empty. Write their indices starting at one. $1$ is true and $0$ false.|La categoría sujeto puede estar vacía. Entre las fichas en orden $(A,E,I,O)$ identifica todas y solo las que obligan a que esté vacía. Escribe los índices desde uno. $1$ indica verdadero y $0$ falso.`),
 '0312;2130;3123;0210;3011;0323;1320',s=>{
  const v=codici(s).map(i=>[...stati,quad(0,0)][i])
  return [G(D(vett(v[0]),vett(v[1])),D(vett(v[2]),vett(v[3]))),ind(v.map(q=>!q[2]&&!q[3]))]
 },[T`I=0,\ O=0`,T`S\cap P=\varnothing,\quad S\setminus P=\varnothing`,T`S=(S\cap P)\cup(S\setminus P)=\varnothing`],
 T`La seconda scheda esclude sia gli elementi con la proprietà sia quelli senza. Perciò il soggetto $S$ è vuoto e le due frasi universali valgono entrambe. In ogni altra scheda almeno una frase particolare impone un elemento.|The second record excludes both members with the property and members without it. Thus the subject $S$ is empty and both universal statements hold. In every other record at least one particular statement requires a member.|La segunda ficha excluye tanto los miembros con la propiedad como los que carecen de ella. Por eso el sujeto $S$ está vacío y ambas universales son verdaderas. En las otras fichas al menos una particular exige un miembro.`)


 parte('conseguenze','Termine medio e singoli individui|Middle term and individuals|Término medio e individuos',['sillogismo','sillogismo-valido','schemi-validi','sillogismi-con-un-individuo'])
 serie(1,T`Le lettere indicano qualifiche professionali. Individua il termine medio e formula la conclusione universale che lega direttamente le altre due qualifiche.|Letters stand for professional qualifications. Identify the middle term and derive the universal conclusion linking the other two qualifications directly.|Las letras indican cualificaciones profesionales. Identifica el término medio y formula la conclusión universal que relaciona directamente las otras dos cualificaciones.`,
 'PQR;SAT;VIM;RFG;LPE;OTV',([x,y,z],i)=>{
  const k=i%2?'E':'A'
  return [G(sub(x,y),forma(k,y,z)),D(y,forma(k,x,z))]
 })
 fig('Gruppo A dentro B, C separato da B|Group A inside B, C separate from B|Grupo A dentro de B, C separado de B',[[-2,0,3],[-2.65,0,1.4],[4,0,2.1]],'-2.65,0,A;0,0,B;4,0,C')
 serie(2,T`Valgono $A\subseteq B$ e $B\cap C=\varnothing$. La lettera sotto ogni matricola indica un gruppo cui appartiene di sicuro. Elenca in ordine crescente prima le matricole certamente fuori da $C$, poi quelle certamente fuori da $A$.|Assume $A\subseteq B$ and $B\cap C=\varnothing$. The letter under each ID names a group to which that person definitely belongs. List in ascending order first the IDs definitely outside $C$ and then those definitely outside $A$.|Se cumplen $A\subseteq B$ y $B\cap C=\varnothing$. La letra bajo cada código indica un grupo al que esa persona pertenece con certeza. Enumera en orden creciente primero los códigos que seguro están fuera de $C$ y luego los que seguro están fuera de $A$.`,
 '11 ABACC;21 BACCA;31 CCBBA;41 AABBB;51 ACABC;61 BBCCA;71 ABCBC',s=>{
  const [inizio,g]=s.split(' '),v=[...g].map((x,i)=>+inizio+i)
  const tab=T`\begin{array}{ccccc}${v.join('&')}\\${[...g].join('&')}\end{array}`
  return [tab,D(insieme(v.filter((x,i)=>g[i]!=='C')),insieme(v.filter((x,i)=>g[i]==='C')))]
 },[T`71\in A\Rightarrow71\in B`,T`71,72,74\in B\Rightarrow71,72,74\notin C`,T`73,75\in C\Rightarrow73,75\notin B`],
 T`Ogni membro di $A$ sta in $B$, quindi è fuori da $C$. Chi si trova nel gruppo separato è esterno anche al cerchio piccolo. Per le matricole 72 e 74 il solo dato $B$ lascia aperta l’appartenenza al cerchio piccolo.|Every member of $A$ belongs to $B$ and is therefore outside $C$. Members of the separate group are outside the small circle as well. For IDs 72 and 74 the label $B$ alone leaves membership of the small circle open.|Todo miembro de $A$ pertenece a $B$, luego está fuera de $C$. Quien está en el grupo separado también queda fuera del círculo pequeño. Para los códigos 72 y 74 el dato $B$ por sí solo no decide si pertenecen al círculo pequeño.`)
 serie(2,T`La prima premessa garantisce l’esistenza di un dipendente con due qualifiche. Elimina la qualifica comune alle premesse e scrivi la conclusione particolare sulle altre due.|The first premise guarantees an employee with two qualifications. Eliminate the qualification common to the premises and write the particular conclusion about the other two.|La primera premisa garantiza que existe un empleado con dos cualificaciones. Elimina la común a las premisas y escribe la conclusión particular sobre las otras dos.`,
 'BDS;CFT;HEM;QTP;LVR;MAF',([x,y,z],i)=>{
  const k=i%2?'E':'A'
  return [G(forma('I',x,y),forma(k,y,z)),forma(k==='A'?'I':'O',x,z)]
 })
 fig('Il punto x è esterno a P. La posizione rispetto a S è da dedurre|Point x is outside P. Infer its position relative to S|El punto x está fuera de P. Deduce su posición respecto de S',[[0,0,3],[-0.8,0,1.45]],'-0.8,0,S;1.8,0,P;4,0,x')
 serie(3,T`Ogni pratica del gruppo $S$ appartiene a $P$. La pratica $x$ è fuori da $P$. Sulla prima riga trovi il suo codice e sulla seconda le altre categorie cui appartiene. Per ciascuna scrivi la conclusione particolare rispetto a $S$, mantenendo l’ordine.|Every file in group $S$ belongs to $P$. File $x$ is outside $P$. The first line gives its ID and the second specifies other categories it belongs to. For each, write the particular conclusion relative to $S$, in the order shown.|Todo expediente del grupo $S$ pertenece a $P$. El expediente $x$ está fuera de $P$. La primera línea da su código y la segunda las otras categorías a las que pertenece. Para cada una escribe en orden la conclusión particular respecto de $S$.`,
 '218 AB;307 MT;419 DR;528 TG;613 VE;724 LQ;835 AC',s=>{
  const [n,[x,y]]=s.split(' ')
  return [G('x='+n,T`x\in `+cap(x,y)),G(forma('O',x,'S'),forma('O',y,'S'))]
 },[T`835\notin P,\qquad S\subseteq P`,T`835\notin S`,T`835\in (A\cap C)\setminus S`],
 T`Se il fascicolo appartenesse a $S$ sarebbe anche in $P$. La stessa pratica appartiene sia ad $A$ sia a $C$ e testimonia entrambe le conclusioni. Non serve ipotizzare un secondo fascicolo e gli altri potrebbero anche essere in $S$.|If the file belonged to $S$ it would belong to $P$. The same file belongs to both $A$ and $C$ and witnesses both conclusions. No second file is needed and other files might still be in $S$.|Si el expediente perteneciera a $S$ también estaría en $P$. El mismo expediente pertenece a $A$ y a $C$ y demuestra ambas conclusiones. No hace falta suponer otro expediente y los demás podrían pertenecer a $S$.`)


 parte('diagrammi','Zone vuote, testimoni e controesempi|Empty regions, witnesses and counterexamples|Regiones vacías, testigos y contraejemplos',['diagramma-delle-premesse','controesempio','schemi-non-validi','sillogismo-valido'])
 const mappa=()=>fig('Le sette zone interne ai tre cerchi|The seven regions inside the circles|Las siete regiones interiores de los círculos',[[-2.2,0,3.3],[2.2,0,3.3],[0,3.8,3.3]],'-4,1,A;4,1,B;0,5.9,C;-3,-0.6,1;3,-0.6,2;0,4.4,3;0,-0.8,4;-1.9,2,5;1.9,2,6;0,1.4,7')
 const zone=['A','B','C','AB','AC','BC','ABC']
 const dentro=(k,x,y,v)=>v.includes(x)&&(v.includes(y)===(k==='I'||k==='E'))
 mappa()
 serie(1,T`I numeri indicano zone, senza garantire che siano occupate. Indica quali zone devono restare vuote perché valga la premessa.|The numbers identify regions without assuming they are occupied. Which regions must be empty for the premise to hold?|Los números identifican regiones sin suponer que estén ocupadas. Indica qué regiones deben quedar vacías para que se cumpla la premisa.`,
 'AAB;EBC;ACA;EAC;ABC;EAB',v=>[forma(...v),ind(zone.map(p=>dentro(...v,p)))])
 mappa()
 serie(2,T`La prima riga dà un vincolo universale. Elenca tutti i numeri delle zone in cui può cadere il testimone della seconda riga.|The first line gives a universal constraint. List all region numbers where the witness for the second line can lie.|La primera línea da una condición universal. Enumera los números de todas las regiones en las que puede estar el testigo de la segunda línea.`,
 'AAB IAC;EAC IBC;ACB OAB;EAB OCA;ABC IAC;ABA OCA;EBC IAB',s=>{
  const [u,v]=s.split(' ')
  return [G(forma(...u),forma(...v)),ind(zone.map(p=>!dentro(...u,p)&&dentro(...v,p)))]
 },[T`B\cap C\colon\{6,7\}`,T`A\cap B\colon\{4,7\}`,T`\{4,7\}\setminus\{6,7\}=\{4\}`],
 T`La prima premessa svuota tutte le zone comuni a $B$ e $C$, compresa quella centrale. Il testimone deve stare sia in $A$ che in $B$. Rimane il settore quattro, che soddisfa il vincolo perché è esterno a $C$.|The first premise empties all regions shared by $B$ and $C$, including the centre. The witness belongs to both $A$ and $B$. Region four remains and it satisfies the constraint because it is outside $C$.|La primera premisa vacía todas las regiones comunes a $B$ y $C$, incluida la central. El testigo pertenece a $A$ y a $B$. Queda la región cuatro, que cumple la condición porque está fuera de $C$.`)
 mappa()
 serie(2,T`Sopra la linea trovi due inclusioni, sotto la conclusione proposta. Ammettendo categorie vuote trova la zona dove collocare un solo individuo per avere entrambe le premesse vere e la conclusione falsa.|Above the line are two inclusions and below it a proposed conclusion. Allowing empty categories, find the region where a single individual makes both premises true and the conclusion false.|Encima de la línea hay dos inclusiones y debajo la conclusión propuesta. Admitiendo categorías vacías, halla la región donde un solo individuo hace verdaderas ambas premisas y falsa la conclusión.`,
 'ABC;ACB;BAC;BCA;CAB;CBA',([x,y,z])=>[
 T`\dfrac{${D(sub(x,y),sub(z,y))}}{${sub(x,z)}}`,String(zone.findIndex(v=>v.includes(x)&&v.includes(y)&&!v.includes(z))+1)])
 mappa()
 serie(3,T`Ogni riga sopra la linea richiede un testimone. I due possono essere diversi. Trova la coppia di zone, nell’ordine delle premesse, dove collocare i due soli individui perché la conclusione sotto la linea sia falsa.|Each line above the bar requires a witness. They may be different. Find the pair of regions, in premise order, where the only two individuals must be placed to make the conclusion below the bar false.|Cada línea encima de la barra exige un testigo. Pueden ser distintos. Halla la pareja de regiones, en el orden de las premisas, donde hay que colocar a los dos únicos individuos para que la conclusión inferior sea falsa.`,
 'ABC;ACB;BAC;BCA;CAB;CBA;ACB',([x,y,z],i)=>{
  const k=i===6?'O':'I'
  const r1=zone.findIndex(v=>dentro(k,x,y,v)&&!dentro('I',x,z,v))+1
  const r2=zone.findIndex(v=>dentro('I',y,z,v)&&!dentro('I',x,z,v))+1
  return [T`\dfrac{${G(forma(k,x,y),forma('I',y,z))}}{${forma('I',x,z)}}`,vett([r1,r2])]
 },[T`A\cap B=\varnothing`,T`A\setminus C\colon\{1,4\},\qquad C\cap B\colon\{6,7\}`,T`A\cap B\colon\{4,7\}`],
 T`Per negare la conclusione devono restare vuote le zone quattro e sette. Il primo individuo sta in $A$ ma fuori da $C$, quindi resta la zona uno. Il secondo sta in $C$ e $B$, quindi resta la sei. Nessuno dei due occupa la zona vietata.|To negate the conclusion regions four and seven must be empty. The first individual is in $A$ but outside $C$, leaving region one. The second belongs to $C$ and $B$, leaving region six. Neither occupies a forbidden region.|Para negar la conclusión las regiones cuatro y siete deben quedar vacías. El primer individuo pertenece a $A$ pero no a $C$, por lo que queda la región uno. El segundo pertenece a $C$ y $B$, así que queda la seis. Ninguno ocupa una región prohibida.`)


 parte('registri','Verificare una deduzione con i registri|Checking an inference against records|Verificar una deducción con registros',['sillogismi-con-un-individuo','categorie-non-vuote','schemi-validi','controesempio','metodi-rapidi'])
 serie(1,T`Tutti gli addetti alla sicurezza sono formati. L’elenco $F$ contiene tutti e soli i codici delle persone formate. Fra gli incaricati proposti $L$ chi va escluso con certezza? Scrivi i codici.|All security staff have received training. List $F$ contains the IDs of all and only those trained. Which proposed staff members in $L$ must be ruled out? Give their IDs.|Todo el personal de seguridad ha recibido formación. La lista $F$ contiene los códigos de todas y solo las personas formadas. Entre las personas propuestas en $L$, ¿a quién se debe excluir con certeza? Escribe los códigos.`,
 '13567 237;23689 368;1249 3457;267 1578;13578 24569;134679 23589',s=>{
  const [f,l]=casi(s)
  return [lista([f,l],'F','L'),insieme(l.filter(k=>!f.includes(k)))]
 })
 serie(2,T`Una squadra di $n$ addetti è interamente abilitata. Nell’ufficio ci sono in tutto $m$ abilitati. Tutti gli abilitati hanno una tessera, posseduta in totale da $t$ persone. Quanti titolari sono fuori dalla squadra? Quanti di questi sono comunque abilitati?|A team of $n$ staff members is fully qualified. The office has $m$ qualified staff in total. All qualified staff hold a card, and $t$ people hold cards in total. How many cardholders are outside the team? How many of those are qualified?|Un equipo de $n$ empleados está totalmente habilitado. En la oficina hay $m$ habilitados en total. Todos los habilitados tienen tarjeta y $t$ personas tienen tarjeta en total. ¿Cuántos titulares están fuera del equipo? ¿Cuántos de ellos están habilitados?`,
 '8 14 24;13 13 27;15 22 22;21 34 48;12 26 37;18 18 18;14 23 32',s=>{
  const [n,m,t]=numeri(s)
  return [D('n='+n,'m='+m,'t='+t),vett([t-n,m-n])]
 },[T`S\subseteq H\subseteq T`,T`32-14=18,\qquad 23-14=9`,T`32-23=9,\qquad9+9=18`],
 T`Disegna la squadra dentro gli abilitati e questi dentro i titolari. Sottrai la squadra dai due gruppi più grandi. Dei diciotto titolari esterni alla squadra nove sono abilitati e gli altri nove non lo sono.|Draw the team inside the qualified group and that group inside the cardholders. Subtract the team from the two larger groups. Of the eighteen cardholders outside the team nine are qualified and the other nine are not.|Dibuja el equipo dentro del grupo de habilitados y este dentro de los titulares. Resta el equipo de los dos grupos mayores. De los dieciocho titulares ajenos al equipo, nueve están habilitados y los otros nueve no.`)
 serie(2,T`$A$ sono gli assegnatari, $B$ gli abilitati e $C$ i sospesi. La regola richiede che tutti gli assegnatari siano abilitati e che nessun abilitato sia sospeso. Nei tre elenchi completi individua i codici che violano la prima clausola e poi quelli che violano la seconda.|$A$ denotes assignees, $B$ qualified staff and $C$ suspended staff. All assignees must be qualified and no qualified staff member may be suspended. From the three complete lists find the IDs violating the first clause and then those violating the second.|$A$ son los adjudicatarios, $B$ los habilitados y $C$ los suspendidos. Todo adjudicatario debe estar habilitado y ningún habilitado puede estar suspendido. En las tres listas completas identifica los códigos que incumplen la primera cláusula y luego los que incumplen la segunda.`,
 '124 1236 679;258 245 369;139 12359 789;234 2345 679;137 246 467;238 3456 1478',s=>{
  const [a,c,d]=casi(s)
  return [G('A='+insieme(a),'B='+insieme(c),'C='+insieme(d)),D(insieme(fuoriLista([a,c])),insieme(match([c,d])))]
 })
 serie(3,T`Tutti gli $n$ addetti alla sala fanno parte dei $m$ volontari. Esattamente $k$ volontari parlano spagnolo. Senza ulteriori informazioni trova minimo e massimo numero di addetti alla sala che parlano spagnolo. Stabilisci così se «almeno uno» è garantito, scrivendo $1$ per sì e $0$ per no.|All $n$ hall attendants are among the $m$ volunteers. Exactly $k$ volunteers speak Spanish. With no further information find the minimum and maximum numbers of Spanish-speaking hall attendants. Decide if “at least one” is guaranteed, using $1$ for yes and $0$ for no.|Los $n$ asistentes de sala forman parte de los $m$ voluntarios. Exactamente $k$ voluntarios hablan español. Sin más datos halla el mínimo y el máximo de asistentes de sala que hablan español. Decide si se garantiza «al menos uno», con $1$ para sí y $0$ para no.`,
 '8 19 9;13 21 15;18 34 16;24 39 21;17 42 18;16 20 20;12 23 14',s=>{
  const [n,m,k]=numeri(s),a=Math.max(0,k-(m-n))
  return [D('n='+n,'m='+m,'k='+k),vett([a,Math.min(n,k),Number(a>0)])]
 },[T`23-12=11`,T`14-11=3,\qquad \min(12,14)=12`,T`3>0`],
 T`Fuori dalla sala ci sono solo undici posti. Anche assegnandoli tutti a chi parla spagnolo, ne restano almeno tre in sala. All’altro estremo puoi mettere dodici persone che parlano spagnolo in sala e due fuori. Entrambi i limiti sono realizzabili.|There are only eleven places outside the hall. Even if all go to Spanish speakers, at least three Spanish speakers remain inside. At the other extreme you can put twelve Spanish speakers inside and two outside. Both bounds are attainable.|Fuera de la sala solo hay once plazas. Aunque todas se asignen a quienes hablan español, al menos tres quedan dentro. En el otro extremo se pueden colocar doce hispanohablantes dentro y dos fuera. Ambos límites son posibles.`)
}

