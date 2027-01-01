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

 const a=d('a','1 3 2 4 5 2 3'),b=d('b','7 8 10 9 12 11 15')
 const k=d('k','2 3 5 4 6 3 4'),p=d('p','.18 .36 .25 .64 .75 .84 .81')
 const t=d('t','.25 .34 .62 .8 .71 .6 .45')
 const l=d(T`\lambda`,'.3 .45 .35 .6 .15 .4 .25')
 const h=d('h','3 5 4 2 6 7 4')
 parte('densita','Area e costante di normalizzazione|Area and normalising constant|Área y constante de normalización',['densita','probabilita-puntuale'])
 const den=t=>join(T`La densità di $X$ è nulla fuori dall’intervallo indicato.|The density of $X$ is zero outside the stated interval.|La densidad de $X$ es nula fuera del intervalo indicado.`,t)
 s(1,den(T`Per $0<x<b$ vale $f(x)=c(b-x)$. Trovare $c$.|On $0<x<b$ let $f(x)=c(b-x)$. Find $c$.|En $0<x<b$ se cumple $f(x)=c(b-x)$. Hallar $c$.`),
 [d('b','7 8 13 9 12 11')],'c',b=>2/b**2,T`\frac2{@1^2}`)
 s(2,den(T`Per $a<x<b$ vale $f(x)=cx$. Determinare $c$.|On $a<x<b$ let $f(x)=cx$. Find $c$.|En $a<x<b$ se cumple $f(x)=cx$. Determinar $c$.`),
 [a,b],'c',(a,b)=>2/(b*b-a*a),T`\frac2{@2^2-@1^2}`,
 T`1=\int_a^b cx\,dx=\frac c2(b^2-a^2)`,
 T`Si impone area totale uno. Gli estremi sono positivi e ordinati, quindi la costante e la densità sono positive nell’intervallo. Il prodotto della base per l’altezza media del trapezio conferma l’area.|Set total area to one. The endpoints are positive and ordered, so the constant and density are positive on the interval. Width times the average height of the trapezoid confirms its area.|Se impone área total uno. Los extremos son positivos y ordenados y la constante y la densidad son positivas en el intervalo. La base por la altura media del trapecio comprueba el área.`)
 s(3,den(T`Per $0<x<1$ vale $f(x)=k x^{k-1}$. Trovare $P(t\le X\le 1\mid X>t^2)$.|On $0<x<1$ let $f(x)=k x^{k-1}$. Find $P(t\le X\le 1\mid X>t^2)$.|En $0<x<1$ se cumple $f(x)=k x^{k-1}$. Hallar $P(t\le X\le 1\mid X>t^2)$.`),
 [k,t],'P',(k,t)=>1/(1+t**k),T`\frac1{1+@2^{@1}}`,
 [T`P(X>z)=\int_z^1 kx^{k-1}\,dx=1-z^k,\quad 0<z<1`,T`P=\frac{1-t^k}{1-t^{2k}}`],
 T`Il singolo punto $t$ ha probabilità zero. Poiché $t^2<t$, il numeratore è la coda da $t$ in poi. Dopo la scomposizione del denominatore si cancella un fattore positivo. Il risultato è compreso fra metà e uno.|The single point $t$ has zero probability. Since $t^2<t$, the numerator is the tail starting at $t$. Factor the denominator and cancel a positive factor. The answer lies between one half and one.|El punto $t$ tiene probabilidad cero. Como $t^2<t$, el numerador es la cola desde $t$. Al factorizar el denominador se cancela un factor positivo. El resultado está entre la mitad y uno.`)

 parte('quantili','Ripartizioni e quantili inferiori|Distribution functions and lower quantiles|Funciones de distribución y cuantiles inferiores',['ripartizione','quantili-continui'])
 const rip=t=>join(T`Si indica con $F$ la ripartizione di $X$ su $[0,1]$ e con $x_p$ il quantile inferiore di ordine $p$.|Write $F$ for the distribution function of $X$ on $[0,1]$ and $x_p$ for its lower quantile of order $p$.|Se denota por $F$ la función de distribución de $X$ en $[0,1]$ y por $x_p$ el cuantil inferior de orden $p$.`,t)
 s(1,rip(T`Se $F(x)=x^k$ sull’intervallo, trovare $x_p$.|Given $F(x)=x^k$ on the interval, find $x_p$.|Si $F(x)=x^k$ en el intervalo, hallar $x_p$.`),
 [k,p],'x_p',(k,p)=>p**(1/k),T`@2^{\frac1{@1}}`)
 s(2,rip(T`Se $F(x)=2x-x^2$ sull’intervallo, trovare $x_p$.|Given $F(x)=2x-x^2$ on the interval, find $x_p$.|Si $F(x)=2x-x^2$ en el intervalo, hallar $x_p$.`),
 [p],'x_p',p=>1-Math.sqrt(1-p),T`1-\sqrt{1-@1}`,
 T`1-(1-x_p)^2=p,\qquad 1-x_p\ge0`,
 T`La ripartizione cresce strettamente nell’intervallo. Si sceglie la radice non negativa per $1-x_p$ perché il quantile non supera uno. Sostituendo si recupera $F(x_p)=p$.|The distribution function increases strictly on the interval. Take the nonnegative root for $1-x_p$ because the quantile is at most one. Substitution recovers $F(x_p)=p$.|La función de distribución crece estrictamente en el intervalo. Se toma la raíz no negativa para $1-x_p$ porque el cuantil no supera uno. Al sustituir se recupera $F(x_p)=p$.`)
 s(3,rip(T`Con $F(x)=x^k$ sull’intervallo, trovare la mediana condizionata a $X>t$.|With $F(x)=x^k$ on the interval, find the median given $X>t$.|Con $F(x)=x^k$ en el intervalo, hallar la mediana condicionada a $X>t$.`),
 [k,d('t','.3 .5 .4 .62 .75 .28 .6')],'m',(k,t)=>((1+t**k)/2)**(1/k),T`\left(\frac{1+@2^{@1}}{2}\right)^{\frac1{@1}}`,
 T`\frac{F(m)-F(t)}{1-F(t)}=\frac12,\quad F(m)=\frac{1+t^k}2`,
 T`Si divide a metà la probabilità rimasta oltre la soglia. Si inverte poi la ripartizione crescente. Il quantile cade strettamente fra $t$ e uno perché la metà della coda è positiva.|Bisect the remaining probability above the threshold and invert the increasing distribution function. The quantile lies strictly between $t$ and one because half the tail is positive.|Se divide por la mitad la probabilidad por encima del umbral y se invierte la función de distribución creciente. El cuantil queda estrictamente entre $t$ y uno porque la mitad de la cola es positiva.`)

 parte('momenti','Momenti da integrali|Moments from integrals|Momentos mediante integrales',['momenti-continui','densita'])
 const pot=t=>join(T`La variabile $X$ ha densità $f(x)=\dfrac{kx^{k-1}}{b^k}$ per $0<x<b$ e nulla altrove.|Variable $X$ has density $f(x)=\dfrac{kx^{k-1}}{b^k}$ for $0<x<b$ and zero elsewhere.|La variable $X$ tiene densidad $f(x)=\dfrac{kx^{k-1}}{b^k}$ para $0<x<b$ y cero en otro caso.`,t)
 s(1,pot('Calcolare il secondo momento.|Find the second moment.|Calcular el segundo momento.'),
 [k,b],'E[X^2]',(k,b)=>k*b**2/(k+2),T`\frac{@1\cdot @2^2}{@1+2}`)
 s(2,pot(T`Calcolare $E[X^r]$ per l’esponente assegnato.|Calculate $E[X^r]$ for the given power.|Calcular $E[X^r]$ para el exponente dado.`),
 [d('k','4 5 6 3 5 7 5'),b,d('r','-1 -2 -3 -1 -3 -4 -2')],'E[X^r]',(k,b,r)=>k*b**r/(k+r),T`\frac{@1\cdot @2^{@3}}{@1+@3}`,
 T`E[X^r]=\frac{k}{b^k}\int_0^b x^{k+r-1}\,dx,\qquad k+r>0`,
 T`L’esponente negativo richiede di verificare la convergenza in zero. Qui $k+r=3$, quindi il limite della primitiva in zero è nullo. Poiché $r<0$, il risultato supera $b^r$.|The negative exponent requires checking convergence at zero. Here $k+r=3$, so the antiderivative tends to zero there. Since $r<0$ the answer exceeds $b^r$.|El exponente negativo exige comprobar la convergencia en cero. Aquí $k+r=3$ y el límite de la primitiva en cero es nulo. Como $r<0$ el resultado supera $b^r$.`)
 s(3,pot(T`Trovare la varianza di $Y=aX+1$.|Find the variance of $Y=aX+1$.|Hallar la varianza de $Y=aX+1$.`),
 [k,b,a],T`\operatorname{Var}(Y)`,(k,b,a)=>a*a*b*b*k/((k+2)*(k+1)**2),T`\frac{@3^2\cdot @2^2\cdot @1}{(@1+2)(@1+1)^2}`,
 [T`E[X]=\frac{kb}{k+1},\qquad E[X^2]=\frac{kb^2}{k+2}`,T`\operatorname{Var}(Y)=a^2(E[X^2]-E[X]^2)`],
 T`Si integrano le prime due potenze contro la densità. La traslazione non cambia gli scarti dalla media. Portando a denominatore comune resta $(k+1)^2-k(k+2)=1$, perciò la varianza è positiva.|Integrate the first two powers against the density. A translation preserves deviations from the mean. Combining fractions leaves $(k+1)^2-k(k+2)=1$, hence positive variance.|Se integran las dos primeras potencias contra la densidad. La traslación conserva las desviaciones de la media. Al reducir a común denominador queda $(k+1)^2-k(k+2)=1$ y la varianza es positiva.`)


 parte('uniforme','Intervalli e parametri uniformi|Uniform intervals and parameters|Intervalos y parámetros uniformes',['uniforme','parametri-uniforme','quantili-continui'])
 s(1,T`Per $X\sim U(a,b)$ trovare la larghezza dell’intervallo centrale che lascia probabilità $p$ in ciascuna coda.|For $X\sim U(a,b)$ find the width of the central interval leaving probability $p$ in each tail.|Para $X\sim U(a,b)$ hallar la anchura del intervalo central que deja probabilidad $p$ en cada cola.`,
 [a,b,d('p','.12 .22 .05 .35 .15 .18')],'L',(a,b,p)=>(b-a)*(1-2*p),T`(@2-@1)(1-2\cdot @3)`)
 s(2,T`Una variabile uniforme ha quantili inferiori di ordine $0{,}25$ e $0{,}75$ uguali rispettivamente a $u,v$. Calcolarne la varianza.|A uniform variable has lower quantiles of orders $0{,}25$ and $0{,}75$ equal to $u,v$ respectively. Find the variance.|Una variable uniforme tiene cuantiles inferiores de orden $0{,}25$ y $0{,}75$ iguales a $u,v$ respectivamente. Calcular su varianza.`,
 [['u',a[1]],['v',b[1]]],T`\operatorname{Var}(X)`,(u,v)=>(v-u)**2/3,T`\frac{(@2-@1)^2}3`,
 T`v-u=\frac{b-a}2,\qquad \operatorname{Var}(X)=\frac{(b-a)^2}{12}`,
 T`Per l’uniforme le distanze fra quantili sono proporzionali alle differenze di livello. La distanza data copre metà del supporto $[a,b]$, perciò l’ampiezza totale è $24$. Il quadrato dell’ampiezza diviso per dodici dà la varianza.|Uniform quantile spacings are proportional to differences in level. The given gap covers half the support $[a,b]$, so the full width is $24$. Its square divided by twelve gives the variance.|En la uniforme las distancias entre cuantiles son proporcionales a las diferencias de nivel. La distancia dada cubre la mitad del soporte $[a,b]$, por lo que la amplitud total es $24$. Su cuadrado dividido por doce da la varianza.`)
 s(3,T`La partenza di un treno è uniforme fra $0$ e $b$ minuti da ora. Al minuto $a$ il treno non è ancora partito. Qual è la probabilità che parta nei prossimi $h$ minuti?|A train departs uniformly between $0$ and $b$ minutes from now. At minute $a$ it has not yet left. What is the probability of departure in the next $h$ minutes?|Un tren sale uniformemente entre $0$ y $b$ minutos desde ahora. En el minuto $a$ aún no ha salido. ¿Con qué probabilidad saldrá en los próximos $h$ minutos?`,
 [b,a,d('h','8 3 6 7 4 5 9')],'P',(b,a,h)=>Math.min(h,b-a)/(b-a),T`\frac{\min(@3,@1-@2)}{@1-@2}`,
 T`P(a<X\le a+h\mid X>a)=\frac{P(a<X\le\min(a+h,b))}{P(X>a)}`,
 T`Si restringe l’intervallo al tempo residuo. Il tratto favorevole termina alla prima fra la fine dell’attesa richiesta e l’ultima partenza possibile. Qui si considerano $9$ dei $12$ minuti residui.|Restrict the interval to the remaining time. The favourable portion ends at the earlier of the requested deadline and the last possible departure. Here it covers $9$ of the $12$ remaining minutes.|Se restringe el intervalo al tiempo restante. El tramo favorable termina en la primera de las dos fechas límite. Aquí cubre $9$ de los $12$ minutos restantes.`)

 parte('esponenziale','Attesa esponenziale e durata residua|Exponential waiting and remaining lifetime|Espera exponencial y tiempo restante',['esponenziale','assenza-di-memoria'])
 const eco=t=>join(T`La durata $X$ di una batteria, in ore, ha legge esponenziale con tasso orario $\lambda$.|Battery life $X$ in hours has an exponential distribution with hourly rate $\lambda$.|La duración $X$ de una batería en horas es exponencial con tasa horaria $\lambda$.`,t)
 s(1,eco(T`Calcolare la probabilità che si esaurisca entro $m$ minuti.|Find the probability of depletion within $m$ minutes.|Hallar la probabilidad de agotarse en $m$ minutos o menos.`),
 [l,d('m','30 90 45 12 150 75')],'P',(l,m)=>-Math.expm1(-l*m/60),T`1-e^{-\frac{@1\cdot @2}{60}}`)
 s(2,eco(T`Dopo $a$ ore di funzionamento la batteria è ancora attiva. Calcolare la probabilità che duri altre $h$ ore ma non più di $2h$ ore aggiuntive.|The battery is still active after $a$ hours. Find the probability of at least $h$ but no more than $2h$ additional hours.|La batería sigue activa tras $a$ horas. Hallar la probabilidad de durar al menos $h$ horas más y como máximo $2h$ horas adicionales.`),
 [l,a,h],'P',(l,a,h)=>Math.exp(-l*h)-Math.exp(-2*l*h),T`e^{-@1\cdot @3}-e^{-2\cdot @1\cdot @3}`,
 T`P(a+h<X\le a+2h\mid X>a)=P(h<X\le2h)`,
 T`Per assenza di memoria si conta il tempo dall’osservazione. Si sottrae la coda oltre la seconda soglia da quella oltre la prima. La probabilità è positiva perché la sopravvivenza decresce.|By memorylessness measure time from observation. Subtract the tail beyond the second threshold from that beyond the first. The probability is positive because survival decreases.|Por falta de memoria se cuenta el tiempo desde la observación. Se resta la cola tras el segundo umbral de la cola tras el primero. La probabilidad es positiva porque la supervivencia decrece.`)
 s(3,eco(T`Si conosce $p=P(X>a)$. Entro quante ore dall’avvio si esaurisce la metà delle batterie?|Given $p=P(X>a)$, how many hours from startup correspond to half the batteries being depleted?|Se conoce $p=P(X>a)$. ¿Tras cuántas horas desde el inicio se habrá agotado la mitad de las baterías?`),
 [a,p],'m',(a,p)=>-a*Math.log(2)/Math.log(p),T`-\frac{@1\cdot\ln 2}{\ln @2}`,
 T`e^{-\lambda a}=p,\qquad \lambda=-\frac{\ln p}{a},\qquad e^{-\lambda m}=\frac12`,
 T`Si ricava il tasso dalla probabilità di sopravvivenza nota. La mediana dimezza la sopravvivenza. Qui $p>0{,}5$, quindi il tempo cercato supera $a$.|Recover the rate from the known survival probability. At the median survival falls to half. Here $p>0{,}5$, so the required time exceeds $a$.|Se obtiene la tasa a partir de la supervivencia conocida. En la mediana la supervivencia cae a la mitad. Aquí $p>0{,}5$ y el tiempo buscado supera $a$.`)

 parte('normale','Normale, tolleranze e cambi di scala|Normal law, tolerances and rescaling|Normal, tolerancias y cambios de escala',['normale','standardizzazione-normale','quantili-continui'])
 const mu=d(T`\mu`,'14 25 32 18 42 21 24'),v=d('v','4 9 25 16 36 4 16')
 const norm=t=>join(T`Sia $X\sim N(\mu,v)$ con varianza $v$. Si indica con $\Phi$ la ripartizione normale standard.|Let $X\sim N(\mu,v)$ have variance $v$. Write $\Phi$ for the standard normal distribution function.|Sea $X\sim N(\mu,v)$ con varianza $v$. Se indica con $\Phi$ la función de distribución normal estándar.`,t)
 // Integrazione della serie di Taylor della densità standard, per 0 ≤ z ≤ 2.
 const phi=z=>{
  let t=z,S=t
  for(let n=1;n<40;n++){t*=-z*z/(2*n);S+=t/(2*n+1)}
  return .5+S/Math.sqrt(2*Math.PI)
 }
 s(1,norm(T`Standardizzare il valore $x$.|Standardise the value $x$.|Estandarizar el valor $x$.`),
 [mu,v,d('x','13 22 38 24 30 20')],'z',(m,v,x)=>(x-m)/Math.sqrt(v),T`\frac{@3-@1}{\sqrt{@2}}`)
 s(2,norm(T`Calcolare la probabilità di scostarsi dalla media di oltre $d$ unità in una direzione qualsiasi.|Find the probability of deviating from the mean by more than $d$ units in either direction.|Calcular la probabilidad de apartarse de la media más de $d$ unidades en cualquier sentido.`),
 [v,d('d','1 4.5 4 5 12 2 6')],'P',(v,d)=>2*(1-phi(d/Math.sqrt(v))),T`2\left[1-\Phi\left(\frac{@2}{\sqrt{@1}}\right)\right]`,
 T`P(\lvert X-\mu\rvert>d)=P(X<\mu-d)+P(X>\mu+d)`,
 T`Le due code hanno la stessa area per simmetria. Lo scarto si divide per la deviazione standard $4$. Il valore $\Phi(1{,}5)\simeq0{,}933193$ conferma che la probabilità complessiva è il doppio della sola coda destra.|Symmetry gives equal tail areas. Divide the deviation by the standard deviation $4$. The value $\Phi(1{,}5)\simeq0{,}933193$ confirms that the total probability doubles the right tail alone.|Por simetría las colas tienen igual área. Se divide la desviación por la desviación típica $4$. El valor $\Phi(1{,}5)\simeq0{,}933193$ confirma que la probabilidad total duplica la de la cola derecha.`)
 s(3,norm(T`Per $Y=b-aX$ calcolare il quantile inferiore di ordine $\Phi(z)$.|For $Y=b-aX$ find the lower quantile of order $\Phi(z)$.|Para $Y=b-aX$ hallar el cuantil inferior de orden $\Phi(z)$.`),
 [mu,v,a,b,d('z','1.2 -1.5 1.4 0.8 -1.25 1.75 1.5')],'y',(m,v,a,b,z)=>b-a*m+a*Math.sqrt(v)*z,T`@4-@3\cdot @1+@3\sqrt{@2}\cdot @5`,
 T`Y\sim N(b-a\mu,a^2v),\qquad \frac{y-(b-a\mu)}{a\sqrt{v}}=z`,
 T`La trasformazione decresce, ma la deviazione standard della variabile trasformata è positiva. Per simmetria si usa il quantile normale assegnato con quella scala. Per $z>0$ il risultato supera la media trasformata.|The transformation decreases but the standard deviation of the transformed variable is positive. By symmetry use the given normal quantile with that scale. For $z>0$ the result exceeds the transformed mean.|La transformación es decreciente y la desviación típica de la variable transformada es positiva. Por simetría se usa el cuantil normal dado con esa escala. Para $z>0$ el resultado supera la media transformada.`)


 parte('famiglie','Gamma, chi quadrato, Student e Fisher|Gamma, chi-square, Student and Fisher|Gamma, chi cuadrado, Student y Fisher',['famiglie','chi-quadrato-student-fisher','momenti-continui'])
 s(1,T`Per una gamma di forma $k$ e tasso $\lambda$ trovare il rapporto fra varianza e media.|For a gamma variable with shape $k$ and rate $\lambda$ find the ratio of variance to mean.|Para una gamma de forma $k$ y tasa $\lambda$ hallar el cociente de varianza entre media.`,
 [k,l],'R',(k,l)=>1/l,T`\frac1{@2}`)
 const nu=d(T`\nu`,'5 7 11 8 15 9 12'),z=d('z','-1.6 0.9 -0.5 1.3 1.4 -0.8 -1.2')
 s(2,T`Siano $Z\sim N(0,1)$ e $U\sim\chi^2_\nu$ indipendenti. Dalle osservazioni $z,u$ calcolare il valore della statistica di Student standard costruita con $Z$ al numeratore.|Let $Z\sim N(0,1)$ and $U\sim\chi^2_\nu$ be independent. Given observations $z,u$ find the Student statistic formed with $Z$ in the numerator.|Sean $Z\sim N(0,1)$ y $U\sim\chi^2_\nu$ independientes. Con las observaciones $z,u$ calcular el estadístico de Student construido con $Z$ en el numerador.`,
 [nu,z,d('u','3.2 6.4 8.5 12.5 10 5 7.68')],'t',(n,z,u)=>z*Math.sqrt(n/u),T`\frac{@2}{\sqrt{\frac{@3}{@1}}}`,
 T`T=\frac{Z}{\sqrt{\frac{U}{\nu}}}\sim t_\nu`,
 T`Si divide il chi quadrato per i suoi gradi di libertà prima della radice. Il denominatore vale $0{,}8$ ed è positivo, quindi il valore conserva il segno negativo della normale osservata.|Divide the chi-square value by its degrees of freedom before taking the square root. The denominator equals $0{,}8$ and is positive, so the value keeps the observed normal’s negative sign.|Se divide el valor chi cuadrado por sus grados de libertad antes de extraer la raíz. El denominador vale $0{,}8$ y es positivo, por lo que se conserva el signo negativo de la normal observada.`)
 s(3,T`Due gruppi indipendenti contengono $r,s$ normali standard indipendenti. Le somme dei quadrati valgono rispettivamente $u,v$. Calcolare il valore della statistica di Fisher con il secondo gruppo al numeratore.|Two independent groups contain $r,s$ independent standard normals. The sums of squares are $u,v$ respectively. Find the Fisher statistic with the second group in the numerator.|Dos grupos independientes contienen $r,s$ normales estándar independientes. Las sumas de cuadrados valen $u,v$ respectivamente. Calcular el estadístico de Fisher con el segundo grupo en el numerador.`,
 [['r',nu[1]],['s',h[1]],d('u','4.4 9.5 12 6 13 8.8 9.6'),d('v','2.1 3.8 6.1 2.4 8 6.3 4.8')],'f',(r,s,u,v)=>v*r/s/u,T`\frac{@4\cdot @1}{@2\cdot @3}`,
 T`U\sim\chi^2_r,\quad V\sim\chi^2_s,\quad \frac{\frac Vs}{\frac Ur}\sim F_{s,r}`,
 T`Le due somme di quadrati sono indipendenti. Si divide ciascuna per i propri gradi di libertà. Il rapporto ha prima i gradi del secondo gruppo. Qui i valori normalizzati sono $1{,}2$ al numeratore e $0{,}8$ al denominatore.|The sums of squares are independent. Divide each by its own degrees of freedom. The ratio has the second group’s degrees first. Here the scaled values are $1{,}2$ in the numerator and $0{,}8$ in the denominator.|Las sumas de cuadrados son independientes. Se divide cada una por sus grados de libertad. El cociente lleva primero los grados del segundo grupo. Aquí los valores normalizados son $1{,}2$ en el numerador y $0{,}8$ en el denominador.`)

 parte('trasformate','Trasformazioni crescenti e decrescenti|Increasing and decreasing transformations|Transformaciones crecientes y decrecientes',['trasformazioni','uniforme','esponenziale'])
 s(1,T`Con $X\sim U(0,b)$ e $Y=X^k$ calcolare la ripartizione di $Y$ in $y$.|For $X\sim U(0,b)$ and $Y=X^k$ find the distribution function of $Y$ at $y$.|Con $X\sim U(0,b)$ e $Y=X^k$ calcular la función de distribución de $Y$ en $y$.`,
 [b,k,['y',h[1]]],'F_Y(y)',(b,k,y)=>y**(1/k)/b,T`\frac{@3^{\frac1{@2}}}{@1}`)
 s(2,T`Se $X\sim U(0,1)$ e $Y=-a\ln X$, calcolare la densità di $Y$ in $y$.|If $X\sim U(0,1)$ and $Y=-a\ln X$, find the density of $Y$ at $y$.|Si $X\sim U(0,1)$ e $Y=-a\ln X$, hallar la densidad de $Y$ en $y$.`,
 [a,['y',h[1]]],'f_Y(y)',(a,y)=>Math.exp(-y/a)/a,T`\frac{e^{-\frac{@2}{@1}}}{@1}`,
 [T`y>0,\quad Y\le y\iff X\ge e^{-\frac ya}`,T`F_Y(y)=1-e^{-\frac ya}`],
 T`Il logaritmo moltiplicato per un coefficiente negativo inverte l’ordine. La ripartizione si ottiene dalla coda dell’uniforme e si deriva. La densità è nulla sui negativi e la sua area sulla semiretta positiva vale uno.|Multiplication of the logarithm by a negative coefficient reverses order. Obtain the distribution function from the uniform upper tail and differentiate. The density vanishes on negative values and integrates to one on the positive half-line.|El logaritmo multiplicado por un coeficiente negativo invierte el orden. Se obtiene la distribución desde la cola de la uniforme y se deriva. La densidad es nula en los negativos y su área en la semirrecta positiva vale uno.`)
 s(3,T`Sia $X$ esponenziale di tasso $\lambda$. Per $Y=e^{-aX}$ calcolare la densità in $y$.|Let $X$ be exponential with rate $\lambda$. For $Y=e^{-aX}$ find the density at $y$.|Sea $X$ exponencial de tasa $\lambda$. Para $Y=e^{-aX}$ calcular la densidad en $y$.`,
 [l,a,['y',t[1]]],'f_Y(y)',(l,a,y)=>l/a*y**(l/a-1),T`\frac{@1}{@2}\cdot @3^{\frac{@1}{@2}-1}`,
 [T`0<y<1,\quad Y\le y\iff X\ge-\frac{\ln y}{a}`,T`F_Y(y)=\exp\left(\frac{\lambda}{a}\ln y\right)=y^{\frac{\lambda}{a}}`],
 T`La trasformazione è decrescente. Si usa la sopravvivenza esponenziale nella soglia inversa e poi si deriva. La densità è nulla fuori dall’intervallo unitario. Per $a=\lambda$ si ritrova la densità uniforme.|The transformation decreases. Use exponential survival at the inverse threshold and differentiate. The density is zero outside the unit interval. When $a=\lambda$ the uniform density is recovered.|La transformación es decreciente. Se usa la supervivencia exponencial en el umbral inverso y se deriva. La densidad es nula fuera del intervalo unidad. Para $a=\lambda$ se obtiene la densidad uniforme.`)
}
