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

 const p=d('p','.16 .24 .35 .28 .4 .32 .25'),q=d('q','.41 .36 .38 .44 .23 .47 .3')
 const n=d('n','7 8 10 6 9 12 11'),k=d('k','2 4 5 3 6 4 3')
 const a=d('a','3 5 2 6 4 3 7'),b=d('b','6 7 3 4 2 5 4'),h=d('h','3 2 4 5 3 6 2')
 const fac=k=>k===0?1:k*fac(k-1)
 const bin=(n,k)=>fac(n)/fac(n-k)/fac(k)
 const mass=(n,k,p)=>bin(n,k)*p**k*(1-p)**(n-k)
 parte('massa','Normalizzazione e supporto|Normalisation and support|Normalización y soporte',['variabile-discreta','massa'])
 s(1,T`Un dispositivo restituisce $0,1,2$ errori con probabilità rispettive $p,q,r$. Trovare $r$.|A device reports $0,1,2$ errors with respective probabilities $p,q,r$. Find $r$.|Un dispositivo indica $0,1,2$ errores con probabilidades respectivas $p,q,r$. Hallar $r$.`,
 [p,q],'r',(p,q)=>1-p-q,T`1-@1-@2`)
 s(2,T`Per $k=1,\ldots,n$ la probabilità di $X=k$ è $c(a+k)$ e altrove è nulla. Trovare $c$.|For $k=1,\ldots,n$ the probability of $X=k$ is $c(a+k)$ and all other masses are zero. Find $c$.|Para $k=1,\ldots,n$ la probabilidad de $X=k$ es $c(a+k)$ y las demás masas son nulas. Hallar $c$.`,
 [n,a],'c',(n,a)=>2/n/(2*a+n+1),T`\frac{2}{@1(2\cdot @2+@1+1)}`,
 T`1=c\sum_{k=1}^n(a+k)=c\left[na+\frac{n(n+1)}2\right]`,
 T`Si sommano i pesi positivi e si prende il reciproco. Per controllo gli $11$ pesi vanno da $8$ a $18$ e sommano $143$, quindi le masse sommano uno.|Sum the positive weights and take the reciprocal. As a check the $11$ weights run from $8$ to $18$ and sum to $143$, so the masses sum to one.|Se suman los pesos positivos y se toma el recíproco. Los $11$ pesos van de $8$ a $18$ y suman $143$, por lo que las masas suman uno.`)
 s(3,T`Per gli interi $k\ge0$ vale $P(X=k)=cq^k$. Usando la normalizzazione, calcolare la probabilità che $X$ sia un multiplo di $h$, zero incluso.|For integers $k\ge0$ let $P(X=k)=cq^k$. Using normalisation, find the probability that $X$ is a multiple of $h$ including zero.|Para enteros $k\ge0$ se cumple $P(X=k)=cq^k$. Mediante la normalización, calcular la probabilidad de que $X$ sea múltiplo de $h$, incluido el cero.`,
 [q,h],'P',(q,h)=>(1-q)/(1-q**h),T`\frac{1-@1}{1-@1^{@2}}`,
 [T`\sum_{k=0}^{\infty}cq^k=\frac{c}{1-q}=1,\quad c=1-q`,T`P=\sum_{j=0}^{\infty}c(q^h)^j`],
 T`Le due serie convergono perché $0<q<1$. Nella seconda si prendono solo le masse con indice multiplo del passo dato. La somma supera la sola massa in zero e resta inferiore a uno.|Both series converge because $0<q<1$. The second keeps only indices that are multiples of the step. The sum exceeds the mass at zero alone and remains below one.|Ambas series convergen porque $0<q<1$. La segunda conserva solo los índices múltiplos del paso dado. La suma supera la masa en cero y es inferior a uno.`)

 parte('salti','Ripartizione e salti|Distribution function and jumps|Función de distribución y saltos',['ripartizione-discreta','massa'])
 const salti=t=>join(T`Sia $F(x)=P(X\le x)$ per una variabile discreta.|Let $F(x)=P(X\le x)$ for a discrete variable.|Sea $F(x)=P(X\le x)$ para una variable discreta.`,t)
 const f=d('f','.17 .24 .28 .42 .35 .31 .38'),g=d('g','.72 .81 .65 .84 .67 .76 .87')
 s(1,salti(T`Dal limite sinistro $f$ e dal valore $g$ nello stesso punto $x$ ricavare la massa in quel punto.|From the left limit $f$ and value $g$ at the same point $x$ find the mass there.|Con el límite izquierdo $f$ y el valor $g$ en el mismo punto $x$ hallar su masa.`),
 [f,g],'P(X=x)',(f,g)=>g-f,T`@2-@1`)
 s(2,salti(T`Se $X$ assume solo valori interi, $F(2)=f$ e $F(5)=g$, trovare la probabilità che $3\le X<6$ sapendo che $X\ge3$.|If $X$ is integer-valued, $F(2)=f$ and $F(5)=g$, find the probability of $3\le X<6$ given $X\ge3$.|Si $X$ toma solo valores enteros, $F(2)=f$ y $F(5)=g$, hallar la probabilidad de $3\le X<6$ dado $X\ge3$.`),
 [f,d('g','.78 .75 .83 .71 .64 .9 .81')],'P',(f,g)=>(g-f)/(1-f),T`\frac{@2-@1}{1-@1}`,
 T`P(3\le X<6)=F(5)-F(2),\quad P(X\ge3)=1-F(2)`,
 T`Tra i valori ammessi restano solo $3,4,5$. Si divide la loro probabilità per quella del gruppo di riferimento. Il risultato è minore di uno perché resta massa oltre cinque.|Only $3,4,5$ qualify. Divide their probability by that of the conditioning set. The result is below one because some mass remains above five.|Solo se admiten $3,4,5$. Se divide su probabilidad por la del conjunto de referencia. El resultado es menor que uno porque queda masa por encima de cinco.`)
 s(3,salti(T`Il supporto è $\{-a,0,b\}$, con $F(-a)=f$ e $F(0)=g$. Calcolare $E[X]$.|The support is $\{-a,0,b\}$, with $F(-a)=f$ and $F(0)=g$. Find $E[X]$.|El soporte es $\{-a,0,b\}$, con $F(-a)=f$ y $F(0)=g$. Calcular $E[X]$.`),
 [a,b,f,g],'E[X]',(a,b,f,g)=>b*(1-g)-a*f,T`@2(1-@4)-@1\cdot @3`,
 T`P(X=-a)=f,\quad P(X=0)=g-f,\quad P(X=b)=1-g`,
 T`I tre salti danno le masse e sommano uno. Il valore centrale non contribuisce alla media. La media resta fra il minimo $-7$ e il massimo $4$.|The three jumps give the masses and sum to one. The middle value contributes zero to the mean. The mean lies between the minimum $-7$ and maximum $4$.|Los tres saltos dan las masas y suman uno. El valor central aporta cero a la media. La media queda entre el mínimo $-7$ y el máximo $4$.`)

 parte('momenti','Momenti e trasformazioni dei premi|Moments and transformations of prizes|Momentos y transformaciones de premios',['momenti','momenti-affini'])
 const premi=t=>join(T`Un premio $X$ in euro vale $a$ con probabilità $p$ e $b$ altrimenti.|A prize $X$ in euros is $a$ with probability $p$ and $b$ otherwise.|Un premio $X$ en euros vale $a$ con probabilidad $p$ y $b$ en otro caso.`,t)
 s(1,premi(T`Calcolare $E[X^2]$.|Calculate $E[X^2]$.|Calcular $E[X^2]$.`),
 [a,b,p],'E[X^2]',(a,b,p)=>a*a*p+b*b*(1-p),T`@1^2\cdot @3+@2^2(1-@3)`)
 s(2,premi(T`Il premio netto è $Y=3X-h$. Calcolarne la varianza in euro quadrati.|The net prize is $Y=3X-h$. Find its variance in squared euros.|El premio neto es $Y=3X-h$. Hallar la varianza en euros cuadrados.`),
 [a,b,p,h],T`\operatorname{Var}(Y)`,(a,b,p,h)=>9*(a-b)**2*p*(1-p),T`9(@1-@2)^2\cdot @3(1-@3)`,
 [T`X=b+(a-b)I,\quad P(I=1)=p,\quad P(I=0)=1-p`,T`\operatorname{Var}(X)=(a-b)^2p(1-p)`],
 T`L’indicatore vale uno quando si riceve il primo premio. La trattenuta fissa sposta entrambi i valori e lascia invariata la varianza. Il fattore tre la moltiplica per nove. A premi uguali si otterrebbe zero.|The indicator is one for the first prize. A fixed deduction shifts both values and leaves variance unchanged. Scaling by three multiplies variance by nine. Equal prizes would give zero.|El indicador vale uno para el primer premio. La retención fija desplaza ambos valores sin cambiar la varianza. Multiplicar por tres multiplica la varianza por nueve. Con premios iguales daría cero.`)
 s(3,T`Due premi indipendenti $X,Y$ in euro hanno medie $a,b$ e varianze $u,v$. Calcolare il secondo momento della differenza.|Two independent prizes $X,Y$ in euros have means $a,b$ and variances $u,v$. Find the second moment of their difference.|Dos premios independientes $X,Y$ en euros tienen medias $a,b$ y varianzas $u,v$. Hallar el segundo momento de su diferencia.`,
 [a,b,d('u','3 6 5 2 7 3 4'),d('v','2 5 3 6 4 8 3')],'E[(X-Y)^2]',(a,b,u,v)=>u+v+(a-b)**2,T`@3+@4+(@1-@2)^2`,
 T`E[X-Y]=a-b,\qquad \operatorname{Var}(X-Y)=u+v`,
 T`L’indipendenza annulla il termine di covarianza. Per tornare al secondo momento si somma alla varianza il quadrato della media. Qui lo scarto fra secondo momento e varianza è $9$.|Independence gives zero covariance. Add the squared mean to the variance to recover the second moment. Here the difference between second moment and variance is $9$.|La independencia anula la covarianza. Se suma el cuadrado de la media a la varianza para obtener el segundo momento. Aquí la diferencia entre ambos es $9$.`)

 parte('prove','Indicatori e prove binomiali|Indicators and binomial trials|Indicadores y ensayos binomiales',['bernoulli','binomiale','momenti-affini'])
 const prove=t=>join(T`Ogni prova riesce con probabilità $p$ e le prove sono indipendenti.|Each trial succeeds with probability $p$ and trials are independent.|Cada ensayo tiene éxito con probabilidad $p$ y los ensayos son independientes.`,t)
 s(1,prove(T`L’indicatore $I$ vale uno se la prima prova fallisce e zero altrimenti. Calcolare la varianza di $aI$.|The indicator $I$ equals one if the first trial fails and zero otherwise. Find the variance of $aI$.|El indicador $I$ vale uno si falla el primer ensayo y cero en otro caso. Hallar la varianza de $aI$.`),
 [a,p],T`\operatorname{Var}(aI)`,(a,p)=>a*a*(1-p)*p,T`@1^2\cdot @2(1-@2)`)
 s(2,prove(T`Trovare la probabilità di esattamente $k$ insuccessi su $n$ prove.|Find the probability of exactly $k$ failures in $n$ trials.|Hallar la probabilidad de exactamente $k$ fallos en $n$ ensayos.`),
 [n,k,p],'P',(n,k,p)=>mass(n,k,1-p),T`\binom{@1}{@2}(1-@3)^{@2}\cdot @3^{@1-@2}`,
 T`P(X=k)=P(n-X=n-k),\qquad X\sim\operatorname{Bin}(n,1-p)`,
 T`Sia $X$ il numero di insuccessi. Si scelgono le loro posizioni. Ogni disposizione ha $3$ insuccessi e $8$ successi. Il coefficiente binomiale conta disposizioni disgiunte ed equivale a scegliere le posizioni dei successi.|Let $X$ count failures. Choose their positions. Every arrangement has $3$ failures and $8$ successes. The binomial coefficient counts disjoint arrangements and also counts choices of success positions.|Sea $X$ el número de fallos. Se eligen sus posiciones. Cada disposición contiene $3$ fallos y $8$ éxitos. El coeficiente binomial cuenta disposiciones disjuntas y equivale a elegir las posiciones de los éxitos.`)
 s(3,prove(T`In $n$ prove si è ottenuto almeno un successo. Trovare la probabilità condizionata di ottenerne almeno due.|There is at least one success in $n$ trials. Find the conditional probability of at least two.|En $n$ ensayos hubo al menos un éxito. Hallar la probabilidad condicionada de al menos dos.`),
 [n,p],'P',(n,p)=>1-n*p*(1-p)**(n-1)/(1-(1-p)**n),T`1-\frac{@1\cdot @2(1-@2)^{@1-1}}{1-(1-@2)^{@1}}`,
 T`P(X\ge2\mid X\ge1)=1-\frac{P(X=1)}{1-P(X=0)}`,
 T`Sia $X$ il numero di successi. Nella condizione data si esclude solo il caso con un successo. Il denominatore è positivo e supera la massa in uno perché anche due successi sono possibili.|Let $X$ count successes. Under the given condition exclude only the case of one success. The denominator is positive and exceeds the mass at one because two successes are possible.|Sea $X$ el número de éxitos. Bajo la condición dada solo se excluye el caso de un éxito. El denominador es positivo y supera la masa en uno porque dos éxitos son posibles.`)


 parte('attese','Prima riuscita e successi successivi|First and later successes|Primer éxito y éxitos posteriores',['geometrica','geometrica-memoria','binomiale-negativa'])
 const r=d('r','3 4 5 2 4 3 4')
 s(1,prove(T`Quanti insuccessi precedono in media il primo successo?|How many failures precede the first success on average?|¿Cuántos fallos preceden en promedio al primer éxito?`),
 [p],'E[T-1]',p=>1/p-1,T`\frac1{@1}-1`)
 s(2,prove(T`Le prime $n$ prove sono fallite. Calcolare la probabilità che il primo successo cada nelle prossime $h$ prove.|The first $n$ trials failed. Find the probability that the first success occurs within the next $h$ trials.|Los primeros $n$ ensayos fallaron. Hallar la probabilidad de que el primer éxito ocurra en los próximos $h$ ensayos.`),
 [p,n,h],'P',(p,n,h)=>1-(1-p)**h,T`1-(1-@1)^{@3}`,
 T`P(T>n+h\mid T>n)=\frac{(1-p)^{n+h}}{(1-p)^n}=(1-p)^h`,
 T`Il tempo $T$ include il primo successo. Si calcola prima la probabilità di fallire anche nelle prove successive. Per assenza di memoria la durata già trascorsa si elimina. Con due prove residue il risultato supera $p$.|The waiting time $T$ includes the first success. First find the probability of failing all the next trials. By memorylessness the elapsed time cancels. With two more trials the answer exceeds $p$.|El tiempo $T$ incluye el primer éxito. Primero se calcula la probabilidad de fallar también los siguientes ensayos. Por falta de memoria se cancela el tiempo transcurrido. Con dos ensayos más el resultado supera $p$.`)
 s(3,prove(T`Trovare la probabilità che il successo numero $r$ avvenga alla prova $n$.|Find the probability that success number $r$ occurs on trial $n$.|Hallar la probabilidad de que el éxito número $r$ ocurra en el ensayo $n$.`),
 [r,n,p],'P(T_r=n)',(r,n,p)=>mass(n-1,r-1,p)*p,T`\binom{@2-1}{@1-1}\cdot @3^{@1}(1-@3)^{@2-@1}`,
 T`P(T_r=n)=P(X_{n-1}=r-1)\,p`,
 T`Il conteggio $X_{n-1}$ deve raggiungere esattamente $3$ successi nelle prime $10$ prove. L’ultima prova deve riuscire ed è indipendente dalle precedenti. Con un solo successo richiesto si riottiene la geometrica.|The count $X_{n-1}$ must reach exactly $3$ successes in the first $10$ trials. The last trial must succeed and is independent of the previous ones. Requiring only one success recovers the geometric law.|El recuento $X_{n-1}$ debe alcanzar exactamente $3$ éxitos en los primeros $10$ ensayos. El último debe tener éxito y es independiente de los anteriores. Exigir un solo éxito devuelve la ley geométrica.`)

 parte('arrivi','Poisson e conteggi di arrivi|Poisson arrival counts|Poisson y recuentos de llegadas',['poisson','momenti-poisson'])
 const lam=d(T`\lambda`,'1.2 2.4 3.5 2.5 1.8 4.2 3.6')
 const poisson=t=>join(T`Il numero $X$ di messaggi in un’ora ha legge di Poisson con media $\lambda$.|The number $X$ of messages in one hour is Poisson with mean $\lambda$.|El número $X$ de mensajes en una hora sigue una ley de Poisson con media $\lambda$.`,t)
 s(1,poisson(T`Calcolare il rapporto $P(X=k+1)$ diviso per $P(X=k)$.|Find the ratio of $P(X=k+1)$ to $P(X=k)$.|Calcular el cociente de $P(X=k+1)$ entre $P(X=k)$.`),
 [lam,k],'R',(l,k)=>l/(k+1),T`\frac{@1}{@2+1}`)
 s(2,poisson('Quante coppie non ordinate di messaggi distinti si ottengono in media in un’ora?|Find the expected number of unordered pairs of distinct messages in one hour.|¿Cuántos pares no ordenados de mensajes distintos se obtienen en promedio en una hora?'),
 [lam],T`E\left[\binom X2\right]`,l=>l*l/2,T`\frac{@1^2}2`,
 T`\binom X2=\frac{X(X-1)}2,\qquad E[X(X-1)]=\lambda^2`,
 T`Con $X$ messaggi, ciascun primo elemento lascia una scelta in meno per il secondo. Il prodotto conta ogni coppia due volte. Dividendo per due si ottiene metà del momento fattoriale della Poisson.|With $X$ messages each first choice leaves one fewer choice for the second. The product counts every pair twice. Dividing by two gives half the Poisson factorial moment.|Con $X$ mensajes, cada primera elección deja una opción menos para la segunda. El producto cuenta cada pareja dos veces. Al dividir por dos se obtiene la mitad del momento factorial de Poisson.`)
 s(3,T`Gli arrivi seguono un processo di Poisson omogeneo con media $\lambda$ all’ora. In $m$ minuti si osserva almeno un arrivo. Trovare la probabilità che gli arrivi siano esattamente due.|Arrivals follow a homogeneous Poisson process with mean $\lambda$ per hour. At least one arrival occurs in $m$ minutes. Find the probability of exactly two.|Las llegadas siguen un proceso de Poisson homogéneo con media $\lambda$ por hora. En $m$ minutos se observa al menos una llegada. Hallar la probabilidad de exactamente dos.`,
 [lam,d('m','30 20 24 48 10 40 25')],'P',(l,m)=>(l*m/60)**2/2/Math.expm1(l*m/60),T`\frac{(@1\cdot @2)^2}{7200\left(e^{\frac{@1\cdot @2}{60}}-1\right)}`,
 [T`u=\lambda\frac m{60},\quad X\sim\operatorname{Pois}(u)`,T`P(X=2\mid X>0)=\frac{e^{-u}u^2}{2(1-e^{-u})}`],
 T`Si trasforma la durata in ore. La media dell’intervallo vale $1{,}5$. Si divide la probabilità di due arrivi per quella di almeno un arrivo. Eliminando il fattore esponenziale e sviluppando il quadrato compare $2\cdot 60^2=7200$.|Convert the duration to hours. The interval mean is $1{,}5$. Divide the mass at two by the probability of a positive count. Cancelling the exponential and expanding the square gives $2\cdot 60^2=7200$.|Se convierte la duración a horas. La media del intervalo es $1{,}5$. Se divide la probabilidad de dos llegadas por la de al menos una. Al cancelar la exponencial y desarrollar el cuadrado aparece $2\cdot 60^2=7200$.`)

 parte('lotto','Campioni senza reinserimento|Sampling without replacement|Muestras sin reposición',['ipergeometrica','dipendenza-campionamento'])
 const stock=t=>join(T`Fra $N$ etichette ve ne sono $R$ rosse. Si scelgono $n$ etichette senza reinserimento, con tutti i sottoinsiemi equiprobabili. Sia $X$ il numero di rosse.|Of $N$ labels, $R$ are red. Draw $n$ without replacement with all subsets equally likely. Let $X$ count red labels.|De $N$ etiquetas, $R$ son rojas. Se eligen $n$ sin reposición con subconjuntos equiprobables. Sea $X$ el número de rojas.`,t)
 const N=d('N','15 22 25 14 23 32 24'),R=d('R','9 6 13 9 10 9 7')
 s(1,stock('Quanti valori distinti può assumere il conteggio?|How many distinct values can the count take?|¿Cuántos valores distintos puede tomar el recuento?'),
 [N,R,n],'s',(N,R,n)=>Math.min(n,R)-Math.max(0,n+R-N)+1,T`\min(@3,@2)-\max(0,@3+@2-@1)+1`)
 s(2,stock(T`Calcolare la probabilità di $k$ etichette rosse.|Find the probability of $k$ red labels.|Calcular la probabilidad de $k$ etiquetas rojas.`),
 [N,R,n,k],'P(X=k)',(N,R,n,k)=>bin(R,k)*bin(N-R,n-k)/bin(N,n),T`\frac{\binom{@2}{@4}\binom{@1-@2}{@3-@4}}{\binom{@1}{@3}}`,
 T`0\le k\le R,\quad 0\le n-k\le N-R`,
 T`Si scelgono $3$ etichette fra le $7$ rosse e $8$ fra le $17$ restanti. I due gruppi scelti identificano un solo campione. Il denominatore conta tutti i campioni senza tener conto dell’ordine.|Choose $3$ of the $7$ red labels and $8$ of the $17$ remaining ones. These two choices identify one sample. The denominator counts all samples irrespective of order.|Se eligen $3$ de las $7$ etiquetas rojas y $8$ de las $17$ restantes. Ambas elecciones identifican una muestra. El denominador cuenta todas las muestras sin considerar el orden.`)
 s(3,stock(T`Rispetto a $n$ estrazioni indipendenti con reinserimento, di quanto diminuisce la varianza? Dare la differenza positiva.|Compared with $n$ independent draws with replacement, by how much does variance decrease? Give the positive difference.|Frente a $n$ extracciones independientes con reposición, ¿cuánto disminuye la varianza? Dar la diferencia positiva.`),
 [N,d('R','6 12 7 3 5 14 8'),n],T`\Delta V`,(N,R,n)=>n*(R/N)*(1-R/N)*(n-1)/(N-1),
 T`\frac{@3(@3-1)\cdot @2(@1-@2)}{@1^2(@1-1)}`,
 T`p=\frac RN,\quad V_1=np(1-p),\quad V_2=V_1\frac{N-n}{N-1}`,
 T`Si sottrae la varianza senza reinserimento $V_2$ da quella con reinserimento $V_1$. La correzione per popolazione finita è minore di uno. Per una sola estrazione lo scarto si annullerebbe.|Subtract variance without replacement $V_2$ from variance with replacement $V_1$. The finite population correction is below one. For a single draw the difference would vanish.|Se resta la varianza sin reposición $V_2$ de la varianza con reposición $V_1$. La corrección por población finita es menor que uno. Con una sola extracción la diferencia sería nula.`)

 parte('somma','Somme di conteggi indipendenti|Sums of independent counts|Sumas de recuentos independientes',['somme','binomiale','poisson'])
 s(1,T`Due terminali indipendenti ricevono in un’ora conteggi di Poisson di medie $a,b$. Calcolare la probabilità di un unico arrivo complessivo.|Two independent terminals receive Poisson counts with means $a,b$ in an hour. Find the probability of exactly one arrival overall.|Dos terminales independientes reciben en una hora recuentos de Poisson de medias $a,b$. Hallar la probabilidad de una sola llegada en total.`,
 [a,b],'P',(a,b)=>(a+b)*Math.exp(-a-b),T`(@1+@2)e^{-(@1+@2)}`)
 s(2,prove(T`Un primo gruppo esegue $n$ prove, il secondo $h$. Trovare la probabilità di esattamente $k$ successi in totale.|One group runs $n$ trials and a second group $h$. Find the probability of exactly $k$ successes overall.|Un primer grupo hace $n$ ensayos y el segundo $h$. Hallar la probabilidad de exactamente $k$ éxitos en total.`),
 [n,h,k,p],'P',(n,h,k,p)=>mass(n+h,k,p),T`\binom{@1+@2}{@3}\cdot @4^{@3}(1-@4)^{@1+@2-@3}`,
 T`X+Y\sim\operatorname{Bin}(n+h,p)`,
 T`I conteggi $X,Y$ provengono da prove indipendenti con la stessa probabilità di successo. Si scelgono le posizioni dei successi fra $13$ prove. Il numero di insuccessi è $10$.|The counts $X,Y$ come from independent trials with the same success probability. Choose success positions among $13$ trials. The number of failures is $10$.|Los recuentos $X,Y$ proceden de ensayos independientes con la misma probabilidad de éxito. Se eligen las posiciones de los éxitos entre $13$ ensayos. Hay $10$ fallos.`)
 s(3,T`I due contatori indipendenti $X,Y$ sono binomiali di parametri rispettivi $(n,p),(h,q)$. Calcolare la probabilità di esattamente un successo in totale.|Independent counts $X,Y$ are binomial with respective parameters $(n,p),(h,q)$. Find the probability of exactly one success overall.|Los recuentos independientes $X,Y$ son binomiales de parámetros respectivos $(n,p),(h,q)$. Hallar la probabilidad de exactamente un éxito en total.`,
 [n,p,h,q],'P(X+Y=1)',(n,p,h,q)=>mass(n,1,p)*mass(h,0,q)+mass(n,0,p)*mass(h,1,q),
 T`(1-@2)^{@1}(1-@4)^{@3}\left(\frac{@1\cdot @2}{1-@2}+\frac{@3\cdot @4}{1-@4}\right)`,
 T`P(X+Y=1)=P(X=1)P(Y=0)+P(X=0)P(Y=1)`,
 T`I due casi sono disgiunti e si moltiplicano le masse per indipendenza. Si raccoglie la probabilità di zero successi. Se $p=q$ la formula restituisce la massa in uno di un’unica binomiale.|The two cases are disjoint and independence gives products of masses. Factor out the probability of no successes. When $p=q$ the expression reduces to the mass at one of a single binomial.|Los dos casos son disjuntos y la independencia da productos de masas. Se extrae la probabilidad de cero éxitos. Con $p=q$ la expresión se reduce a la masa en uno de una sola binomial.`)
}
