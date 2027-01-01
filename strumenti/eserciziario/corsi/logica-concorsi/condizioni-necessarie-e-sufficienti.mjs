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

 const lit=x=>x===x.toUpperCase()?x:T`\neg ${x.toUpperCase()}`
 const opp=x=>x===x.toUpperCase()?x.toLowerCase():x.toUpperCase()
 const imp=(a,b)=>a+T`\Rightarrow `+b
 const freccia=(a,b)=>imp(lit(a),lit(b))
 const coppia=(x,y)=>T`(${x},${y})`

 parte('verso','Dal testo alla freccia|From words to arrows|Del enunciado a la flecha',['condizione-sufficiente','condizione-necessaria','necessaria-e-implicazione','solo-se','tabella-delle-formulazioni','a-meno-che'])
 const frasi=(v,i)=>{
  const [a,b,x,y]=v
  return tri(j=>G(x+'='+testo(a,j),y+'='+testo(b,j),testo(i.replaceAll('#',x).replaceAll('@',y),j)))
 }
 serie(1,T`Riscrivi ciascuna regola con una freccia dalla condizione sufficiente alla sua conseguenza.|Write each rule as an arrow from the sufficient condition to its consequence.|Escribe cada regla con una flecha desde la condición suficiente hasta su consecuencia.`,
 [['firma valida|valid signature|firma válida','invio abilitato|sending enabled|envío habilitado','F','I'],
 ['ricevuta emessa|receipt issued|recibo emitido','pagamento riuscito|payment successful|pago realizado','R','P'],
 ['turno scoperto|unfilled shift|turno sin cubrir','avviso inviato|alert sent|aviso enviado','T','A'],
 ['pratica chiusa|case closed|expediente cerrado','rinuncia accettata|withdrawal accepted|renuncia aceptada','C','R'],
 ['capienza raggiunta|full capacity|aforo completo','lista attiva|waiting list active|lista de espera activa','C','L'],
 ['controllo avviato|check started|revisión iniciada','errore rilevato|error detected|error detectado','V','E']],
 (v,i)=>[frasi(v,i%2?'Per # basta @|@ suffices for #|Para # basta @':'Se # allora @|If # then @|Si # entonces @'),i%2?freccia(v[3],v[2]):freccia(v[2],v[3])])
 serie(2,T`Traduci la regola e indica con due letterali uniti da $\land$ il solo caso che la viola.|Translate the rule and use two literals joined by $\land$ to give the only case that violates it.|Traduce la regla e indica con dos literales unidos por $\land$ el único caso que la incumple.`,
 [['prenotazione attiva|active booking|reserva activa','accesso alla sala|entry to the hall|acceso a la sala','P','S'],
 ['rimborso disposto|refund ordered|reembolso ordenado','spesa verificata|expense verified|gasto verificado','R','V'],
 ['delega firmata|signed authorisation|autorización firmada','ritiro per terzi|third-party pickup|recogida por terceros','D','R'],
 ['iscrizione accolta|enrolment accepted|inscripción aceptada','quota versata|fee paid|cuota pagada','I','Q'],
 ['verbale approvato|minutes approved|acta aprobada','seduta conclusa|session closed|sesión terminada','V','C'],
 ['percorso aperto|route open|ruta abierta','ispezione superata|inspection passed|inspección superada','A','I'],
 ['scansione leggibile|legible scan|copia legible','rilascio del duplicato|duplicate issued|duplicado emitido','L','D']],
 (v,i)=>{
  const [a,c]=i%2?[v[2],v[3]]:[v[3],v[2]]
  return [frasi(v,i%2?'# solo se @|# only if @|# solo si @':'# è necessario per @|# is necessary for @|# es necesario para @'),D(imp(a,c),a+T`\land\neg `+c)]
 },[T`\neg L\Rightarrow\neg D`,T`\neg(D\Rightarrow L)\equiv D\land\neg L`],
 T`Il duplicato richiede una scansione leggibile. Parti dal rilascio e punta verso il requisito. Se manca la scansione, il rilascio è vietato. Una scansione leggibile senza rilascio resta compatibile, perché potrebbero mancare altri requisiti.|Issuing a duplicate requires a legible scan. Start from the issue of the duplicate and point to the requirement. If the scan is missing, issue is forbidden. A legible scan without a duplicate is consistent since other requirements may be missing.|Emitir el duplicado requiere una copia legible. Parte de la emisión y apunta al requisito. Si falta la copia, queda prohibida la emisión. Una copia legible sin duplicado es compatible, ya que pueden faltar otros requisitos.`)
 serie(2,T`Leggi «a meno che» nel senso inclusivo del regolamento. Scrivi l’implicazione che parte dalla mancata eccezione e la disgiunzione equivalente.|Read “unless” in its inclusive sense. Write the implication starting from the absence of the exception and the equivalent disjunction.|Interpreta «salvo que» en sentido inclusivo. Escribe la implicación que parte de la ausencia de la excepción y la disyunción equivalente.`,
 [['turno confermato|shift confirmed|turno confirmado','sostituzione|replacement|sustitución','T','S'],
 ['invio automatico|automatic mailing|envío automático','revoca|cancellation|revocación','I','R'],
 ['gara in sede|on-site contest|prueba presencial','trasferimento|relocation|traslado','G','T'],
 ['scadenza ordinaria|usual deadline|plazo ordinario','proroga|extension|prórroga','S','P'],
 ['tratta attiva|service running|servicio activo','guasto|breakdown|avería','A','G'],
 ['lezione in aula|class in person|clase presencial','avviso speciale|special notice|aviso especial','L','V']],
 v=>[frasi(v,'# salvo @|# unless @|# salvo @'),D(freccia(opp(v[3]),v[2]),v[2]+T`\lor `+v[3])])
 serie(3,T`Ogni riga descrive due regole di un archivio. $P$ indica pagamento, $F$ firma, $I$ invio e $C$ conferma. Traduci ciascuna regola usando una sola freccia, anche doppia se serve.|Each case gives two archive rules. $P$ means payment, $F$ signature, $I$ submission and $C$ confirmation. Translate each rule using a single arrow, double if needed.|Cada caso contiene dos reglas de un archivo. $P$ indica pago, $F$ firma, $I$ envío y $C$ confirmación. Traduce cada regla con una sola flecha, doble si hace falta.`,
 'PIF;FIC;PCI;PFC;IFC;PIC;FCI',([x,y,z],i)=>{
  const a=i%2?'# solo se @|# only if @|# solo si @':'# se @|# if @|# si @'
  const c=i%3?'@ se e solo se ~|@ if and only if ~|@ si y solo si ~':'@ solo se ~|@ only if ~|@ solo si ~'
  const leggi=(t,j)=>testo(t.replaceAll('#',x).replaceAll('@',y).replaceAll('~',z),j)
  return [tri(j=>G(leggi(a,j),leggi(c,j))),D(i%2?imp(x,y):imp(y,x),i%3?y+T`\Leftrightarrow `+z:imp(y,z))]
 },[T`C\Rightarrow F`,T`\neg I\Rightarrow\neg C`],
 T`«Firma se conferma» prende la conferma come punto di partenza. «Conferma solo se invio» rende l’invio necessario. Entrambe le frecce partono quindi da $C$. Con firma e invio presenti ma senza conferma le due regole restano vere.|“Signature if confirmation” starts from confirmation. “Confirmation only if submission” makes submission necessary. Both arrows therefore start at $C$. A signature and a submission without confirmation satisfy both rules.|«Firma si hay confirmación» parte de la confirmación. «Confirmación solo si hay envío» exige el envío. Por tanto, ambas flechas salen de $C$. Con firma y envío, pero sin confirmación, se cumplen las dos reglas.`)


 parte('confronto','Confrontare due condizioni|Comparing two conditions|Comparar dos condiciones',['implicazione-e-inclusione','condizione-necessaria-e-sufficiente','quattro-casi','quando-e-falsa'])
 const tipo=(ab,ba)=>tri(j=>testo(ab?(ba?'necessaria e sufficiente|necessary and sufficient|necesaria y suficiente':'solo sufficiente|sufficient only|solo suficiente'):(ba?'solo necessaria|necessary only|solo necesaria':'né necessaria né sufficiente|neither|ni necesaria ni suficiente'),j))
 serie(1,T`Due elenchi riportano i codici di chi ha seguito il corso $A$ e di chi ha svolto la prova $B$. Stabilisci se essere nel primo elenco è condizione necessaria, sufficiente, entrambe o nessuna per essere nel secondo.|Two lists contain the IDs of those who attended course $A$ and those who sat test $B$. Decide whether being on the first list is necessary, sufficient, both or neither for being on the second.|Dos listas contienen los códigos de quienes siguieron el curso $A$ y de quienes hicieron la prueba $B$. Decide si estar en la primera lista es necesario, suficiente, ambas cosas o ninguna para estar en la segunda.`,
 '135 13458;2457 247;146 146;257 1578;12468 2468;238 23689',s=>{
  const [a,c]=s.split(' ').map(v=>[...v])
  return [G('A='+insieme(a),'B='+insieme(c)),tipo(a.every(v=>c.includes(v)),c.every(v=>a.includes(v)))]
 })
 serie(2,T`Per $n$ intero positivo, $A$ significa «multiplo di $a$» e $B$ «multiplo di $b$». Classifica $A$ rispetto a $B$ come necessaria, sufficiente, entrambe o nessuna.|For a positive integer $n$, $A$ means “a multiple of $a$” and $B$ “a multiple of $b$”. Classify $A$ relative to $B$ as necessary, sufficient, both or neither.|Para $n$ entero positivo, $A$ significa «múltiplo de $a$» y $B$ «múltiplo de $b$». Clasifica $A$ respecto de $B$ como necesaria, suficiente, ambas o ninguna.`,
 '27 9;8 40;14 21;25 25;15 45;56 14;18 12',s=>{
  const [a,c]=numeri(s)
  return [D('a='+a,'b='+c),tipo(a%c===0,c%a===0)]
 },[T`18=1\cdot18=1\cdot12+6`,T`12=1\cdot12<18`,T`A(18)\land\neg B(18),\quad B(12)\land\neg A(12)`],
 T`Controlla i due versi separatamente. Diciotto basta a smentire il primo e dodici smentisce il secondo. Il fatto che trentasei sia un multiplo comune conferma che le due condizioni possono anche verificarsi insieme.|Check the two directions separately. Eighteen refutes the first and twelve refutes the second. The common multiple thirty-six confirms that the two conditions can still hold together.|Comprueba ambos sentidos por separado. Dieciocho refuta el primero y doce el segundo. Que treinta y seis sea un múltiplo común confirma que ambas condiciones pueden cumplirse a la vez.`)
 serie(2,T`Due uffici applicano soglie diverse allo stesso punteggio intero $x$ da 0 a 100. Elenca tutti i punteggi per cui $A\Leftrightarrow B$ è falsa.|Two offices apply cut-offs to the same integer score $x$ from 0 to 100. List all scores for which $A\Leftrightarrow B$ is false.|Dos oficinas aplican umbrales a la misma puntuación entera $x$ de 0 a 100. Enumera las puntuaciones para las que $A\Leftrightarrow B$ es falsa.`,
 '65 68;72 70;59 60;78 83;54 53;86 90',s=>{
  const [a,c]=numeri(s)
  return [D(T`A\colon x>${a}`,T`B\colon x\ge ${c}`),insieme(Array.from({length:101},(_,k)=>k).filter(x=>(x>a)!==(x>=c)))]
 })
 const mcd=(a,c)=>c?mcd(c,a%c):a
 serie(3,T`Un lotto da $n$ pezzi, con $n$ intero positivo, supera il controllo $A$ se e solo se è divisibile sia in gruppi di $p$ che in gruppi di $q$. Supera $B$ se e solo se è divisibile in gruppi di $r$. Trova il minimo lotto valido per $A$ e classifica $A$ rispetto a $B$ come necessaria, sufficiente, entrambe o nessuna.|A batch of $n$ items, with $n$ a positive integer, passes check $A$ exactly when it can be split both into groups of $p$ and into groups of $q$. It passes $B$ exactly when it can be split into groups of $r$. Find the smallest batch passing $A$ and classify $A$ relative to $B$ as necessary, sufficient, both or neither.|Un lote de $n$ piezas, con $n$ entero positivo, supera el control $A$ si y solo si se puede dividir tanto en grupos de $p$ como en grupos de $q$. Supera $B$ si y solo si se puede dividir en grupos de $r$. Halla el lote mínimo que supera $A$ y clasifica $A$ respecto de $B$ como necesaria, suficiente, ambas o ninguna.`,
 '6 8 24;4 10 5;9 12 72;10 15 18;8 14 28;12 15 60;12 18 9',s=>{
  const [p,q,r]=numeri(s),m=p*q/mcd(p,q)
  return [D('p='+p,'q='+q,'r='+r),tipo(m%r===0,r%m===0).map(v=>G('n_{\\min}='+m,v))]
 },[T`12=2^2\cdot 3,\qquad18=2\cdot3^2`,T`2^2\cdot3^2=36=4\cdot9`,T`A\Rightarrow B,\qquad B(9)\land\neg A(9)`],
 T`Per ottenere il minimo comune multiplo usa per ogni fattore primo l’esponente più alto. Ogni multiplo di trentasei passa il controllo da nove pezzi. Il lotto da nove passa solo il secondo controllo e smentisce il verso opposto.|Use the highest power of each prime to get the least common multiple. Every multiple of thirty-six passes the nine-item check. A batch of nine passes only the second check, which disproves the converse.|Usa la potencia más alta de cada primo para hallar el mínimo común múltiplo. Cada múltiplo de treinta y seis supera el control de nueve piezas. Un lote de nueve solo supera el segundo control, lo que refuta el sentido inverso.`)


 parte('contronominali','Contronominale e casi vietati|Contrapositives and forbidden cases|Contraposición y casos prohibidos',['contronominale','quando-e-falsa','modus-tollens'])
 const con=T`\land `,o=T`\lor `
 const coppie=['00','01','10','11']
 const terne=['000','001','010','011','100','101','110','111']
 const rec=(v,n)=>v.toUpperCase().split('').map(x=>n['ABC'.indexOf(x)])
 const vero=(v,n)=>rec(v,n).map((bit,i)=>(bit==='1')===(v[i]===v[i].toUpperCase()))
 serie(1,T`Per ogni regola del portale scrivi la contronominale. $P$ indica pagamento, $D$ domanda inviata, $V$ verifica e $R$ ricevuta.|Write the contrapositive of each portal rule. $P$ means payment, $D$ application sent, $V$ verification and $R$ receipt.|Escribe la contrarrecíproca de cada regla del portal. $P$ indica pago, $D$ solicitud enviada, $V$ comprobación y $R$ recibo.`,
 'PV;dr;VD;Pr;rV;dP',([x,y])=>[freccia(x,y),freccia(opp(y),opp(x))])
 serie(2,T`L’ufficio registra come prioritari tutti i fascicoli fermi da almeno $d$ giorni. I tre fascicoli con attese $a,b,c$ non hanno priorità. Indica i numeri d’ordine dei record incompatibili con la regola, contando da uno.|The office marks every file pending for at least $d$ days as priority. The three files with waiting times $a,b,c$ are not marked as priority. Give the positions of the records that violate the rule, counting from one.|La oficina marca como prioritarios todos los expedientes pendientes desde hace al menos $d$ días. Los tres expedientes con esperas $a,b,c$ no tienen prioridad. Indica las posiciones de los registros incompatibles con la regla, contando desde uno.`,
 '18 18 12 23;25 15 26 19;30 27 30 31;15 16 17 20;40 35 33 39;21 14 13 22;28 25 28 32',s=>{
  const [d,...v]=numeri(s)
  return [D('d='+d,'(a,b,c)='+'('+v.join(',')+')'),insieme([1,2,3].filter(k=>v[k-1]>=d))]
 },[T`t\ge28\Rightarrow P`,T`\neg P\Rightarrow t<28`,T`25<28,\qquad28\ge28,\qquad32\ge28`],
 T`Chiama $P$ la priorità e $t$ l’attesa. Per contronominale ogni fascicolo senza priorità deve avere meno di ventotto giorni di attesa. Il secondo raggiunge già la soglia e il terzo la supera. Solo il primo può restare senza priorità.|Let $P$ denote priority and $t$ the wait. By contraposition each file without priority must have waited fewer than twenty-eight days. The second has already reached the threshold and the third exceeds it. Only the first may lack priority.|Llama $P$ a la prioridad y $t$ a la espera. Por contraposición cada expediente sin prioridad debe llevar menos de veintiocho días de espera. El segundo ya alcanza el umbral y el tercero lo supera. Solo el primero puede quedar sin prioridad.`)
 serie(2,T`Scrivi la contronominale della regola composta lasciando le negazioni solo sulle lettere.|Write the contrapositive of the compound rule with negations only on individual letters.|Escribe la contrarrecíproca de la regla compuesta dejando las negaciones solo en las letras.`,
 'ABC;aCB;Bac;Cab;bac;cBA',([x,y,z],i)=>[
 imp(lit(x)+(i%2?o:con)+lit(y),lit(z)),imp(lit(opp(z)),lit(opp(x))+(i%2?con:o)+lit(opp(y)))])
 serie(3,T`Ogni riga di un registro è un codice $ABC$, con $1$ per vero e $0$ per falso. Elenca in ordine crescente tutti i codici di tre cifre vietati dall’implicazione.|Each register entry is a code $ABC$, with $1$ for true and $0$ for false. List in ascending order all three-digit codes forbidden by the implication.|Cada registro es un código $ABC$, con $1$ para verdadero y $0$ para falso. Enumera en orden creciente todos los códigos de tres cifras prohibidos por la implicación.`,
 'ABC;CaB;bAC;acB;cba;BcA;Acb',v=>{
  const [x,y,z]=v
  return [imp(lit(x)+o+lit(y),lit(z)),insieme(terne.filter(n=>{const [a,c,d]=vero(v,n);return(a||c)&&!d}))]
 },[T`\neg B=0\Rightarrow B=1`,T`A\lor\neg C=1`,T`(A,C)\in\{(0,0),(1,0),(1,1)\}`],
 T`Per violare la regola la conclusione deve essere falsa e almeno una premessa della disgiunzione deve essere vera. Fissa la cifra centrale a uno e inserisci ai lati le coppie trovate. Fra i quattro codici con cifra centrale uno si salva solo $011$.|To violate the rule the conclusion must be false and at least one part of the disjunction must be true. Fix the middle digit at one and insert the pairs on either side. Of the four codes with middle digit one, only $011$ is allowed.|Para incumplir la regla la conclusión debe ser falsa y al menos una parte de la disyunción debe ser verdadera. Fija la cifra central en uno y coloca las parejas a ambos lados. De los cuatro códigos con cifra central uno solo se admite $011$.`)


 parte('deduzioni','Fatti noti e deduzioni lecite|Known facts and valid inferences|Hechos conocidos y deducciones válidas',['modus-ponens','modus-tollens','schema-delle-deduzioni','affermazione-del-conseguente','negazione-dell-antecedente','non-si-puo-stabilire'])
 serie(1,T`$A$ indica domanda accolta e $B$ bonus concesso. Usa la regola e il fatto noto per dedurre il valore dell’altra proposizione. Scrivila con o senza negazione.|$A$ means application accepted and $B$ bonus granted. Use the rule and the known fact to infer the other proposition’s truth value. Write it with or without negation.|$A$ indica solicitud aceptada y $B$ bonificación concedida. Usa la regla y el hecho conocido para deducir el valor de la otra proposición. Escríbela con o sin negación.`,
 'AB;aB;Ba;bA;ba;Ab',([x,y],i)=>[D(freccia(x,y),lit(i%2?opp(y):x)),lit(i%2?opp(x):y)])
 serie(2,T`La regola e il fatto accertato sono entrambi veri. Scrivi tutti i codici $AB$ compatibili, usando $1$ per vero e $0$ per falso. Rispetta l’ordine delle lettere anche se la freccia parte da $B$.|The rule and the observed fact are both true. List all possible codes $AB$, using $1$ for true and $0$ for false. Keep the letters in order even if the arrow starts at $B$.|La regla y el hecho comprobado son verdaderos. Escribe todos los códigos $AB$ compatibles, usando $1$ para verdadero y $0$ para falso. Respeta el orden de las letras aunque la flecha salga de $B$.`,
 'BA;ba;Ab;Ba;ab;aB;AB',(v,i)=>{
  const [x,y]=v,f=i%2?opp(x):y
  return [D(freccia(x,y),lit(f)),insieme(coppie.filter(n=>vero(f,n)[0]))]
 },[T`B=1,\quad A\in\{0,1\}`,T`0\Rightarrow1,\qquad1\Rightarrow1`],
 T`Il conseguente è noto. Il codice $01$ conferma che la regola può essere rispettata anche quando l’antecedente è falso. Il codice $11$ mostra che può essere vero. Non si può quindi risalire dal solo conseguente all’antecedente.|The consequent is known. Code $01$ confirms that the rule can hold even when its antecedent is false. Code $11$ shows it may be true. The consequent alone cannot determine the antecedent.|Se conoce el consecuente. El código $01$ confirma que la regla puede cumplirse incluso cuando el antecedente es falso. El código $11$ muestra que puede ser verdadero. El consecuente por sí solo no determina el antecedente.`)
 const catena=(v,n)=>{const [a,c,d]=vero(v,n);return (!a||c)&&(!c||d)}
 const vincoli=([x,y,z])=>D(freccia(x,y),freccia(y,z))
 serie(2,T`Un codice $ABC$, con $1$ per vero e $0$ per falso, viola almeno una delle due regole. Elenca tutti i codici validi ottenibili cambiando esattamente una cifra.|A code $ABC$, with $1$ for true and $0$ for false, breaks at least one of the two rules. List all valid codes obtainable by changing exactly one digit.|Un código $ABC$, con $1$ para verdadero y $0$ para falso, incumple al menos una de las dos reglas. Enumera todos los códigos válidos que se obtienen cambiando exactamente una cifra.`,
 'ABC 010;ABC 101;BAC 110;CBA 001;AbC 000;aBC 001',s=>{
  const [v,z]=s.split(' ')
  return [G(vincoli(v),'ABC='+z),insieme(terne.filter(n=>catena(v,n)&&[...n].filter((x,j)=>z[j]!==x).length===1))]
 })
 serie(3,T`Un ufficio usa tre segnali, $A$ per pratica aperta, $B$ per blocco e $C$ per controllo. Le due regole e l’ultimo dato sono veri. Trova tutti i codici possibili nell’ordine $ABC$, con $1$ per vero e $0$ per falso.|An office uses three flags, $A$ for an open file, $B$ for a hold and $C$ for a check. Both rules and the last fact are true. Find all possible codes in the order $ABC$, with $1$ for true and $0$ for false.|Una oficina usa tres indicadores, $A$ para expediente abierto, $B$ para bloqueo y $C$ para revisión. Las dos reglas y el último dato son verdaderos. Halla todos los códigos posibles en orden $ABC$, con $1$ para verdadero y $0$ para falso.`,
 'ABCb;aBcB;BCaB;AcbA;Cbac;bACa;ABcA',v=>{
  const [x,y,z,f]=v
  return [G(D(imp(lit(x),lit(y)+o+lit(z)),freccia(y,opp(z))),lit(f)),insieme(terne.filter(n=>{const [a,c,d,e]=vero(v,n);return e&&(!a||c||d)&&(!c||!d)}))]
 },[T`A=1\Rightarrow B\lor\neg C`,T`B=1\Rightarrow C=1`,T`B=0\Rightarrow\neg C,\quad C=0`],
 T`Una pratica aperta richiede blocco oppure assenza di controllo. Se c’è il blocco, la seconda regola impone il controllo. Senza blocco, la prima lo esclude. Si ottengono due casi e in entrambi le ultime due cifre coincidono.|An open file requires either a hold or no check. With a hold, the second rule requires a check. Without a hold, the first rules it out. There are two cases and the final two digits agree in both.|Un expediente abierto exige bloqueo o ausencia de revisión. Con bloqueo, la segunda regla exige revisión. Sin bloqueo, la primera la excluye. Hay dos casos y en ambos coinciden las dos últimas cifras.`)


 parte('catene','Percorsi diretti e catene spezzate|Direct paths and broken chains|Recorridos directos y cadenas rotas',['proprieta-transitiva','catene-all-indietro','catene-spezzate','metodi-rapidi'])
 serie(1,T`Due regole sono scritte in ordine sparso. Ricostruisci l’implicazione fra i due estremi eliminando il termine comune.|Two rules are given out of order. Find the implication between the endpoints by removing the common term.|Dos reglas están desordenadas. Halla la implicación entre los extremos eliminando el término común.`,
 'PQR;Dfe;Ghr;Lmn;RSp;fAp',([x,y,z])=>[D(freccia(y,z),freccia(x,y)),freccia(x,z)])
 serie(2,T`Per una spedizione $P$ indica pagamento, $I$ invio, $T$ tracciamento, $R$ ricevuta. Le regole variano fra servizi. Dall’ultimo fatto risali agli altri tre, nell’ordine della deduzione a ritroso.|For a shipment $P$ means payment, $I$ dispatch, $T$ tracking and $R$ receipt. Rules vary by service. From the last fact infer the other three in the order obtained by reasoning backwards.|En un envío $P$ indica pago, $I$ envío, $T$ seguimiento y $R$ recibo. Las reglas varían según el servicio. A partir del último dato deduce los otros tres en el orden obtenido al razonar hacia atrás.`,
 'PITR;TRPI;IPRT;RPTI;IRTP;TIRP;PRIT',([x,y,z,w])=>[
 G(D(imp(z,w),imp(x,y)),D(imp(y,z),lit(opp(w)))),D(...[z,y,x].map(v=>lit(opp(v))))],
 [T`P\Rightarrow R\Rightarrow I\Rightarrow T`,T`\neg T\Rightarrow\neg I,\quad\neg I\Rightarrow\neg R`,T`\neg R\Rightarrow\neg P`],
 T`Usa la contronominale di ogni anello. Senza tracciamento escludi l’invio, poi la ricevuta e infine il pagamento. Come verifica, ognuno di questi tre fatti, se fosse vero, imporrebbe il tracciamento.|Use the contrapositive at each link. Without tracking, rule out dispatch, then receipt and finally payment. As a check, any of these three facts, if true, would imply tracking.|Usa la contrarrecíproca de cada eslabón. Sin seguimiento descarta el envío, luego el recibo y por último el pago. Como comprobación, cualquiera de esos tres hechos, si fuera verdadero, exigiría seguimiento.`)
 serie(2,T`Completa la catena con una freccia fra i due termini interni, senza cambiarne il segno. La conclusione richiesta è sotto la linea.|Complete the chain with an arrow between the two inner terms, preserving their signs. The required conclusion is below the line.|Completa la cadena con una flecha entre los dos términos interiores, conservando sus signos. La conclusión pedida está bajo la línea.`,
 'AbCD;bcAd;CDaB;DcaB;aBCd;dACb',([x,y,z,w])=>[
 T`\dfrac{${D(freccia(x,y),'?',freccia(z,w))}}{${freccia(x,w)}}`,freccia(y,z)])
 serie(3,T`Le premesse sono sopra la linea e la conclusione proposta è sotto. Smentiscila dando un codice $ABC$ che rispetti entrambe le premesse. Usa $1$ per vero e $0$ per falso.|The premises are above the line and the proposed conclusion below. Refute it with a code $ABC$ satisfying both premises. Use $1$ for true and $0$ for false.|Las premisas están sobre la línea y la conclusión propuesta debajo. Refútala con un código $ABC$ que cumpla ambas premisas. Usa $1$ para verdadero y $0$ para falso.`,
 'ABC;aCB;Bac;Cab;bac;cBA;AbC',([x,y,z],i)=>{
  const p=i%2?D(freccia(y,x),freccia(y,z)):D(freccia(x,y),freccia(z,y))
  const f=[x,i%2?opp(y):y,opp(z)]
  return [T`\dfrac{${p}}{${freccia(x,z)}}`,'ABC='+[...'ABC'].map(k=>Number(f.includes(k))).join('')]
 },[T`\neg(A\Rightarrow C)\equiv A\land\neg C`,T`A=1,\qquad C=0`,T`A\Rightarrow\neg B,\qquad B=0`],
 T`Per smentire la conclusione fissa le due cifre esterne. La prima premessa determina la cifra centrale. La seconda è rispettata perché il suo antecedente è falso. Le frecce convergono sullo stesso termine e non creano una catena.|To refute the conclusion, fix the two outer digits. The first premise sets the middle digit. The second holds because its antecedent is false. The arrows point to a common term and do not form a chain.|Para refutar la conclusión fija las dos cifras exteriores. La primera premisa determina la cifra central. La segunda se cumple porque su antecedente es falso. Las flechas convergen en el mismo término y no forman una cadena.`)


 parte('bandi','Bandi, graduatorie e controlli|Selection rules, rankings and checks|Convocatorias, listas y controles',['requisiti-necessari','requisiti-sufficienti','necessariamente-vera','metodi-rapidi'])
 const intervallo=(a,c)=>Array.from({length:c-a+1},(_,i)=>a+i)
 const posizioni=(a,f)=>insieme(a.flatMap((v,i)=>f(v)?[i+1]:[]))
 serie(1,T`Per l’ammissione occorrono almeno $m$ mesi di servizio. Dei cinque candidati sono noti soltanto i mesi lavorati. Indica per posizione, contando da uno, chi è certamente escluso.|Admission requires at least $m$ months of service. Only the months worked by the five candidates are known. Give the positions of those definitely excluded, counting from one.|Para la admisión se exigen al menos $m$ meses de servicio. Solo se conocen los meses trabajados por cinco aspirantes. Indica las posiciones de quienes quedan excluidos con certeza, contando desde uno.`,
 '12 14 9 12 15 8;24 24 31 16 22 20;18 12 19 21 24 18;36 39 36 42 32 44;30 27 28 24 26 25;15 15 21 16 18 23',s=>{
  const [m,...v]=numeri(s)
  return [G('m='+m,'('+v.join(',')+')'),posizioni(v,k=>k<m)]
 })
 serie(2,T`Per accedere all’orale sono necessari almeno $a$ punti. Da $b$ punti in su l’accesso è garantito. Fra i punteggi interi da 0 a 100 elenca quelli per cui l’esito resta incerto.|Access to the interview requires at least $a$ points. From $b$ points upwards access is guaranteed. List the integer scores from 0 to 100 for which the outcome is uncertain.|Para pasar al examen oral se necesitan al menos $a$ puntos. A partir de $b$ puntos el acceso está garantizado. Enumera las puntuaciones enteras de 0 a 100 para las que el resultado sigue siendo incierto.`,
 '61 65;72 78;58 59;80 80;69 72;75 82;64 68',s=>{
  const [a,c]=numeri(s)
  return [D('a='+a,'b='+c),insieme(intervallo(a,c-1))]
 },[T`O\Rightarrow x\ge64,\qquad x\ge68\Rightarrow O`,T`x<64\Rightarrow\neg O`,T`64\le x<68`],
 T`Indica con $O$ l’accesso. Sotto il primo limite manca il requisito. Dal secondo in poi basta il punteggio. Il valore $64$ soddisfa solo il minimo, mentre $68$ garantisce già l’accesso. Per ogni intero rimasto sono compatibili entrambi gli esiti.|Let $O$ denote access. Below the first limit the requirement fails. From the second limit the score suffices. A score of $64$ only meets the minimum, whereas $68$ already guarantees access. Both outcomes are possible for each remaining integer.|Denota el acceso por $O$. Por debajo del primer límite falta el requisito. Desde el segundo basta la puntuación. El valor $64$ solo alcanza el mínimo, mientras que $68$ ya garantiza el acceso. Para cada entero restante son posibles ambos resultados.`)
 serie(2,T`Ricevono l’invito tutti e soli i candidati con almeno $s$ punti allo scritto e almeno $t$ al colloquio. Per ciascuno la coppia riporta prima lo scritto. Elenca le posizioni degli invitati, contando da uno.|All and only candidates with at least $s$ written points and at least $t$ interview points receive an invitation. Each pair gives the written score first. List the invitees’ positions, counting from one.|Reciben invitación todos y solo los aspirantes con al menos $s$ puntos en el escrito y al menos $t$ en la entrevista. Cada pareja da primero la nota escrita. Enumera las posiciones de los invitados, contando desde uno.`,
 '22 18 24 16 22 18 21 26 25 19;20 22 20 24 26 20 23 25 19 22;24 20 21 22 22 21 24 20 26 18;18 19 19 26 18 20 23 23 25 19;25 23 29 22 24 29 28 20 23 27;21 21 25 19 22 19 24 21 23 28',v=>{
  const [s,t,...x]=numeri(v),p=[0,2,4,6].map(k=>[x[k],x[k+1]])
  return [G(D('s='+s,'t='+t),D(...p.map(v=>coppia(...v)))),posizioni(p,([a,c])=>a>=s&&c>=t)]
 })
 serie(3,T`Tutti gli ammessi figurano nell’elenco $R$ dei candidati in regola. Chi figura in $P$ o in $T$ è ammesso di diritto. Senza altri vincoli, trova il numero minimo e massimo di ammessi e quanti diversi insiemi di ammessi sono possibili. I numeri sono codici personali.|Every successful candidate is on list $R$ of eligible applicants. Anyone on $P$ or $T$ is automatically admitted. With no other restrictions, find the minimum and maximum numbers admitted and how many distinct sets of admitted candidates are possible. Numbers are personal IDs.|Todos los admitidos figuran en la lista $R$ de aspirantes que cumplen los requisitos. Quienes están en $P$ o en $T$ son admitidos automáticamente. Sin más restricciones, halla el mínimo y el máximo de admitidos y cuántos conjuntos distintos de admitidos son posibles. Los números son códigos personales.`,
 '123456 125 23;124589 14 89;1234678 36 367;235679 236 579;1345689 18 58;12345678 12 13;1235679 125 257',s=>{
  const [r,p,t]=s.split(' ').map(v=>[...v])
  const m=new Set([...p,...t]).size
  return [G('R='+insieme(r),D('P='+insieme(p),'T='+insieme(t))),D('n_{\\min}='+m,'n_{\\max}='+r.length,'N='+2**(r.length-m))]
 },[T`P\cup T=\{1,2,5,7\}`,T`P\cup T\subseteq A\subseteq R`,T`R\setminus(P\cup T)=\{3,6,9\}`,T`N=2\cdot2\cdot2=8`],
 T`Nell’insieme $A$ degli ammessi inserisci una sola volta i codici comuni alle due liste automatiche. Restano tre candidati liberi di entrare o restare fuori, indipendentemente. Se entrano tutti si arriva a sette, se restano fuori il totale si ferma a quattro.|In the admitted set $A$ count IDs common to both automatic lists only once. Each of the remaining three candidates can independently be included or left out. Including all three gives seven and leaving them all out gives four.|En el conjunto $A$ de admitidos cuenta una sola vez los códigos comunes a ambas listas automáticas. Los otros tres candidatos pueden entrar o quedar fuera de forma independiente. Si entran todos se llega a siete y si quedan fuera el total es cuatro.`)
}

