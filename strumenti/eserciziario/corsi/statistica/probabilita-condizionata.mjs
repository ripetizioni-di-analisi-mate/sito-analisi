export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const d=(nome,serie)=>[nome,serie.split(' ').map(Number)]
 const num=x=>String(Number(x.toPrecision(14))).replace('.','{,}')
 const join=(p,t)=>t.split('|').map((v,j)=>p.split('|')[j]+' '+v).join('|')
 function risultato(k,x){
   if(!Number.isFinite(x))throw Error(k)
   const r=Math.sign(x)*Math.round(Math.abs(x)*1e6+1e-8)/1e6
   if(x!==0&&r===0)throw Error('Zero apparente '+k)
   return k+(Math.abs(x-r)<1e-12?'=':T`\simeq `)+num(r)
 }
 // Sei tracce, più un esempio autonomo quando sono specificati i passaggi.
 function s(l,t,cols,k,f,formula,legge,nota){
   gruppo(t)
   for(let j=0;j<(nota?7:6);j++){
     const x=cols.map(([u,r])=>r[j])
     const righe=[]
     for(let i=0;i<cols.length;i+=3)righe.push(cols.slice(i,i+3).map(([u,r])=>u+'='+num(r[j])).join(T`,\quad `))
     const traccia=righe.length===1?righe[0]:T`\begin{gathered}${righe.join(T`\\`)}\end{gathered}`
     const calc=v=>k+'='+formula.replace(/@(\d)/g,(_,n)=>v[n-1])
     const nomi=cols.map(([u])=>u)
     const dati=x.map(v=>v<0?'('+num(v)+')':num(v))
     const r=risultato(k,f(...x))
     if(j<6)es(l,traccia,T`\begin{gathered}${calc(nomi)}\\${r}\end{gathered}`)
     else guida(t,[...righe,...[legge].flat(),calc(nomi),calc(dati),r],nota)
   }
 }

 const m=d('m','32 45 52 38 60 56 48'),n=d('n','27 34 48 52 30 39 36')
 const h=d('h','12 19 21 24 16 22 18'),N=d('N','100 115 148 126 128 115 120')
 const p=d('p','.3 .25 .45 .35 .6 .4 .5'), q=d('q','.48 .56 .36 .4 .25 .5 .3')
 const u=d('u','.82 .75 .9 .84 .78 .8 .85'), v=d('v','.16 .23 .15 .2 .18 .27 .1')
 const w=d('w','.55 .63 .49 .66 .58 .62 .7')
 const ab=t=>join(T`Per due eventi $A,B$ si indicano con $p,q$ le rispettive probabilità.|For two events $A,B$ let $p,q$ denote their respective probabilities.|Para dos sucesos $A,B$ se indican con $p,q$ sus respectivas probabilidades.`,t)
 parte('gruppi','Scelta del gruppo di riferimento|Choosing the reference group|Elección del grupo de referencia',['condizionata','complementi'])
 const corsi=t=>join(T`Si sceglie un iscritto a caso con probabilità uniforme. Al laboratorio $A$ partecipano $m$ iscritti, al laboratorio $B$ ne partecipano $n$ e a entrambi $h$.|Choose a student uniformly at random. Workshop $A$ has $m$ attendees, workshop $B$ has $n$ and $h$ attend both.|Se elige un estudiante uniformemente al azar. Al taller $A$ asisten $m$ estudiantes, al taller $B$ asisten $n$ y a ambos $h$.`,t)
 s(1,corsi(T`Fra i partecipanti ad $A$, qual è la probabilità di frequentare solo quel laboratorio?|Among attendees of $A$, what is the probability of attending only that workshop?|Entre los asistentes a $A$, ¿cuál es la probabilidad de asistir solo a ese taller?`),
 [m,n,h],T`P(B^c\mid A)`,(m,n,h)=>(m-h)/m,T`\frac{@1-@3}{@1}`,
 T`\#(A\cap B^c)=m-h,\quad \# A=m`,
 T`Si considerano solo i $48$ partecipanti al primo laboratorio. Di questi $18$ frequentano anche il secondo, quindi ne restano $30$. Le due quote sommano uno.|Restrict attention to the $48$ attendees of the first workshop. Of these $18$ also attend the second, leaving $30$. The two proportions sum to one.|Se consideran solo los $48$ asistentes al primer taller. De ellos $18$ asisten también al segundo y quedan $30$. Ambas proporciones suman uno.`)
 s(2,corsi(T`Sapendo che partecipa ad almeno uno, con quale probabilità partecipa a entrambi?|Given attendance at one or more workshops, what is the probability of attending both?|Si asiste al menos a uno, ¿cuál es la probabilidad de asistir a ambos?`),
 [m,n,d('h','13 15 26 19 18 27')],T`P(A\cap B\mid A\cup B)`,(m,n,h)=>h/(m+n-h),T`\frac{@3}{@1+@2-@3}`)
 s(3,corsi(T`Tra gli $N$ iscritti, sapendo che quello scelto non frequenta $B$, con quale probabilità non frequenta nessuno dei due?|Of the $N$ students, given that the one chosen does not attend $B$, what is the probability of attending neither?|De los $N$ estudiantes, si el elegido no asiste a $B$, ¿cuál es la probabilidad de no asistir a ninguno?`),
 [N,m,n,h],T`P(A^c\mid B^c)`,(N,m,n,h)=>(N-m-n+h)/(N-n),T`\frac{@1-@2-@3+@4}{@1-@3}`,
 T`\#(A\cup B)=m+n-h,\quad \#B^c=N-n`,
 T`La doppia iscrizione si conta una volta sola. Restano $54$ studenti senza laboratorio su $84$ assenti dal secondo. Aggiungendo i $30$ che frequentano solo il primo si ritrova il denominatore.|Count dual attendees once. There are $54$ students in neither workshop among the $84$ absent from the second. Adding the $30$ attending only the first recovers the denominator.|La doble asistencia se cuenta una sola vez. Quedan $54$ estudiantes sin taller entre los $84$ que no asisten al segundo. Al sumar los $30$ que solo asisten al primero se recupera el denominador.`)

 parte('vincoli','Complementari e limiti ammissibili|Complements and feasible bounds|Complementarios y límites admisibles',['complementi','condizionata'])
 s(1,ab(T`Data anche $r=P(A\cap B)$, calcolare la probabilità che si verifichi $A$ sapendo che $B$ non si verifica.|Given also $r=P(A\cap B)$, find the probability of $A$ given that $B$ does not occur.|Dado además $r=P(A\cap B)$, hallar la probabilidad de $A$ si no ocurre $B$.`),
 [p,q,d('r','.2 .18 .1 .24 .14 .27')],T`P(A\mid B^c)`,(p,q,r)=>(p-r)/(1-q),T`\frac{@1-@3}{1-@2}`)
 s(2,ab(T`Qual è il massimo possibile di $P(A\mid B)$?|What is the largest possible value of $P(A\mid B)$?|¿Cuál es el máximo posible de $P(A\mid B)$?`),
 [p,q],T`\max P(A\mid B)`,(p,q)=>Math.min(p,q)/q,T`\frac{\min(@1,\,@2)}{@2}`,
 T`P(A\cap B)\le\min(p,q),\qquad P(A\mid B)=\frac{P(A\cap B)}{q}`,
 T`L’intersezione è contenuta in entrambi gli eventi. Si raggiunge il limite includendo l’evento meno probabile nell’altro. Qui $q<p$, quindi scegliendo $B\subseteq A$ la condizione rende certo il primo evento.|The intersection is contained in both events. Nesting the less likely event in the other attains the bound. Here $q<p$, so choosing $B\subseteq A$ makes the first event certain under the condition.|La intersección está contenida en ambos sucesos. Incluir el menos probable en el otro alcanza la cota. Aquí $q<p$ y con $B\subseteq A$ el primero es seguro bajo la condición.`)
 s(3,ab(T`Qual è il minimo possibile di $P(B\mid A)$?|What is the smallest possible value of $P(B\mid A)$?|¿Cuál es el mínimo posible de $P(B\mid A)$?`),
 [['p',u[1]],['q',q[1]]],T`\min P(B\mid A)`,(p,q)=>Math.max(0,p+q-1)/p,T`\frac{\max(0,\,@1+@2-1)}{@1}`,
 T`P(A\cap B)=p+q-P(A\cup B)\ge p+q-1`,
 T`La probabilità dell’unione è al massimo uno e l’intersezione ha probabilità non negativa. Qui $p+q>1$. Coprendo tutto lo spazio con l’unione si ottiene esattamente $0{,}15$ di intersezione, poi si divide per la probabilità del primo evento.|The union has probability at most one and the intersection has nonnegative probability. Here $p+q>1$. Covering the entire space with the union gives an overlap of exactly $0{,}15$, then divide by the first event’s probability.|La probabilidad de la unión no supera uno y la de la intersección no es negativa. Aquí $p+q>1$. Al cubrir todo el espacio con la unión se alcanza exactamente $0{,}15$ de intersección y se divide por la probabilidad del primer suceso.`)

 parte('percorsi','Percorsi successivi e campionamento|Sequential paths and sampling|Trayectorias sucesivas y muestreo',['prodotto','condizionata'])
 s(1,T`Per tre fasi di un collaudo, $p$ è la probabilità di superare la prima, $u$ quella di superare la seconda data la prima e $w$ quella di superare la terza date entrambe. Calcolare la probabilità di completare il collaudo.|In a three-stage test $p$ is the probability of passing stage one, $u$ of passing stage two given the first and $w$ of passing the third given both. Find the probability of completing the test.|En una prueba de tres fases $p$ es la probabilidad de superar la primera, $u$ la de superar la segunda dada la primera y $w$ la de superar la tercera dadas ambas. Hallar la probabilidad de superar toda la prueba.`,
 [p,u,w],'P_3',(p,u,w)=>p*u*w,T`@1\cdot @2\cdot @3`)
 const urna=t=>join(T`Un sacchetto contiene solo $r$ gettoni rossi e $b$ blu. Si estraggono a caso senza reinserimento, ogni gettone residuo ha la stessa probabilità.|A bag contains only $r$ red and $b$ blue tokens. Draw without replacement, each remaining token equally likely.|Una bolsa contiene solo $r$ fichas rojas y $b$ azules. Se extraen sin reposición, con igual probabilidad para cada ficha restante.`,t)
 const r=d('r','6 8 4 9 10 5 7'),b=d('b','7 4 6 8 6 9 5')
 s(2,urna(T`Trovare la probabilità della sequenza rosso, blu, rosso.|Find the probability of red, blue, red in this order.|Hallar la probabilidad de la secuencia roja, azul, roja.`),
 [r,b],'P',(r,b)=>r*b*(r-1)/((r+b)*(r+b-1)*(r+b-2)),T`\frac{@1\cdot @2(@1-1)}{(@1+@2)(@1+@2-1)(@1+@2-2)}`,
 T`P=P(R_1)P(B_2\mid R_1)P(R_3\mid R_1\cap B_2)`,
 T`Dopo un rosso restano $5$ blu su $11$. Dopo il blu restano $6$ rossi su $10$. Si moltiplicano le probabilità del percorso richiesto. Il risultato è minore della probabilità del solo primo rosso.|After one red there are $5$ blue among $11$ tokens. After a blue there are $6$ red among $10$. Multiply probabilities along this path. The result is smaller than the probability of red on the first draw alone.|Tras una roja quedan $5$ azules de $11$ fichas. Tras la azul quedan $6$ rojas de $10$. Se multiplican las probabilidades del recorrido. El resultado es menor que la probabilidad de una primera roja.`)
 s(3,urna(T`Si conosce solo che i primi due colori sono uguali. Con quale probabilità sono entrambi blu?|Given only that the first two colours agree, what is the probability that both are blue?|Solo se sabe que los dos primeros colores coinciden. ¿Cuál es la probabilidad de que ambas sean azules?`),
 [r,d('b','4 7 8 5 3 6 9')],'P',(r,b)=>b*(b-1)/(r*(r-1)+b*(b-1)),T`\frac{@2(@2-1)}{@1(@1-1)+@2(@2-1)}`,
 T`P=\frac{P(BB)}{P(RR)+P(BB)},\qquad P(BB)=\frac{b(b-1)}{(r+b)(r+b-1)}`,
 T`I due percorsi ammessi sono disgiunti e hanno lo stesso denominatore. Eliminandolo restano i conteggi delle coppie ordinate. I blu sono più numerosi, quindi la probabilità supera la metà.|The two eligible paths are disjoint and have a common denominator. Cancelling leaves the counts of ordered pairs. Blue tokens are more numerous, so the probability exceeds one half.|Los recorridos admitidos son disjuntos y tienen un denominador común. Al cancelarlo quedan los recuentos de pares ordenados. Hay más azules y la probabilidad supera la mitad.`)


 parte('indipendenza','Verifiche di indipendenza|Checking independence|Comprobación de independencia',['indipendenza','indipendenza-complementari'])
 s(1,ab(T`Se sono indipendenti, con quale probabilità si verifica esattamente uno dei due?|Assuming independence, what is the probability that exactly one occurs?|Si son independientes, ¿con qué probabilidad ocurre exactamente uno?`),
 [p,d('q','.51 .44 .38 .47 .34 .61')],'P',(p,q)=>p+q-2*p*q,T`@1(1-@2)+@2(1-@1)`)
 s(2,T`Una tabella di $N$ osservazioni contiene $m$ casi con carattere $A$ e $n$ con carattere $B$. Si sceglie una riga uniformemente. Quanti casi con entrambi i caratteri servono per l’indipendenza?|A table of $N$ records has $m$ with attribute $A$ and $n$ with attribute $B$. Select a row uniformly. How many records must have both attributes for independence?|Una tabla de $N$ observaciones contiene $m$ con atributo $A$ y $n$ con atributo $B$. Se elige una fila uniformemente. ¿Cuántas deben tener ambos atributos para que haya independencia?`,
 [d('N','120 180 140 160 210 240 175'),d('m','30 45 42 60 105 80 70'),d('n','48 56 60 72 44 75 55')],'h',(N,m,n)=>m*n/N,T`\frac{@2\cdot @3}{@1}`,
 T`\frac hN=P(A\cap B)=P(A)P(B)=\frac mN\cdot\frac nN`,
 T`Si moltiplicano le frequenze relative e si torna al conteggio moltiplicando per il totale. Con $22$ casi comuni su $55$ il primo carattere ha la stessa frequenza che nelle $175$ righe.|Multiply relative frequencies and multiply by the total to obtain a count. With $22$ joint cases out of $55$ the first attribute has the same frequency as in all $175$ rows.|Se multiplican las frecuencias relativas y se multiplica por el total para obtener un recuento. Con $22$ casos comunes de $55$ el primer atributo tiene la misma frecuencia que en las $175$ filas.`)
 s(3,T`Due eventi indipendenti hanno probabilità $p=P(A)$ e $u=P(A\cup B)$ per il primo e per l’unione. Ricavare $P(B)$.|Two independent events have probabilities $p=P(A)$ and $u=P(A\cup B)$ for the first event and their union. Find $P(B)$.|Para dos sucesos independientes se dan $p=P(A)$ y $u=P(A\cup B)$ para el primero y la unión. Hallar $P(B)$.`,
 [p,u],'P(B)',(p,u)=>(u-p)/(1-p),T`\frac{@2-@1}{1-@1}`,
 T`1-u=P(A^c\cap B^c)=(1-p)[1-P(B)]`,
 T`L’indipendenza vale anche per i complementari. Dividendo per la probabilità che il primo evento manchi si ottiene quella del secondo complementare. Qui $0{,}5\cdot0{,}3=0{,}15$ conferma la probabilità che manchino entrambi.|Complements are independent too. Divide by the probability of missing the first event to obtain that of missing the second. Here $0{,}5\cdot0{,}3=0{,}15$ confirms the probability of neither.|Los complementarios también son independientes. Dividir por la probabilidad de que falte el primero da la probabilidad de que falte el segundo. Aquí $0{,}5\cdot0{,}3=0{,}15$ confirma la probabilidad de que falten ambos.`)

 parte('miscele','Gruppi e probabilità totale|Groups and total probability|Grupos y probabilidad total',['totale','prodotto'])
 const mix=t=>join(T`Una richiesta arriva via app con probabilità $p$, altrimenti via posta. Le probabilità di risposta in giornata sono $u$ via app e $v$ via posta.|A request arrives by app with probability $p$, otherwise by post. The same-day reply probabilities are $u$ for the app and $v$ for post.|Una solicitud llega por aplicación con probabilidad $p$ o por correo en otro caso. Las probabilidades de respuesta en el día son $u$ por aplicación y $v$ por correo.`,t)
 s(1,mix('Calcolare la probabilità di non ricevere risposta in giornata.|Find the probability of no reply that day.|Hallar la probabilidad de no recibir respuesta en el día.'),
 [p,u,v],'P',(p,u,v)=>1-p*u-(1-p)*v,T`1-@1\cdot @2-(1-@1)@3`)
 s(2,mix(T`La probabilità complessiva di risposta in giornata è $r$. Calcolare $p$.|The overall same-day reply probability is $r$. Find $p$.|La probabilidad global de respuesta en el día es $r$. Calcular $p$.`),
 [u,v,d('r','.45 .38 .57 .56 .34 .53 .55')],'p',(u,v,r)=>(r-v)/(u-v),T`\frac{@3-@2}{@1-@2}`,
 T`r=pu+(1-p)v=v+p(u-v)`,
 T`Il tasso complessivo è una media dei due tassi. Si sottrae il tasso postale e si divide per lo scarto fra i canali. Il peso ottenuto è interno a $[0,1]$ perché il tasso complessivo è compreso fra gli altri due.|The overall rate is a weighted average. Subtract the postal rate and divide by the gap between channels. The weight lies inside $[0,1]$ because the overall rate lies between the two others.|La tasa global es una media ponderada. Se resta la tasa postal y se divide por la diferencia entre canales. El peso está dentro de $[0,1]$ porque la tasa global está entre las otras dos.`)
 s(3,T`Si sceglie una classe con probabilità proporzionale alla numerosità $m,n,h$ delle tre classi, poi un alunno uniformemente nella classe. Le probabilità di usare la bici domani nelle classi sono $u,v,w$ rispettivamente, intese come probabilità del modello. Qual è la probabilità totale?|Choose one of three classes in proportion to sizes $m,n,h$ and then a pupil uniformly within the class. The model probabilities of cycling tomorrow by class are $u,v,w$ respectively. Find the overall probability.|Se elige una de tres clases en proporción a sus tamaños $m,n,h$ y luego un alumno uniformemente en la clase. Las probabilidades del modelo de usar bicicleta mañana por clase son $u,v,w$ respectivamente. Hallar la probabilidad total.`,
 [d('m','19 23 25 27 21 20 24'),d('n','22 27 18 23 19 29 22'),d('h','24 18 29 19 23 21 28'),u,v,w],'P',(m,n,h,u,v,w)=>(m*u+n*v+h*w)/(m+n+h),T`\frac{@1\cdot @4+@2\cdot @5+@3\cdot @6}{@1+@2+@3}`,
 T`P=\sum_{j=1}^3 P(G_j)P(E\mid G_j)`,
 T`Per l’evento $E$ di usare la bici, ogni classe $G_j$ ha peso pari alla sua quota di alunni. I pesi sommano uno e la media resta fra il minimo e il massimo delle tre probabilità.|For the event $E$ of cycling, each class $G_j$ has weight equal to its share of pupils. The weights sum to one and the mean lies between the smallest and largest probabilities.|Para el suceso $E$ de usar la bicicleta, cada clase $G_j$ tiene como peso su proporción de alumnos. Los pesos suman uno y la media queda entre la menor y la mayor probabilidad.`)

 parte('inversione','Bayes e informazione successiva|Bayes and successive observations|Bayes e información sucesiva',['bayes','totale'])
 s(1,mix('Sapendo che la risposta arriva in giornata, calcolare la probabilità che la richiesta fosse postale.|Given a same-day reply, find the probability that the request came by post.|Si se respondió en el día, hallar la probabilidad de que la solicitud llegara por correo.'),
 [d('p','.35 .4 .27 .45 .55 .6'),u,v],'P',(p,u,v)=>(1-p)*v/(p*u+(1-p)*v),T`\frac{(1-@1)@3}{@1\cdot @2+(1-@1)@3}`)
 const fonte=t=>join(T`Si seleziona la sorgente $A$ con probabilità $p$ oppure $B$ altrimenti. Le emissioni sono indipendenti data la sorgente scelta. Ogni emissione è rossa con probabilità $u$ da $A$ e $v$ da $B$.|Choose source $A$ with probability $p$ and $B$ otherwise. Emissions are independent given the chosen source. Each emission is red with probability $u$ from $A$ and $v$ from $B$.|Se elige la fuente $A$ con probabilidad $p$ y $B$ en otro caso. Las emisiones son independientes dada la fuente elegida. Cada emisión es roja con probabilidad $u$ en $A$ y $v$ en $B$.`,t)
 s(2,fonte(T`Dopo due rossi consecutivi, con quale probabilità si è scelta $A$?|After two consecutive reds what is the probability that $A$ was chosen?|Tras dos rojas consecutivas, ¿con qué probabilidad se eligió $A$?`),
 [p,['u',w[1]],v],T`P(A\mid RR)`,(p,u,v)=>p*u*u/(p*u*u+(1-p)*v*v),T`\frac{@1\cdot @2^2}{@1\cdot @2^2+(1-@1)@3^2}`,
 T`P(RR\mid A)=u^2,\quad P(RR\mid B)=v^2`,
 T`Si moltiplicano le probabilità di rosso entro ciascuna sorgente. La sorgente si sceglie una sola volta, quindi il suo peso compare una volta. Due rossi rendono più probabile la prima sorgente perché $u>v$.|Multiply red probabilities within each source. Choose the source only once, so its weight appears once. Two reds favour the first source because $u>v$.|Se multiplican las probabilidades de rojo dentro de cada fuente. La fuente se elige una sola vez y su peso aparece una vez. Dos rojas favorecen la primera fuente porque $u>v$.`)
 s(3,fonte(T`Sapendo che solo la prima delle prime due emissioni è rossa, trovare la probabilità che la terza sia rossa.|Given that only the first of the first two emissions is red, find the probability that the third is red.|Si solo la primera de las dos primeras emisiones es roja, hallar la probabilidad de que la tercera sea roja.`),
 [['p',q[1]],u,v],T`P(R_3\mid R_1\cap R_2^c)`,(p,u,v)=>(p*u*u*(1-u)+(1-p)*v*v*(1-v))/(p*u*(1-u)+(1-p)*v*(1-v)),
 T`\frac{@1\cdot @2^2(1-@2)+(1-@1)@3^2(1-@3)}{@1\cdot @2(1-@2)+(1-@1)@3(1-@3)}`,
 T`a=pu(1-u),\quad b=(1-p)v(1-v),\quad P(R_3\mid R_1\cap R_2^c)=\frac{au+bv}{a+b}`,
 T`I pesi $a,b$ includono il percorso osservato in ciascuna sorgente. La terza emissione ha ancora probabilità $u,v$ all’interno delle rispettive sorgenti. La media con i nuovi pesi resta compresa fra queste probabilità.|The weights $a,b$ include the observed path for each source. The third emission still has probabilities $u,v$ within the respective sources. The updated average lies between these probabilities.|Los pesos $a,b$ incluyen el recorrido observado para cada fuente. La tercera emisión conserva las probabilidades $u,v$ dentro de cada fuente. La media actualizada está entre estas probabilidades.`)


 parte('segnalazioni','Sensibilità e valori predittivi|Sensitivity and predictive values|Sensibilidad y valores predictivos',['classificatori','bayes'])
 const flag=t=>join(T`Il filtro segnala un messaggio se lo classifica come indesiderato. Siano $D$ l’evento «indesiderato», $T$ la segnalazione, $p=P(D)$, $s$ la sensibilità e $c$ la specificità.|A filter flags messages it classifies as spam. Let $D$ mean actual spam and $T$ a flag, with $p=P(D)$, sensitivity $s$ and specificity $c$.|El filtro marca los mensajes que clasifica como no deseados. Sean $D$ el suceso «no deseado», $T$ la marca, $p=P(D)$, $s$ la sensibilidad y $c$ la especificidad.`,t)
 const sens=['s',u[1]],spec=d('c','.96 .98 .94 .91 .88 .95 .97')
 s(1,flag('Calcolare la probabilità complessiva di errore.|Find the overall probability of error.|Calcular la probabilidad total de error.'),
 [p,sens,spec],'P_e',(p,s,c)=>p*(1-s)+(1-p)*(1-c),T`@1(1-@2)+(1-@1)(1-@3)`)
 s(2,flag('Trovare la probabilità che un messaggio non segnalato sia indesiderato.|Find the probability that an unflagged message is spam.|Hallar la probabilidad de que un mensaje sin marcar sea no deseado.'),
 [['p',v[1]],sens,spec],T`P(D\mid T^c)`,(p,s,c)=>p*(1-s)/(p*(1-s)+(1-p)*c),T`\frac{@1(1-@2)}{@1(1-@2)+(1-@1)@3}`,
 T`P(D\cap T^c)=p(1-s),\quad P(D^c\cap T^c)=(1-p)c`,
 T`Il denominatore comprende tutti i messaggi non segnalati. Al numeratore restano solo quelli sfuggiti al filtro. Il complemento del risultato è il valore predittivo negativo.|The denominator includes every unflagged message. Only missed spam remains in the numerator. The complement of the result is the negative predictive value.|El denominador incluye todos los mensajes sin marcar. En el numerador solo quedan los no deseados que escaparon al filtro. El complemento es el valor predictivo negativo.`)
 s(3,flag(T`Per quale probabilità di base $p$ il valore predittivo positivo è $r$?|At which base probability $p$ is the positive predictive value $r$?|¿Para qué probabilidad de base $p$ el valor predictivo positivo es $r$?`),
 [sens,spec,['r',w[1]]],'p',(s,c,r)=>r*(1-c)/(s*(1-r)+r*(1-c)),T`\frac{@3(1-@2)}{@1(1-@3)+@3(1-@2)}`,
 [T`r=\frac{ps}{ps+(1-p)(1-c)}`,T`ps(1-r)=r(1-c)(1-p)`],
 T`Si impone la quota desiderata fra i messaggi segnalati. Moltiplicando per il denominatore si ottiene un’equazione lineare nella probabilità di base. Entrambi gli addendi del divisore finale sono positivi, quindi $0<p<1$.|Set the target share among flagged messages. Multiplying by the denominator gives a linear equation for the base probability. Both terms of the final denominator are positive, so $0<p<1$.|Se fija la proporción deseada entre los mensajes marcados. Al multiplicar por el denominador resulta una ecuación lineal para la probabilidad de base. Ambos sumandos del divisor final son positivos, por lo que $0<p<1$.`)

 parte('mutua','Indipendenza mutua e affidabilità|Mutual independence and reliability|Independencia mutua y fiabilidad',['mutua','indipendenza-complementari','prodotto'])
 const mac=t=>join(T`Tre moduli funzionano in modo mutuamente indipendente con probabilità rispettive $a,b,c$.|Three modules work mutually independently with respective probabilities $a,b,c$.|Tres módulos funcionan con independencia mutua y probabilidades respectivas $a,b,c$.`,t)
 const a=['a',u[1]],bb=['b',w[1]],c=['c',spec[1]]
 s(1,mac('Trovare la probabilità che funzioni solo il secondo.|Find the probability that only the second works.|Hallar la probabilidad de que solo funcione el segundo.'),
 [a,bb,c],'P',(a,b,c)=>(1-a)*b*(1-c),T`(1-@1)@2(1-@3)`)
 s(2,mac('Basta il primo modulo oppure, se manca, servono entrambi gli altri. Calcolare l’affidabilità del sistema.|The first module suffices. If it fails, both others must work. Find system reliability.|Basta el primer módulo. Si falla, deben funcionar los otros dos. Hallar la fiabilidad del sistema.'),
 [a,bb,['c',p[1]]],'P',(a,b,c)=>a+(1-a)*b*c,T`@1+(1-@1)@2\cdot @3`,
 T`P=P(A)+P(A^c\cap B\cap C)`,
 T`Gli eventi $A,B,C$ indicano il funzionamento dei singoli moduli. I percorsi sommati sono disgiunti perché il primo richiede il funzionamento del primo modulo e il secondo il suo guasto. L’affidabilità supera $a$.|Events $A,B,C$ mean that the respective modules work. The paths are disjoint because one requires the first module to work and the other requires it to fail. Reliability exceeds $a$.|Los sucesos $A,B,C$ indican que funcionan los respectivos módulos. Los recorridos son disjuntos porque uno requiere que el primer módulo funcione y el otro que falle. La fiabilidad supera $a$.`)
 s(3,T`Si estraggono in modo indipendente e uniforme due numeri da $1$ a $n$. Siano $A$ e $B$ gli eventi che rispettivamente il primo e il secondo siano al massimo $k$. Sia $C$ l’uguaglianza dei numeri. Calcolare $P(C\mid A\cap B)-P(C)$ per verificare se l’indipendenza a coppie si estende alla tripla.|Draw two numbers independently and uniformly from $1$ to $n$. Events $A$ and $B$ say that the first and second respectively are at most $k$. Let $C$ mean equality. Find $P(C\mid A\cap B)-P(C)$ to test whether pairwise independence extends to all three.|Se extraen dos números de forma independiente y uniforme de $1$ a $n$. Los sucesos $A$ y $B$ indican que el primero y el segundo respectivamente no superan $k$. Sea $C$ la igualdad de los números. Calcular $P(C\mid A\cap B)-P(C)$ para comprobar si la independencia por pares se extiende a la terna.`,
 [d('n','9 12 10 14 15 13 8'),d('k','3 5 6 8 4 9 2')],T`\Delta`,(n,k)=>1/k-1/n,T`\frac1{@2}-\frac1{@1}`,
 [T`P(C)=\frac{n}{n^2},\quad P(C\mid A)=P(C\mid B)=\frac{k}{kn}`,T`P(C\mid A\cap B)=\frac{k}{k^2}`],
 T`Le coppie ordinate sono equiprobabili. Un solo vincolo lascia invariata la probabilità di uguaglianza. Con entrambi i vincoli restano $4$ coppie, di cui $2$ uguali. La differenza positiva esclude l’indipendenza mutua.|Ordered pairs are equally likely. A single restriction preserves the probability of equality. With both restrictions there are $4$ pairs of which $2$ have equal entries. The positive difference rules out mutual independence.|Los pares ordenados son equiprobables. Una restricción conserva la probabilidad de igualdad. Con ambas quedan $4$ pares, de los que $2$ tienen valores iguales. La diferencia positiva descarta la independencia mutua.`)
}
